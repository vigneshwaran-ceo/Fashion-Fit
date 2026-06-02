import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import { motion } from 'framer-motion';
import ProductCard from '../components/products/ProductCard';
import { getProducts } from '../services/api';
import { CATEGORIES, STYLES } from '../utils/constants';

const CollectionsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [style, setStyle] = useState(searchParams.get('style') || '');
  const [sort, setSort] = useState('');
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });

  useEffect(() => {
    document.title = 'Collections — Fashion Fit';
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [category, style, sort, pagination.page]);

  useEffect(() => {
    const timeout = setTimeout(() => fetchProducts(), 300);
    return () => clearTimeout(timeout);
  }, [search]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = { page: pagination.page, limit: 12 };
      if (category) params.category = category;
      if (style) params.style = style;
      if (search) params.search = search;
      if (sort) params.sort = sort;
      
      const res = await getProducts(params);
      setProducts(res.data.data || []);
      setPagination(prev => ({ ...prev, pages: res.data.pagination?.pages || 1 }));
    } catch (err) {
      console.error('Failed to fetch products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (type, value) => {
    if (type === 'category') {
      setCategory(prev => prev === value ? '' : value);
      setStyle('');
    } else {
      setStyle(prev => prev === value ? '' : value);
      setCategory('');
    }
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  return (
    <div className="page-wrapper">
      <div className="page-banner">
        <div className="page-banner-content">
          <h1>Our Collections</h1>
          <p>Discover the perfect outfit for every occasion</p>
        </div>
      </div>

      <section className="section collections-page" id="collections-page">
        <div className="container">
          <div className="collections-header">
            <div className="filter-bar">
              <button
                className={`filter-chip ${!category && !style ? 'active' : ''}`}
                onClick={() => { setCategory(''); setStyle(''); }}
              >
                All
              </button>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.key}
                  className={`filter-chip ${category === cat.key ? 'active' : ''}`}
                  onClick={() => handleFilter('category', cat.key)}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
              {STYLES.map(s => (
                <button
                  key={s.key}
                  className={`filter-chip ${style === s.key ? 'active' : ''}`}
                  onClick={() => handleFilter('style', s.key)}
                >
                  {s.icon} {s.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
              <div className="search-bar">
                <FiSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="Search dresses..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  id="search-input"
                />
              </div>
              <select
                className="form-input form-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                style={{ width: 'auto', minWidth: '160px' }}
                id="sort-select"
              >
                <option value="">Sort by</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name A-Z</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="products-grid">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="product-card">
                  <div className="skeleton" style={{ aspectRatio: '3/4' }}></div>
                  <div style={{ padding: 'var(--space-4) var(--space-5)' }}>
                    <div className="skeleton" style={{ height: 12, width: '40%', marginBottom: 8 }}></div>
                    <div className="skeleton" style={{ height: 16, width: '80%', marginBottom: 8 }}></div>
                    <div className="skeleton" style={{ height: 12, width: '60%', marginBottom: 16 }}></div>
                    <div className="skeleton" style={{ height: 20, width: '30%' }}></div>
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <div className="icon">👗</div>
              <h3>No Products Found</h3>
              <p>Try adjusting your filters or search query</p>
              <button className="btn btn-primary" onClick={() => { setCategory(''); setStyle(''); setSearch(''); }}>
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="products-grid">
                {products.map((product, i) => (
                  <motion.div key={product._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>

              {pagination.pages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-2)', marginTop: 'var(--space-10)' }}>
                  {[...Array(pagination.pages)].map((_, i) => (
                    <button
                      key={i}
                      className={`btn ${pagination.page === i + 1 ? 'btn-primary' : 'btn-ghost'} btn-sm`}
                      onClick={() => setPagination(prev => ({ ...prev, page: i + 1 }))}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default CollectionsPage;
