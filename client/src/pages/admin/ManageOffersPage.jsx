import { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { getOffers, createOffer, updateOffer, deleteOffer } from '../../services/api';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const ManageOffersPage = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState(null);

  const initialForm = {
    title: '',
    description: '',
    type: 'festival',
    discountPercent: '',
    promoCode: '',
    startDate: '',
    endDate: '',
    isActive: true,
    imageFile: null
  };
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    document.title = 'Manage Offers — Admin';
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const res = await getOffers();
      setOffers(res.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch offers');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (offer = null) => {
    if (offer) {
      setEditingOffer(offer);
      setFormData({
        title: offer.title,
        description: offer.description,
        type: offer.type,
        discountPercent: offer.discountPercent,
        promoCode: offer.promoCode || '',
        startDate: offer.startDate.split('T')[0],
        endDate: offer.endDate.split('T')[0],
        isActive: offer.isActive,
        imageFile: null
      });
    } else {
      setEditingOffer(null);
      setFormData(initialForm);
    }
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this offer?')) return;
    try {
      await deleteOffer(id);
      toast.success('Offer deleted');
      fetchOffers();
    } catch (error) {
      toast.error('Failed to delete offer');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('type', formData.type);
    data.append('discountPercent', formData.discountPercent);
    data.append('promoCode', formData.promoCode);
    data.append('startDate', formData.startDate);
    data.append('endDate', formData.endDate);
    data.append('isActive', formData.isActive);
    if (formData.imageFile) {
      data.append('image', formData.imageFile);
    }

    try {
      if (editingOffer) {
        await updateOffer(editingOffer._id, data);
        toast.success('Offer updated');
      } else {
        await createOffer(data);
        toast.success('Offer created');
      }
      setModalOpen(false);
      fetchOffers();
    } catch (error) {
      toast.error('Failed to save offer');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Manage Offers</h1>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          <FiPlus /> Add Offer
        </button>
      </div>

      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Discount</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" style={{ textAlign: 'center' }}>Loading...</td></tr>
            ) : offers.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: 'center' }}>No offers found.</td></tr>
            ) : (
              offers.map(offer => (
                <tr key={offer._id}>
                  <td>{offer.title}</td>
                  <td style={{ textTransform: 'capitalize' }}>{offer.type}</td>
                  <td>{offer.discountPercent}% OFF</td>
                  <td>{formatDate(offer.endDate)}</td>
                  <td>
                    <span className={`badge badge-${offer.isActive ? 'success' : 'error'}`}>
                      {offer.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="action-btn edit" onClick={() => handleOpenModal(offer)}><FiEdit2 /></button>
                      <button className="action-btn delete" onClick={() => handleDelete(offer._id)}><FiTrash2 /></button>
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
              <h2 className="modal-title">{editingOffer ? 'Edit Offer' : 'Add New Offer'}</h2>
              <button className="modal-close" onClick={() => setModalOpen(false)}><FiX /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ display: 'grid', gap: 'var(--space-4)' }}>
                <div className="form-group">
                  <label className="form-label">Offer Title</label>
                  <input type="text" className="form-input" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea className="form-input form-textarea" rows="2" required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                </div>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label">Type</label>
                    <select className="form-input form-select" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                      <option value="seasonal">Seasonal</option>
                      <option value="festival">Festival</option>
                      <option value="flash">Flash Sale</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Discount Percent</label>
                    <input type="number" className="form-input" required min="1" max="100" value={formData.discountPercent} onChange={e => setFormData({...formData, discountPercent: e.target.value})} />
                  </div>
                </div>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label">Start Date</label>
                    <input type="date" className="form-input" required value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">End Date</label>
                    <input type="date" className="form-input" required value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} />
                  </div>
                </div>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label">Promo Code (Optional)</label>
                    <input type="text" className="form-input" value={formData.promoCode} onChange={e => setFormData({...formData, promoCode: e.target.value})} />
                  </div>
                  <div className="form-group" style={{ display: 'flex', alignItems: 'center', paddingTop: '1.5rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>
                      <input type="checkbox" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} />
                      Offer is Active
                    </label>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Cover Image</label>
                  <input type="file" className="form-input" accept="image/*" onChange={e => setFormData({...formData, imageFile: e.target.files[0]})} />
                  <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                    {editingOffer ? 'Leave empty to keep existing image.' : 'Select an offer image.'}
                  </p>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">
                  {editingOffer ? 'Update Offer' : 'Create Offer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageOffersPage;
