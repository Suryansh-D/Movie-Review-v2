#!/bin/bash

echo "===================================="
echo "Starting Movie Review Backend..."
echo "===================================="
echo ""

cd backend

echo "Installing dependencies (if needed)..."
npm install

echo ""
echo "Starting server on port 3000..."
echo "Keep this terminal open!"
echo ""

npm start
