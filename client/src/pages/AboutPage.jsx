import { useEffect } from 'react';
import { FiTarget, FiHeart, FiStar, FiShield } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { SHOP_INFO } from '../utils/constants';

const AboutPage = () => {
  useEffect(() => {
    document.title = 'About Us — Fashion Fit';
  }, []);

  const team = [
    { name: 'Aisha Rahman', role: 'Founder & Head Designer', image: 'A' },
    { name: 'Karan Singh', role: 'Operations Manager', image: 'K' },
    { name: 'Meera Patel', role: 'Customer Success Lead', image: 'M' },
    { name: 'Vikram Das', role: 'Marketing Director', image: 'V' }
  ];

  return (
    <div className="page-wrapper">
      <section className="about-hero">
        <div className="container about-hero-content">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 style={{ fontSize: 'var(--fs-4xl)', marginBottom: 'var(--space-4)', fontWeight: 'var(--fw-extrabold)' }}>
              About {SHOP_INFO.name}
            </h1>
            <p style={{ fontSize: 'var(--fs-lg)', opacity: 0.9, maxWidth: 600, margin: '0 auto' }}>
              {SHOP_INFO.slogan}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-story">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="section-header" style={{ textAlign: 'left' }}>
                <p className="section-subtitle">Our History</p>
                <h2 className="section-title">The Story Behind Fashion Fit</h2>
              </div>
              <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)', lineHeight: 'var(--lh-relaxed)' }}>
                Founded in 2020, Fashion Fit started as a small boutique in the heart of Mumbai with a simple mission: to make premium fashion accessible to everyone. We noticed a gap in the market for high-quality, beautifully designed ethnic and contemporary wear that didn't break the bank.
              </p>
              <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)', lineHeight: 'var(--lh-relaxed)' }}>
                Over the years, we have grown from a single physical store to a beloved online brand, serving thousands of happy customers across the country. Our dedicated team of designers works tirelessly to blend traditional craftsmanship with modern aesthetics, ensuring every piece tells a unique story.
              </p>
              <div className="stats-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 0 }}>
                <div className="stat-card" style={{ padding: 'var(--space-4)' }}>
                  <div className="stat-value" style={{ color: 'var(--color-primary)' }}>10k+</div>
                  <div className="stat-label">Happy Customers</div>
                </div>
                <div className="stat-card" style={{ padding: 'var(--space-4)' }}>
                  <div className="stat-value" style={{ color: 'var(--color-secondary)' }}>500+</div>
                  <div className="stat-label">Exclusive Designs</div>
                </div>
              </div>
            </motion.div>
            <motion.div className="about-story-image" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80" alt="Our Store" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-bg-alt)' }}>
        <div className="container">
          <div className="mission-cards">
            <motion.div className="mission-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="icon"><FiTarget /></div>
              <h3>Our Vision</h3>
              <p style={{ color: 'var(--color-text-secondary)', marginTop: 'var(--space-4)' }}>
                To become the most trusted and loved fashion brand globally, recognized for our commitment to quality, sustainable practices, and designs that empower individuals to express their true selves.
              </p>
            </motion.div>
            <motion.div className="mission-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="icon"><FiHeart /></div>
              <h3>Our Mission</h3>
              <p style={{ color: 'var(--color-text-secondary)', marginTop: 'var(--space-4)' }}>
                To continuously innovate in our designs, provide an unparalleled shopping experience, and foster a community of fashion enthusiasts who value elegance, comfort, and authenticity.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="section-subtitle">The People</p>
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-desc">The passionate minds working behind the scenes</p>
          </div>
          <div className="team-grid">
            {team.map((member, i) => (
              <motion.div key={member.name} className="team-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="avatar">{member.image}</div>
                <h4>{member.name}</h4>
                <p>{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-bg-alt)' }}>
        <div className="container">
          <div className="section-header">
            <p className="section-subtitle">Why Us</p>
            <h2 className="section-title">Why Choose Fashion Fit?</h2>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="icon"><FiStar /></div>
              <div>
                <h4>Uncompromising Quality</h4>
                <p>We source the finest fabrics and employ rigorous quality checks.</p>
              </div>
            </div>
            <div className="feature-card">
              <div className="icon"><FiShield /></div>
              <div>
                <h4>Secure & Transparent</h4>
                <p>100% secure payments and transparent pricing with no hidden fees.</p>
              </div>
            </div>
            <div className="feature-card">
              <div className="icon"><FiHeart /></div>
              <div>
                <h4>Customer First</h4>
                <p>24/7 dedicated support team ready to assist you anytime.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
