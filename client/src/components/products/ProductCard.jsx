import { Link } from 'react-router-dom';
import { FiHeart, FiEye } from 'react-icons/fi';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice, getDiscountPercent } from '../../utils/helpers';
import { PLACEHOLDER_IMAGE } from '../../utils/constants';

const ProductCard = ({ product }) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(product._id);
  const discount = getDiscountPercent(product.price, product.discountPrice);
  const image = product.images?.[0] || PLACEHOLDER_IMAGE;

  return (
    <div className="product-card" id={`product-${product.slug || product._id}`}>
      <div className="product-card-image">
        <img src={image} alt={product.name} loading="lazy" />
        
        <div className="product-card-badges">
          {discount > 0 && <span className="badge badge-sale">{discount}% OFF</span>}
          {product.isTrending && <span className="badge badge-primary">🔥 Trending</span>}
        </div>

        <div className="product-card-actions">
          <button
            onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
            className={wishlisted ? 'wishlisted' : ''}
            title={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <FiHeart style={wishlisted ? { fill: 'currentColor' } : {}} />
          </button>
          <Link to={`/product/${product.slug}`} title="View Details">
            <button><FiEye /></button>
          </Link>
        </div>
      </div>

      <Link to={`/product/${product.slug}`}>
        <div className="product-card-body">
          <div className="product-card-category">
            {product.category} • {product.style}
          </div>
          <h3 className="product-card-name">{product.name}</h3>
          {product.shortDescription && (
            <p className="product-card-desc">{product.shortDescription}</p>
          )}
          <div className="product-card-footer">
            <div className="product-card-price">
              <span className="price">
                {formatPrice(product.discountPrice || product.price)}
              </span>
              {discount > 0 && (
                <span className="price-original">{formatPrice(product.price)}</span>
              )}
            </div>
            {product.avgRating > 0 && (
              <div className="stars" style={{ fontSize: 'var(--fs-xs)' }}>
                {'★'.repeat(Math.round(product.avgRating))}
                <span style={{ color: 'var(--color-text-muted)', marginLeft: '4px' }}>
                  {product.avgRating}
                </span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
