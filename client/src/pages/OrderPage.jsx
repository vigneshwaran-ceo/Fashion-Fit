import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FiShoppingBag, FiCheck } from 'react-icons/fi';
import { getProducts, createOrder } from '../services/api';
import toast from 'react-hot-toast';

const OrderPage = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [orderInfo, setOrderInfo] = useState(null);

  const initialProductId = searchParams.get('product') || '';
  const initialSize = searchParams.get('size') || '';
  const initialColor = searchParams.get('color') || '';

  const [formData, setFormData] = useState({
    customerName: '',
    mobile: '',
    email: '',
    address: '',
    productId: initialProductId,
    size: initialSize,
    color: initialColor,
    quantity: 1,
    notes: '',
  });

  useEffect(() => {
    document.title = 'Place Order — Fashion Fit';
    getProducts({ limit: 100 }).then(res => setProducts(res.data.data || [])).catch(() => {});
  }, []);

  const selectedProduct = products.find(p => p._id === formData.productId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedProduct) {
      toast.error('Please select a product');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        customerName: formData.customerName,
        mobile: formData.mobile,
        email: formData.email,
        address: formData.address,
        notes: formData.notes,
        totalAmount: (selectedProduct.discountPrice || selectedProduct.price) * formData.quantity,
        items: [{
          product: selectedProduct._id,
          productName: selectedProduct.name,
          size: formData.size,
          color: formData.color,
          quantity: formData.quantity,
          price: selectedProduct.discountPrice || selectedProduct.price
        }]
      };

      const res = await createOrder(orderData);
      setOrderInfo(res.data.data);
      setSubmitted(true);
      toast.success(res.data.message || 'Order placed successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (submitted && orderInfo) {
    return (
      <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="order-success" style={{ background: 'var(--color-surface)', padding: 'var(--space-10)', borderRadius: 'var(--radius-2xl)', textAlign: 'center', boxShadow: 'var(--shadow-lg)' }}>
          <div className="check-icon" style={{ width: 80, height: 80, background: 'var(--color-success-light)', color: 'var(--color-success)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', margin: '0 auto var(--space-6)' }}>
            <FiCheck />
          </div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--fs-2xl)', marginBottom: 'var(--space-4)' }}>Order Placed Successfully!</h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>Thank you for shopping with Fashion Fit.</p>
          <p style={{ fontSize: 'var(--fs-lg)', fontWeight: 'var(--fw-bold)', marginBottom: 'var(--space-6)' }}>Order #: {orderInfo.orderNumber}</p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--fs-sm)', marginBottom: 'var(--space-8)' }}>We have sent an order confirmation to your email.</p>
          <Link to="/" className="btn btn-primary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="page-banner">
        <div className="page-banner-content">
          <h1>Place Your Order</h1>
          <p>Fill in your details below to complete your purchase</p>
        </div>
      </div>

      <section className="section order-page" id="order-form-section">
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="order-form-card">
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--fs-xl)', marginBottom: 'var(--space-6)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <FiShoppingBag /> Checkout Details
            </h2>
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    required
                    value={formData.customerName}
                    onChange={e => setFormData({ ...formData, customerName: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Mobile Number *</label>
                  <input
                    type="tel"
                    className="form-input"
                    required
                    value={formData.mobile}
                    onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  className="form-input"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Delivery Address *</label>
                <textarea
                  className="form-input form-textarea"
                  required
                  rows="3"
                  value={formData.address}
                  onChange={e => setFormData({ ...formData, address: e.target.value })}
                ></textarea>
              </div>

              <div className="divider" />

              <div className="form-group">
                <label className="form-label">Select Product *</label>
                <select
                  className="form-input form-select"
                  required
                  value={formData.productId}
                  onChange={e => setFormData({ ...formData, productId: e.target.value, size: '', color: '' })}
                >
                  <option value="">-- Choose a Product --</option>
                  {products.map(p => (
                    <option key={p._id} value={p._id}>{p.name} - ₹{p.discountPrice || p.price}</option>
                  ))}
                </select>
              </div>

              {selectedProduct && (
                <div className="grid grid-3">
                  <div className="form-group">
                    <label className="form-label">Size {selectedProduct.sizes?.length ? '*' : ''}</label>
                    {selectedProduct.sizes?.length ? (
                      <select
                        className="form-input form-select"
                        required
                        value={formData.size}
                        onChange={e => setFormData({ ...formData, size: e.target.value })}
                      >
                        <option value="">Select Size</option>
                        {selectedProduct.sizes.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    ) : (
                      <input type="text" className="form-input" value="N/A" disabled />
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Color {selectedProduct.colors?.length ? '*' : ''}</label>
                    {selectedProduct.colors?.length ? (
                      <select
                        className="form-input form-select"
                        required
                        value={formData.color}
                        onChange={e => setFormData({ ...formData, color: e.target.value })}
                      >
                        <option value="">Select Color</option>
                        {selectedProduct.colors.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                      </select>
                    ) : (
                      <input type="text" className="form-input" value="N/A" disabled />
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Quantity *</label>
                    <input
                      type="number"
                      className="form-input"
                      required
                      min="1"
                      max={selectedProduct.stock}
                      value={formData.quantity}
                      onChange={e => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
                    />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Additional Notes (Optional)</label>
                <textarea
                  className="form-input form-textarea"
                  rows="2"
                  placeholder="Any special instructions for delivery..."
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                ></textarea>
              </div>

              {selectedProduct && (
                <div style={{ background: 'var(--color-bg-alt)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', marginBottom: 'var(--space-6)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 'var(--fw-semibold)' }}>Total Amount:</span>
                  <span style={{ fontFamily: 'var(--font-accent)', fontSize: 'var(--fs-xl)', fontWeight: 'var(--fw-bold)', color: 'var(--color-primary)' }}>
                    ₹{(selectedProduct.discountPrice || selectedProduct.price) * formData.quantity}
                  </span>
                </div>
              )}

              <button type="submit" className="btn btn-primary w-full" disabled={loading} style={{ padding: 'var(--space-4)', fontSize: 'var(--fs-md)' }}>
                {loading ? 'Processing...' : 'Place Order Now'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrderPage;
