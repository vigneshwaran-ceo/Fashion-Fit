import { NavLink, Outlet, Navigate } from 'react-router-dom';
import { FiGrid, FiPackage, FiLayers, FiTag, FiShoppingCart, FiMessageSquare } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const AdminLayout = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="loading-page"><div className="spinner"></div></div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const sidebarLinks = [
    { path: '/admin', label: 'Dashboard', icon: <FiGrid />, end: true },
    { path: '/admin/products', label: 'Products', icon: <FiPackage /> },
    { path: '/admin/collections', label: 'Collections', icon: <FiLayers /> },
    { path: '/admin/offers', label: 'Offers', icon: <FiTag /> },
    { path: '/admin/orders', label: 'Orders', icon: <FiShoppingCart /> },
    { path: '/admin/inquiries', label: 'Inquiries', icon: <FiMessageSquare /> },
  ];

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar" id="admin-sidebar">
        <div style={{ padding: '0 var(--space-6)', marginBottom: 'var(--space-6)' }}>
          <span className="badge badge-primary" style={{ fontSize: 'var(--fs-xs)' }}>Admin Panel</span>
        </div>
        {sidebarLinks.map(link => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.end}
            className={({ isActive }) => `admin-sidebar-link ${isActive ? 'active' : ''}`}
            id={`admin-nav-${link.label.toLowerCase()}`}
          >
            <span className="icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </aside>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
