// MeauxCloudServices - Full Stack Server for Cloud Run
// Optimized for scalability and Cloud Run compatibility

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = process.env.PORT || 8080;

// ============================================
// Middleware
// ============================================

app.use(helmet({
  contentSecurityPolicy: false, // Adjust for your needs
  crossOriginEmbedderPolicy: false
}));
app.use(compression());
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// ============================================
// Health Check (Cloud Run requirement)
// ============================================

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    service: 'meauxcloudservices',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0'
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'meauxcloudservices'
  });
});

// ============================================
// Database Connection (Supabase/Cloud SQL)
// ============================================

let db = null;
let supabase = null;

// Supabase connection
if (process.env.SUPABASE_URL && process.env.SUPABASE_KEY) {
  const { createClient } = await import('@supabase/supabase-js');
  supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
  console.log('✅ Supabase connected');
}

// Cloud SQL connection (if configured)
if (process.env.CLOUD_SQL_CONNECTION_NAME) {
  const { Pool } = await import('pg');
  db = new Pool({
    host: `/cloudsql/${process.env.CLOUD_SQL_CONNECTION_NAME}`,
    database: process.env.DB_NAME || 'meauxos',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD,
    port: 5432,
  });
  console.log('✅ Cloud SQL connected');
}

// ============================================
// API Routes
// ============================================

// Organizations
app.get('/api/organizations', async (req, res) => {
  try {
    if (supabase) {
      const { data, error } = await supabase
        .from('organizations')
        .select('*');
      if (error) throw error;
      return res.json(data || []);
    }
    res.json([]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Teams
app.get('/api/teams', async (req, res) => {
  try {
    if (supabase) {
      const { data, error } = await supabase
        .from('teams')
        .select('*');
      if (error) throw error;
      return res.json(data || []);
    }
    res.json([]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Projects
app.get('/api/projects', async (req, res) => {
  try {
    if (supabase) {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return res.json(data || []);
    }
    res.json([]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/projects', async (req, res) => {
  try {
    if (supabase) {
      const { data, error } = await supabase
        .from('projects')
        .insert([{ ...req.body, created_at: new Date().toISOString() }])
        .select()
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    res.status(201).json({ id: Date.now(), ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Dashboard Stats
app.get('/api/dashboard/stats', async (req, res) => {
  try {
    if (supabase) {
      const [projects, teams, users] = await Promise.all([
        supabase.from('projects').select('id', { count: 'exact' }),
        supabase.from('teams').select('id', { count: 'exact' }),
        supabase.from('users').select('id', { count: 'exact' })
      ]);

      res.json({
        projects: projects.count || 0,
        teams: teams.count || 0,
        users: users.count || 0,
        deployments: 0
      });
      return;
    }
    res.json({ projects: 0, teams: 0, users: 0, deployments: 0 });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// Static Files (Frontend)
// ============================================

app.use(express.static(join(__dirname, 'dist')));

// SPA fallback - serve index.html for all routes
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, 'dist', 'index.html'));
});

// ============================================
// Error Handling
// ============================================

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message
  });
});

// ============================================
// Start Server
// ============================================

app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 MeauxCloudServices running on port ${port}`);
  console.log(`📡 API: http://localhost:${port}/api`);
  console.log(`🌐 Frontend: http://localhost:${port}`);
  console.log(`🗄️  Database: ${supabase ? 'Supabase' : db ? 'Cloud SQL' : 'None'}`);
  console.log(`🔒 Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  if (db) db.end();
  process.exit(0);
});
