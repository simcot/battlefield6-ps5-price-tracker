#!/bin/bash

# Battlefield 6 Price Checker - Server Startup Script
# This script starts both backend and frontend servers

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$SCRIPT_DIR/backend"
FRONTEND_DIR="$SCRIPT_DIR/frontend"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Battlefield 6 Price Checker - Startup${NC}"
echo -e "${BLUE}========================================${NC}\n"

# Check if servers are already running
if lsof -i :3000 > /dev/null 2>&1; then
    echo -e "${YELLOW}⚠ Backend already running on port 3000${NC}"
    echo -e "Kill it? (y/n)"
    read -r response
    if [[ "$response" =~ ^[Yy]$ ]]; then
        lsof -ti :3000 | xargs kill -9 2>/dev/null || true
        echo -e "${GREEN}✓ Killed existing backend process${NC}"
        sleep 1
    else
        echo -e "${RED}✗ Cannot start - port 3000 in use${NC}"
        exit 1
    fi
fi

if lsof -i :5173 > /dev/null 2>&1; then
    echo -e "${YELLOW}⚠ Frontend already running on port 5173${NC}"
    echo -e "Kill it? (y/n)"
    read -r response
    if [[ "$response" =~ ^[Yy]$ ]]; then
        lsof -ti :5173 | xargs kill -9 2>/dev/null || true
        echo -e "${GREEN}✓ Killed existing frontend process${NC}"
        sleep 1
    else
        echo -e "${RED}✗ Cannot start - port 5173 in use${NC}"
        exit 1
    fi
fi

# Check if node_modules exist
if [ ! -d "$BACKEND_DIR/node_modules" ]; then
    echo -e "${YELLOW}Installing backend dependencies...${NC}"
    cd "$BACKEND_DIR" && npm install
fi

if [ ! -d "$FRONTEND_DIR/node_modules" ]; then
    echo -e "${YELLOW}Installing frontend dependencies...${NC}"
    cd "$FRONTEND_DIR" && npm install
fi

# Check if database exists
if [ ! -f "$BACKEND_DIR/data/prices.db" ]; then
    echo -e "${YELLOW}Initializing database...${NC}"
    cd "$BACKEND_DIR" && npm run init-db
fi

# Start backend
echo -e "\n${GREEN}Starting backend server...${NC}"
cd "$BACKEND_DIR"
nohup node src/server.js > backend.log 2>&1 &
BACKEND_PID=$!
echo -e "${GREEN}✓ Backend started (PID: $BACKEND_PID)${NC}"

# Wait for backend to be ready
echo -e "${BLUE}Waiting for backend to be ready...${NC}"
for i in {1..10}; do
    if curl -s http://localhost:3000/api/health > /dev/null 2>&1; then
        echo -e "${GREEN}✓ Backend is ready!${NC}"
        break
    fi
    if [ $i -eq 10 ]; then
        echo -e "${RED}✗ Backend failed to start. Check backend/backend.log${NC}"
        exit 1
    fi
    sleep 1
done

# Start frontend
echo -e "\n${GREEN}Starting frontend server...${NC}"
cd "$FRONTEND_DIR"
nohup npm run dev > frontend.log 2>&1 &
FRONTEND_PID=$!
echo -e "${GREEN}✓ Frontend started (PID: $FRONTEND_PID)${NC}"

# Wait for frontend to be ready
echo -e "${BLUE}Waiting for frontend to be ready...${NC}"
for i in {1..10}; do
    if curl -s http://localhost:5173 > /dev/null 2>&1; then
        echo -e "${GREEN}✓ Frontend is ready!${NC}"
        break
    fi
    if [ $i -eq 10 ]; then
        echo -e "${RED}✗ Frontend failed to start. Check frontend/frontend.log${NC}"
        exit 1
    fi
    sleep 1
done

# Display status
echo -e "\n${BLUE}========================================${NC}"
echo -e "${GREEN}✓ All servers started successfully!${NC}"
echo -e "${BLUE}========================================${NC}\n"
echo -e "Backend API:  ${GREEN}http://localhost:3000/api${NC}"
echo -e "Frontend:     ${GREEN}http://localhost:5173${NC}"
echo -e "\nPIDs saved to: $SCRIPT_DIR/.server-pids"
echo -e "\nTo stop servers, run: ${YELLOW}./stop-servers.sh${NC}"
echo -e "To view logs:"
echo -e "  Backend:  ${YELLOW}tail -f backend/backend.log${NC}"
echo -e "  Frontend: ${YELLOW}tail -f frontend/frontend.log${NC}"
echo -e "\n${BLUE}Opening browser...${NC}\n"

# Save PIDs
echo "$BACKEND_PID" > "$SCRIPT_DIR/.server-pids"
echo "$FRONTEND_PID" >> "$SCRIPT_DIR/.server-pids"

# Open browser (macOS)
sleep 2
open http://localhost:5173 2>/dev/null || echo -e "${YELLOW}Open browser manually to: http://localhost:5173${NC}"
