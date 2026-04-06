# CivicPulse — Frontend (Angular 19)

Smart City Grievance & Feedback Management Portal

---

## Prerequisites

| Tool | Version |
|---|---|
| Node.js | >= 18.x |
| npm | >= 9.x |
| Angular CLI | 19.x |

Install Angular CLI globally:
```bash
npm install -g @angular/cli@19
```

---

## Project Setup

### 1. Create the Angular project
```bash
ng new civicpulse-frontend --routing --style=css
cd civicpulse-frontend
```

### 2. Install dependencies
```bash
npm install @angular/material @angular/cdk
npm install exifr
ng add @angular/material
```

### 3. Copy all generated files
Paste each file from this project into the matching path inside `src/`.

### 4. Start the backend first
Make sure your Spring Boot backend is running on `http://localhost:8080`

### 5. Run the Angular dev server
```bash
npm start
```
This runs `ng serve --proxy-config proxy.conf.json`
All `/api` requests are automatically forwarded to `http://localhost:8080`

Open browser at: **http://localhost:4200**

---

## Folder Structure

```
src/
├── app/
│   ├── app.module.ts               ← Root module
│   ├── app-routing.module.ts       ← Lazy-loaded routes
│   ├── app.component.ts/html       ← Root component
│   │
│   ├── core/
│   │   ├── services/               ← All HTTP services
│   │   ├── guards/                 ← Auth + Role guards
│   │   └── interceptors/           ← JWT interceptor
│   │
│   ├── models/                     ← TypeScript interfaces
│   │
│   ├── features/
│   │   ├── auth/                   ← Login, Register, OTP, ForgotPwd
│   │   ├── citizen/                ← Dashboard, Submit, Complaints, Feedback
│   │   ├── admin/                  ← Dashboard, Grievances, Officers, Analytics
│   │   └── officer/                ← Dashboard, Assigned, UpdateStatus, Performance
│   │
│   └── environments/               ← API URL config
```

---

## Role-based Routing

| Role | Default Route | Access |
|---|---|---|
| CITIZEN | `/citizen/dashboard` | Citizen pages only |
| ADMIN | `/admin/dashboard` | Admin pages only |
| OFFICER | `/officer/dashboard` | Officer pages only |

Guards automatically redirect wrong-role users to their own dashboard.

---

## Key Features

- **JWT Authentication** — token stored in localStorage, attached to every request
- **Role Guards** — RoleGuard blocks access to wrong-role routes
- **Smart Assignment** — calls backend engine for zone+load-balanced officer recommendation
- **Geo-tag Verification** — uses `exifr` library to extract GPS EXIF data before complaint submit
- **Lazy Loading** — each feature module loads only when its route is visited
- **OTP Flow** — register → OTP verify → activate (5min countdown timer, resend)
- **Forgot Password** — email reset link flow

---

## Environment Config

Edit `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: '/api'    // proxied to http://localhost:8080 via proxy.conf.json
};
```

For production, edit `environment.prod.ts` with your real backend URL.

---

## Build for Production

```bash
npm run build:prod
```
Output goes to `dist/civicpulse-frontend/`
Deploy this folder to Nginx, Apache, or any static host.

---

## Backend API Expected

Spring Boot running at `http://localhost:8080` with these endpoints:

```
POST   /api/auth/login
POST   /api/auth/register
POST   /api/auth/verify-otp
POST   /api/auth/resend-otp
POST   /api/auth/forgot-password
POST   /api/auth/reset-password

GET    /api/grievances/mine
POST   /api/grievances/submit
GET    /api/grievances/all
GET    /api/grievances/assigned
GET    /api/grievances/:id
PUT    /api/grievances/status

POST   /api/admin/assignment/assign
POST   /api/admin/assignment/auto-assign-all
GET    /api/admin/assignment/eligible/:id
GET    /api/admin/assignment/officer-loads
GET    /api/admin/officers
POST   /api/admin/officers
GET    /api/admin/departments
GET    /api/admin/dashboard-stats

POST   /api/feedback/submit
GET    /api/feedback/pending
GET    /api/feedback/mine

GET    /api/reports/admin
GET    /api/reports/officer
GET    /api/reports/admin/download
GET    /api/reports/officer/download

GET    /api/notifications
PATCH  /api/notifications/:id/read
PATCH  /api/notifications/read-all
```

---

*CivicPulse — Built with Angular 19 + Spring Boot + MySQL*



# 1. Create Angular project
ng new civicpulse-frontend --routing --style=css
cd civicpulse-frontend

# 2. Install dependencies
npm install @angular/material @angular/cdk exifr

# 3. Paste all files into their paths

# 4. Start Spring Boot backend on port 8080

# 5. Run frontend
npm start

# Open: http://localhost:4200