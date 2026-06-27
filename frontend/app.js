// EverInk Management System - Logic Layer
// Managed by Antigravity Studio

// DOM Elements
const navLinks = document.querySelectorAll('.nav-links li');
const pages = document.querySelectorAll('.page');
const pageTitle = document.getElementById('page-title');
const currentDateEl = document.getElementById('current-date');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

async function initApp() {
    setupNavigation();
    await refreshData();
    populateItemSelect();
    
    currentDateEl.innerText = new Date().toLocaleDateString('en-IN', { 
        day: 'numeric', month: 'long', year: 'numeric' 
    });

    document.getElementById('order-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await handleNewOrder();
    });
}

async function refreshData() {
    await updateDashboard();
    await renderRecentOrders();
    await renderMenu();
    await renderCustomers();
}

// Navigation Logic
function setupNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', async () => {
            const pageId = link.getAttribute('data-page');
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            pages.forEach(p => p.classList.remove('active'));
            document.getElementById(pageId).classList.add('active');
            pageTitle.innerText = link.innerText;
            
            if(pageId === 'dashboard' || pageId === 'menu' || pageId === 'customers') {
                await refreshData();
            }
        });
    });
}

// API Integration
async function updateDashboard() {
    try {
        const res = await fetch('/api/stats');
        const stats = await res.json();
        
        document.getElementById('total-sales').innerText = `₹ ${stats.totalSales}`;
        document.getElementById('order-count').innerText = `${stats.orderCount} sessions`;
        document.getElementById('popular-item').innerText = stats.popularItem;
    } catch (e) { console.error("Stats Error:", e); }
}

async function renderRecentOrders() {
    try {
        const res = await fetch('/api/orders');
        const orders = await res.json();
        const tbody = document.querySelector('#recent-orders-table tbody');
        tbody.innerHTML = '';
        
        orders.forEach(order => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${order.App_ID}</td>
                <td>${order.Client_Name || 'Guest'}</td>
                <td>${order.Artist_Name}</td>
                <td>${order.Quantity_Sessions} Sessions</td>
                <td>₹ ${order.Total_Cost}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (e) { console.error("Orders Error:", e); }
}

async function renderMenu() {
    try {
        const res = await fetch('/api/menu');
        const menu = await res.json();
        const tbody = document.querySelector('#menu-table tbody');
        tbody.innerHTML = '';
        menu.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${item.Artist_ID}</td>
                <td>${item.Artist_Name}</td>
                <td>${item.Specialty}</td>
                <td>₹ ${item.Base_Fee}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (e) { console.error("Menu Error:", e); }
}

async function renderCustomers() {
    try {
        const res = await fetch('/api/customers');
        const customers = await res.json();
        const tbody = document.querySelector('#customers-table tbody');
        tbody.innerHTML = '';
        customers.forEach(cust => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${cust.Client_ID}</td>
                <td>${cust.Name}</td>
                <td>${cust.Phone}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (e) { console.error("Customers Error:", e); }
}

async function populateItemSelect() {
    try {
        const res = await fetch('/api/menu');
        const menu = await res.json();
        const select = document.getElementById('item-select');
        select.innerHTML = '<option value="">Select an Artist</option>';
        menu.forEach(item => {
            const opt = document.createElement('option');
            opt.value = item.Artist_ID;
            opt.innerText = `${item.Artist_Name} (${item.Specialty}) - ₹${item.Base_Fee}/session`;
            select.appendChild(opt);
        });
    } catch (e) { console.error("Select Error:", e); }
}

async function handleNewOrder() {
    const name = document.getElementById('cust-name').value;
    const phone = document.getElementById('cust-phone').value;
    const itemId = document.getElementById('item-select').value;
    const quantity = document.getElementById('item-qty').value;

    const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, itemId, quantity })
    });

    const result = await res.json();
    if (result.success) {
        alert(`Booking Confirmed! Total: ₹${result.total}`);
        document.getElementById('order-form').reset();
        await refreshData();
        document.querySelector('.nav-links li[data-page="dashboard"]').click();
    } else {
        alert("Booking Error: " + result.error);
    }
}
