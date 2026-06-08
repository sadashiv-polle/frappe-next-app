'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Dashboard() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/proxy/me', {
          credentials: 'include',
        });
        
        if (response.status === 401) {
          router.push('/login');
          return;
        }
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const userData = await response.json();
        
        if (userData.success) {
          setUser(userData);
        } else {
          router.push('/login');
        }
      } catch (error) {
        console.error('Auth check error:', error);
        router.push('/login');
      } finally {
        setIsLoading(false);
      }
    };
    
    checkAuth();
  }, [router]);

  if (isLoading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>📊</span>
          <span style={styles.logoText}>Frappe Dashboard</span>
        </div>
        
        <nav style={styles.nav}>
          <Link href="/dashboard/customers" style={styles.navItem}>
            <span style={styles.navIcon}>👥</span>
            <span>Customers</span>
          </Link>
          <Link href="/dashboard/users" style={styles.navItem}>
            <span style={styles.navIcon}>👤</span>
            <span>Users</span>
          </Link>
          <Link href="/dashboard/items" style={styles.navItem}>
            <span style={styles.navIcon}>📦</span>
            <span>Items</span>
          </Link>
        </nav>
        
        <button onClick={async () => {
          try {
            await fetch('/api/proxy/logout', { 
              method: 'POST', 
              credentials: 'include' 
            });
            router.push('/login');
          } catch (error) {
            console.error('Logout error:', error);
          }
        }} style={styles.logoutButton}>
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Dashboard</h1>
            <p style={styles.subtitle}>Welcome back, {user?.full_name || 'User'}!</p>
          </div>
          <div style={styles.userBadge}>
            <span style={styles.userIcon}>👋</span>
            <span>{user?.full_name || 'User'}</span>
          </div>
        </div>

        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>👥</div>
            <div>
              <h3 style={styles.statTitle}>Total Customers</h3>
              <p style={styles.statValue}>View all customers</p>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>👤</div>
            <div>
              <h3 style={styles.statTitle}>System Users</h3>
              <p style={styles.statValue}>Manage users</p>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>📦</div>
            <div>
              <h3 style={styles.statTitle}>Inventory Items</h3>
              <p style={styles.statValue}>Manage products</p>
            </div>
          </div>
        </div>

        <div style={styles.welcomeCard}>
          <h2 style={styles.welcomeTitle}>✨ Quick Actions</h2>
          <div style={styles.actionGrid}>
            <Link href="/dashboard/customers" style={styles.actionButton}>
              <span>➕</span> Add Customer
            </Link>
            <Link href="/dashboard/items" style={styles.actionButton}>
              <span>🆕</span> Add Item
            </Link>
            <Link href="/dashboard/users" style={styles.actionButton}>
              <span>👥</span> Manage Users
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  },
  sidebar: {
    width: '280px',
    backgroundColor: '#1a1a2e',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    padding: '30px 20px',
    boxShadow: '2px 0 10px rgba(0,0,0,0.1)',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '20px',
    fontWeight: 'bold',
    padding: '0 16px 30px 16px',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
    marginBottom: '30px',
  },
  logoIcon: {
    fontSize: '28px',
  },
  logoText: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  nav: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    color: '#e0e0e0',
    textDecoration: 'none',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    fontSize: '16px',
  },
  navIcon: {
    fontSize: '20px',
  },
  logoutButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    backgroundColor: 'rgba(220, 53, 69, 0.1)',
    color: '#dc3545',
    border: '1px solid rgba(220, 53, 69, 0.3)',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    marginTop: '20px',
    transition: 'all 0.3s ease',
  },
  main: {
    flex: 1,
    padding: '40px',
    overflowY: 'auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '40px',
    paddingBottom: '20px',
    borderBottom: '2px solid #e0e0e0',
  },
  title: {
    fontSize: '32px',
    color: '#333',
    margin: 0,
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '16px',
    color: '#666',
    margin: 0,
  },
  userBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 20px',
    backgroundColor: 'white',
    borderRadius: '50px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    color: '#333',
  },
  userIcon: {
    fontSize: '20px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  statCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    padding: '25px',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
  },
  statIcon: {
    fontSize: '40px',
  },
  statTitle: {
    fontSize: '14px',
    color: '#666',
    margin: 0,
    marginBottom: '5px',
  },
  statValue: {
    fontSize: '14px',
    color: '#999',
    margin: 0,
  },
  welcomeCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '30px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
  },
  welcomeTitle: {
    fontSize: '20px',
    color: '#333',
    margin: 0,
    marginBottom: '20px',
  },
  actionGrid: {
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap',
  },
  actionButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 20px',
    backgroundColor: '#f8f9fa',
    color: '#495057',
    textDecoration: 'none',
    borderRadius: '8px',
    border: '1px solid #dee2e6',
    transition: 'all 0.3s ease',
    fontSize: '14px',
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '4px solid #e0e0e0',
    borderTop: '4px solid #667eea',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    marginTop: '20px',
    color: '#666',
    fontSize: '16px',
  },
};

// Add this to your global CSS or use a style tag
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .nav-item:hover {
      background-color: rgba(255,255,255,0.1);
      transform: translateX(5px);
    }
    .stat-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    }
    .action-button:hover {
      background-color: #667eea;
      color: white;
      border-color: #667eea;
      transform: translateY(-2px);
    }
    .logout-button:hover {
      background-color: rgba(220, 53, 69, 0.2);
      transform: translateX(5px);
    }
  `;
  document.head.appendChild(style);
}