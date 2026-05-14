import React, { useState } from 'react';
import api from '../services/api';

export default function AdminAddSong() {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [genre, setGenre] = useState('');
  const [url, setUrl] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [moods, setMoods] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const payload = { title, artist, genre, url, coverImage };
      const moodArr = moods.split(',').map(m => m.trim()).filter(Boolean);
      if (moodArr.length) payload.mood = moodArr;
      
      await api.post('/tracks', payload);
      alert('Track added successfully!');
      setTitle(''); setArtist(''); setGenre(''); setUrl(''); setCoverImage(''); setMoods('');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add track');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="profile-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
        <div style={{ padding: '0.8rem', background: 'rgba(34, 211, 238, 0.1)', borderRadius: '12px', color: 'var(--accent-cyan)' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
        </div>
        <h3 style={{ margin: 0, fontSize: '1.5rem' }}>Add New Music Track</h3>
      </div>

      <form onSubmit={submit} className="auth-form" style={{ maxWidth: '600px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div className="input-group">
            <label>Track Title</label>
            <input 
              className="auth-input" 
              style={{ paddingLeft: '1rem' }} 
              value={title} 
              onChange={e=>setTitle(e.target.value)} 
              placeholder="e.g. Midnight City" 
              required 
            />
          </div>
          <div className="input-group">
            <label>Artist Name</label>
            <input 
              className="auth-input" 
              style={{ paddingLeft: '1rem' }} 
              value={artist} 
              onChange={e=>setArtist(e.target.value)} 
              placeholder="e.g. M83" 
              required 
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div className="input-group">
            <label>Genre</label>
            <input 
              className="auth-input" 
              style={{ paddingLeft: '1rem' }} 
              value={genre} 
              onChange={e=>setGenre(e.target.value)} 
              placeholder="e.g. Electronic" 
              required 
            />
          </div>
          <div className="input-group">
            <label>Moods (Comma separated)</label>
            <input 
              className="auth-input" 
              style={{ paddingLeft: '1rem' }} 
              value={moods} 
              onChange={e=>setMoods(e.target.value)} 
              placeholder="e.g. Chill, Energetic" 
            />
          </div>
        </div>

        <div className="input-group">
          <label>Audio URL</label>
          <input 
            className="auth-input" 
            style={{ paddingLeft: '1rem' }} 
            value={url} 
            onChange={e=>setUrl(e.target.value)} 
            placeholder="https://example.com/audio.mp3" 
            required 
          />
        </div>

        <div className="input-group">
          <label>Cover Image URL</label>
          <input 
            className="auth-input" 
            style={{ paddingLeft: '1rem' }} 
            value={coverImage} 
            onChange={e=>setCoverImage(e.target.value)} 
            placeholder="https://example.com/image.jpg" 
          />
        </div>

        <button type="submit" className="submit-btn" disabled={isLoading} style={{ width: 'fit-content', padding: '0 2.5rem' }}>
          {isLoading ? (
            <>
              <div className="spinner"></div>
              Uploading...
            </>
          ) : (
            <>
              Publish Track
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
