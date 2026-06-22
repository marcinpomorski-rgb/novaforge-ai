# 🔌 NovaForge AI - API Reference

## Base URL
```
https://api.novaforge.ai/v1
```

## Authentication

All endpoints require authentication via JWT token in the Authorization header:
```
Authorization: Bearer {token}
```

## Response Format

```json
{
  "success": true,
  "data": {},
  "error": null,
  "meta": {
    "timestamp": "2024-01-01T00:00:00Z",
    "request_id": "uuid"
  }
}
```

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| 400 | Bad Request | Invalid input |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | No permission |
| 404 | Not Found | Resource not found |
| 429 | Too Many Requests | Rate limited |
| 500 | Internal Error | Server error |

## Endpoints

### Authentication

#### POST /auth/discord
Initiate Discord OAuth flow.

```bash
curl -X POST https://api.novaforge.ai/v1/auth/discord \
  -H "Content-Type: application/json" \
  -d '{ "code": "discord_auth_code" }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "jwt_token",
    "refresh_token": "refresh_token",
    "user": {
      "id": "uuid",
      "username": "username",
      "email": "email@example.com",
      "avatar_url": "url"
    }
  }
}
```

#### POST /auth/refresh
Refresh JWT token.

```bash
curl -X POST https://api.novaforge.ai/v1/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{ "refresh_token": "refresh_token" }'
```

### Users

#### GET /users/me
Get current user profile.

```bash
curl https://api.novaforge.ai/v1/users/me \
  -H "Authorization: Bearer {token}"
```

#### PUT /users/me
Update user profile.

```bash
curl -X PUT https://api.novaforge.ai/v1/users/me \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{ "bio": "New bio", "avatar_url": "url" }'
```

### Discord Servers

#### POST /discord/servers
Create a new Discord server.

**Request:**
```json
{
  "server_name": "My Awesome Server",
  "description": "A gaming community",
  "template_id": "optional_template_id"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "server_id": "discord_server_id",
    "server_name": "My Awesome Server",
    "invite_url": "https://discord.gg/invite_code",
    "status": "created"
  }
}
```

#### GET /discord/servers
List user's Discord servers.

```bash
curl https://api.novaforge.ai/v1/discord/servers?limit=10&offset=0 \
  -H "Authorization: Bearer {token}"
```

#### GET /discord/servers/:serverId
Get server details.

```bash
curl https://api.novaforge.ai/v1/discord/servers/server_uuid \
  -H "Authorization: Bearer {token}"
```

#### PUT /discord/servers/:serverId
Update server settings.

#### DELETE /discord/servers/:serverId
Delete a server.

### Discord Bots

#### POST /discord/bots
Create a new Discord bot.

**Request:**
```json
{
  "bot_name": "My Bot",
  "description": "Bot description",
  "prefix": "!",
  "commands": [
    {
      "name": "hello",
      "description": "Say hello",
      "type": "slash"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "bot_id": "discord_bot_id",
    "bot_token": "bot_token",
    "bot_name": "My Bot",
    "invite_url": "https://discord.com/oauth2/authorize?..."
  }
}
```

#### GET /discord/bots
List user's bots.

#### GET /discord/bots/:botId
Get bot details.

#### PUT /discord/bots/:botId
Update bot settings.

#### POST /discord/bots/:botId/commands
Add command to bot.

### Marketplace

#### GET /marketplace/products
List marketplace products.

```bash
curl "https://api.novaforge.ai/v1/marketplace/products?category=plugin&limit=20" \
  -H "Authorization: Bearer {token}"
```

#### GET /marketplace/products/:productId
Get product details.

#### POST /marketplace/products
Create marketplace product (seller only).

**Request:**
```json
{
  "product_name": "Epic Plugin",
  "description": "Description",
  "category": "plugin",
  "price": 9.99,
  "files": ["file1.jar", "file2.yml"]
}
```

#### PUT /marketplace/products/:productId
Update product.

#### DELETE /marketplace/products/:productId
Delete product.

### Tickets

#### POST /tickets
Create support ticket.

**Request:**
```json
{
  "subject": "Bot not responding",
  "description": "My bot stopped responding to commands",
  "category": "bot_support",
  "priority": "high"
}
```

#### GET /tickets
List user's tickets.

#### GET /tickets/:ticketId
Get ticket details.

#### POST /tickets/:ticketId/messages
Add message to ticket.

#### PUT /tickets/:ticketId
Update ticket status.

### Subscriptions

#### GET /subscriptions
Get user's subscription.

#### POST /subscriptions/upgrade
Upgrade subscription plan.

**Request:**
```json
{
  "plan_type": "pro"
}
```

#### POST /subscriptions/cancel
Cancel subscription.

### Analytics

#### GET /analytics/dashboard
Get dashboard analytics.

```bash
curl "https://api.novaforge.ai/v1/analytics/dashboard?period=month" \
  -H "Authorization: Bearer {token}"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "servers_created": 5,
    "bots_created": 3,
    "total_members": 1250,
    "revenue": 29.97,
    "charts": { ... }
  }
}
```

## Rate Limiting

- **Free users**: 100 requests/hour
- **Pro users**: 1000 requests/hour
- **Enterprise**: Unlimited

Headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1234567890
```

## Webhooks

### Server Creation Event
```json
{
  "event": "server.created",
  "timestamp": "2024-01-01T00:00:00Z",
  "data": {
    "server_id": "uuid",
    "server_name": "name"
  }
}
```

### Bot Status Change
```json
{
  "event": "bot.status_changed",
  "timestamp": "2024-01-01T00:00:00Z",
  "data": {
    "bot_id": "uuid",
    "status": "online"
  }
}
```

## SDK Examples

### JavaScript/TypeScript
```typescript
import { NovaForgeAPI } from '@novaforge/sdk';

const client = new NovaForgeAPI({
  token: 'your_token',
});

// Create server
const server = await client.servers.create({
  name: 'My Server',
  description: 'Gaming community',
});

// Create bot
const bot = await client.bots.create({
  name: 'My Bot',
  prefix: '!',
});
```

### Python
```python
from novaforge import NovaForgeAPI

client = NovaForgeAPI(token='your_token')

# Create server
server = client.servers.create(
    name='My Server',
    description='Gaming community'
)

# Create bot
bot = client.bots.create(
    name='My Bot',
    prefix='!'
)
```

## Pagination

All list endpoints support pagination:

```bash
curl "https://api.novaforge.ai/v1/discord/servers?limit=10&offset=0&sort=-created_at" \
  -H "Authorization: Bearer {token}"
```

**Response:**
```json
{
  "success": true,
  "data": [...],
  "meta": {
    "total": 50,
    "limit": 10,
    "offset": 0,
    "has_more": true
  }
}
```
