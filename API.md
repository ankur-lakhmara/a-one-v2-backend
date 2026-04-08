# API Documentation

## Base URL
```
http://localhost:3000
```

## Authentication

All admin endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

Obtain tokens via POST `/auth/login`.

---

## Endpoints

### Authentication

#### POST /auth/login
Login with admin credentials to get JWT token.

**Request:**
```json
{
  "email": "admin@example.com",
  "password": "AdminPassword123"
}
```

**Response (200):**
```json
{
  "status": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "admin@example.com",
      "role": "admin"
    }
  }
}
```

**Error (401):**
```json
{
  "status": "error",
  "message": "Invalid credentials"
}
```

---

### Feedback

#### POST /feedback
Submit feedback (public, rate limited: 10/hour/IP).

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "rating": 5,
  "comment": "Great service and food!"
}
```

**Response (201):**
```json
{
  "status": "success",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "rating": 5,
    "comment": "Great service and food!",
    "approved": false,
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  }
}
```

**Error (429):**
```json
{
  "status": "error",
  "message": "Too many feedback submissions, please try again later"
}
```

#### GET /admin/feedback
Get all feedback (admin only).

**Query Parameters:**
- `limit` (default: 50, max: 100) - Results per page
- `offset` (default: 0) - Pagination offset

**Request:**
```
GET /admin/feedback?limit=20&offset=0
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "status": "success",
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "John Doe",
      "email": "john@example.com",
      "rating": 5,
      "comment": "Great service and food!",
      "approved": false,
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

#### PATCH /admin/feedback/:id/approve
Approve or reject feedback (admin only).

**Request:**
```json
{
  "approved": true
}
```

**Response (200):**
```json
{
  "status": "success",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "rating": 5,
    "comment": "Great service and food!",
    "approved": true,
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:35:00Z"
  }
}
```

#### DELETE /admin/feedback/:id
Delete feedback (admin only).

**Request:**
```
DELETE /admin/feedback/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "status": "success",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "rating": 5,
    "comment": "Great service and food!",
    "approved": true,
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:35:00Z"
  }
}
```

---

### Blogs

#### POST /admin/blog
Create a blog post (admin only). Slug is auto-generated from title.

**Request:**
```json
{
  "title": "Summer Menu Launch",
  "content": "# Our New Summer Menu\n\nWe're excited to announce...",
  "meta_title": "New Summer Menu 2024",
  "meta_description": "Check out our delicious new summer menu items"
}
```

**Response (201):**
```json
{
  "status": "success",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Summer Menu Launch",
    "slug": "summer-menu-launch",
    "content": "# Our New Summer Menu\n\nWe're excited to announce...",
    "meta_title": "New Summer Menu 2024",
    "meta_description": "Check out our delicious new summer menu items",
    "status": "DRAFT",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  }
}
```

#### GET /blogs
Get all published blogs (public).

**Query Parameters:**
- `limit` (default: 10, max: 100)
- `offset` (default: 0)

**Response (200):**
```json
{
  "status": "success",
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Summer Menu Launch",
      "slug": "summer-menu-launch",
      "content": "# Our New Summer Menu\n\nWe're excited to announce...",
      "meta_title": "New Summer Menu 2024",
      "meta_description": "Check out our delicious new summer menu items",
      "status": "PUBLISHED",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:35:00Z"
    }
  ]
}
```

#### GET /admin/blogs
Get all blogs including drafts (admin only).

**Request:**
```
GET /admin/blogs?limit=50&offset=0
Authorization: Bearer <token>
```

**Response:** Same structure as GET /blogs

#### GET /blogs/:slug
Get a single published blog by slug (public).

**Request:**
```
GET /blogs/summer-menu-launch
```

**Response (200):**
```json
{
  "status": "success",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Summer Menu Launch",
    "slug": "summer-menu-launch",
    "content": "# Our New Summer Menu\n\nWe're excited to announce...",
    "meta_title": "New Summer Menu 2024",
    "meta_description": "Check out our delicious new summer menu items",
    "status": "PUBLISHED",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:35:00Z"
  }
}
```

**Error (404):**
```json
{
  "status": "error",
  "message": "Blog not found"
}
```

#### PATCH /admin/blogs/:id
Update a blog (admin only).

**Request:**
```json
{
  "title": "Updated Title",
  "status": "PUBLISHED",
  "content": "Updated content..."
}
```

**Response (200):** Updated blog object

#### DELETE /admin/blogs/:id
Delete a blog (admin only).

**Response (200):** Deleted blog object

---

### Settings

#### GET /settings
Get all settings (public).

**Response (200):**
```json
{
  "status": "success",
  "data": {
    "restaurant.name": {
      "value": "A-One Restaurant"
    },
    "restaurant.contact": {
      "phone": "+1-555-555-5555",
      "email": "info@example.com"
    },
    "restaurant.logo_url": {
      "url": "https://example.com/logo.png"
    }
  }
}
```

#### PATCH /admin/settings
Update settings (admin only).

**Request:**
```json
{
  "settings": {
    "restaurant.name": {
      "value": "A-One Fine Dining"
    },
    "restaurant.contact": {
      "phone": "+1-555-555-5555",
      "email": "hello@aone.com"
    }
  }
}
```

**Response (200):**
```json
{
  "status": "success",
  "data": [
    {
      "key": "restaurant.name",
      "value": {
        "value": "A-One Fine Dining"
      },
      "updated_at": "2024-01-15T10:40:00Z"
    },
    {
      "key": "restaurant.contact",
      "value": {
        "phone": "+1-555-555-5555",
        "email": "hello@aone.com"
      },
      "updated_at": "2024-01-15T10:40:00Z"
    }
  ]
}
```

---

## Error Responses

### 400 - Validation Error
```json
{
  "status": "error",
  "message": "Validation failed",
  "errors": [
    {
      "path": "email",
      "message": "Invalid email format"
    },
    {
      "path": "password",
      "message": "Password must be at least 6 characters"
    }
  ]
}
```

### 401 - Unauthorized
```json
{
  "status": "error",
  "message": "Authorization token required"
}
```

### 404 - Not Found
```json
{
  "status": "error",
  "message": "Blog not found"
}
```

### 409 - Conflict
```json
{
  "status": "error",
  "message": "Resource already exists"
}
```

### 500 - Server Error
```json
{
  "status": "error",
  "message": "Internal server error"
}
```

---

## HTTP Status Codes

- **200** - OK (successful GET, PATCH, DELETE)
- **201** - Created (successful POST)
- **400** - Bad Request (validation errors)
- **401** - Unauthorized (missing/invalid token)
- **404** - Not Found (resource doesn't exist)
- **409** - Conflict (duplicate entry)
- **429** - Too Many Requests (rate limited)
- **500** - Internal Server Error

---

## Rate Limiting

**Feedback Submission:**
- Limit: 10 requests per hour per IP
- Returns: 429 Too Many Requests when exceeded
- Header: `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`

---

## Pagination

List endpoints support pagination:

```
GET /endpoint?limit=20&offset=0
```

- `limit`: Results per page (default varies, max 100)
- `offset`: Number of results to skip (default 0)

---

## Timestamps

All timestamps are ISO 8601 format in UTC:
```
2024-01-15T10:30:00Z
```

---

## Field Validations

### Feedback
- `name`: Optional string
- `email`: Valid email format (optional)
- `rating`: Integer 1-5
- `comment`: Non-empty string

### Blog
- `title`: 3+ characters, required
- `content`: 10+ characters, required
- `meta_title`: Optional string
- `meta_description`: Optional string
- `status`: "DRAFT" or "PUBLISHED"

### Settings
- Any JSON-serializable value allowed

---

## Example cURL Commands

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "AdminPassword123"
  }'
```

### Submit Feedback
```bash
curl -X POST http://localhost:3000/feedback \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "rating": 5,
    "comment": "Great service!"
  }'
```

### Create Blog
```bash
curl -X POST http://localhost:3000/admin/blog \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGc..." \
  -d '{
    "title": "Summer Menu",
    "content": "New items available...",
    "meta_title": "Summer Menu 2024"
  }'
```

### Get Published Blogs
```bash
curl http://localhost:3000/blogs
```

### Get Settings
```bash
curl http://localhost:3000/settings
```

---

## Changelog

### v1.0.0
- Initial release
- Authentication with JWT
- Feedback system with rate limiting
- Blog management with slug generation
- Settings management
- Comprehensive error handling
- Request validation with Zod

