# 📝 Udyam Registration Form (Steps 1 & 2 Clone)

This project is a full-stack replica of the **first two steps** of the [Udyam Registration Portal](https://udyamregistration.gov.in/UdyamRegistration.aspx).  
It includes form validation, OTP verification (mock), and PostgreSQL database storage, all running in Docker.

---

## 📌 Features
- **Responsive UI** built with React (`frontend` service)
- **Backend API** built with Express.js (`backend` service)
- **PostgreSQL database** for storing registrations
- **Dockerized setup** for easy local deployment
- Aadhaar & PAN format validation
- OTP send & verify (mock OTP: `123456`)
- Saves form submissions to `registrations` table

---

## 📂 Project Structure
Assignment/
├── backend/ # Express API
├── frontend/ # React frontend
├── docker-compose.yml # Multi-service setup
└── README.md

---

## 🚀 Getting Started

### **1. Prerequisites**
- [Docker Desktop](https://www.docker.com/products/docker-desktop) installed on your machine.

### **2. Run the application**
From the `Assignment` folder:
```bash
docker-compose up --build

🌐 Access the services
Frontend (React): http://localhost:3000
Backend (Express API): http://localhost:5001
PostgreSQL DB:
Host: localhost
Port: 5432
User: postgres
Password: postgres
Database: udyam

🗄 Database Schema
Table: registrations
CREATE TABLE registrations (
  id SERIAL PRIMARY KEY,
  aadhaar_number VARCHAR(12),
  entrepreneur_name TEXT,
  pan_number VARCHAR(10),
  organisation_type TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

📬 API Endpoints
POST /validate
Validates Aadhaar, PAN, and name.
Example body:
{
  "aadhaar_number": "123412341234",
  "entrepreneur_name": "John Doe",
  "declaration_consent": true,
  "pan_number": "ABCDE1234F"
}
POST /send-otp
Mocks sending OTP (123456).
POST /verify-otp
Verifies OTP (must be 123456).
POST /submit
Stores registration data in the database.

🛠 Useful Commands
Stop containers:
docker-compose down
Stop & remove containers + DB volume:
docker-compose down -v
View DB data:
docker exec -it <db_container_name> psql -U postgres -d udyam
SELECT * FROM registrations;