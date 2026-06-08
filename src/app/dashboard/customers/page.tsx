"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/proxy/customers', {
        credentials: 'include',
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      const data = await response.json();
      const customerList = data.data || [];
      setCustomers(customerList);
    } catch (err: any) {
      console.error("Error loading customers:", err);
      setError(err.message || "Failed to load customers");
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = customers.filter(customer => {
    const search = searchTerm.toLowerCase();
    return (
      (customer.customer_name?.toLowerCase().includes(search) ||
      customer.name?.toLowerCase().includes(search) ||
      customer.customer_group?.toLowerCase().includes(search) ||
      customer.territory?.toLowerCase().includes(search))
    );
  });

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p>Loading customers...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.errorContainer}>
        <div style={styles.errorCard}>
          <span style={styles.errorIcon}>⚠️</span>
          <h3 style={styles.errorTitle}>Error Loading Customers</h3>
          <p style={styles.errorMessage}>{error}</p>
          <button onClick={loadCustomers} style={styles.retryButton}>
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
            <h1 style={styles.title}>Customers</h1>
            <p style={styles.subtitle}>Manage your customer relationships</p>
          </div>
          <div style={styles.statsBadge}>
            <span style={styles.statsNumber}>{customers.length}</span>
            <span style={styles.statsLabel}>Total Customers</span>
          </div>
        </div>
      </div>

      <div style={styles.searchBar}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          type="text"
          placeholder="Search customers by name, group or territory..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        {searchTerm && (
          <button onClick={() => setSearchTerm("")} style={styles.clearButton}>
            ✕
          </button>
        )}
      </div>

      {filteredCustomers.length === 0 ? (
        <div style={styles.emptyState}>
          {searchTerm ? (
            <>
              <span style={styles.emptyIcon}>🔍</span>
              <h3>No matching customers found</h3>
              <p>Try adjusting your search terms</p>
              <button onClick={() => setSearchTerm("")} style={styles.clearSearchButton}>
                Clear Search
              </button>
            </>
          ) : (
            <>
              <span style={styles.emptyIcon}>👥</span>
              <h3>No Customers Found</h3>
              <p>There are no customers in the system yet.</p>
            </>
          )}
        </div>
      ) : (
        <>
          <div style={styles.resultsInfo}>
            Showing {filteredCustomers.length} of {customers.length} customers
          </div>
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Customer Name</th>
                  <th style={styles.th}>Customer ID</th>
                  <th style={styles.th}>Customer Group</th>
                  <th style={styles.th}>Territory</th>
                  <th style={styles.th}>Email</th>
                  <th style={styles.th}>Phone</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer, index) => (
                  <tr key={customer.name} style={index % 2 === 0 ? styles.trEven : styles.trOdd}>
                    <td style={styles.td}>
                      <div style={styles.customerCell}>
                        <span style={styles.customerAvatar}>
                          {customer.customer_name?.charAt(0) || customer.name?.charAt(0) || 'C'}
                        </span>
                        <strong>{customer.customer_name || customer.name}</strong>
                      </div>
                    </td>
                    <td style={styles.td}>
                      <span style={styles.idBadge}>{customer.name}</span>
                    </td>
                    <td style={styles.td}>
                      <span style={styles.groupBadge}>{customer.customer_group || '-'}</span>
                    </td>
                    <td style={styles.td}>
                      {customer.territory || '-'}
                    </td>
                    <td style={styles.td}>
                      {customer.email_id ? (
                        <a href={`mailto:${customer.email_id}`} style={styles.emailLink}>
                          {customer.email_id}
                        </a>
                      ) : '-'}
                    </td>
                    <td style={styles.td}>
                      {customer.mobile_no || customer.phone || '-'}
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
        </>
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
  searchBar: {
    maxWidth: '1200px',
    margin: '0 auto 20px auto',
    position: 'relative',
  },
  searchIcon: {
    position: 'absolute',
    left: '16px',
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: '18px',
    color: '#999',
  },
  searchInput: {
    width: '100%',
    padding: '12px 16px 12px 48px',
    fontSize: '14px',
    border: '2px solid #e0e0e0',
    borderRadius: '10px',
    outline: 'none',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit',
  },
  clearButton: {
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    color: '#999',
    padding: '4px 8px',
  },
  resultsInfo: {
    maxWidth: '1200px',
    margin: '0 auto 16px auto',
    fontSize: '13px',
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
  customerCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  customerAvatar: {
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
  idBadge: {
    display: 'inline-block',
    padding: '4px 10px',
    backgroundColor: '#e8eaf6',
    color: '#5c6bc0',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '500',
    fontFamily: 'monospace',
  },
  groupBadge: {
    display: 'inline-block',
    padding: '4px 10px',
    backgroundColor: '#e3f2fd',
    color: '#1976d2',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '500',
  },
  emailLink: {
    color: '#667eea',
    textDecoration: 'none',
    fontSize: '13px',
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
  clearSearchButton: {
    marginTop: '16px',
    padding: '8px 20px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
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
      background-color: #f0f0f0 !important;
      transition: background-color 0.2s ease;
    }
    input:focus {
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
  `;
  document.head.appendChild(style);
}