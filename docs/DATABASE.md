# 📊 NovaForge AI - Database Schema

## Overview

PostgreSQL 16 with Prisma ORM for type-safe database operations.

## Entity Relationship Diagram

```
users
├── subscriptions (1:M)
├── discord_servers (1:M)
├── discord_bots (1:M)
├── marketplace_products (1:M)
└── audit_logs (1:M)

discord_servers
├── server_roles (1:M)
├── server_channels (1:M)
├── server_members (1:M)
└── server_invites (1:M)

discord_bots
├── bot_commands (1:M)
├── bot_events (1:M)
└── bot_workflows (1:M)

marketplace_products
├── product_reviews (1:M)
├── product_sales (1:M)
└── product_files (1:M)

tickets
├── ticket_messages (1:M)
└── ticket_attachments (1:M)
```

## Core Tables

### 1. Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  discord_id VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  is_verified BOOLEAN DEFAULT false,
  verified_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  deleted_at TIMESTAMP
);
```

### 2. Subscriptions Table
```sql
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan_type VARCHAR(50) NOT NULL, -- 'free', 'pro', 'enterprise'
  stripe_subscription_id VARCHAR(255),
  status VARCHAR(50) NOT NULL DEFAULT 'active', -- 'active', 'paused', 'cancelled'
  current_period_start TIMESTAMP NOT NULL,
  current_period_end TIMESTAMP NOT NULL,
  cancel_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, stripe_subscription_id)
);
```

### 3. Discord Servers Table
```sql
CREATE TABLE discord_servers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  server_id VARCHAR(255) UNIQUE NOT NULL,
  server_name VARCHAR(255) NOT NULL,
  description TEXT,
  icon_url TEXT,
  banner_url TEXT,
  member_count INT DEFAULT 0,
  is_template BOOLEAN DEFAULT false,
  status VARCHAR(50) DEFAULT 'active', -- 'active', 'archived', 'deleted'
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  deleted_at TIMESTAMP
);
```

### 4. Server Roles Table
```sql
CREATE TABLE server_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  server_id UUID NOT NULL REFERENCES discord_servers(id) ON DELETE CASCADE,
  role_id VARCHAR(255) NOT NULL,
  role_name VARCHAR(255) NOT NULL,
  color VARCHAR(7),
  icon_url TEXT,
  permissions BIGINT,
  position INT,
  is_managed BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(server_id, role_id)
);
```

### 5. Server Channels Table
```sql
CREATE TABLE server_channels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  server_id UUID NOT NULL REFERENCES discord_servers(id) ON DELETE CASCADE,
  channel_id VARCHAR(255) NOT NULL,
  channel_name VARCHAR(255) NOT NULL,
  channel_type VARCHAR(50), -- 'text', 'voice', 'category'
  description TEXT,
  position INT,
  is_nsfw BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(server_id, channel_id)
);
```

### 6. Discord Bots Table
```sql
CREATE TABLE discord_bots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  bot_id VARCHAR(255) UNIQUE NOT NULL,
  bot_name VARCHAR(255) NOT NULL,
  bot_token VARCHAR(255) NOT NULL ENCRYPTED,
  description TEXT,
  avatar_url TEXT,
  prefix VARCHAR(10) DEFAULT '!',
  status VARCHAR(50) DEFAULT 'offline', -- 'online', 'offline', 'idle'
  server_count INT DEFAULT 0,
  is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  deleted_at TIMESTAMP
);
```

### 7. Bot Commands Table
```sql
CREATE TABLE bot_commands (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  bot_id UUID NOT NULL REFERENCES discord_bots(id) ON DELETE CASCADE,
  command_name VARCHAR(255) NOT NULL,
  description TEXT,
  usage_example TEXT,
  code TEXT NOT NULL,
  command_type VARCHAR(50), -- 'slash', 'prefix', 'context'
  permissions BIGINT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(bot_id, command_name)
);
```

### 8. Marketplace Products Table
```sql
CREATE TABLE marketplace_products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100), -- 'plugin', 'bot', 'graphics', '3d', 'script'
  price DECIMAL(10, 2) NOT NULL,
  rating DECIMAL(3, 2) DEFAULT 0,
  review_count INT DEFAULT 0,
  download_count INT DEFAULT 0,
  is_published BOOLEAN DEFAULT false,
  thumbnail_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  deleted_at TIMESTAMP
);
```

### 9. Tickets Table
```sql
CREATE TABLE tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  ticket_number VARCHAR(20) UNIQUE NOT NULL,
  subject VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(100),
  status VARCHAR(50) DEFAULT 'open', -- 'open', 'in_progress', 'resolved', 'closed'
  priority VARCHAR(50) DEFAULT 'medium', -- 'low', 'medium', 'high', 'urgent'
  assigned_to UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  resolved_at TIMESTAMP,
  closed_at TIMESTAMP
);
```

### 10. Transactions Table
```sql
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES marketplace_products(id),
  stripe_payment_id VARCHAR(255),
  amount DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'completed', 'failed', 'refunded'
  transaction_type VARCHAR(50), -- 'subscription', 'purchase', 'refund'
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### 11. Audit Logs Table
```sql
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action VARCHAR(255) NOT NULL,
  resource_type VARCHAR(100),
  resource_id VARCHAR(255),
  changes JSONB,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at);
```

## Indexes

```sql
-- Users
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_discord_id ON users(discord_id);
CREATE INDEX idx_users_created_at ON users(created_at DESC);

-- Discord Servers
CREATE INDEX idx_discord_servers_user_id ON discord_servers(user_id);
CREATE INDEX idx_discord_servers_server_id ON discord_servers(server_id);
CREATE INDEX idx_discord_servers_created_at ON discord_servers(created_at DESC);

-- Discord Bots
CREATE INDEX idx_discord_bots_user_id ON discord_bots(user_id);
CREATE INDEX idx_discord_bots_bot_id ON discord_bots(bot_id);
CREATE INDEX idx_discord_bots_status ON discord_bots(status);

-- Marketplace Products
CREATE INDEX idx_marketplace_products_seller_id ON marketplace_products(seller_id);
CREATE INDEX idx_marketplace_products_category ON marketplace_products(category);
CREATE INDEX idx_marketplace_products_price ON marketplace_products(price);
CREATE INDEX idx_marketplace_products_is_published ON marketplace_products(is_published);

-- Tickets
CREATE INDEX idx_tickets_user_id ON tickets(user_id);
CREATE INDEX idx_tickets_status ON tickets(status);
CREATE INDEX idx_tickets_priority ON tickets(priority);

-- Transactions
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_transactions_created_at ON transactions(created_at DESC);
```

## Backup Strategy

1. **Daily Full Backups** - S3
2. **Hourly Incremental** - S3
3. **Point-in-time Recovery** - WAL archiving
4. **Cross-region Replication** - Multi-region backup
5. **Automated Testing** - Weekly restore tests

## Performance Optimization

1. **Connection Pooling** - PgBouncer (100 connections)
2. **Query Caching** - Redis (24h TTL)
3. **Read Replicas** - 2 standby instances
4. **Partitioning** - Audit logs by date
5. **Maintenance** - VACUUM, ANALYZE weekly
