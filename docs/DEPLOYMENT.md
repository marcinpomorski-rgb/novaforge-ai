# 🚀 NovaForge AI - Deployment Guide

## Local Development

```bash
# Start services
docker-compose up -d

# Install dependencies
pnpm install

# Run database migrations
pnpm db:migrate

# Seed database
pnpm db:seed

# Start development servers
pnpm dev
```

Access:
- Dashboard: http://localhost:3000
- API: http://localhost:3001
- PgAdmin: http://localhost:5050
- Mailhog: http://localhost:8025

---

## Staging Deployment

### Prerequisites
- Docker & Docker Compose
- Kubernetes (1.24+)
- kubectl configured

### Deploy to Kubernetes

```bash
# Create namespace
kubectl create namespace novaforge

# Create secrets
kubectl create secret generic novaforge-secrets \
  --from-literal=DATABASE_URL=postgresql://... \
  --from-literal=DISCORD_TOKEN=... \
  --from-literal=JWT_SECRET=... \
  -n novaforge

# Apply manifests
kubectl apply -f infrastructure/kubernetes/ -n novaforge

# Check status
kubectl get pods -n novaforge
```

---

## Production Deployment

### Architecture
```
Cloudflare CDN
    ↓
Nginx Load Balancer
    ↓
Kubernetes Cluster (5+ nodes)
    ├─ API (3 replicas)
    ├─ Discord Service (2 replicas)
    ├─ Worker Jobs (2 replicas)
    └─ Web Dashboard (3 replicas)
    ↓
PostgreSQL Cluster (3 nodes)
    ├─ Primary (read/write)
    ├─ Replica 1 (read)
    └─ Replica 2 (backup)
    ↓
Redis Cluster (3 nodes)
```

### Deployment Steps

1. **Database Setup**
   ```bash
   # Create AWS RDS PostgreSQL instance
   aws rds create-db-instance \
     --db-instance-identifier novaforge-prod \
     --db-instance-class db.r6i.2xlarge \
     --engine postgres \
     --master-username admin \
     --master-user-password $(openssl rand -base64 32)
   ```

2. **Redis Cluster**
   ```bash
   # Create AWS ElastiCache Redis cluster
   aws elasticache create-replication-group \
     --replication-group-description "NovaForge Redis" \
     --engine redis \
     --cache-node-type cache.r6g.xlarge \
     --num-cache-clusters 3
   ```

3. **Kubernetes Deployment**
   ```bash
   # Scale cluster
   kubectl scale deployment novaforge-api --replicas=3
   kubectl scale deployment novaforge-discord --replicas=2
   kubectl scale deployment novaforge-web --replicas=3
   ```

4. **Enable Auto-scaling**
   ```bash
   # Create HPA for API
   kubectl autoscale deployment novaforge-api \
     --min=3 --max=20 \
     --cpu-percent=70
   ```

5. **Set up Monitoring**
   ```bash
   # Deploy Prometheus
   helm install prometheus prometheus-community/prometheus
   
   # Deploy Grafana
   helm install grafana grafana/grafana
   
   # Deploy Sentry
   helm install sentry sentry/sentry
   ```

---

## Environment Variables

### Production
```
NODE_ENV=production
DATABASE_URL=postgresql://user:pass@db.prod.aws.com/novaforge
REDIS_URL=redis://cluster.prod.aws.com:6379
DISCORD_TOKEN=your_bot_token
DISCORD_CLIENT_ID=your_client_id
DISCORD_CLIENT_SECRET=your_secret
OPENAI_API_KEY=your_key
CLAUDE_API_KEY=your_key
GEMINI_API_KEY=your_key
STRIPE_SECRET_KEY=your_key
JWT_SECRET=$(openssl rand -base64 32)
```

---

## Monitoring & Observability

### Health Checks
```bash
# API health
curl https://api.novaforge.ai/health

# Database
curl https://api.novaforge.ai/health/db

# Redis
curl https://api.novaforge.ai/health/redis
```

### Logs
```bash
# Stream logs
kubectl logs -f deployment/novaforge-api -n novaforge

# Filter errors
kubectl logs deployment/novaforge-api -n novaforge | grep ERROR
```

### Metrics
- CPU Usage: < 70%
- Memory: < 80%
- Response Time: < 200ms
- Error Rate: < 0.1%
- Uptime: > 99.9%

---

## Backup & Recovery

### Database Backups
```bash
# Daily backup to S3
0 2 * * * pg_dump $DATABASE_URL | gzip | aws s3 cp - s3://novaforge-backups/db-$(date +%Y%m%d).sql.gz

# Point-in-time recovery
aws rds restore-db-instance-from-db-snapshot \
  --db-instance-identifier novaforge-restore \
  --db-snapshot-identifier novaforge-snapshot
```

### Disaster Recovery
```bash
# RTO: 1 hour
# RPO: 15 minutes
```

---

## Security

- [ ] Enable SSL/TLS (CloudFlare)
- [ ] Configure WAF rules
- [ ] Enable database encryption
- [ ] Configure backup encryption
- [ ] Set up VPN access
- [ ] Regular security audits
- [ ] Penetration testing

---

## Cost Optimization

| Item | Monthly Cost |
|------|---------------|
| K8s Cluster (5 nodes) | $2,000 |
| PostgreSQL | $1,500 |
| Redis | $800 |
| CloudFlare CDN | $200 |
| AWS S3 (backups) | $100 |
| Monitoring (DataDog) | $500 |
| **Total** | **$5,100** |

---

For support: [support@novaforge.ai](mailto:support@novaforge.ai)
