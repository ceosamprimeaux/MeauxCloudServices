# MeauxCloudServices Setup Guide

## 🚀 Quick Start

### 1. Initialize Git Repo

```bash
cd MeauxCloudServices
git init
git add .
git commit -m "Initial commit: MeauxCloudServices"
```

### 2. Create GitHub Repo

```bash
# Create repo on GitHub named "MeauxCloudServices"
# Then:
git remote add origin https://github.com/ceosamprimeaux/MeauxCloudServices.git
git branch -M main
git push -u origin main
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Set Up Secrets in GCP Secret Manager

```bash
# Supabase (if using)
gcloud secrets create SUPABASE_URL --data-file=- <<< "https://your-project.supabase.co"
gcloud secrets create SUPABASE_KEY --data-file=- <<< "your-anon-key"

# OAuth (if using)
gcloud secrets create OAUTH_CLIENT_ID --data-file=- <<< "your-oauth-client-id"
gcloud secrets create OAUTH_CLIENT_SECRET --data-file=- <<< "your-oauth-secret"
```

### 5. Connect to Cloud Run

1. Go to: https://console.cloud.google.com/run
2. Click "Create Service"
3. Select "Deploy from source repository"
4. Connect GitHub → Select `MeauxCloudServices` repo
5. Configure:
   - **Service name:** `meauxcloudservices`
   - **Region:** `europe-west1`
   - **Authentication:** Allow public access
   - **Build type:** Buildpacks (auto-detected)
   - **Port:** 8080
   - **Memory:** 512Mi
   - **CPU:** 1
   - **Min instances:** 1
   - **Max instances:** 10

6. **Add Environment Variables:**
   - `NODE_ENV` = `production`
   - `SUPABASE_URL` = Reference from Secret Manager
   - `SUPABASE_KEY` = Reference from Secret Manager
   - `ALLOWED_ORIGINS` = `https://yourdomain.com`

7. Click "Create"

### 6. Set Up GitHub Actions Secrets

Go to: https://github.com/ceosamprimeaux/MeauxCloudServices/settings/secrets/actions

Add:
- `GCP_PROJECT_ID` - Your GCP project ID
- `GCP_SA_KEY` - Service account JSON key
- `CLOUDFLARE_API_TOKEN` - (optional, for Cloudflare sync)
- `CLOUDFLARE_ACCOUNT_ID` - (optional, for Cloudflare sync)

### 7. Test Locally

```bash
npm run build
npm start
# Visit http://localhost:8080
```

### 8. Deploy

```bash
git add .
git commit -m "feat: Initial deployment setup"
git push origin main
# Cloud Run auto-deploys!
```

## ✅ What You Get

- ✅ Auto-deployment on every push
- ✅ Scalable (1-10 instances)
- ✅ Secure (secrets in Secret Manager)
- ✅ Production-ready
- ✅ Cloudflare integration ready
- ✅ Full-stack app (backend + frontend)

## 🔄 CI/CD Flow

1. **Push to GitHub** → Triggers GitHub Actions
2. **GitHub Actions** → Builds & deploys to Cloud Run
3. **Cloud Run** → Auto-scales based on traffic
4. **Cloudflare** → (Optional) Syncs static assets

## 📊 Monitoring

- Cloud Run logs: https://console.cloud.google.com/run
- GitHub Actions: https://github.com/ceosamprimeaux/MeauxCloudServices/actions

## 🎯 Next Steps

1. Add OAuth authentication
2. Connect to Supabase database
3. Build out API endpoints
4. Add user management
5. Implement billing/subscription logic
