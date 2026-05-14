import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Profile({ view, user }) {
  const [favorites, setFavorites] = useState([]);
  const [diary, setDiary] = useState([]);
  const [favMoodFilter, setFavMoodFilter] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const f = await api.get('/users/favorites');
        setFavorites(f.data || []);
      } catch (err) { console.warn('fav load', err); }
      try {
        const d = await api.get('/diary/me');
        setDiary(d.data || []);
      } catch (err) { console.warn('diary load', err); }
    };
    load();
  }, []);

  const getMoods = (t) => {
    return Array.isArray(t.moods) ? t.moods : (t.mood ? (Array.isArray(t.mood) ? t.mood : [t.mood]) : []);
  };

  return (
    <div className="profile-container">
      {view === 'profile' && (
        <div className="profile-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: 'var(--grad-primary)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              fontSize: '2rem',
              color: 'var(--bg-dark)',
              fontWeight: '700'
            }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 style={{ margin: 0 }}>{user?.name}</h2>
              <p style={{ color: 'var(--text-mute)', margin: '0.2rem 0 0' }}>{user?.role?.toUpperCase()}</p>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            <div className="input-group">
              <label>Email Address</label>
              <div className="auth-input" style={{ background: 'rgba(255,255,255,0.02)', paddingLeft: '1rem' }}>
                {user?.email}
              </div>
            </div>
            <div className="input-group">
              <label>Account ID</label>
              <div className="auth-input" style={{ background: 'rgba(255,255,255,0.02)', paddingLeft: '1rem', fontSize: '0.9rem', color: 'var(--text-mute)' }}>
                {user?.id || user?._id}
              </div>
            </div>
          </div>
        </div>
      )}

      {(view === 'favorites' || !view) && (
        <section style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.8rem' }}>Your Favorites</h3>
            {favMoodFilter && (
              <button 
                className="mood-btn active" 
                onClick={() => setFavMoodFilter('')}
                style={{ padding: '0.4rem 1rem' }}
              >
                Clear Filter: {favMoodFilter}
              </button>
            )}
          </div>
          
          <div className="track-grid">
            {(favMoodFilter ? favorites.filter(f => {
              const moods = getMoods(f);
              return moods.map(m => String(m).toLowerCase()).includes(favMoodFilter.toLowerCase());
            }) : favorites).map(t => (
              <div key={t._id} className="track-card">
                <div className="track-image-container">
                  <img src={t.coverImage || 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400'} alt="cover" className="track-image" />
                  <div className="play-overlay">
                    <div className="play-circle">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                  </div>
                </div>
                <div className="track-info">
                  <h3 className="track-title">{t.title}</h3>
                  <p className="track-artist">{t.artist}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
                    {getMoods(t).slice(0, 3).map((m, idx) => (
                      <span
                        key={idx}
                        onClick={() => setFavMoodFilter(m)}
                        className={`mood-tag-small ${favMoodFilter === m ? 'active' : ''}`}
                        style={{ cursor: 'pointer', transition: 'var(--transition)' }}
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {favorites.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-mute)', background: 'rgba(255,255,255,0.02)', borderRadius: '16px' }}>
              No favorite songs yet. Start exploring!
            </div>
          )}
        </section>
      )}

      {(view === 'diary' || !view) && (
        <section>
          <h3 style={{ marginBottom: '2rem', fontSize: '1.8rem' }}>Musical Diary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {diary.map(e => (
              <div key={e._id} className="profile-card" style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ 
                  padding: '0.8rem', 
                  background: 'rgba(244, 114, 182, 0.1)', 
                  borderRadius: '12px', 
                  color: 'var(--accent-pink)',
                  flexShrink: 0
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </div>
                <div style={{ flexGrow: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{e.mood}</h4>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-mute)' }}>
                      {new Date(e.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <p style={{ margin: '0 0 1rem', color: 'var(--text-soft)', lineHeight: '1.6' }}>{e.text}</p>
                  {e.track && (
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.8rem', 
                      padding: '0.6rem', 
                      background: 'rgba(255,255,255,0.03)', 
                      borderRadius: '8px',
                      fontSize: '0.9rem'
                    }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
                      <span style={{ color: 'var(--accent-cyan)' }}>{e.track.title}</span>
                      <span style={{ color: 'var(--text-mute)' }}>• {e.track.artist}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {diary.length === 0 && (
              <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-mute)', background: 'rgba(255,255,255,0.02)', borderRadius: '16px' }}>
                Your diary is empty. Log your first mood!
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
