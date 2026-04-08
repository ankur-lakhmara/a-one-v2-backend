# Quick Start Guide

Get the A-One v2 Backend running in 5 minutes.

## Prerequisites

- Node.js 18+
- PostgreSQL 12+
- npm or yarn

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Database

### Create Database
```bash
createdb aone_v2
```

### Run Migrations
```bash
psql -U postgres -d aone_v2 -f src/dbschema.txt
```

If you're on Windows PowerShell:
```powershell
psql -U postgres -d aone_v2 -F "src/dbschema.txt"
```

Or use pgAdmin to run the SQL file.

## Step 3: Configure Environment

The `.env` file is already created with defaults. Update if needed:

```bash
# Edit .env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=aone_v2
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

## Step 4: Create Admin User

```bash
npm run seed
```

This will create an admin user with:
- Email: `admin@example.com`
- Password: `AdminPassword123`

**Important**: Change this password after first login!

## Step 5: Start the Server

### Development (with hot reload)
```bash
npm run dev
```

### Production
```bash
npm start
```

Server will start on `http://localhost:3000`

## Verify Installation

Test the health endpoint:

```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## First Login

Get a JWT token:

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "AdminPassword123"
  }'
```

Use the returned token for admin endpoints:

```bash
curl -H "Authorization: Bearer <token>" \
  http://localhost:3000/admin/blogs
```

## Common Issues

### Error: Database "aone_v2" does not exist

**Solution**: Run the database creation command:
```bash
createdb aone_v2
```

### Error: relation "users" does not exist

**Solution**: Run migrations:
```bash
psql -U postgres -d aone_v2 -f src/dbschema.txt
```

### Error: Connect ECONNREFUSED

**Solution**: Check PostgreSQL is running:

**Linux/Mac**:
```bash
brew services start postgresql
# or
pg_ctl -D /usr/local/var/postgres start
```

**Windows**: Start PostgreSQL service from Services app

### Error: JWT_SECRET is required

**Solution**: Add JWT_SECRET to .env:
```
JWT_SECRET=your-secret-key-minimum-20-chars
```

### Port 3000 already in use

**Solution**: Change PORT in .env:
```
PORT=3001
```

## Next Steps

1. Read `API.md` for complete API documentation
2. Read `README.md` for detailed setup and deployment
3. Check `src/` folder for code structure
4. Customize database with your settings
5. Set up CORS for your frontend

## Development Server Features

- Auto-reload on file changes (nodemon)
- Request logging with Morgan
- Detailed error messages
- Database connection pooling

## Stop the Server

Press `Ctrl+C` in the terminal.

---

For more help, see README.md and API.md

