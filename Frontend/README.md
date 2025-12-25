# Permit Portal Frontend

Nuxt 4 frontend for the Permit Request Service Portal with Saudi National Design System.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
# Create .env file
API_BASE_URL=http://localhost:3001
```

3. Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Pages

- `/` - Home page listing all permit applications
- `/apply` - Form to submit a new permit application

## Features

- RTL (Right-to-Left) support for Arabic
- Responsive design
- Saudi National Design System colors
- Tailwind CSS styling
- API gateway pattern (all requests go through Nuxt server routes)

