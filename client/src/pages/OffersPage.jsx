import { useState, useEffect } from 'react';
import { FiTag } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { getActiveOffers } from '../services/api';

const CountdownTimer = ({ endDate }) => {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const diff = new Date(endDate) - new Date();
      if (diff <= 0) {
        clearInterval(timer);
        return;
      }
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

const OffersPage = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Offers & Promotions — Fashion Fit';
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const res = await getActiveOffers();
      setOffers(res.data.data || []);
    } catch (error) {
      console.error('Failed to fetch offers:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-banner">
        <div className="page-banner-content">
          <h1>Offers & Promotions</h1>
          <p>Get the best deals on our exclusive collections</p>
        </div>
      </div>

      <section className="section" id="offers-page">
        <div className="container">
          {loading ? (
            <div className="loading-page"><div className="spinner"></div></div>
          ) : offers.length === 0 ? (
            <div className="empty-state">
              <div className="icon"><FiTag /></div>
              <h3>No Active Offers</h3>
              <p>Check back later for exciting new deals and promotions!</p>
            </div>
          ) : (
            <div className="offers-grid">
              {offers.map((offer, i) => (
                <motion.div
                  key={offer._id}
                  className="offer-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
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
                    
                    <div style={{ marginTop: 'var(--space-6)' }}>
                      <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-2)', textAlign: 'center' }}>
                        Ends in:
                      </p>
                      <CountdownTimer endDate={offer.endDate} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default OffersPage;
