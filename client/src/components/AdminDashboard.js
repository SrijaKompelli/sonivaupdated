import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/admin/stats');
        setStats(data);
      } catch (err) { console.warn(err); }
    };
    load();
  }, []);

  if (!stats) return (
    <div className="profile-card" style={{ textAlign: 'center', padding: '4rem' }}>
      <div className="spinner" style={{ margin: '0 auto 1rem' }}></div>
      <p>Loading admin metrics...</p>
    </div>
  );

  const metrics = [
    { label: 'Total Users', value: stats.users, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
    { label: 'Playlists', value: stats.playlists, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg> },
    { label: 'Total Tracks', value: stats.tracks, icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg> }
  ];

  return (
    <div className="admin-dashboard-container">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
        <div style={{ padding: '0.8rem', background: 'rgba(0, 245, 212, 0.1)', borderRadius: '12px', color: 'var(--accent-cyan)' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
        </div>
        <h2 style={{ margin: 0, fontSize: '1.8rem', fontWeight: 800 }}>Admin Overview</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
        {metrics.map((m, i) => (
          <div key={i} className="metric-card">
            <div style={{ color: 'var(--accent-cyan)', marginBottom: '1.2rem' }}>{m.icon}</div>
            <div style={{ fontSize: '2.8rem', fontWeight: '800', color: '#fff', marginBottom: '0.5rem' }}>{m.value}</div>
            <div style={{ fontSize: '1rem', color: 'var(--text-mute)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}