#!/bin/bash

# Battlefield 6 Price Checker - Server Stop Script
# This script stops both backend and frontend servers

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PID_FILE="$SCRIPT_DIR/.server-pids"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Battlefield 6 Price Checker - Shutdown${NC}"
echo -e "${BLUE}========================================${NC}\n"

# Kill by PIDs if file exists
if [ -f "$PID_FILE" ]; then
    echo -e "${YELLOW}Killing servers by saved PIDs...${NC}"
    while read -r pid; do
        if kill -0 "$pid" 2>/dev/null; then
            kill "$pid" 2>/dev/null && echo -e "${GREEN}✓ Killed process $pid${NC}" || echo -e "${YELLOW}⚠ Could not kill process $pid${NC}"
        fi
    done < "$PID_FILE"
    rm "$PID_FILE"
fi

# Kill by ports as backup
if lsof -i :3000 > /dev/null 2>&1; then
    echo -e "${YELLOW}Killing backend on port 3000...${NC}"
    lsof -ti :3000 | xargs kill -9 2>/dev/null || true
    echo -e "${GREEN}✓ Backend stopped${NC}"
fi

if lsof -i :5173 > /dev/null 2>&1; then
    echo -e "${YELLOW}Killing frontend on port 5173...${NC}"
    lsof -ti :5173 | xargs kill -9 2>/dev/null || true
    echo -e "${GREEN}✓ Frontend stopped${NC}"
fi

# Kill any remaining node/vite processes
pkill -f "node src/server.js" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true

echo -e "\n${GREEN}✓ All servers stopped${NC}\n"
