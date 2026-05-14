import React, { useState, useEffect } from 'react';
import api from '../services/api';

const songs = [
  {
    title: "Naatu Naatu",
    artist: "Rahul Sipligunj",
    language: "Telugu",
    image: "/images/natu_natu.jpg",
    audio: "https://samplelib.com/lib/preview/mp3/sample-15s.mp3"
  },
  {
    title: "Butta Bomma",
    artist: "Armaan Malik",
    language: "Telugu",
    image: "/images/butta_bomma.jpg",
    audio: "https://samplelib.com/lib/preview/mp3/sample-12s.mp3"
  },
  {
    title: "Kesariya",
    artist: "Arijit Singh",
    language: "Hindi",
    image: "/images/kesariya.jpg",
    audio: "https://samplelib.com/lib/preview/mp3/sample-9s.mp3"
  },
  {
    title: "Tum Hi Ho",
    artist: "Arijit Singh",
    language: "Hindi",
    image: "/images/tum_hi_ho.jpeg",
    audio: "https://samplelib.com/lib/preview/mp3/sample-6s.mp3"
  },
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    language: "English",
    image: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
    audio: "https://samplelib.com/lib/preview/mp3/sample-3s.mp3"
  },
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    language: "English",
    image: "/images/blinding_lights.webp",
    audio: "https://samplelib.com/lib/preview/mp3/sample-15s.mp3"
  }
];

export default function Home({ onPlay }) {
  const [adminTracks, setAdminTracks] = useState([]);

  useEffect(() => {
    const fetchAdminTracks = async () => {
      try {
        const { data } = await api.get('/tracks');
        setAdminTracks(data || []);
      } catch (err) {
        console.error('Failed to fetch admin tracks:', err);
      }
    };
    fetchAdminTracks();
  }, []);

  const sections = [
    { name: "Mixed Songs", songs: songs }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="home-hero" style={{ 
        padding: '4rem 0', 
        marginBottom: '4rem', 
        background: 'var(--grad-hero)',
        borderRadius: 'var(--radius-lg)',
        textAlign: 'center',
        border: '1px solid var(--glass-border)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
      }}>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <h1 style={{ 
            fontSize: '4.5rem', 
            fontWeight: 800, 
            marginBottom: '1rem',
            background: 'var(--grad-primary)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-2px',
            filter: 'drop-shadow(0 0 15px rgba(0, 245, 212, 0.4))'
          }}>
            Feel Every Beat 🎵
          </h1>
          <p style={{ 
            fontSize: '1.3rem', 
            color: 'var(--text-soft)', 
            maxWidth: '700px', 
            margin: '0 auto',
            lineHeight: 1.6,
            opacity: 0.9,
            fontWeight: 500
          }}>
            Experience music in a futuristic dimension.
            Curated Telugu, Hindi, and English tracks for the modern soul.
          </p>
        </div>
        {/* Futuristic Orbs */}
        <div style={{ position: 'absolute', top: '-20%', left: '-10%', width: '400px', height: '400px', background: 'var(--accent-purple)', filter: 'blur(150px)', opacity: 0.2, zIndex: 1 }}></div>
        <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '400px', height: '400px', background: 'var(--accent-cyan)', filter: 'blur(150px)', opacity: 0.15, zIndex: 1 }}></div>
      </section>

      {/* Categories */}
      {sections.map((section, idx) => (
        <div key={idx} style={{ marginBottom: '4rem' }}>
          <div style={{ 
            display: 'flex', 
            width: '100%',
            justifyContent: 'space-between', 
            alignItems: 'flex-end', 
            marginBottom: '1.8rem', 
            borderBottom: '1px solid rgba(255,255,255,0.06)', 
            paddingBottom: '0.8rem' 
          }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 700, margin: 0 }}>{section.name}</h2>
            <span style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: 600, cursor: 'pointer' }}>See All →</span>
          </div>

          <div className="track-grid">
            {section.songs.map((track, i) => (
              <div key={i} className="track-card">
                <div className="track-image-container">
                  <img src={track.image} alt={track.title} className="track-image" />
                  <div className="play-overlay" onClick={() => onPlay(track)}>
                    <div className="play-circle">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                  </div>
                </div>
                <div className="track-info">
                  <div className="track-title">{track.title}</div>
                  <div className="track-artist">{track.artist}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Admin Added Tracks Section */}
      {adminTracks.length > 0 && (
        <div style={{ marginBottom: '4rem' }}>
          <div style={{ 
            display: 'flex', 
            width: '100%',
            justifyContent: 'space-between', 
            alignItems: 'flex-end', 
            marginBottom: '1.8rem', 
            borderBottom: '1px solid rgba(0, 245, 212, 0.2)', 
            paddingBottom: '0.8rem' 
          }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 700, margin: 0, color: 'var(--accent-cyan)' }}>Recently Added by Admin</h2>
            <span style={{ fontSize: '0.85rem', color: 'var(--accent-purple)', fontWeight: 600, cursor: 'pointer' }}>NEW RELEASES</span>
          </div>

          <div className="track-grid">
            {adminTracks.map((track, i) => (
              <div key={track._id || i} className="track-card">
                <div className="track-image-container">
                  <img src={track.coverImage} alt={track.title} className="track-image" />
                  <div className="play-overlay" onClick={() => onPlay(track)}>
                    <div className="play-circle">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                  </div>
                </div>
                <div className="track-info">
                  <div className="track-title">{track.title}</div>
                  <div className="track-artist">{track.artist}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
