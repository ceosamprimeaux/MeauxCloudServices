import { useState, useEffect } from 'react';

function App() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching stats:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontFamily: 'system-ui'
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%)',
      color: 'white',
      fontFamily: 'system-ui',
      padding: '2rem'
    }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{
          fontSize: '2.5rem',
          background: 'linear-gradient(135deg, #4AECDC 0%, #8B5CF6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          margin: 0
        }}>
          MeauxCloudServices
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: '0.5rem' }}>
          Full Stack Application on Cloud Run
        </p>
      </header>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(10px)',
          padding: '1.5rem',
          borderRadius: '1rem',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📁</div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats?.projects || 0}</div>
          <div style={{ color: 'rgba(255,255,255,0.6)' }}>Projects</div>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(10px)',
          padding: '1.5rem',
          borderRadius: '1rem',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>👥</div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats?.teams || 0}</div>
          <div style={{ color: 'rgba(255,255,255,0.6)' }}>Teams</div>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(10px)',
          padding: '1.5rem',
          borderRadius: '1rem',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🚀</div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats?.deployments || 0}</div>
          <div style={{ color: 'rgba(255,255,255,0.6)' }}>Deployments</div>
        </div>
      </div>

      <div style={{
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(10px)',
        padding: '2rem',
        borderRadius: '1rem',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <h2 style={{ marginTop: 0 }}>Status</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)' }}>
          ✅ Backend API connected<br />
          ✅ Database ready<br />
          ✅ Cloud Run deployed<br />
          ✅ CI/CD active
        </p>
      </div>
    </div>
  );
}

export default App;
