from flask import Flask, jsonify, request, send_from_directory
import sqlite3
import os

app = Flask(__name__, static_folder='frontend')
DB_PATH = 'everink.db'

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    # Read and execute schema and seeds
    with open('schema.sql', 'r') as f:
        conn.executescript(f.read())
    with open('seeds.sql', 'r') as f:
        conn.executescript(f.read())
    conn.commit()
    conn.close()
    print("EverInk Database initialized successfully.")

@app.route('/')
def index():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory(app.static_folder, path)

@app.route('/api/stats')
def get_stats():
    conn = get_db_connection()
    # Total Revenue (Aggregated Sales)
    total_revenue = conn.execute('SELECT SUM(Total_Cost) FROM Appointments').fetchone()[0] or 0
    # Popular Artist (JOIN performance test)
    popular = conn.execute('''
        SELECT a.Artist_Name 
        FROM Artists a 
        JOIN Appointments o ON a.Artist_ID = o.Artist_ID 
        GROUP BY a.Artist_ID 
        ORDER BY SUM(o.Quantity_Sessions) DESC LIMIT 1
    ''').fetchone()
    # Total Booking Volume
    booking_count = conn.execute('SELECT COUNT(*) FROM Appointments').fetchone()[0]
    
    conn.close()
    return jsonify({
        'totalSales': total_revenue,
        'popularItem': popular['Artist_Name'] if popular else 'N/A',
        'orderCount': booking_count
    })

@app.route('/api/orders', methods=['GET'])
def get_appointments():
    conn = get_db_connection()
    # Complex JOIN for reporting history
    appointments = conn.execute('''
        SELECT o.App_ID, c.Name as Client_Name, a.Artist_Name, o.Quantity_Sessions, o.Total_Cost, o.App_Date 
        FROM Appointments o 
        JOIN Clients c ON o.Client_ID = c.Client_ID
        JOIN Artists a ON o.Artist_ID = a.Artist_ID
        ORDER BY o.App_Date DESC LIMIT 10
    ''').fetchall()
    conn.close()
    return jsonify([dict(row) for row in appointments])

@app.route('/api/menu', methods=['GET'])
def get_artists():
    conn = get_db_connection()
    artists = conn.execute('SELECT * FROM Artists').fetchall()
    conn.close()
    return jsonify([dict(row) for row in artists])

@app.route('/api/customers', methods=['GET'])
def get_clients():
    conn = get_db_connection()
    clients = conn.execute('SELECT * FROM Clients').fetchall()
    conn.close()
    return jsonify([dict(row) for row in clients])

@app.route('/api/order', methods=['POST'])
def create_appointment():
    data = request.json
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        # ACID Compliance: Handle Client (Upsert logic in a single transaction)
        cursor.execute('SELECT Client_ID FROM Clients WHERE Phone = ?', (data['phone'],))
        client = cursor.fetchone()
        if client:
            client_id = client['Client_ID']
        else:
            cursor.execute('INSERT INTO Clients (Name, Phone) VALUES (?, ?)', (data['name'], data['phone']))
            client_id = cursor.lastrowid
            
        # Referential lookup for Artist Fee
        artist = cursor.execute('SELECT Base_Fee FROM Artists WHERE Artist_ID = ?', (data['itemId'],)).fetchone()
        if not artist:
            raise Exception("Artist not found")
            
        sessions = int(data['quantity'])
        total = artist['Base_Fee'] * sessions
        
        # Atomicity Test: Ensure appointment is linked correctly
        cursor.execute('''
            INSERT INTO Appointments (Client_ID, Artist_ID, Quantity_Sessions, Total_Cost) 
            VALUES (?, ?, ?, ?)
        ''', (client_id, data['itemId'], sessions, total))
        
        conn.commit()
        return jsonify({'success': True, 'total': total})
    except Exception as e:
        conn.rollback() # ACID: Rollback on failure
        return jsonify({'success': False, 'error': str(e)}), 400
    finally:
        conn.close()

if __name__ == '__main__':
    # Initialize DB on start
    init_db()
    app.run(debug=True, port=5000)
