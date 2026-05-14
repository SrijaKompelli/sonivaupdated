import React, { useState } from 'react';
import api from '../services/api';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginType, setLoginType] = useState('user'); // 'user' | 'admin'
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password, requiredRole: loginType });
      api.setToken(data.token);
      onLogin(data);
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container" style={{ 
      border: loginType === 'admin' ? '1px solid var(--accent-cyan)' : '1px solid var(--accent-purple)',
      borderRadius: 'var(--radius-lg)',
      padding: '3.5rem',
      background: 'rgba(26, 26, 46, 0.7)',
      backdropFilter: 'blur(30px)',
      boxShadow: loginType === 'admin' ? '0 0 40px rgba(0, 245, 212, 0.1)' : '0 0 40px rgba(157, 78, 221, 0.1)',
      transition: 'var(--transition)'
    }}>
      <div className="login-tabs">
        <button 
          className={`login-tab ${loginType === 'user' ? 'active' : ''}`}
          onClick={() => setLoginType('user')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          User Login
        </button>
        <button 
          className={`login-tab ${loginType === 'admin' ? 'active' : ''}`}
          onClick={() => setLoginType('admin')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          Admin Login
        </button>
      </div>

      <form onSubmit={submit} className="auth-form">
        <div className="input-group">
          <label>{loginType === 'admin' ? 'Admin ID' : 'Email Address'}</label>
          <div className="input-wrapper">
            <span className="input-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </span>
            <input 
              className="auth-input"
              type="email"
              value={email} 
              onChange={e=>setEmail(e.target.value)} 
              placeholder={loginType === 'admin' ? 'admin@soniva.com' : 'name@example.com'} 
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

        <div className="form-options">
          <label className="remember-me">
            <input 
              type="checkbox" 
              checked={rememberMe} 
              onChange={e => setRememberMe(e.target.checked)} 
            />
            Remember me
          </label>
          <a href="#" className="forgot-link" onClick={(e) => e.preventDefault()}>Forgot Password?</a>
        </div>

        <button type="submit" className="submit-btn" disabled={isLoading} style={{ background: loginType === 'admin' ? 'var(--grad-primary)' : 'var(--grad-purple)' }}>
          {isLoading ? (
            <>
              <div className="spinner"></div>
              Authenticating...
            </>
          ) : (
            <>
              Login as {loginType.charAt(0).toUpperCase() + loginType.slice(1)}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </>
          )}
        </button>
      </form>
    </div>
  );
}