@echo off
REM Ambiance Maker - Quick Start Script for Windows
REM This script sets up the project and starts the development server

echo.
echo ========================================
echo Ambiance Maker Website Setup
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download it from: https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js version:
node --version

echo npm version:
npm --version
echo.

REM Install dependencies
echo Installing dependencies...
call npm install

if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo Dependencies installed successfully!
echo.
echo Starting development server...
echo Opening http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.

REM Start development server
call npm run dev
pause
