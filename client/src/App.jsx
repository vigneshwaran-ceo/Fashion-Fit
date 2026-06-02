import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Contexts
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';

// Layouts & Common
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AdminLayout from './components/layout/AdminLayout';
import ScrollToTop from './components/common/ScrollToTop';
import WhatsAppFloat from './components/common/WhatsAppFloat';

// Public Pages
import HomePage from './pages/HomePage';
import CollectionsPage from './pages/CollectionsPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import OffersPage from './pages/OffersPage';
import OrderPage from './pages/OrderPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';

// Admin Pages
import AdminLoginPage from './pages/AdminLoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import ManageProductsPage from './pages/admin/ManageProductsPage';
import ManageCollectionsPage from './pages/admin/ManageCollectionsPage';
import ManageOffersPage from './pages/admin/ManageOffersPage';
import ViewOrdersPage from './pages/admin/ViewOrdersPage';
import ViewInquiriesPage from './pages/admin/ViewInquiriesPage';

const PublicLayout = ({ children }) => (
  <>
    <Navbar />
    <main style={{ minHeight: 'calc(100vh - var(--navbar-height))' }}>
      {children}
    </main>
    <Footer />
    <WhatsAppFloat />
    <ScrollToTop />
  </>
);

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <WishlistProvider>
          <Router>
            <Toaster position="top-center" toastOptions={{ duration: 4000, style: { background: 'var(--color-surface)', color: 'var(--color-text)' } }} />
            <Routes>
              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<DashboardPage />} />
                <Route path="products" element={<ManageProductsPage />} />
                <Route path="collections" element={<ManageCollectionsPage />} />
                <Route path="offers" element={<ManageOffersPage />} />
                <Route path="orders" element={<ViewOrdersPage />} />
                <Route path="inquiries" element={<ViewInquiriesPage />} />
              </Route>

              {/* Public Routes */}
              <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
              <Route path="/collections" element={<PublicLayout><CollectionsPage /></PublicLayout>} />
              <Route path="/product/:slug" element={<PublicLayout><ProductDetailsPage /></PublicLayout>} />
              <Route path="/offers" element={<PublicLayout><OffersPage /></PublicLayout>} />
              <Route path="/order" element={<PublicLayout><OrderPage /></PublicLayout>} />
              <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />
              <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
            </Routes>
          </Router>
        </WishlistProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
