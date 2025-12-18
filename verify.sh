#!/bin/bash

# Verification script for Battlefield 6 PS5 Price Checker

echo "================================================"
echo "Battlefield 6 PS5 Price Checker - Verification"
echo "================================================"
echo ""

# Check if backend is running
echo "1. Checking Backend API..."
HEALTH=$(curl -s http://localhost:3000/api/health)
if [ $? -eq 0 ]; then
    echo "   ✅ Backend API is running"
    echo "   Response: $HEALTH"
else
    echo "   ❌ Backend API is not responding"
fi
echo ""

# Check current prices endpoint
echo "2. Checking Prices Endpoint..."
PRICES=$(curl -s http://localhost:3000/api/prices/current)
if [ $? -eq 0 ]; then
    echo "   ✅ Prices endpoint is accessible"
    echo "   Response (first 200 chars): ${PRICES:0:200}..."
else
    echo "   ❌ Prices endpoint is not responding"
fi
echo ""

# Check retailers endpoint
echo "3. Checking Retailers Endpoint..."
RETAILERS=$(curl -s http://localhost:3000/api/retailers)
if [ $? -eq 0 ]; then
    echo "   ✅ Retailers endpoint is accessible"
    echo "   Response (first 200 chars): ${RETAILERS:0:200}..."
else
    echo "   ❌ Retailers endpoint is not responding"
fi
echo ""

# Check if frontend is running
echo "4. Checking Frontend..."
FRONTEND=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:5173/)
if [ "$FRONTEND" = "200" ]; then
    echo "   ✅ Frontend is running at http://localhost:5173"
else
    echo "   ⚠️  Frontend may not be running (HTTP $FRONTEND)"
fi
echo ""

# Check database
echo "5. Checking Database..."
if [ -f "backend/data/prices.db" ]; then
    echo "   ✅ Database file exists"
    DB_SIZE=$(du -h backend/data/prices.db | cut -f1)
    echo "   Database size: $DB_SIZE"
else
    echo "   ❌ Database file not found"
fi
echo ""

echo "================================================"
echo "Verification Complete!"
echo "================================================"
echo ""
echo "To test the application:"
echo "1. Open browser to: http://localhost:5173"
echo "2. Trigger manual scrape: curl -X POST http://localhost:3000/api/prices/scrape"
echo "3. Refresh the frontend to see prices"
echo ""
