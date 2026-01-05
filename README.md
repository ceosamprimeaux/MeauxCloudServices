# MeauxCloudServices

**Full Stack Application for Google Cloud Run with Cloudflare Integration**

Production-ready, scalable application optimized for Cloud Run deployment with seamless CI/CD.

## 🚀 Features

- ✅ Full-stack Express.js backend
- ✅ React frontend (Vite)
- ✅ Supabase/Cloud SQL database support
- ✅ OAuth authentication ready
- ✅ Auto-scaling on Cloud Run
- ✅ CI/CD with GitHub Actions
- ✅ Cloudflare Pages integration
- ✅ Production-ready security
- ✅ Rate limiting & compression
- ✅ Health checks for Cloud Run

## 📁 Structure

```
MeauxCloudServices/
├── src/              # Frontend React app
├── server.js         # Express backend
├── dist/             # Built frontend (generated)
├── .github/          # CI/CD workflows
└── package.json      # Dependencies
```

## 🛠️ Setup

### Local Development

```bash
npm install
npm run dev          # Start dev server (frontend + backend)
```

### Build

```bash
npm run build        # Build frontend
npm start            # Start production server
```

## ☁️ Deployment

### Cloud Run (Primary)

1. **Connect GitHub repo to Cloud Run**
2. **Set environment variables:**
   - `SUPABASE_URL` (from Secret Manager)
   - `SUPABASE_KEY` (from Secret Manager)
   - `ALLOWED_ORIGINS` (comma-separated)
   - `NODE_ENV=production`

3. **Auto-deploys on push to `main`**

### Cloudflare Pages (Optional)

- Auto-syncs via GitHub Actions
- Serves static frontend
- Backend API on Cloud Run

## 🔐 Secrets Management

**Never commit secrets!** Use GCP Secret Manager:

```bash
gcloud secrets create SUPABASE_URL --data-file=- <<< "your-url"
gcloud secrets create SUPABASE_KEY --data-file=- <<< "your-key"
```

Reference in Cloud Run → Variables & Secrets

## 📊 API Endpoints

- `GET /health` - Health check
- `GET /api/health` - API health
- `GET /api/organizations` - List organizations
- `GET /api/teams` - List teams
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/dashboard/stats` - Dashboard statistics

## 🔄 CI/CD

**GitHub Actions:**
- Auto-deploys to Cloud Run on push
- Syncs to Cloudflare Pages (optional)
- Runs tests before deploy

## 📈 Scaling

- **Cloud Run:** Auto-scales 1-10 instances
- **Memory:** 512Mi (adjustable)
- **CPU:** 1 vCPU (adjustable)
- **Request-based billing**

## 🔒 Security

- Helmet.js security headers
- CORS configured
- Rate limiting (100 req/15min)
- Secrets in Secret Manager
- HTTPS only (Cloud Run default)

## 📝 Environment Variables

```env
PORT=8080
NODE_ENV=production
SUPABASE_URL=your-supabase-url
SUPABASE_KEY=your-supabase-key
ALLOWED_ORIGINS=https://yourdomain.com
CLOUD_SQL_CONNECTION_NAME=project:region:instance (optional)
DB_NAME=meauxos (optional)
DB_USER=postgres (optional)
DB_PASSWORD=your-password (optional, use Secret Manager)
```

## 🚀 Quick Start

1. Clone repo
2. `npm install`
3. Set environment variables
4. `npm run build && npm start`
5. Deploy to Cloud Run via GitHub

## 📚 Documentation

- [Cloud Run Setup](./docs/cloud-run-setup.md)
- [Cloudflare Integration](./docs/cloudflare-integration.md)
- [Database Setup](./docs/database-setup.md)
