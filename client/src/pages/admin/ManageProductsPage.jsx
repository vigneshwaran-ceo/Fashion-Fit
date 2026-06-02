import { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../services/api';
import { CATEGORIES, STYLES, SIZES } from '../../utils/constants';
import { formatPrice } from '../../utils/helpers';
import toast from 'react-hot-toast';

const ManageProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const initialForm = {
    name: '',
    description: '',
    shortDescription: '',
    price: '',
    discountPrice: '',
    category: CATEGORIES[0].key,
    style: STYLES[0].key,
    sizes: [],
    stock: 10,
    isTrending: false,
    imageFiles: []
  };
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    document.title = 'Manage Products — Admin';
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await getProducts({ limit: 100 });
      setProducts(res.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        ...product,
        price: product.price || '',
        discountPrice: product.discountPrice || '',
        imageFiles: []
      });
    } else {
      setEditingProduct(null);
      setFormData(initialForm);
    }
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteProduct(id);
      toast.success('Product deleted');
      fetchProducts();
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      if (key === 'imageFiles') {
        Array.from(formData.imageFiles).forEach(file => data.append('images', file));
      } else if (key === 'sizes') {
        formData.sizes.forEach(size => data.append('sizes[]', size));
      } else {
        data.append(key, formData[key]);
      }
    });

    try {
      if (editingProduct) {
        await updateProduct(editingProduct._id, data);
        toast.success('Product updated');
      } else {
        await createProduct(data);
        toast.success('Product created');
      }
      setModalOpen(false);
      fetchProducts();
    } catch (error) {
      toast.error('Failed to save product');
    }
  };

  const handleSizeToggle = (size) => {
    setFormData(prev => {
      const sizes = prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size];
      return { ...prev, sizes };
    });
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Manage Products</h1>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          <FiPlus /> Add Product
        </button>
      </div>

      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" style={{ textAlign: 'center' }}>Loading...</td></tr>
            ) : products.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: 'center' }}>No products found.</td></tr>
            ) : (
              products.map(product => (
                <tr key={product._id}>
                  <td>
                    <img
                      src={product.images?.[0] || 'https://via.placeholder.com/50'}
                      alt={product.name}
                      style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                    />
                  </td>
                  <td>{product.name}</td>
                  <td><span className="badge badge-primary">{product.category}</span></td>
                  <td>{formatPrice(product.price)}</td>
                  <td>{product.stock}</td>
                  <td>
                    <div className="actions">
                      <button className="action-btn edit" onClick={() => handleOpenModal(product)}><FiEdit2 /></button>
                      <button className="action-btn delete" onClick={() => handleDelete(product._id)}><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
              <button className="modal-close" onClick={() => setModalOpen(false)}><FiX /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ display: 'grid', gap: 'var(--space-4)' }}>
                <div className="form-group">
                  <label className="form-label">Product Name</label>
                  <input type="text" className="form-input" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                
                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select className="form-input form-select" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                      {CATEGORIES.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Style</label>
                    <select className="form-input form-select" value={formData.style} onChange={e => setFormData({...formData, style: e.target.value})}>
                      {STYLES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label">Price (₹)</label>
                    <input type="number" className="form-input" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Discount Price (₹) - Optional</label>
                    <input type="number" className="form-input" value={formData.discountPrice} onChange={e => setFormData({...formData, discountPrice: e.target.value})} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Short Description</label>
                  <input type="text" className="form-input" value={formData.shortDescription} onChange={e => setFormData({...formData, shortDescription: e.target.value})} />
                </div>

                <div className="form-group">
                  <label className="form-label">Full Description</label>
                  <textarea className="form-input form-textarea" rows="3" required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                </div>

                <div className="form-group">
                  <label className="form-label">Available Sizes</label>
                  <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                    {SIZES.map(size => (
                      <button
                        key={size}
                        type="button"
                        className={`btn btn-sm ${formData.sizes.includes(size) ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => handleSizeToggle(size)}
                        style={{ border: '1px solid var(--color-border)' }}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label">Stock Quantity</label>
                    <input type="number" className="form-input" required value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} />
                  </div>
                  <div className="form-group" style={{ display: 'flex', alignItems: 'center', paddingTop: '1.5rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>
                      <input type="checkbox" checked={formData.isTrending} onChange={e => setFormData({...formData, isTrending: e.target.checked})} />
                      Mark as Trending 🔥
                    </label>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Images</label>
                  <input type="file" className="form-input" multiple accept="image/*" onChange={e => setFormData({...formData, imageFiles: e.target.files})} />
                  <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                    {editingProduct ? 'Leave empty to keep existing images.' : 'Select one or more images.'}
                  </p>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">
                  {editingProduct ? 'Update Product' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageProductsPage;
