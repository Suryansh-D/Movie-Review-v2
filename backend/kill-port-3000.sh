#!/bin/bash

echo "🔍 Checking for process on port 3000..."

# For macOS and Linux
if command -v lsof &> /dev/null; then
    PID=$(lsof -ti:3000)
    if [ -n "$PID" ]; then
        echo "❌ Port 3000 is in use by process $PID"
        echo "🔪 Killing process..."
        kill -9 $PID
        echo "✅ Process killed successfully"
    else
        echo "✅ Port 3000 is free"
    fi
fi

# For Windows (if running in Git Bash)
if command -v netstat &> /dev/null; then
    PID=$(netstat -ano | findstr :3000 | awk '{print $5}' | head -1)
    if [ -n "$PID" ]; then
        echo "❌ Port 3000 is in use by process $PID"
        echo "🔪 Killing process..."
        taskkill //PID $PID //F
        echo "✅ Process killed successfully"
    fi
fi

echo ""
echo "Ready to start server!"
