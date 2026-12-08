# Full-Stack Application (React + Flask + MySQL) with Docker Compose

## Overview
A three-tier containerized web application orchestrated with Docker Compose:
- **Frontend:** React (port 3000)
- **Backend:** Python Flask REST API (port 5000)
- **Database:** MySQL 8.0 with persistent Docker volume (mysql_data)

## Run Locally
1. Start services: `docker compose up --build -d`
2. Open `http://localhost:3000` in your browser.
3. Stop services: `docker compose down`
