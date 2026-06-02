import { useState, useEffect } from 'react';
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { SHOP_INFO } from '../utils/constants';
import { createContact } from '../services/api';
import toast from 'react-hot-toast';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us — Fashion Fit';
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createContact(formData);
      toast.success('Message sent successfully! We will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-banner">
        <div className="page-banner-content">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Get in touch with us.</p>
        </div>
      </div>

      <section className="section" id="contact-page">
        <div className="container">
          <div className="contact-grid">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: 'var(--fs-2xl)' }}>Get In Touch</h2>
              <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-8)' }}>
                Have a question about our collections, your order, or anything else? Our team is here to help!
              </p>

              <div className="contact-info-cards">
                <div className="contact-info-card">
                  <div className="icon"><FiMapPin /></div>
                  <div>
                    <h4>Visit Us</h4>
                    <p>{SHOP_INFO.address}</p>
                  </div>
                </div>
                <div className="contact-info-card">
                  <div className="icon"><FiPhone /></div>
                  <div>
                    <h4>Call Us</h4>
                    <p>{SHOP_INFO.phone}</p>
                  </div>
                </div>
                <div className="contact-info-card">
                  <div className="icon"><FiMail /></div>
                  <div>
                    <h4>Email Us</h4>
                    <p>{SHOP_INFO.email}</p>
                  </div>
                </div>
                <div className="contact-info-card">
                  <div className="icon"><FiClock /></div>
                  <div>
                    <h4>Business Hours</h4>
                    <p>Mon-Fri: {SHOP_INFO.businessHours.weekdays}</p>
                    <p>Sat: {SHOP_INFO.businessHours.saturday}</p>
                    <p>Sun: {SHOP_INFO.businessHours.sunday}</p>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 'var(--space-8)' }}>
                <a href={`https://wa.me/${SHOP_INFO.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn-whatsapp w-full">
                  <FaWhatsapp /> Chat with us on WhatsApp
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <div style={{ background: 'var(--color-surface)', padding: 'var(--space-8)', borderRadius: 'var(--radius-2xl)', border: '1px solid var(--color-border-light)', boxShadow: 'var(--shadow-lg)' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--fs-xl)', marginBottom: 'var(--space-6)' }}>Send us a Message</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Your Name</label>
                    <input type="text" className="form-input" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input type="email" className="form-input" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <input type="text" className="form-input" required value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea className="form-input form-textarea" rows="5" required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                    {loading ? 'Sending...' : <><FiSend /> Send Message</>}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>

          <motion.div className="map-container" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120638.06452273574!2d72.8346543!3d19.113645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Shop Location Map"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
