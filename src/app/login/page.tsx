'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/proxy/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usr: email, pwd: password }),
        credentials: 'include',
      });
      
      const data = await response.json();
      
      console.log('Login response:', data);
      
      if (response.ok && (data.message === 'Logged In' || data.success === true)) {
        router.push('/dashboard');
      } else {
        setError(data.message || data.exception || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftPanel}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>📊</span>
          <span style={styles.logoText}>Frappe Dashboard</span>
        </div>
        <div style={styles.hero}>
          <h1 style={styles.heroTitle}>Welcome Back</h1>
          <p style={styles.heroSubtitle}>Sign in to access your dashboard and manage your business</p>
        </div>
        <div style={styles.features}>
          <div style={styles.feature}>
            <span style={styles.featureIcon}>📦</span>
            <div>
              <h3>Inventory Management</h3>
              <p>Track and manage your products</p>
            </div>
          </div>
          <div style={styles.feature}>
            <span style={styles.featureIcon}>👥</span>
            <div>
              <h3>Customer Management</h3>
              <p>Manage customer relationships</p>
            </div>
          </div>
          <div style={styles.feature}>
            <span style={styles.featureIcon}>📊</span>
            <div>
              <h3>Analytics Dashboard</h3>
              <p>Real-time business insights</p>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.rightPanel}>
        <div style={styles.loginCard}>
          <div style={styles.loginHeader}>
            <h2 style={styles.loginTitle}>Sign In</h2>
            <p style={styles.loginSubtitle}>Enter your credentials to access your account</p>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <span style={styles.labelIcon}>📧</span>
                Email / Username
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                placeholder="admin@example.com"
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <span style={styles.labelIcon}>🔒</span>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
                placeholder="Enter your password"
                style={styles.input}
              />
            </div>

            {error && (
              <div style={styles.errorContainer}>
                <span style={styles.errorIcon}>⚠️</span>
                <p style={styles.errorMessage}>{error}</p>
              </div>
            )}

            <button 
              type="submit" 
              disabled={isLoading}
              style={isLoading ? styles.buttonDisabled : styles.button}
            >
              {isLoading ? (
                <>
                  <span style={styles.spinner}></span>
                  Logging in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div style={styles.demoCredentials}>
            <p style={styles.demoTitle}>Demo Credentials</p>
            <div style={styles.demoInfo}>
              <span>Username: Administrator</span>
              <span>Password: ******</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  },
  leftPanel: {
    flex: 1,
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '60px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '60px',
  },
  logoIcon: {
    fontSize: '32px',
  },
  logoText: {
    background: 'linear-gradient(135deg, #fff 0%, #e0e0e0 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  hero: {
    marginBottom: '60px',
  },
  heroTitle: {
    fontSize: '48px',
    marginBottom: '16px',
    fontWeight: 'bold',
  },
  heroSubtitle: {
    fontSize: '18px',
    opacity: 0.9,
    lineHeight: '1.6',
  },
  features: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  feature: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '16px',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: '12px',
    backdropFilter: 'blur(10px)',
  },
  featureIcon: {
    fontSize: '32px',
  },
  rightPanel: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px',
  },
  loginCard: {
    maxWidth: '450px',
    width: '100%',
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '48px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
  },
  loginHeader: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  loginTitle: {
    fontSize: '32px',
    color: '#333',
    marginBottom: '8px',
    fontWeight: '600',
  },
  loginSubtitle: {
    fontSize: '14px',
    color: '#666',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#333',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  labelIcon: {
    fontSize: '16px',
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    fontSize: '14px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    outline: 'none',
    fontFamily: 'inherit',
  },
  errorContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px',
    backgroundColor: '#fee',
    borderRadius: '8px',
    border: '1px solid #fcc',
  },
  errorIcon: {
    fontSize: '16px',
  },
  errorMessage: {
    color: '#dc3545',
    fontSize: '14px',
    margin: 0,
    flex: 1,
  },
  button: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },
  buttonDisabled: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#ccc',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'not-allowed',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },
  spinner: {
    width: '16px',
    height: '16px',
    border: '2px solid rgba(255,255,255,0.3)',
    borderTop: '2px solid white',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  demoCredentials: {
    marginTop: '32px',
    paddingTop: '24px',
    borderTop: '1px solid #e0e0e0',
    textAlign: 'center',
  },
  demoTitle: {
    fontSize: '12px',
    color: '#999',
    marginBottom: '8px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  demoInfo: {
    fontSize: '12px',
    color: '#666',
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
  },
};

// Add animation for spinner
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    input:focus {
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    button:hover:not(:disabled) {
      background-color: #5a67d8;
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
    }
  `;
  document.head.appendChild(style);
}