@echo off
echo ==========================================
echo BABA FALOODA - Management System Setup
echo ==========================================
echo.
echo Installing dependencies...
pip install -r requirements.txt
echo.
echo Initializing Database and Starting Server...
python main.py
pause
