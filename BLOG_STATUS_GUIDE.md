# Blog Status & Update/Delete Guide

## Blog Status Workflow

Blogs have two statuses:
- **DRAFT** - Default status when created, not visible to public
- **PUBLISHED** - Visible to public in `/blogs` endpoint

---

## API Endpoints for Blog Management

### 1. CREATE Blog (Always starts as DRAFT)

**Endpoint:** `POST /admin/blog`

**Authentication:** Required (Bearer token)

**Request Body:**
```json
{
  "title": "My First Blog Post",
  "content": "# Heading\n\nThis is the blog content in markdown or HTML",
  "meta_title": "SEO Title for My Blog",
  "meta_description": "SEO description for search engines"
}
```

**Response (201 Created):**
```json
{
  "status": "success",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "My First Blog Post",
    "slug": "my-first-blog-post",
    "content": "# Heading\n\nThis is the blog content in markdown or HTML",
    "meta_title": "SEO Title for My Blog",
    "meta_description": "SEO description for search engines",
    "status": "DRAFT",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  }
}
```

---

### 2. UPDATE Blog (Change content, title, or STATUS)

**Endpoint:** `PATCH /admin/blogs/:id`

**Authentication:** Required (Bearer token)

**Route Parameter:**
- `id` - Blog ID (from create response)

**Request Body (any combination):**
```json
{
  "title": "Updated Blog Title",
  "content": "Updated content here...",
  "status": "PUBLISHED",
  "meta_title": "Updated SEO Title",
  "meta_description": "Updated description"
}
```

**Examples:**

#### Example 1: Publish a Draft Blog
```bash
curl -X PATCH http://localhost:3000/admin/blogs/550e8400-e29b-41d4-a716-446655440000 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "PUBLISHED"
  }'
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "My First Blog Post",
    "slug": "my-first-blog-post",
    "content": "# Heading\n\nThis is the blog content",
    "meta_title": "SEO Title",
    "meta_description": "SEO description",
    "status": "PUBLISHED",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:35:00Z"
  }
}
```

#### Example 2: Update Title & Content
```bash
curl -X PATCH http://localhost:3000/admin/blogs/550e8400-e29b-41d4-a716-446655440000 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Amazing Blog Title",
    "content": "Completely updated content..."
  }'
```

**Note:** When title changes, slug is automatically regenerated!

#### Example 3: Unpublish a Blog (Back to Draft)
```bash
curl -X PATCH http://localhost:3000/admin/blogs/550e8400-e29b-41d4-a716-446655440000 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "DRAFT"
  }'
```

---

### 3. DELETE Blog

**Endpoint:** `DELETE /admin/blogs/:id`

**Authentication:** Required (Bearer token)

**Route Parameter:**
- `id` - Blog ID

**Request:**
```bash
curl -X DELETE http://localhost:3000/admin/blogs/550e8400-e29b-41d4-a716-446655440000 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "My First Blog Post",
    "slug": "my-first-blog-post",
    "content": "# Heading\n\nThis is the blog content",
    "meta_title": "SEO Title",
    "meta_description": "SEO description",
    "status": "PUBLISHED",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:35:00Z"
  }
}
```

---

## Status Usage in Different Endpoints

### Admin Endpoints (All blogs, any status)

#### GET /admin/blogs - See ALL blogs (Draft + Published)
```bash
curl http://localhost:3000/admin/blogs \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Returns:
- ✅ DRAFT blogs
- ✅ PUBLISHED blogs

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "id": "...",
      "title": "Draft Post",
      "status": "DRAFT",
      "..."
    },
    {
      "id": "...",
      "title": "Published Post",
      "status": "PUBLISHED",
      "..."
    }
  ]
}
```

---

### Public Endpoints (Only PUBLISHED blogs)

#### GET /blogs - See ONLY published blogs
```bash
curl http://localhost:3000/blogs
```

Returns:
- ✅ PUBLISHED blogs only
- ❌ DRAFT blogs hidden

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "id": "...",
      "title": "Published Post",
      "status": "PUBLISHED",
      "..."
    }
  ]
}
```

#### GET /blogs/:slug - Get ONLY published blog by slug
```bash
curl http://localhost:3000/blogs/published-post-slug
```

**Success (200):** Returns blog if status is PUBLISHED

**Error (404):** Returns "Blog not found" if:
- Blog doesn't exist
- Blog exists but status is DRAFT

---

## Complete Workflow Example

### Step 1: Create a Blog (Admin)
```bash
# Returns blog with status: "DRAFT"
curl -X POST http://localhost:3000/admin/blog \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Summer Menu 2024",
    "content": "# Our New Summer Menu\n\nCheck out...",
    "meta_title": "Summer Menu",
    "meta_description": "New summer menu items"
  }'

# Response: { "id": "abc123", "status": "DRAFT", ... }
```

### Step 2: View in Admin Dashboard (Admin)
```bash
# Admin can see the DRAFT blog
curl http://localhost:3000/admin/blogs \
  -H "Authorization: Bearer TOKEN"

# Returns DRAFT blog in list
```

### Step 3: Blog is NOT Visible to Public Yet
```bash
# Public cannot see the DRAFT blog
curl http://localhost:3000/blogs

# Returns empty or without the draft blog
```

### Step 4: Publish the Blog (Admin)
```bash
curl -X PATCH http://localhost:3000/admin/blogs/abc123 \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "status": "PUBLISHED" }'

# Response: { "id": "abc123", "status": "PUBLISHED", ... }
```

### Step 5: Now Blog is Visible to Public
```bash
# Public can see the PUBLISHED blog
curl http://localhost:3000/blogs

# Returns blog with status: "PUBLISHED"
```

### Step 6: Public Can Access by Slug
```bash
# Public can access by slug
curl http://localhost:3000/blogs/summer-menu-2024

# Returns full blog
```

### Step 7: Unpublish if Needed (Admin)
```bash
curl -X PATCH http://localhost:3000/admin/blogs/abc123 \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "status": "DRAFT" }'

# Blog no longer visible to public
```

### Step 8: Delete Blog (Admin)
```bash
curl -X DELETE http://localhost:3000/admin/blogs/abc123 \
  -H "Authorization: Bearer TOKEN"

# Blog is permanently deleted
```

---

## Status Field Reference

| Field | Type | Values | Default | Used In |
|-------|------|--------|---------|---------|
| `status` | ENUM | "DRAFT", "PUBLISHED" | "DRAFT" | All blog responses |

---

## Key Points

✅ **All blogs start as DRAFT** when created
✅ **Only PUBLISHED blogs** appear in public `/blogs` endpoint
✅ **DRAFT blogs** are hidden from public but visible to admin
✅ **Status can be changed** any time via PATCH `/admin/blogs/:id`
✅ **Slug auto-regenerates** when title changes during update
✅ **Both DRAFT and PUBLISHED** visible in admin `/admin/blogs` endpoint

---

## Update Behavior Details

### What Can Be Updated?
- ✅ `title` - Will regenerate slug if changed
- ✅ `content` - Blog body
- ✅ `meta_title` - SEO title
- ✅ `meta_description` - SEO description  
- ✅ `status` - Change from DRAFT to PUBLISHED or vice versa

### What Cannot Be Updated?
- ❌ `id` - Immutable
- ❌ `slug` - Auto-generated from title
- ❌ `created_at` - Immutable
- ❌ `updated_at` - Auto-updated

### Partial Updates
You can update ANY combination of fields:
```json
// Update ONLY status
{ "status": "PUBLISHED" }

// Update title and content
{ "title": "New Title", "content": "New content" }

// Update everything
{
  "title": "New Title",
  "content": "New content",
  "status": "PUBLISHED",
  "meta_title": "New SEO Title",
  "meta_description": "New description"
}
```

---

## Delete Behavior

- Permanently removes blog from database
- Cannot be undone
- Works on any status (DRAFT or PUBLISHED)
- Returns the deleted blog data

---

## Error Handling

### Blog Not Found (404)
```json
{
  "status": "error",
  "message": "Blog not found"
}
```

Occurs when:
- Trying to update/delete non-existent blog ID
- Trying to access DRAFT blog via public `/blogs/:slug` endpoint

### Validation Error (400)
```json
{
  "status": "error",
  "message": "Validation failed",
  "errors": [
    {
      "path": "title",
      "message": "Title must be at least 3 characters"
    }
  ]
}
```

### Unauthorized (401)
```json
{
  "status": "error",
  "message": "Authorization token required"
}
```

Occurs when trying to access admin endpoints without valid token

---

## Status Validation

In request body, `status` must be one of:
- `"DRAFT"`
- `"PUBLISHED"`

Invalid status will return validation error.

---

## Summary Table

| Action | Endpoint | Auth | Status Used | Visible To |
|--------|----------|------|-------------|-----------|
| Create | POST /admin/blog | ✅ | DRAFT (default) | Admin only |
| Read All (Admin) | GET /admin/blogs | ✅ | Any | Admin only |
| Read All (Public) | GET /blogs | ❌ | PUBLISHED only | Public |
| Read Single (Public) | GET /blogs/:slug | ❌ | PUBLISHED only | Public |
| Update | PATCH /admin/blogs/:id | ✅ | Can change | Changes visibility |
| Delete | DELETE /admin/blogs/:id | ✅ | Any | Removed |

