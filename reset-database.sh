#!/bin/bash

# Reset Database Script
# This script deletes the old database so new data can be loaded

echo "🗑️  Deleting old database..."

# Delete the database file if it exists
if [ -f "profile.db" ]; then
    rm profile.db
    echo "✅ Old database deleted!"
else
    echo "ℹ️  No database found (this is fine)"
fi

echo ""
echo "🚀 Now run: node server.js"
echo "📝 The server will create a fresh database with your resume data"
