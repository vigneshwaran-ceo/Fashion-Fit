import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShoppingBag, FiPhone, FiStar, FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi';
import { motion } from 'framer-motion';
import ProductCard from '../components/products/ProductCard';
import { getFeaturedProducts, getTrendingProducts, getActiveOffers } from '../services/api';
import { CATEGORIES, STYLES } from '../utils/constants';
import { formatPrice } from '../utils/helpers';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const staggerChildren = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 },
};

const CountdownTimer = ({ endDate }) => {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const diff = new Date(endDate) - new Date();
      if (diff <= 0) { clearInterval(timer); return; }
      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [endDate]);

  return (
    <div className="countdown">
      {Object.entries(time).map(([label, value]) => (
        <div key={label} className="countdown-block">
          <div className="countdown-value">{String(value).padStart(2, '0')}</div>
          <div className="countdown-label">{label}</div>
        </div>
      ))}
    </div>
  );
};

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [trending, setTrending] = useState([]);
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    document.title = 'Fashion Fit — Where Style Meets Elegance';
    getFeaturedProducts().then(res => setFeatured(res.data.data || [])).catch(() => {});
    getTrendingProducts().then(res => setTrending(res.data.data || [])).catch(() => {});
    getActiveOffers().then(res => setOffers(res.data.data || [])).catch(() => {});
  }, []);

  const testimonials = [
    { name: 'Priya Sharma', text: 'Fashion Fit has completely transformed my wardrobe. The quality of their fabrics and the variety of designs is simply unmatched. I always find exactly what I am looking for!', rating: 5 },
    { name: 'Rahul Mehta', text: 'Ordered a sherwani for my wedding and it was absolutely perfect. The fit, the embroidery, everything exceeded my expectations. Highly recommended!', rating: 5 },
    { name: 'Sneha Patel', text: 'Love their kids collection! My daughter looks adorable in their frocks. Great quality at affordable prices. The customer service is also excellent.', rating: 4 },
  ];

  return (
    <div className="page-wrapper">
      {/* Hero Section */}
      <section className="hero" id="hero-section">
        <div className="hero-bg">
          <img src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1920&q=80" alt="Fashion" />
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <motion.div className="hero-text" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <span className="hero-badge">✨ New Summer Collection 2026</span>
            <h1 className="hero-title">
              Discover Your <span className="highlight">Perfect Style</span>
            </h1>
            <p className="hero-desc">
              Explore our curated collection of trendy dresses, elegant traditional wear, 
              and chic casual outfits. Fashion that speaks your language.
            </p>
            <div className="hero-buttons">
              <Link to="/collections" className="btn btn-accent btn-lg" id="hero-shop-btn">
                <FiShoppingBag /> Shop Now
              </Link>
              <Link to="/contact" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.3)' }} id="hero-contact-btn">
                <FiPhone /> Contact Us
              </Link>
            </div>
          </motion.div>

          <motion.div className="hero-visual" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            <div className="hero-image-container">
              <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=750&fit=crop" alt="Fashion Model" />
              <div className="hero-float-card top-left">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '1.5rem' }}>🔥</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 'var(--fs-sm)' }}>Trending</div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--color-text-muted)' }}>200+ New Arrivals</div>
                  </div>
                </div>
              </div>
              <div className="hero-float-card bottom-right">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '1.5rem' }}>⭐</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 'var(--fs-sm)' }}>Top Rated</div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--color-text-muted)' }}>4.9/5 Customer Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Quick Nav */}
      <section className="section" id="categories-section">
        <div className="container">
          <motion.div {...fadeInUp}>
            <div className="section-header">
              <p className="section-subtitle">Browse by</p>
              <h2 className="section-title">Shop by Category</h2>
              <p className="section-desc">Find the perfect outfit for every occasion</p>
            </div>
          </motion.div>
          <div className="category-nav">
            {[...CATEGORIES, ...STYLES].map(cat => (
              <Link key={cat.key} to={`/collections?${CATEGORIES.some(c => c.key === cat.key) ? 'category' : 'style'}=${cat.key}`}>
                <motion.div className="category-card" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <div className="icon">{cat.icon}</div>
                  <div className="label">{cat.label}</div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      {featured.length > 0 && (
        <section className="section" style={{ background: 'var(--color-bg-alt)' }} id="featured-section">
          <div className="container">
            <motion.div {...fadeInUp}>
              <div className="section-header">
                <p className="section-subtitle">Handpicked for You</p>
                <h2 className="section-title">Featured Collection</h2>
                <p className="section-desc">Curated pieces that define elegance and style</p>
              </div>
            </motion.div>
            <div className="products-grid">
              {featured.slice(0, 4).map((product, i) => (
                <motion.div key={product._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
            <div className="text-center" style={{ marginTop: 'var(--space-10)' }}>
              <Link to="/collections" className="btn btn-secondary" id="view-all-featured">
                View All Collections <FiArrowRight />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Trending Products */}
      {trending.length > 0 && (
        <section className="section" id="trending-section">
          <div className="container">
            <motion.div {...fadeInUp}>
              <div className="section-header">
                <p className="section-subtitle">What's Hot</p>
                <h2 className="section-title">Trending Now</h2>
                <p className="section-desc">The most popular styles everyone is wearing</p>
              </div>
            </motion.div>
            <div className="products-grid">
              {trending.slice(0, 4).map((product, i) => (
                <motion.div key={product._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Offers Section */}
      {offers.length > 0 && (
        <section className="section" style={{ background: 'var(--color-bg-alt)' }} id="offers-section">
          <div className="container">
            <motion.div {...fadeInUp}>
              <div className="section-header">
                <p className="section-subtitle">Limited Time</p>
                <h2 className="section-title">Ongoing Offers</h2>
                <p className="section-desc">Don't miss out on these amazing deals</p>
              </div>
            </motion.div>
            <div className="offers-grid">
              {offers.slice(0, 3).map(offer => (
                <motion.div key={offer._id} className="offer-card" whileHover={{ y: -4 }}>
                  <div className="offer-card-image">
                    <img src={offer.image || 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800'} alt={offer.title} />
                    <span className="offer-card-discount">{offer.discountPercent}% OFF</span>
                  </div>
                  <div className="offer-card-body">
                    <div className="offer-card-type">{offer.type} offer</div>
                    <h3 className="offer-card-title">{offer.title}</h3>
                    <p className="offer-card-desc">{offer.description}</p>
                    {offer.promoCode && (
                      <div className="offer-card-promo">
                        Use Code: {offer.promoCode}
                      </div>
                    )}
                    <div style={{ marginTop: 'var(--space-4)' }}>
                      <CountdownTimer endDate={offer.endDate} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="text-center" style={{ marginTop: 'var(--space-10)' }}>
              <Link to="/offers" className="btn btn-primary" id="view-all-offers">
                View All Offers <FiArrowRight />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="section" id="features-section">
        <div className="container">
          <motion.div {...fadeInUp}>
            <div className="section-header">
              <p className="section-subtitle">Why Fashion Fit</p>
              <h2 className="section-title">Why Choose Us</h2>
            </div>
          </motion.div>
          <div className="features-grid">
            {[
              { icon: <FiStar />, title: 'Premium Quality', desc: 'Handpicked fabrics and meticulous craftsmanship in every piece' },
              { icon: <FiTruck />, title: 'Fast Delivery', desc: 'Quick and reliable delivery right to your doorstep' },
              { icon: <FiShield />, title: 'Secure Shopping', desc: 'Your data is protected with industry-standard security' },
              { icon: <FiRefreshCw />, title: 'Easy Returns', desc: '7-day hassle-free return and exchange policy' },
            ].map((feat, i) => (
              <motion.div key={i} className="feature-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="icon">{feat.icon}</div>
                <div>
                  <h4>{feat.title}</h4>
                  <p>{feat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'var(--color-bg-alt)' }} id="testimonials-section">
        <div className="container">
          <motion.div {...fadeInUp}>
            <div className="section-header">
              <p className="section-subtitle">Customer Love</p>
              <h2 className="section-title">What Our Customers Say</h2>
            </div>
          </motion.div>
          <div className="grid grid-3">
            {testimonials.map((t, i) => (
              <motion.div key={i} className="testimonial-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
                <div className="testimonial-quote">"</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="stars" style={{ marginBottom: 'var(--space-4)' }}>
                  {'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}
                </div>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.name[0]}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">Verified Customer</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ background: 'var(--gradient-dark)', padding: 'var(--space-16) 0', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'var(--gradient-hero)', opacity: 0.9 }} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div {...fadeInUp}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 'var(--fw-bold)', color: '#fff', marginBottom: 'var(--space-4)' }}>
              Ready to Transform Your Wardrobe?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 'var(--fs-md)', marginBottom: 'var(--space-8)', maxWidth: '500px', margin: '0 auto var(--space-8)' }}>
              Explore our latest collection and find pieces that define your unique style.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/collections" className="btn btn-accent btn-lg" id="cta-shop">
                <FiShoppingBag /> Start Shopping
              </Link>
              <Link to="/contact" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.3)' }} id="cta-contact">
                Get In Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
