# AI Data Agent

## Project Overview
AI Data Agent is a platform where users can **upload an Excel file** and ask **business questions** in natural language. The system analyzes the data and provides answers in **tables or charts**.  

This project demonstrates:
- Uploading and reading Excel files
- Answering user queries with Python backend
- Displaying results in React frontend

---

## Tech Stack
- Frontend: **React.js**  
- Backend: **Python + FastAPI**  
- Database: **SQLite**  
- Libraries: **pandas, openpyxl, uvicorn, chart.js**

---

## Features
- Upload Excel files (`.xlsx`)  
- Ask queries like:
  - “Average salary by city”  
  - “List employees older than 30”  
- Handles missing or dirty data  
- Displays results in **tables** and **charts**  
- Shows error messages for invalid queries  

---

## How to Run Locally

### Backend
1. Install dependencies:  
```bash
pip install pandas openpyxl fastapi uvicorn sqlalchemy
