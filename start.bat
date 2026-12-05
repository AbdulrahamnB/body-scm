@echo off
REM Double-click this file to open the project.
REM It starts a tiny local server (needed to load the 3D model), then opens the browser.
REM Close this black window to stop the server.
cd /d "%~dp0"
start "" http://localhost:8000
python serve.py 8000
