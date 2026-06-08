"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function UsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/proxy/users', {
        credentials: 'include',
      });
      
      if (response.status === 401) {
        router.push('/login');
        return;
      }
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      const data = await response.json();
      const usersList = data.data || [];
      setUsers(usersList);
    } catch (err: any) {
      console.error("Error loading users:", err);
      setError(err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.errorContainer}>
        <div style={styles.errorCard}>
          <span style={styles.errorIcon}>⚠️</span>
          <h3 style={styles.errorTitle}>Error Loading Users</h3>
          <p style={styles.errorMessage}>{error}</p>
          <button onClick={loadUsers} style={styles.retryButton}>
            Try Again
          </button>
          <Link href="/dashboard" style={styles.backLink}>
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <Link href="/dashboard" style={styles.backButton}>
          ← Back to Dashboard
        </Link>
        <div style={styles.headerContent}>
          <div>
            <h1 style={styles.title}>Users Management</h1>
            <p style={styles.subtitle}>Manage and monitor system users</p>
          </div>
          <div style={styles.statsBadge}>
            <span style={styles.statsNumber}>{users.length}</span>
            <span style={styles.statsLabel}>Total Users</span>
          </div>
        </div>
      </div>

      {users.length === 0 ? (
        <div style={styles.emptyState}>
          <span style={styles.emptyIcon}>👥</span>
          <h3>No Users Found</h3>
          <p>There are no users in the system yet.</p>
        </div>
      ) : (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Username</th>
                <th style={styles.th}>Full Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Last Login</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user.name} style={index % 2 === 0 ? styles.trEven : styles.trOdd}>
                  <td style={styles.td}>
                    <div style={styles.userCell}>
                      <span style={styles.userAvatar}>
                        {user.full_name?.charAt(0) || user.name?.charAt(0) || 'U'}
                      </span>
                      <span style={styles.username}>{user.name}</span>
                    </div>
                  </td>
                  <td style={styles.td}>
                    <strong>{user.full_name || user.first_name || '-'}</strong>
                  </td>
                  <td style={styles.td}>
                    <a href={`mailto:${user.email}`} style={styles.emailLink}>
                      {user.email || '-'}
                    </a>
                  </td>
                  <td style={styles.td}>
                    <span style={user.enabled ? styles.statusActive : styles.statusInactive}>
                      {user.enabled ? '✓ Active' : '✗ Inactive'}
                    </span>
                  </td>
                  <td style={styles.td}>
                    {user.last_login ? (
                      <div>
                        <div>{new Date(user.last_login).toLocaleDateString()}</div>
                        <div style={styles.timeSmall}>
                          {new Date(user.last_login).toLocaleTimeString()}
                        </div>
                      </div>
                    ) : (
                      <span style={styles.neverLogged}>Never</span>
                    )}
                  </td>
                  <td style={styles.td}>
                    <button style={styles.viewButton}>
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    padding: '20px',
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    gap: '16px',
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
  errorContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  },
  errorCard: {
    textAlign: 'center',
    padding: '40px',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    maxWidth: '400px',
  },
  errorIcon: {
    fontSize: '64px',
    display: 'block',
    marginBottom: '16px',
  },
  errorTitle: {
    fontSize: '24px',
    color: '#333',
    marginBottom: '8px',
  },
  errorMessage: {
    color: '#666',
    marginBottom: '24px',
  },
  retryButton: {
    padding: '10px 24px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    marginBottom: '16px',
  },
  backLink: {
    display: 'inline-block',
    color: '#667eea',
    textDecoration: 'none',
    fontSize: '14px',
  },
  header: {
    maxWidth: '1200px',
    margin: '0 auto',
    marginBottom: '24px',
  },
  backButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    color: '#667eea',
    textDecoration: 'none',
    marginBottom: '20px',
    padding: '8px 16px',
    backgroundColor: 'white',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
  },
  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
  },
  title: {
    fontSize: '32px',
    color: '#333',
    margin: 0,
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '14px',
    color: '#666',
    margin: 0,
  },
  statsBadge: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '12px 24px',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
  },
  statsNumber: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#667eea',
  },
  statsLabel: {
    fontSize: '12px',
    color: '#666',
  },
  tableContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: 'white',
    borderRadius: '12px',
    overflow: 'auto',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    textAlign: 'left',
    padding: '16px',
    backgroundColor: '#f8f9fa',
    borderBottom: '2px solid #e0e0e0',
    fontWeight: '600',
    color: '#333',
    fontSize: '14px',
  },
  td: {
    padding: '16px',
    borderBottom: '1px solid #e0e0e0',
    fontSize: '14px',
    color: '#555',
  },
  trEven: {
    backgroundColor: 'white',
  },
  trOdd: {
    backgroundColor: '#fafafa',
  },
  userCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  userAvatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: '#667eea',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  username: {
    fontWeight: '500',
    color: '#333',
  },
  emailLink: {
    color: '#667eea',
    textDecoration: 'none',
  },
  statusActive: {
    display: 'inline-block',
    padding: '4px 12px',
    backgroundColor: '#d4edda',
    color: '#155724',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500',
  },
  statusInactive: {
    display: 'inline-block',
    padding: '4px 12px',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500',
  },
  timeSmall: {
    fontSize: '11px',
    color: '#999',
    marginTop: '4px',
  },
  neverLogged: {
    color: '#999',
    fontStyle: 'italic',
  },
  viewButton: {
    padding: '6px 12px',
    backgroundColor: 'transparent',
    color: '#667eea',
    border: '1px solid #667eea',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    transition: 'all 0.3s ease',
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px',
    backgroundColor: 'white',
    borderRadius: '12px',
    maxWidth: '500px',
    margin: '40px auto',
  },
  emptyIcon: {
    fontSize: '64px',
    display: 'block',
    marginBottom: '16px',
  },
};

// Add animations
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .back-button:hover {
      background-color: #667eea;
      color: white;
    }
    .view-button:hover {
      background-color: #667eea;
      color: white;
    }
    tr:hover {
      background-color: #f0f0f0;
      transition: background-color 0.2s ease;
    }
  `;
  document.head.appendChild(style);
}