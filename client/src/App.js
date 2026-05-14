import React, { useState, useEffect, useRef } from 'react';
import ReactPlayer from 'react-player';
import Login from './components/Login';
import Register from './components/Register';
import Playlists from './components/Playlists';
import Search from './components/Search';
import Home from './components/Home';
import AdminDashboard from './components/AdminDashboard';
import AdminAddSong from './components/AdminAddSong';
import AdminPanel from './components/AdminPanel';
import Profile from './components/Profile';
import api from './services/api';

export default function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [playingTrack, setPlayingTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Sync Audio Element with state
  useEffect(() => {
    if (!audioRef.current || !playingTrack || playingTrack.isYouTube) return;

    if (isPlaying) {
      const trackUrl = playingTrack.url || playingTrack.audio || '';
      const needsProxy = trackUrl && !trackUrl.includes('soundhelix.com') && !trackUrl.includes('samplelib.com');
      const finalUrl = needsProxy ? `http://localhost:3002/api/tracks/proxy?url=${encodeURIComponent(trackUrl)}` : trackUrl;
      
      if (audioRef.current.src !== finalUrl) {
        audioRef.current.src = finalUrl;
      }
      
      const p = audioRef.current.play();
      if (p) p.catch(e => {
        if (e.name !== 'AbortError' && !e.message.includes('interrupted')) console.error(e);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, playingTrack]);

  const togglePlay = (track) => {
    if (!track) return;

    const isSameTrack = playingTrack && (
      track.isYouTube ? playingTrack.title === track.title : (playingTrack.url || playingTrack.audio) === (track.url || track.audio)
    );

    if (isSameTrack) {
      setIsPlaying(!isPlaying);
    } else {
      // Different track: Stop MP3 if active
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
      setPlayingTrack(track);
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    const raw = localStorage.getItem('auth');
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed.token) api.setToken(parsed.token);
        if (parsed.user) setUser(parsed.user);
        else setUser(parsed);
      } catch (err) {
        console.warn('Failed to parse stored auth:', err);
      }
    }
  }, []);

  const onLogin = (data) => {
    localStorage.setItem('auth', JSON.stringify(data));
    setUser(data.user);
    api.setToken(data.token);
  };

  const logout = () => {
    localStorage.removeItem('auth');
    setUser(null);
    api.setToken(null);
  };

  return (
    <div className="app">
      {/* Hidden Media Elements */}
      <audio 
        ref={audioRef} 
        style={{ display: 'none' }} 
        onEnded={() => {
          setIsPlaying(false);
          setPlayingTrack(null);
        }} 
      />
      <div style={{ position: 'absolute', top: 0, left: 0, width: '1px', height: '1px', opacity: 0, pointerEvents: 'none' }}>
        <ReactPlayer
          url={playingTrack?.isYouTube ? playingTrack.url : ''}
          playing={isPlaying && !!playingTrack?.isYouTube}
          width="100%"
          height="100%"
          volume={1}
          onEnded={() => {
            setIsPlaying(false);
            setPlayingTrack(null);
          }}
        />
      </div>

      <header>
        <div className="header-logo">
          <h1>Soniva</h1>
          <span style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)', letterSpacing: '2px', fontWeight: '700', marginLeft: '0.5rem' }}>PREMIUM</span>
        </div>
        {user && (
          <div className="user-info" style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
            <div 
              onClick={() => user.role !== 'admin' && setActiveTab('profile')} 
              style={{ 
                display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer',
                background: 'rgba(255,255,255,0.05)', padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--glass-border)'
              }}
              className="user-profile-trigger"
            >
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--grad-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--bg-dark)', fontWeight: '700', fontSize: '0.8rem' }}>
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{user.name}</span>
            </div>
            <button onClick={logout} style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '0.5rem 1rem', fontSize: '0.85rem', border: '1px solid rgba(239, 68, 68, 0.2)' }} className="logout-btn">
              Logout
            </button>
          </div>
        )}
      </header>

      {!user ? (
        <div className="auth-page">
          <div className="auth-forms">
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h1 style={{ fontSize: '3.5rem', fontWeight: 800, margin: 0, background: 'var(--grad-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Soniva</h1>
              <p style={{ color: 'var(--text-mute)', fontSize: '1.1rem', marginTop: '0.5rem' }}>Your music. Your world.</p>
            </div>
            {!showRegister ? (
              <div className="auth-glass-card">
                <Login onLogin={onLogin} />
                <p style={{ textAlign: 'center', marginTop: '1rem' }}>
                  Don't have an account? <button onClick={() => setShowRegister(true)}>Sign Up</button>
                </p>
              </div>
            ) : (
              <div className="auth-glass-card">
                <Register onLogin={onLogin} />
                <p style={{ textAlign: 'center', marginTop: '1rem' }}>
                  Already have an account? <button onClick={() => setShowRegister(false)}>Sign In</button>
                </p>
              </div>
            )}
          </div>
        </div>
      ) : user.role === 'admin' ? (
        <AdminPanel user={user} logout={logout} />
      ) : (
        <>
          <nav className="main-navbar" style={{ padding: '0.8rem 3.5rem' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'center', gap: '1.5rem', width: '100%' }}>
              {['home', 'library', 'favorites', 'diary', 'playlists', 'profile'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`nav-item ${activeTab === tab ? 'active' : ''}`}>
                  {tab === 'diary' ? 'Diary Entries' : tab === 'favorites' ? 'Fav Songs' : tab}
                </button>
              ))}
            </div>
          </nav>
          
          <div style={{ 
            padding: '4rem 3.5rem', 
            maxWidth: '1400px', 
            margin: '0 auto', 
            width: '100%', 
            minHeight: '80vh',
            marginBottom: playingTrack ? '140px' : '40px' 
          }}>
            {activeTab === 'home' && <Home onPlay={togglePlay} playingTrack={playingTrack} isPlaying={isPlaying} />}
            {activeTab === 'library' && <Search onPlay={togglePlay} playingTrack={playingTrack} isPlaying={isPlaying} />}
            {activeTab === 'favorites' && <Profile view="favorites" />}
            {activeTab === 'diary' && <Profile view="diary" />}
            {activeTab === 'playlists' && <Playlists user={user} />}
            {activeTab === 'profile' && <Profile view="profile" user={user} />}
          </div>

          {playingTrack && (
            <div className="player-bar">
              <div className="player-info" style={{ flex: '0 0 250px' }}>
                <img src={playingTrack.cover || playingTrack.coverImage} alt="" className="player-img" />
                <div className="player-text">
                  <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '700' }}>{playingTrack.title}</h4>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-mute)' }}>{playingTrack.artist}</p>
                </div>
              </div>

              <div className="player-controls" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div className="control-btns" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <button className="circle-btn" onClick={() => audioRef.current && (audioRef.current.currentTime -= 10)}>⏮</button>
                  <button 
                    className="circle-btn" 
                    style={{ background: 'var(--grad-primary)', color: 'var(--bg-dark)', width: '50px', height: '50px', fontSize: '1.2rem' }} 
                    onClick={() => togglePlay(playingTrack)}
                  >
                    {isPlaying ? '⏸' : '▶'}
                  </button>
                  <button className="circle-btn" onClick={() => audioRef.current && (audioRef.current.currentTime += 10)}>⏭</button>
                </div>
              </div>

              <div className="player-extra" style={{ flex: '0 0 100px', display: 'flex', justifyContent: 'flex-end' }}>
                <button 
                  onClick={() => {
                    if (audioRef.current) {
                      audioRef.current.pause();
                      audioRef.current.src = "";
                    }
                    setIsPlaying(false);
                    setPlayingTrack(null);
                  }}
                  style={{ 
                    background: 'rgba(255,255,255,0.05)', 
                    border: '1px solid var(--glass-border)',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    color: 'var(--text-mute)',
                    fontSize: '1.2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'var(--transition)'
                  }}
                  className="close-player-btn"
                >
                  ×
                </button>
              </div>

              {playingTrack && (playingTrack.url || playingTrack.audio || '').includes('open.spotify.com') && (
                <div style={{ position: 'absolute', bottom: '100%', right: '2rem', marginBottom: '1rem' }}>
                  <iframe 
                    src={`https://open.spotify.com/embed/track/${(playingTrack.url || playingTrack.audio).match(/track\/([a-zA-Z0-9]+)/)?.[1]}`} 
                    width="300" height="80" frameBorder="0" allowtransparency="true" allow="encrypted-media"
                    style={{ borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                  ></iframe>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}