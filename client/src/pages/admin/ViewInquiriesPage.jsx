import { useState, useEffect } from 'react';
import { FiEye, FiCheckCircle, FiX } from 'react-icons/fi';
import { getContacts, markContactAsRead } from '../../services/api';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const ViewInquiriesPage = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  useEffect(() => {
    document.title = 'Customer Inquiries — Admin';
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    try {
      const res = await getContacts({ limit: 100 });
      setInquiries(res.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch inquiries');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await markContactAsRead(id);
      fetchInquiries();
      if (selectedInquiry && selectedInquiry._id === id) {
        setSelectedInquiry({ ...selectedInquiry, isRead: true });
      }
    } catch (error) {
      toast.error('Failed to update inquiry');
    }
  };

  const openInquiryDetails = (inquiry) => {
    setSelectedInquiry(inquiry);
    setModalOpen(true);
    if (!inquiry.isRead) {
      handleMarkAsRead(inquiry._id);
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Customer Inquiries</h1>
      </div>

      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Date</th>
              <th>Name</th>
              <th>Subject</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="5" style={{ textAlign: 'center' }}>Loading...</td></tr>
            ) : inquiries.length === 0 ? (
              <tr><td colSpan="5" style={{ textAlign: 'center' }}>No inquiries found.</td></tr>
            ) : (
              inquiries.map(inquiry => (
                <tr key={inquiry._id} style={{ fontWeight: inquiry.isRead ? 'normal' : 'var(--fw-bold)', background: inquiry.isRead ? 'transparent' : 'var(--color-surface-hover)' }}>
                  <td>
                    {inquiry.isRead ? (
                      <span className="badge badge-success"><FiCheckCircle /> Read</span>
                    ) : (
                      <span className="badge badge-warning">New</span>
                    )}
                  </td>
                  <td>{formatDate(inquiry.createdAt)}</td>
                  <td>
                    <div>{inquiry.name}</div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--color-text-muted)', fontWeight: 'normal' }}>{inquiry.email}</div>
                  </td>
                  <td>{inquiry.subject}</td>
                  <td>
                    <button className="action-btn" onClick={() => openInquiryDetails(inquiry)} title="View Details">
                      <FiEye />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && selectedInquiry && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Inquiry Details</h2>
              <button className="modal-close" onClick={() => setModalOpen(false)}><FiX /></button>
            </div>
            <div className="modal-body">
              <div style={{ background: 'var(--color-bg-alt)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', marginBottom: 'var(--space-6)' }}>
                <p><strong>From:</strong> {selectedInquiry.name} &lt;<a href={`mailto:${selectedInquiry.email}`}>{selectedInquiry.email}</a>&gt;</p>
                <p><strong>Date:</strong> {formatDate(selectedInquiry.createdAt)}</p>
                <p><strong>Subject:</strong> {selectedInquiry.subject}</p>
              </div>
              
              <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-2)' }}>Message</h4>
              <div style={{ padding: 'var(--space-4)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', minHeight: '150px', whiteSpace: 'pre-wrap' }}>
                {selectedInquiry.message}
              </div>
            </div>
            <div className="modal-footer">
              <a href={`mailto:${selectedInquiry.email}?subject=Re: ${selectedInquiry.subject}`} className="btn btn-primary">
                Reply via Email
              </a>
              <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewInquiriesPage;
