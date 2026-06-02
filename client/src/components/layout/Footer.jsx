import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiTwitter, FiSend } from 'react-icons/fi';
import { SHOP_INFO } from '../../utils/constants';
import { subscribeNewsletter } from '../../services/api';
import toast from 'react-hot-toast';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      await subscribeNewsletter(email);
      toast.success('Subscribed successfully!');
      setEmail('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Subscription failed');
    }
  };

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">✦ Fashion Fit</div>
            <p>
              Your one-stop destination for trendy and elegant fashion. 
              We bring you the latest collections with unmatched quality and style.
            </p>
            <div className="footer-social">
              <a href={SHOP_INFO.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FiInstagram /></a>
              <a href={SHOP_INFO.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FiFacebook /></a>
              <a href={SHOP_INFO.social.twitter} target="_blank" rel="noreferrer" aria-label="Twitter"><FiTwitter /></a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/collections">Collections</Link>
              <Link to="/offers">Offers</Link>
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Categories</h4>
            <div className="footer-links">
              <Link to="/collections?category=women">Women's Wear</Link>
              <Link to="/collections?category=men">Men's Wear</Link>
              <Link to="/collections?category=kids">Kids Wear</Link>
              <Link to="/collections?style=traditional">Traditional</Link>
              <Link to="/collections?style=party">Party Wear</Link>
            </div>
          </div>

          <div className="footer-newsletter">
            <h4 className="footer-heading">Newsletter</h4>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--color-text-muted)' }}>
              Subscribe to get updates on new collections and exclusive offers.
            </p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                id="newsletter-email"
              />
              <button type="submit" aria-label="Subscribe">
                <FiSend />
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Fashion Fit. All rights reserved.</p>
          <p>Designed with ❤️ for fashion lovers</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
