@echo off
REM Runs today's Hoppleberry Hill story with Claude Code (for Windows Task Scheduler). See MASTER-PROMPT.md.
REM Needs: Claude Code signed in (claude on PATH), Git, Node 22, Python 3, ffmpeg + ffprobe on PATH,
REM and the permissions you chose for this project in Claude Code (see MASTER-PROMPT.md, "Permissions").
cd /d "%~dp0"
if not exist logs mkdir logs
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set TODAY=%%i
git pull
claude -p "/daily-story" --max-turns 400 --output-format json > "logs\daily-story-%TODAY%.json" 2>&1
echo Finished. Videos and captions: tech-shorts\out\daily\%TODAY%\   Log: logs\daily-story-%TODAY%.json
