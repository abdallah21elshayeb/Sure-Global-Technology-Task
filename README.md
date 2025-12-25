# Permit Request Service Portal

A full-stack application for managing permit applications with Nuxt 4 frontend and NestJS backend.

## 🏗️ Architecture

```
Nuxt UI (client)
     |
     | useFetch / useAsyncData
     v
Nuxt Server Routes (API gateway)
     |
     v
Backend (NestJS)
     |
     v
PostgreSQL
```

## 📋 Features

- ✅ Submit permit applications
- ✅ View all submitted applications
- ✅ Visual status indicators (Pending, Approved, Rejected)
- ✅ RTL (Right-to-Left) support for Arabic
- ✅ Responsive design using Saudi National Design System
- ✅ Tailwind CSS styling
- ✅ API gateway pattern (all requests through Nuxt server routes)

## 🛠️ Tech Stack

- **Frontend**: Nuxt 4 + Tailwind CSS
- **Backend**: NestJS
- **Database**: PostgreSQL
- **Design**: Saudi National Design System (RTL + responsive)

## 📁 Project Structure

```
.
├── Frontend/          # Nuxt 4 application
│   ├── pages/         # Vue pages
│   ├── server/      # Nuxt server routes (API gateway)
│   ├── components/  # Vue components
│   └── assets/      # CSS and static assets
│   └── composables/ # Composable for permit operations
│   
└── Backend/          # NestJS application
    └── src/
        ├── permits/  # Permit module
        └── app.module.ts
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### 1. Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE permit_portal;
```

### 2. Backend Setup

```bash
cd Backend
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your database credentials
# Then start the backend
npm run start:dev
```

The backend will run on `http://localhost:3001`

### 3. Frontend Setup

```bash
cd Frontend
npm install

# Copy environment file
cp .env.example .env

# Start the frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📝 Data Model

### Permit Application

| Field | Type | Required | Default |
|-------|------|----------|---------|
| applicant_name | text | yes | — |
| applicant_email | email | yes | — |
| permit_type | text | yes | — |
| application_status | enum(Pending, Approved, Rejected) | yes | Pending |
| submitted_at | datetime | auto | current time |

## 🌐 API Endpoints

All API requests go through Nuxt server routes:

- `GET /api/permits` - Get all permit applications
- `POST /api/permits` - Create a new permit application

Backend endpoints (accessed via Nuxt server routes):

- `GET /api/permits` - Get all applications
- `POST /api/permits` - Create application
- `GET /api/permits/:id` - Get specific application

## 📄 Pages

1. **Home Page (`/`)** - Lists all permit applications with status badges
2. **Apply Page (`/apply`)** - Form to submit new permit applications

## 🎨 Design System

The application uses the Saudi National Design System with:
- RTL (Right-to-Left) layout support
- Responsive design
- Color-coded status badges:
  - 🟡 Pending (قيد المراجعة)
  - 🟢 Approved (مُوافق عليه)
  - 🔴 Rejected (مرفوض)

## 🔒 Security

- All API requests are routed through Nuxt server routes
- Backend URL is hidden from the client
- Input validation on both frontend and backend
- CORS configured for frontend domain

## 📦 Development

### Backend
```bash
cd Backend
npm run start:dev    # Development with hot reload
npm run build        # Build for production
npm run start:prod   # Run production build
```

### Frontend
```bash
cd Frontend
npm run dev          # Development server
npm run build        # Build for production
npm run preview      # Preview production build
```

## 📚 Documentation

- [Nuxt 4 Documentation](https://nuxt.com/docs)
- [NestJS Documentation](https://docs.nestjs.com)
- [Saudi National Design System](https://oss.dga.gov.sa/en/products/dga-ac319-national-design-system)

## 📄 License

MIT

