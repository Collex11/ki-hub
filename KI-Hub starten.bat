@echo off
cd /d "%~dp0"
python -c "import sys; sys.exit(sys.version_info < (3, 12))" >nul 2>nul && (start "" pythonw app.py & exit /b)
py -3 -c "import sys; sys.exit(sys.version_info < (3, 12))" >nul 2>nul && (start "" pyw -3 app.py & exit /b)
echo KI-Hub braucht Python 3.12 oder neuer. Du bekommst es hier: https://www.python.org/downloads/
echo Oder tipp in ein Terminal: winget install Python.Python.3.12
pause
