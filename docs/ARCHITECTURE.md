# 🏗️ NovaForge AI - Architecture Guide

## System Overview

NovaForge AI is built as a microservices architecture using Node.js and TypeScript, with a monorepo structure for efficient development and deployment.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Applications                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Web Client  │  │  Discord Bot │  │   Mobile     │      │
│  │  (Next.js)   │  │ (Discord.js) │  │ (React Native)      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────��───────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                    API Gateway                               │
│              (NestJS + Kong/Nginx)                           │
│  ┌─ Authentication  ─ Rate Limiting  ─ Logging ─┐          │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                  Microservices Layer                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Core API    │  │   Discord    │  │     AI       │      │
│  │  (NestJS)    │  │  Service     │  │   Service    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Minecraft   │  │  Website     │  │ Marketplace  │      │
│  │  Service     │  │  Builder     │  │  Service     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Ticket     │  │    Auth      │  │   Content    │      │
│  │   Service    │  │   Service    │  │  Generator   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└───���─────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                   Data & Caching Layer                        │
│  ┌──────────────────┐         ┌──────────────────┐          │
│  │   PostgreSQL     │         │      Redis       │          │
│  │   (Replication)  │         │    (Cluster)     │          │
│  └──────────────────┘         └──────────────────┘          │
│         ↓                                    ↓               │
│  ┌──────────────────┐         ┌──────────────────┐          │
│  │   Backup/Sync    │         │  Queue System    │          │
│  │    (S3)          │         │   (Bull Queue)   │          │
│  └──────────────��───┘         └──────────────────┘          │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                  External Services                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  OpenAI      │  │   Claude     │  │   Gemini     │      │
│  │  API         │  │   API        │  │   API        │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Stripe     │  │  SendGrid    │  │  AWS S3      │      │
│  │   API        │  │  (Email)     │  │  (Storage)   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

## Microservices Breakdown

### 1. Core API Service
- **Framework**: NestJS
- **Purpose**: Central API gateway, user management, subscriptions
- **Database**: PostgreSQL
- **Cache**: Redis
- **Key Modules**:
  - Users & Authentication
  - Subscriptions & Billing
  - Analytics & Metrics
  - Server Management

### 2. Discord Service
- **Framework**: Discord.js v15
- **Purpose**: Discord bot operations, slash commands, events
- **Features**:
  - Auto server creation
  - Bot builder
  - Event handling
  - Webhook management
  - Sharding for scalability

### 3. AI Service
- **Providers**: OpenAI, Claude, Gemini
- **Purpose**: AI-powered content generation
- **Features**:
  - Server description generation
  - Role name generation
  - Channel description generation
  - Plugin code generation
  - Image generation prompts

### 4. Minecraft Service
- **Technology**: Java, Paper API
- **Purpose**: Plugin and config generation
- **Features**:
  - Plugin scaffold generation
  - LuckPerms config generator
  - EssentialsX config generator
  - Skript script generator
  - Server pack builder

### 5. Website Builder
- **Framework**: Next.js
- **Purpose**: Dynamic website generation
- **Features**:
  - Landing page templates
  - E-commerce integration
  - Admin dashboard
  - SEO optimization
  - CMS integration

### 6. Marketplace Service
- **Purpose**: Plugin, bot, and graphic marketplace
- **Features**:
  - Product listings
  - Payment processing
  - Review system
  - Commission management
  - Search & filtering

### 7. Ticket Service
- **Purpose**: Support ticket management
- **Features**:
  - Auto ticket creation
  - AI-powered responses
  - Ticket routing
  - Knowledge base integration
  - Analytics

### 8. Auth Service
- **Protocol**: OAuth2 + JWT
- **Providers**: Discord, Google, GitHub
- **Features**:
  - Multi-provider authentication
  - Token management
  - Rate limiting
  - Session management

## Data Flow

### User Registration Flow
```
1. User → Dashboard (Next.js)
2. Dashboard → Auth Service
3. Auth Service → Discord OAuth
4. Auth Service → Core API
5. Core API → PostgreSQL
6. Dashboard ← JWT Token
7. User logged in
```

### Server Creation Flow
```
1. User → Dashboard
2. Dashboard → Core API
3. Core API → AI Service (Generate names, descriptions)
4. AI Service → OpenAI/Claude
5. Core API → Discord Service
6. Discord Service → Discord Bot
7. Discord Bot → Create Server
8. Discord Bot → Set Roles, Channels, Permissions
9. Core API → PostgreSQL (Save server data)
10. Dashboard ← Success Response
```

### Bot Creation Flow
```
1. User → Dashboard
2. Dashboard → Core API
3. Core API → AI Service (Generate code)
4. AI Service → Claude (Code generation)
5. Core API → Discord Service
6. Discord Service → Create Bot
7. Discord Service → Deploy Commands
8. Core API → PostgreSQL (Save bot data)
9. Dashboard ← Bot Token & Invite Link
```

## Database Schema Overview

### Core Tables
- `users` - User accounts and profiles
- `subscriptions` - Subscription management
- `discord_servers` - Discord server records
- `discord_bots` - Bot management
- `tickets` - Support tickets
- `marketplace_products` - Marketplace listings
- `transactions` - Payment records
- `audit_logs` - System audit logs

## Scaling Strategy

### Horizontal Scaling
- Kubernetes deployment with auto-scaling
- Load balancer for distributing traffic
- Database read replicas
- Redis cluster for caching

### Vertical Scaling
- Optimized indexes on frequently queried tables
- Query caching with Redis
- Background job processing with Bull Queue
- CDN for static assets

### Performance Optimization
- Database connection pooling
- API response caching
- Lazy loading of resources
- Batch processing for bulk operations
- Webhook queuing for Discord events

## Security Measures

1. **Authentication**
   - OAuth2 with multiple providers
   - JWT token-based session management
   - Refresh token rotation

2. **Authorization**
   - Role-based access control (RBAC)
   - Permission-based resource access
   - API key management

3. **Data Protection**
   - TLS/SSL encryption in transit
   - Database encryption at rest
   - PII encryption in logs

4. **Rate Limiting**
   - Per-user rate limits
   - Per-IP rate limits
   - Per-endpoint limits

5. **Monitoring**
   - Real-time error tracking (Sentry)
   - Performance monitoring (DataDog)
   - Security scanning (OWASP)
   - Automated backups

## Deployment Architecture

### Development
- Docker Compose for local services
- Hot reload for development
- Mock external services

### Staging
- Kubernetes cluster (1-3 nodes)
- PostgreSQL replica
- Redis instance
- SSL/TLS certificates

### Production
- Kubernetes cluster (5+ nodes)
- PostgreSQL with master-replica setup
- Redis cluster (3+ nodes)
- CDN for static assets
- DDoS protection
- Multi-region failover

## Technology Stack Summary

| Layer | Technology |
|-------|------------|
| API | NestJS, Express |
| Database | PostgreSQL, Redis |
| Discord | Discord.js v15 |
| Frontend | Next.js 15, React 19 |
| AI | OpenAI, Claude, Gemini |
| Minecraft | Paper API, Java 21 |
| DevOps | Docker, Kubernetes |
| Monitoring | Sentry, DataDog |
| Storage | AWS S3 |
| Payments | Stripe |

## Next Steps

1. Review the API documentation
2. Check the database schema
3. Deploy to staging environment
4. Run load tests
5. Monitor performance metrics
