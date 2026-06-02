import { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { getCollections, createCollection, updateCollection, deleteCollection } from '../../services/api';
import toast from 'react-hot-toast';

const ManageCollectionsPage = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState(null);

  const initialForm = {
    name: '',
    description: '',
    isActive: true,
    imageFile: null
  };
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    document.title = 'Manage Collections — Admin';
    fetchCollections();
  }, []);

  const fetchCollections = async () => {
    try {
      const res = await getCollections();
      setCollections(res.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch collections');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (collection = null) => {
    if (collection) {
      setEditingCollection(collection);
      setFormData({
        name: collection.name,
        description: collection.description,
        isActive: collection.isActive,
        imageFile: null
      });
    } else {
      setEditingCollection(null);
      setFormData(initialForm);
    }
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this collection?')) return;
    try {
      await deleteCollection(id);
      toast.success('Collection deleted');
      fetchCollections();
    } catch (error) {
      toast.error('Failed to delete collection');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('isActive', formData.isActive);
    if (formData.imageFile) {
      data.append('image', formData.imageFile);
    }

    try {
      if (editingCollection) {
        await updateCollection(editingCollection._id, data);
        toast.success('Collection updated');
      } else {
        await createCollection(data);
        toast.success('Collection created');
      }
      setModalOpen(false);
      fetchCollections();
    } catch (error) {
      toast.error('Failed to save collection');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Manage Collections</h1>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          <FiPlus /> Add Collection
        </button>
      </div>

      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="4" style={{ textAlign: 'center' }}>Loading...</td></tr>
            ) : collections.length === 0 ? (
              <tr><td colSpan="4" style={{ textAlign: 'center' }}>No collections found.</td></tr>
            ) : (
              collections.map(col => (
                <tr key={col._id}>
                  <td>
                    <img
                      src={col.image || 'https://via.placeholder.com/50'}
                      alt={col.name}
                      style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                    />
                  </td>
                  <td>{col.name}</td>
                  <td>
                    <span className={`badge badge-${col.isActive ? 'success' : 'error'}`}>
                      {col.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="action-btn edit" onClick={() => handleOpenModal(col)}><FiEdit2 /></button>
                      <button className="action-btn delete" onClick={() => handleDelete(col._id)}><FiTrash2 /></button>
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
              <h2 className="modal-title">{editingCollection ? 'Edit Collection' : 'Add New Collection'}</h2>
              <button className="modal-close" onClick={() => setModalOpen(false)}><FiX /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ display: 'grid', gap: 'var(--space-4)' }}>
                <div className="form-group">
                  <label className="form-label">Collection Name</label>
                  <input type="text" className="form-input" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea className="form-input form-textarea" rows="3" required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                </div>

                <div className="form-group" style={{ display: 'flex', alignItems: 'center' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>
                    <input type="checkbox" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} />
                    Collection is Active
                  </label>
                </div>

                <div className="form-group">
                  <label className="form-label">Cover Image</label>
                  <input type="file" className="form-input" accept="image/*" onChange={e => setFormData({...formData, imageFile: e.target.files[0]})} />
                  <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                    {editingCollection ? 'Leave empty to keep existing image.' : 'Select a cover image.'}
                  </p>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">
                  {editingCollection ? 'Update Collection' : 'Create Collection'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageCollectionsPage;
