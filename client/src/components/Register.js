import React, { useState } from 'react';
import api from '../services/api';

export default function Register({ onLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [isLoading, setIsLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const { data } = await api.post('/auth/register', { name, email, password, role });
      api.setToken(data.token);
      onLogin(data);
    } catch (err) {
      alert(err.response?.data?.message || 'Register failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.8rem', fontWeight: '700' }}>Create Account</h2>
      
      <form onSubmit={submit} className="auth-form">
        <div className="input-group">
          <label>Full Name</label>
          <div className="input-wrapper">
            <span className="input-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </span>
            <input 
              className="auth-input"
              value={name} 
              onChange={e=>setName(e.target.value)} 
              placeholder="John Doe" 
              required
            />
          </div>
        </div>

        <div className="input-group">
          <label>Email Address</label>
          <div className="input-wrapper">
            <span className="input-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </span>
            <input 
              className="auth-input"
              type="email"
              value={email} 
              onChange={e=>setEmail(e.target.value)} 
              placeholder="name@example.com" 
              required
            />
          </div>
        </div>

        <div className="input-group">
          <label>Password</label>
          <div className="input-wrapper">
            <span className="input-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            </span>
            <input 
              className="auth-input"
              type="password" 
              value={password} 
              onChange={e=>setPassword(e.target.value)} 
              placeholder="••••••••" 
              required
            />
          </div>
        </div>

        <div className="input-group">
          <label>Role</label>
          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.2rem' }}>
            <label className="remember-me">
              <input type="radio" name="role" value="user" checked={role==='user'} onChange={()=>setRole('user')} /> 
              User
            </label>
            <label className="remember-me">
              <input type="radio" name="role" value="admin" checked={role==='admin'} onChange={()=>setRole('admin')} /> 
              Admin
            </label>
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-mute)', marginTop: '0.4rem' }}>
            * Admin role is only granted if no admin accounts exist.
          </p>
        </div>

        <button type="submit" className="submit-btn" disabled={isLoading}>
          {isLoading ? (
            <>
              <div className="spinner"></div>
              Creating Account...
            </>
          ) : (
            <>
              Sign Up
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="17" y1="11" x2="23" y2="11"/></svg>
            </>
          )}
        </button>
      </form>
    </div>
  );
}