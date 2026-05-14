import React, { useState, useEffect, useRef } from 'react';
import api from '../services/api';

const ActionMenu = ({ track, onAddFavorite, onAddDiary, onAddToPlaylist }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="action-menu" ref={menuRef} style={{ position: 'relative' }}>
      <button 
        className="three-dots" 
        onClick={(e) => { e.stopPropagation(); setIsOpen(!isOpen); }}
        style={{ 
          background: 'rgba(255,255,255,0.05)', 
          border: '1px solid var(--glass-border)',
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-mute)',
          fontSize: '1.2rem',
          transition: 'var(--transition)'
        }}
      >
        ⋮
      </button>
      {isOpen && (
        <div className="menu-dropdown modern-dropdown">
          <button className="menu-item" onClick={(e) => { e.stopPropagation(); onAddFavorite(track); setIsOpen(false); }}>
            <span className="icon">❤</span> <span>Add to Favorites</span>
          </button>
          <button className="menu-item" onClick={(e) => { e.stopPropagation(); onAddDiary(track); setIsOpen(false); }}>
            <span className="icon">📝</span> <span>Add Diary Note</span>
          </button>
          <button className="menu-item" onClick={(e) => { e.stopPropagation(); onAddToPlaylist(track); setIsOpen(false); }}>
            <span className="icon">➕</span> <span>Add to Playlist</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default function Search({ onPlay, playingTrack, isPlaying }) {
  const [q, setQ] = useState('');
  const [tracks, setTracks] = useState([]);
  const [moodFilterState, setMoodFilterState] = useState('');
  const [loading, setLoading] = useState(true);
  const [allTracks, setAllTracks] = useState([]);

  useEffect(() => {
    loadTracks();
  }, []);

  const loadTracks = async () => {
    try {
      const { data } = await api.get('/tracks');
      const normalized = (data || []).map(t => ({
        ...t,
        moods: Array.isArray(t.moods) ? t.moods : (Array.isArray(t.mood) ? t.mood : (t.mood ? [t.mood] : []))
      }));
      setTracks(normalized);
      setAllTracks(normalized);
      setLoading(false);
    } catch (err) {
      console.error('Failed to load tracks:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchByMood = async () => {
      if (!moodFilterState) {
        setTracks(allTracks);
        return;
      }
      try {
        const { data } = await api.get('/tracks', { params: { mood: moodFilterState } });
        const normalized = (data || []).map(t => ({
          ...t,
          moods: Array.isArray(t.moods) ? t.moods : (Array.isArray(t.mood) ? t.mood : (t.mood ? [t.mood] : [])),
          hasPreview: !!t.url
        }));
        setTracks(normalized);
      } catch (err) {
        console.error('Failed to fetch tracks by mood:', err);
      }
    };
    fetchByMood();
  }, [moodFilterState, allTracks]);

  const search = async (e) => {
    e?.preventDefault();
    try {
      const { data } = await api.get('/tracks/search', { params: { q } });
      setTracks(data);
    } catch (err) {
      console.error('Search failed:', err);
    }
  };

  const addFavorite = async (track) => {
    try {
      const payload = track._id ? { trackId: track._id } : { url: track.url, title: track.title, artist: track.artist, genre: track.genre, coverImage: track.coverImage };
      await api.post('/users/favorites', payload);
      alert('Added to favorites');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add favorite');
    }
  };

  const addDiary = async (track) => {
    try {
      const mood = prompt('Enter mood:');
      if (!mood) return;
      const notes = prompt('Optional notes:');
      let trackId = track._id || track.id;
      if (!trackId || typeof trackId !== 'string' || trackId.length < 10) {
        const favResp = await api.post('/users/favorites', { 
          url: track.url, title: track.title, artist: track.artist, genre: track.genre, coverImage: track.coverImage 
        });
        trackId = favResp.data.trackId;
      }
      await api.post('/diary', { track: trackId, mood, text: notes });
      alert('Diary entry added successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add diary entry');
    }
  };

  const addToPlaylist = async (track) => {
    try {
      const { data: lists } = await api.get('/playlists/me');
      const listNames = lists.map((l, i) => `${i+1}. ${l.title}`).join('\n');
      const choice = prompt('Choose playlist number:\n' + listNames);
      const idx = parseInt(choice || '', 10) - 1;
      if (isNaN(idx) || idx < 0 || idx >= lists.length) return alert('Invalid choice');
      const playlist = lists[idx];
      let trackId = track._id || track.id;
      const updatedTracks = Array.isArray(playlist.tracks) ? [...playlist.tracks.map(t=>t._id || t), trackId] : [trackId];
      await api.put(`/playlists/${playlist._id}`, { tracks: updatedTracks });
      alert('Track added to playlist successfully!');
    } catch (err) {
      alert('Failed to add to playlist');
    }
  };

  const filteredTracks = tracks.filter(track => {
    if (q) {
      const ql = q.toLowerCase();
      if (track.title.toLowerCase().includes(ql) || track.artist.toLowerCase().includes(ql)) return true;
    }
    if (moodFilterState) {
      const mf = moodFilterState.toLowerCase();
      const moods = Array.isArray(track.moods) ? track.moods : [track.mood];
      if (moods.map(m=>String(m).toLowerCase()).includes(mf)) return true;
      return false;
    }
    return true;
  });

  const moodFilter = (m) => {
    if (moodFilterState === m) setMoodFilterState('');
    else setMoodFilterState(m);
  };

  if (loading) return <div className="search-box">Loading...</div>;

  return (
    <div className="search-container">
      <div className="search-inner">
        <h2 style={{ marginBottom: '1.5rem', fontWeight: 700 }}>
          {moodFilterState ? `${moodFilterState.charAt(0).toUpperCase() + moodFilterState.slice(1)} Mix` : 'Discover Trending'}
        </h2>
        <div className="mood-container">
          {['happy', 'sad', 'study', 'devotional', 'love'].map(mood => (
            <button 
              key={mood}
              className={`mood-btn ${moodFilterState === mood ? 'active' : ''}`}
              onClick={() => moodFilter(mood)}
            >
              {mood.charAt(0).toUpperCase() + mood.slice(1)}
            </button>
          ))}
        </div>
        <form onSubmit={search}>
          <input 
            className="search-field"
            value={q} 
            onChange={e => setQ(e.target.value)}
            placeholder="Search by title or artist..."
          />
        </form>
      </div>
      
      <div className="track-grid">
        {filteredTracks.map(track => {
          const isActive = playingTrack && playingTrack.url === track.url;
          const isSongPlaying = isActive && isPlaying;
          return (
            <div key={track.url} className="track-card">
              <div className="track-image-container">
                <img src={track.coverImage} alt={track.title} className="track-image" />
                <div className="play-overlay" onClick={() => onPlay(track)}>
                  <div className="play-circle">
                    {isSongPlaying ? '⏸️' : '▶️'}
                  </div>
                </div>
              </div>
              <div className="track-info">
                <h3 className="track-title" style={{ color: isActive ? 'var(--accent-cyan)' : '#fff' }}>{track.title}</h3>
                <p className="track-artist">{track.artist}</p>
                <div className="track-actions" style={{ marginTop: '1.2rem' }}>
                  <ActionMenu
                    track={track}
                    onAddFavorite={addFavorite}
                    onAddDiary={addDiary}
                    onAddToPlaylist={addToPlaylist}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}