@echo off
cd /d "%~dp0"
echo Starting Auth Server...
npx dotenv -e .env tsx src/index.ts
