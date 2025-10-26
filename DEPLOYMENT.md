# Deployment Guide

Complete guide to deploying the Rocky Admin Dashboard to production.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- API backend running and accessible
- Environment variables configured

## Environment Setup

### 1. Create `.env.local` file

```bash
# API Configuration
NEXT_PUBLIC_API_BASE=https://your-api.com/api
NEXT_PUBLIC_API_DOCS_URL=https://your-api.com/api/docs

# Optional: Analytics, monitoring, etc.
# NEXT_PUBLIC_GA_ID=UA-XXXXXXXXX-X
```

### 2. Update API URL

Make sure your OpenAPI spec is accessible at:

- `${NEXT_PUBLIC_API_BASE}/docs-json`
- Or update `scripts/generateApi.js` with the correct path

## Local Development

### Install Dependencies

```bash
npm install
```

### Generate API Client

```bash
npm run gen:api
```

This will:

1. Fetch the OpenAPI specification
2. Generate TypeScript types
3. Generate API client code

### Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Deployment Platforms

### Vercel (Recommended)

1. **Install Vercel CLI**

   ```bash
   npm i -g vercel
   ```

2. **Deploy**

   ```bash
   vercel
   ```

3. **Configure Environment Variables**

   - Go to Vercel Dashboard
   - Project Settings → Environment Variables
   - Add `NEXT_PUBLIC_API_BASE` and `NEXT_PUBLIC_API_DOCS_URL`

4. **Deploy to Production**
   ```bash
   vercel --prod
   ```

### Netlify

1. **Install Netlify CLI**

   ```bash
   npm i -g netlify-cli
   ```

2. **Build the project**

   ```bash
   npm run build
   ```

3. **Deploy**

   ```bash
   netlify deploy --prod --dir=.next
   ```

4. **Configure Environment Variables**
   - Go to Netlify Dashboard
   - Site Settings → Environment Variables
   - Add your environment variables

### Docker

1. **Create `Dockerfile`**

   ```dockerfile
   FROM node:18-alpine AS base

   # Install dependencies
   FROM base AS deps
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci

   # Build the application
   FROM base AS builder
   WORKDIR /app
   COPY --from=deps /app/node_modules ./node_modules
   COPY . .
   RUN npm run build

   # Production image
   FROM base AS runner
   WORKDIR /app
   ENV NODE_ENV production

   COPY --from=builder /app/public ./public
   COPY --from=builder /app/.next/standalone ./
   COPY --from=builder /app/.next/static ./.next/static

   EXPOSE 3000
   ENV PORT 3000

   CMD ["node", "server.js"]
   ```

2. **Build Docker Image**

   ```bash
   docker build -t rocky-admin-dashboard .
   ```

3. **Run Container**
   ```bash
   docker run -p 3000:3000 \
     -e NEXT_PUBLIC_API_BASE=https://your-api.com/api \
     rocky-admin-dashboard
   ```

### Traditional Server (Node.js)

1. **Build the application**

   ```bash
   npm run build
   ```

2. **Start the server**

   ```bash
   npm start
   ```

3. **Use PM2 for process management**
   ```bash
   npm i -g pm2
   pm2 start npm --name "rocky-admin" -- start
   pm2 save
   pm2 startup
   ```

## Post-Deployment Checklist

### Security

- ✅ HTTPS enabled
- ✅ Environment variables configured (not hardcoded)
- ✅ API endpoints secured with authentication
- ✅ CORS configured properly on backend
- ✅ Rate limiting enabled on API

### Performance

- ✅ Static assets cached
- ✅ Images optimized
- ✅ Compression enabled (gzip/brotli)
- ✅ CDN configured (if applicable)
- ✅ API response caching configured

### Monitoring

- ✅ Error tracking (Sentry, LogRocket, etc.)
- ✅ Analytics (Google Analytics, Plausible, etc.)
- ✅ Uptime monitoring
- ✅ Performance monitoring (Web Vitals)

### Testing

- ✅ Test authentication flows
- ✅ Test API integration
- ✅ Test on mobile devices
- ✅ Test in different browsers
- ✅ Test error states
- ✅ Test loading states

## Environment Variables Reference

### Required

| Variable                   | Description               | Example                            |
| -------------------------- | ------------------------- | ---------------------------------- |
| `NEXT_PUBLIC_API_BASE`     | Base URL for API requests | `https://api.example.com/api`      |
| `NEXT_PUBLIC_API_DOCS_URL` | URL for API documentation | `https://api.example.com/api/docs` |

### Optional

| Variable                 | Description           | Example                     |
| ------------------------ | --------------------- | --------------------------- |
| `NODE_ENV`               | Environment mode      | `production`                |
| `NEXT_PUBLIC_GA_ID`      | Google Analytics ID   | `UA-XXXXXXXXX-X`            |
| `NEXT_PUBLIC_SENTRY_DSN` | Sentry error tracking | `https://xxx@sentry.io/xxx` |

## Troubleshooting

### Build Fails

**Issue**: Build fails with TypeScript errors

**Solution**:

```bash
# Regenerate API types
npm run gen:api

# Clear cache and rebuild
rm -rf .next
npm run build
```

### API Connection Issues

**Issue**: Cannot connect to API

**Solution**:

1. Check `NEXT_PUBLIC_API_BASE` is correct
2. Ensure API is accessible from deployment server
3. Check CORS configuration on backend
4. Verify network/firewall settings

### Authentication Not Working

**Issue**: Users can't log in

**Solution**:

1. Check API authentication endpoint
2. Verify JWT token configuration
3. Check localStorage is not blocked
4. Ensure API returns correct token format

### Slow Performance

**Issue**: Dashboard loads slowly

**Solution**:

1. Enable production mode build
2. Configure CDN for static assets
3. Enable compression
4. Check network tab for slow requests
5. Optimize images

## Best Practices

### Security

- Never commit `.env` files
- Use HTTPS in production
- Implement rate limiting
- Validate all user inputs
- Keep dependencies updated

### Performance

- Enable Next.js image optimization
- Use lazy loading for heavy components
- Implement code splitting
- Cache API responses appropriately
- Minimize bundle size

### Maintenance

- Monitor error logs regularly
- Keep dependencies updated
- Review security advisories
- Perform regular backups
- Test before deploying

## Scaling

### Horizontal Scaling

- Deploy multiple instances behind load balancer
- Use Redis for session storage
- Configure sticky sessions if needed

### Vertical Scaling

- Increase server resources (CPU, RAM)
- Optimize database queries
- Enable caching layers

### CDN Configuration

- Serve static assets from CDN
- Configure cache headers
- Use edge caching for API responses

## Support

For issues or questions:

1. Check the [README.md](./README.md)
2. Review [FEATURES.md](./FEATURES.md)
3. Check API documentation
4. Open an issue on GitHub

---

## Quick Deploy Commands

**Vercel**:

```bash
vercel --prod
```

**Netlify**:

```bash
netlify deploy --prod
```

**Docker**:

```bash
docker build -t rocky-admin . && docker run -p 3000:3000 rocky-admin
```

**PM2**:

```bash
pm2 start npm --name "rocky-admin" -- start
```

Happy deploying! 🚀
