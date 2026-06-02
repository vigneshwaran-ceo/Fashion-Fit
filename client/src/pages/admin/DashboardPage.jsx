import { useState, useEffect } from 'react';
import { FiPackage, FiLayers, FiShoppingCart, FiMessageSquare } from 'react-icons/fi';
import { getDashboardStats } from '../../services/api';
import { formatPrice, formatDate } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    document.title = 'Dashboard — Admin';
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await getDashboardStats();
      setStats(res.data.data);
    } catch (error) {
      console.error('Failed to fetch stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading dashboard...</div>;
  if (!stats) return <div>Failed to load stats.</div>;

  const statCards = [
    { label: 'Total Products', value: stats.totalProducts, icon: <FiPackage />, color: 'purple' },
    { label: 'Total Collections', value: stats.totalCollections, icon: <FiLayers />, color: 'pink' },
    { label: 'Total Orders', value: stats.totalOrders, icon: <FiShoppingCart />, color: 'green' },
    { label: 'Pending Inquiries', value: stats.pendingInquiries, icon: <FiMessageSquare />, color: 'amber' },
  ];

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Welcome back, {user?.name}</h1>
          <p style={{ color: 'var(--color-text-muted)' }}>Here's what's happening with your store today.</p>
        </div>
      </div>

      <div className="stats-grid">
        {statCards.map((stat, i) => (
          <div key={i} className="stat-card">
            <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
            <div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-2" style={{ gap: 'var(--space-6)' }}>
        <div className="data-table-wrapper" style={{ padding: 'var(--space-6)' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--fs-lg)', marginBottom: 'var(--space-4)' }}>Recent Orders</h3>
          {stats.recentOrders?.length === 0 ? (
            <p style={{ color: 'var(--color-text-muted)' }}>No recent orders.</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Order #</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders?.map(order => (
                    <tr key={order._id}>
                      <td style={{ fontFamily: 'monospace' }}>{order.orderNumber}</td>
                      <td>{order.customerName}</td>
                      <td>{formatPrice(order.totalAmount)}</td>
                      <td>
                        <span className={`badge badge-${order.status === 'pending' ? 'warning' : 'success'}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="data-table-wrapper" style={{ padding: 'var(--space-6)' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--fs-lg)', marginBottom: 'var(--space-4)' }}>Recent Inquiries</h3>
          {stats.recentInquiries?.length === 0 ? (
            <p style={{ color: 'var(--color-text-muted)' }}>No recent inquiries.</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Subject</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentInquiries?.map(inquiry => (
                    <tr key={inquiry._id}>
                      <td>{inquiry.name}</td>
                      <td>{inquiry.subject}</td>
                      <td>{formatDate(inquiry.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
