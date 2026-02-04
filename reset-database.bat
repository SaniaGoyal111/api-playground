@echo off
REM Reset Database Script for Windows
REM This script deletes the old database so new data can be loaded

echo 🗑️  Deleting old database...

if exist profile.db (
    del profile.db
    echo ✅ Old database deleted!
) else (
    echo ℹ️  No database found (this is fine^)
)

echo.
echo 🚀 Now run: node server.js
echo 📝 The server will create a fresh database with your resume data
pause
