import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { signIn } from '../auth';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const { data, error: authError } = await signIn(formData.email, formData.password);

      if (authError) {
        setError(authError.message || 'Login failed. Please check your credentials.');
      } else {
        // Login successful - redirect to home or dashboard
        console.log('Login successful:', data);
        window.location.href = '/';
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout title="Login" description="Login to your account">
      <div className="heroBanner" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        minHeight: '80vh',
        padding: '2rem 0'
      }}>
        <div className="container" style={{ 
          maxWidth: '500px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          <div 
            className="featureCard" 
            style={{ 
              width: '100%',
              maxWidth: '450px',
              padding: '3rem',
              background: 'var(--color-card-bg)',
              backdropFilter: 'blur(20px)',
              border: 'var(--border-glass)',
              borderRadius: 'var(--border-radius-lg)',
              boxShadow: 'var(--shadow-card)'
            }}
          >
            <h1 className="text-gradient" style={{ marginBottom: '2rem', textAlign: 'center' }}>
              Welcome Back
            </h1>

            {error && (
              <div style={{
                padding: '1rem',
                marginBottom: '1.5rem',
                backgroundColor: 'rgba(255, 100, 100, 0.1)',
                border: '1px solid rgba(255, 100, 100, 0.3)',
                borderRadius: '8px',
                color: '#ff6b6b',
                textAlign: 'center'
              }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <div style={{ marginBottom: '1.5rem', pointerEvents: 'auto' }}>
                <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-secondary)', pointerEvents: 'auto' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '1rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(0, 255, 255, 0.2)',
                    borderRadius: '12px',
                    color: 'var(--color-text-primary)',
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'border-color 0.3s ease',
                    cursor: 'text',
                    userSelect: 'text',
                    pointerEvents: 'auto',
                    position: 'relative',
                    zIndex: 1
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--color-accent-a)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(0, 255, 255, 0.2)'}
                />
              </div>
              
              <div style={{ marginBottom: '2rem', pointerEvents: 'auto' }}>
                <label htmlFor="password" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-secondary)', pointerEvents: 'auto' }}>
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '1rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(0, 255, 255, 0.2)',
                    borderRadius: '12px',
                    color: 'var(--color-text-primary)',
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'border-color 0.3s ease',
                    cursor: 'text',
                    userSelect: 'text',
                    pointerEvents: 'auto',
                    position: 'relative',
                    zIndex: 1
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--color-accent-a)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(0, 255, 255, 0.2)'}
                />
              </div>
              
              <button
                type="submit"
                disabled={isLoading}
                className="button"
                style={{
                  width: '100%',
                  padding: '1.2rem',
                  fontSize: '1.1rem',
                  marginBottom: '1.5rem'
                }}
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>
            
            <div style={{ textAlign: 'center', color: 'var(--color-text-secondary)', pointerEvents: 'auto' }}>
              <p style={{ marginBottom: '1rem' }}>
                Don't have an account?{' '}
                <Link
                  to="/signup"
                  style={{
                    color: 'var(--color-accent-a)',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    pointerEvents: 'auto',
                    cursor: 'pointer',
                    position: 'relative',
                    zIndex: 1
                  }}
                >
                  Sign up here
                </Link>
              </p>
              <p>
                <Link
                  to="/"
                  style={{
                    color: 'var(--color-text-secondary)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    pointerEvents: 'auto',
                    cursor: 'pointer',
                    position: 'relative',
                    zIndex: 1
                  }}
                >
                  ← Back to Home
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}