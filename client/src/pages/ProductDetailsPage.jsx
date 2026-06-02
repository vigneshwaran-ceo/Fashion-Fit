import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiHeart, FiShare2, FiShoppingBag, FiCheck, FiX } from 'react-icons/fi';
import { FaWhatsapp, FaFacebook, FaTwitter } from 'react-icons/fa';
import { motion } from 'framer-motion';
import ProductCard from '../components/products/ProductCard';
import { getProduct, addReview } from '../services/api';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice, getDiscountPercent, generateShareLinks, formatDate } from '../utils/helpers';
import { SHOP_INFO, PLACEHOLDER_IMAGE } from '../utils/constants';
import toast from 'react-hot-toast';

const ProductDetailsPage = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [reviewForm, setReviewForm] = useState({ name: '', rating: 5, review: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    fetchProduct();
    window.scrollTo(0, 0);
  }, [slug]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const res = await getProduct(slug);
      setProduct(res.data.data);
      setRelated(res.data.related || []);
      document.title = `${res.data.data.name} — Fashion Fit`;
      if (res.data.data.sizes?.length) setSelectedSize(res.data.data.sizes[0]);
      if (res.data.data.colors?.length) setSelectedColor(res.data.data.colors[0].name);
    } catch {
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    try {
      await addReview(product._id, reviewForm);
      toast.success('Review added successfully!');
      setShowReviewForm(false);
      setReviewForm({ name: '', rating: 5, review: '' });
      fetchProduct();
    } catch {
      toast.error('Failed to add review');
    }
  };

  const handleWhatsAppOrder = () => {
    const msg = `Hi! I'd like to order:\n\n📦 ${product.name}\n📏 Size: ${selectedSize}\n🎨 Color: ${selectedColor}\n💰 Price: ${formatPrice(product.discountPrice || product.price)}\n\nPlease share availability and delivery details.`;
    window.open(`https://wa.me/${SHOP_INFO.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="loading-page"><div className="spinner"></div><p>Loading product...</p></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="page-wrapper">
        <div className="empty-state" style={{ paddingTop: 'var(--space-20)' }}>
          <div className="icon">😔</div>
          <h3>Product Not Found</h3>
          <p>The product you are looking for does not exist or has been removed.</p>
          <Link to="/collections" className="btn btn-primary">Browse Collections</Link>
        </div>
      </div>
    );
  }

  const discount = getDiscountPercent(product.price, product.discountPrice);
  const images = product.images?.length ? product.images : [PLACEHOLDER_IMAGE];
  const shareLinks = generateShareLinks(window.location.href, product.name);

  return (
    <div className="page-wrapper">
      <section className="section product-details" id="product-details">
        <div className="container">
          <div className="breadcrumb" style={{ justifyContent: 'flex-start', marginBottom: 'var(--space-8)', opacity: 1 }}>
            <Link to="/" style={{ color: 'var(--color-text-muted)' }}>Home</Link>
            <span style={{ color: 'var(--color-text-muted)' }}>/</span>
            <Link to="/collections" style={{ color: 'var(--color-text-muted)' }}>Collections</Link>
            <span style={{ color: 'var(--color-text-muted)' }}>/</span>
            <span style={{ color: 'var(--color-primary)' }}>{product.name}</span>
          </div>

          <div className="product-details-grid">
            {/* Gallery */}
            <motion.div className="product-gallery" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="product-thumbnails">
                {images.map((img, i) => (
                  <div
                    key={i}
                    className={`product-thumbnail ${activeImage === i ? 'active' : ''}`}
                    onClick={() => setActiveImage(i)}
                  >
                    <img src={img} alt={`${product.name} ${i + 1}`} />
                  </div>
                ))}
              </div>
              <div className="product-main-image">
                <img src={images[activeImage]} alt={product.name} />
              </div>
            </motion.div>

            {/* Info */}
            <motion.div className="product-info" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="product-meta" style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
                <span className="badge badge-primary">{product.category}</span>
                <span className="badge badge-primary">{product.style}</span>
                {product.isTrending && <span className="badge badge-warning">🔥 Trending</span>}
              </div>

              <h1>{product.name}</h1>

              {product.avgRating > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', margin: 'var(--space-2) 0 var(--space-4)' }}>
                  <div className="stars">{'★'.repeat(Math.round(product.avgRating))}{'☆'.repeat(5 - Math.round(product.avgRating))}</div>
                  <span style={{ fontSize: 'var(--fs-sm)', color: 'var(--color-text-muted)' }}>
                    ({product.ratings?.length || 0} reviews)
                  </span>
                </div>
              )}

              <div className="product-price-display">
                <span className="current-price">{formatPrice(product.discountPrice || product.price)}</span>
                {discount > 0 && (
                  <>
                    <span className="original-price">{formatPrice(product.price)}</span>
                    <span className="discount-tag">{discount}% OFF</span>
                  </>
                )}
              </div>

              <p className="product-desc">{product.description}</p>

              <div className="product-options">
                {product.sizes?.length > 0 && (
                  <div className="option-group">
                    <div className="option-label">Size: {selectedSize}</div>
                    <div className="size-options">
                      {product.sizes.map(size => (
                        <button
                          key={size}
                          className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                          onClick={() => setSelectedSize(size)}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {product.colors?.length > 0 && (
                  <div className="option-group">
                    <div className="option-label">Color: {selectedColor}</div>
                    <div className="color-options">
                      {product.colors.map(color => (
                        <button
                          key={color.name}
                          className={`color-btn ${selectedColor === color.name ? 'selected' : ''}`}
                          style={{ backgroundColor: color.hex }}
                          onClick={() => setSelectedColor(color.name)}
                          title={color.name}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="stock-status" style={{ marginBottom: 'var(--space-6)' }}>
                {product.stock > 0 ? (
                  <span className="stock-status in-stock"><FiCheck /> In Stock ({product.stock} available)</span>
                ) : (
                  <span className="stock-status out-of-stock"><FiX /> Out of Stock</span>
                )}
              </div>

              <div className="product-actions">
                <Link
                  to={`/order?product=${product._id}&name=${encodeURIComponent(product.name)}&price=${product.discountPrice || product.price}&size=${selectedSize}&color=${selectedColor}`}
                  className="btn btn-primary btn-lg"
                  id="order-now-btn"
                >
                  <FiShoppingBag /> Order Now
                </Link>
                <button className="btn btn-whatsapp btn-lg" onClick={handleWhatsAppOrder} id="whatsapp-order-btn">
                  <FaWhatsapp /> WhatsApp Order
                </button>
                <button
                  className={`btn btn-icon btn-secondary`}
                  onClick={() => toggleWishlist(product)}
                  title="Add to Wishlist"
                  style={{ width: 52, height: 52 }}
                >
                  <FiHeart style={isInWishlist(product._id) ? { fill: 'var(--color-secondary)', color: 'var(--color-secondary)' } : {}} />
                </button>
              </div>

              <div className="share-section">
                <span><FiShare2 /> Share:</span>
                <a href={shareLinks.whatsapp} target="_blank" rel="noreferrer" className="share-btn" title="WhatsApp"><FaWhatsapp /></a>
                <a href={shareLinks.facebook} target="_blank" rel="noreferrer" className="share-btn" title="Facebook"><FaFacebook /></a>
                <a href={shareLinks.twitter} target="_blank" rel="noreferrer" className="share-btn" title="Twitter"><FaTwitter /></a>
                <button className="share-btn" onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!'); }} title="Copy Link">🔗</button>
              </div>
            </motion.div>
          </div>

          {/* Reviews */}
          <div className="reviews-section" id="reviews">
            <h2 className="section-title" style={{ fontSize: 'var(--fs-2xl)', textAlign: 'left', marginBottom: 'var(--space-6)' }}>
              Customer Reviews
            </h2>
            {product.ratings?.map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-header">
                  <div>
                    <span className="review-author">{r.name}</span>
                    <div className="stars" style={{ marginTop: 4 }}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
                  </div>
                  <span className="review-date">{formatDate(r.date)}</span>
                </div>
                <p className="review-text">{r.review}</p>
              </div>
            ))}

            {!showReviewForm ? (
              <button className="btn btn-secondary" onClick={() => setShowReviewForm(true)} style={{ marginTop: 'var(--space-4)' }}>
                Write a Review
              </button>
            ) : (
              <form className="review-form" onSubmit={handleAddReview}>
                <h4 style={{ marginBottom: 'var(--space-4)' }}>Write Your Review</h4>
                <div className="form-group">
                  <label className="form-label">Your Name</label>
                  <input className="form-input" value={reviewForm.name} onChange={e => setReviewForm({ ...reviewForm, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Rating</label>
                  <div className="stars" style={{ fontSize: '1.5rem', cursor: 'pointer' }}>
                    {[1,2,3,4,5].map(n => (
                      <span key={n} onClick={() => setReviewForm({ ...reviewForm, rating: n })} style={{ color: n <= reviewForm.rating ? 'var(--color-accent)' : 'var(--color-border)' }}>★</span>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Your Review</label>
                  <textarea className="form-input form-textarea" value={reviewForm.review} onChange={e => setReviewForm({ ...reviewForm, review: e.target.value })} required />
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                  <button type="submit" className="btn btn-primary">Submit Review</button>
                  <button type="button" className="btn btn-ghost" onClick={() => setShowReviewForm(false)}>Cancel</button>
                </div>
              </form>
            )}
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div style={{ marginTop: 'var(--space-16)' }}>
              <h2 className="section-title" style={{ fontSize: 'var(--fs-2xl)', textAlign: 'left', marginBottom: 'var(--space-8)' }}>
                You May Also Like
              </h2>
              <div className="products-grid">
                {related.map(p => <ProductCard key={p._id} product={p} />)}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductDetailsPage;
