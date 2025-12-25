# Permit Portal Backend

NestJS backend for the Permit Request Service Portal.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up PostgreSQL database and configure environment variables:
```bash
# Create .env file
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=permit_portal
PORT=3001
FRONTEND_URL=http://localhost:3000
```

3. Run the application:
```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

## API Endpoints

- `GET /api/permits` - Get all permit applications
- `POST /api/permits` - Create a new permit application
- `GET /api/permits/:id` - Get a specific permit application

