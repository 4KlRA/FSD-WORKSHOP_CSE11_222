# HRMS — Human Resource Management System

A MERN-stack HRMS starter for the FSD workshop assignment.

## Included
- JWT authentication and bcrypt password hashing
- Role-based access: `admin`, `manager`, `employee`
- Employee CRUD
- Department CRUD
- Attendance check-in/check-out and history
- Leave application and manager/admin approval
- Payroll records and dashboard summary endpoints
- React frontend with protected routes and role-aware navigation

## Requirements
- Node.js 20+
- MongoDB local instance or MongoDB Atlas connection string
- npm

## 1. Backend setup
```powershell
cd backend
Copy-Item .env.example .env
npm install
npm run dev
```
Set `MONGO_URI` and `JWT_SECRET` in `backend/.env`.

Create the first admin account using the registration endpoint, then update its role to `admin` in MongoDB, or use the optional seed command:
```powershell
npm run seed:admin
```
Set `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `.env` before running the seed.

Backend runs at `http://localhost:5000`.

## 2. Frontend setup
Open another terminal:
```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

## Demo workflow
1. Seed an admin account.
2. Log in as admin.
3. Create departments and employee accounts.
4. Log in as an employee to mark attendance and apply for leave.
5. Log in as a manager/admin to review leave requests.

## Important
- This is a development starter, not a production deployment.
- Add HTTPS, rate limiting, audit logs, stronger password policy, email-based password reset, and production secret management before deployment.
- Payroll amounts are stored as records; validate local tax/payroll rules before using real payroll data.
