# A-One v2 Backend API

Production-quality Node.js/Express backend API for restaurant management system with admin authentication, feedback collection, blog management, and settings.

## Features

- **Authentication**: JWT-based login system for admin users
- **Feedback System**: Public feedback submission with admin approval workflow
- **Blog Management**: Create, read, update, delete blog posts with publishing workflow
- **Settings Management**: Key-value configuration system for restaurant info
- **Security**: 
  - Password hashing with bcrypt
  - Rate limiting on feedback API
  - JWT token validation on protected routes
- **Validation**: Zod schemas for request validation
- **Error Handling**: Centralized error middleware with detailed logging
- **Database**: PostgreSQL with connection pooling

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express 4.x
- **Database**: PostgreSQL 12+
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: Zod
- **Password Hashing**: bcrypt
- **Rate Limiting**: express-rate-limit
- **CLI Logging**: Morgan

## Project Structure

```
src/
├── controllers/        # Request handlers
├── services/          # Business logic
├── repositories/      # Data access layer
├── middleware/        # Express middleware
├── routes/            # API route definitions
├── utils/             # Utility functions
├── app.js             # Express app setup
└── server.js          # Server entry point

scripts/
└── seedAdmin.js       # Admin user seeding script
```

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL 12+
- Git

## Installation

### 1. Clone & Setup

```bash
git clone <repository-url>
cd a-one-v2-backend
npm install
```

### 2. Database Setup

```bash
# Create database
createdb aone_v2

# Run migrations
psql -U postgres -d aone_v2 -f src/dbschema.txt
```

### 3. Environment Variables

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

Key variables:
```
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=aone_v2
JWT_SECRET=your-secret-key-here
```

### 4. Create Admin User

```bash
npm run seed
```

Follow the prompts to create the first admin user.

## Running the Server

### Development (with hot reload)

```bash
npm run dev
```

### Production

```bash
npm start
```

Server will start on `http://localhost:3000`

## API Endpoints

### Authentication

```
POST /auth/login
- Body: { email: string, password: string }
- Response: { token: string, user: { id, email, role } }
```

### Feedback (Public)

```
POST /feedback
- Rate Limited: 10 per hour per IP
- Body: { name?: string, email?: string, rating: 1-5, comment: string }
- Response: Created feedback object

GET /admin/feedback
- Auth Required
- Query: ?limit=50&offset=0
- Response: Array of feedbacks

PATCH /admin/feedback/:id/approve
- Auth Required
- Body: { approved: boolean }
- Response: Updated feedback

DELETE /admin/feedback/:id
- Auth Required
- Response: Deleted feedback
```

### Blogs (Public Read, Admin Write)

```
GET /blogs
- Query: ?limit=10&offset=0
- Response: Array of published blogs

GET /blogs/:slug
- Response: Single blog by slug (published only)

POST /admin/blog
- Auth Required
- Body: { title: string, content: string, meta_title?: string, meta_description?: string }
- Response: Created blog

GET /admin/blogs
- Auth Required
- Query: ?limit=50&offset=0
- Response: All blogs (all statuses)

PATCH /admin/blogs/:id
- Auth Required
- Body: { title?: string, content?: string, status?: "DRAFT"|"PUBLISHED", meta_title?: string, meta_description?: string }
- Response: Updated blog

DELETE /admin/blogs/:id
- Auth Required
- Response: Deleted blog
```

### Settings (Public Read, Admin Write)

```
GET /settings
- Response: { key: value, ... }

PATCH /admin/settings
- Auth Required
- Body: { settings: { key: value, ... } }
- Response: Updated settings array
```

## Request/Response Format

All responses follow this format:

**Success:**
```json
{
  "status": "success",
  "data": { ... }
}
```

**Error:**
```json
{
  "status": "error",
  "message": "Error description",
  "errors": [ { "path": "field", "message": "..." } ]
}
```

## Authentication

Protected routes require Bearer token in header:

```
Authorization: Bearer <jwt-token>
```

Token obtained from `/auth/login` endpoint. Default expiry: 24 hours.

## Error Handling

The API includes comprehensive error handling:

- **400**: Validation errors (Zod schema failures)
- **401**: Authentication errors (missing/invalid token)
- **404**: Resource not found
- **409**: Conflict (duplicate slug, email, etc.)
- **500**: Internal server errors

All errors are logged to console with full details.

## Rate Limiting

- Feedback submission: 10 requests per hour per IP
- Other endpoints: No limit (rely on database connection pool)

## Database Schema

### Tables

- **users**: Admin users with email and hashed passwords
- **feedbacks**: Customer feedback with approval workflow
- **blogs**: Blog posts with draft/published status
- **settings**: Key-value configuration store

### Indexes

- `feedbacks.created_at` - For efficient time-sorted queries
- `blogs.created_at` - For blog listing
- `blogs.status` - For filtering published blogs

See `src/dbschema.txt` for full SQL schema.

## Development

### Code Style

- Clean, readable, production-quality code
- Async/await for all async operations
- Comprehensive error handling
- JSDoc comments on functions
- No over-engineering - simple but scalable

### Testing

No test suite included. Recommended: Jest or Vitest

```bash
# Example test endpoints
curl http://localhost:3000/health

# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"AdminPassword123"}'

# Submit feedback
curl -X POST http://localhost:3000/feedback \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","rating":5,"comment":"Great!"}'

# Get published blogs
curl http://localhost:3000/blogs
```

## Deployment

### Environment Variables for Production

```
NODE_ENV=production
JWT_SECRET=<generate-strong-secret>
DB_HOST=<production-db-host>
DB_USER=<db-user>
DB_PASSWORD=<secure-password>
CORS_ORIGIN=<your-frontend-url>
```

### Recommendations

1. Use environment-specific `.env` files
2. Set `NODE_ENV=production`
3. Use a process manager (PM2, systemd)
4. Enable HTTPS/SSL
5. Set up database backups
6. Monitor logs and errors
7. Use strong JWT_SECRET (min 32 characters)

## Troubleshooting

### Database Connection Error

```
Error: connect ECONNREFUSED
```

- Check PostgreSQL is running
- Verify DB_HOST, DB_PORT, DB_USER in `.env`
- Ensure database exists: `psql -l`

### "No such table" Error

```
Error: relation "blogs" does not exist
```

- Run migrations: `psql -U postgres -d aone_v2 -f src/dbschema.txt`

### JWT Secret Not Set

```
Error: JWT_SECRET is required
```

- Set JWT_SECRET in `.env` file (min 20 characters recommended)

### Rate Limit Errors

```
Error: Too many feedback submissions
```

- Rate limit resets after 1 hour
- From different IP to bypass (for testing only)

## Security Considerations

1. **Passwords**: Always hashed with bcrypt (10 rounds)
2. **Tokens**: JWT with 24h expiry, can be customized
3. **SQL Injection**: Prevented via parameterized queries
4. **Input Validation**: Zod schemas validate all inputs
5. **CORS**: Configured for specific origins
6. **Rate Limiting**: Applied to feedback endpoint

## Performance

- Connection pooling for database queries
- Indexed queries on common filters
- Pagination support on list endpoints (limit: max 100)
- Async/await prevents blocking

## Future Enhancements

- Image upload support (for blogs, settings)
- Comment threads on blogs
- Email notifications
- Admin dashboard
- Analytics/metrics
- Multi-language support
- Webhook integrations

## License

MIT

## Support

For issues or questions, contact the development team.

