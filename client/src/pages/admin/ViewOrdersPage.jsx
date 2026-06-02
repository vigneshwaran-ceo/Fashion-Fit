import { useState, useEffect } from 'react';
import { FiEye, FiCheck, FiX } from 'react-icons/fi';
import { getOrders, updateOrderStatus } from '../../services/api';
import { formatPrice, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const ViewOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    document.title = 'View Orders — Admin';
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await getOrders({ limit: 100 });
      setOrders(res.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      toast.success('Order status updated');
      setModalOpen(false);
      fetchOrders();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const openOrderDetails = (order) => {
    setSelectedOrder(order);
    setModalOpen(true);
  };

  const statusColors = {
    pending: 'warning',
    confirmed: 'primary',
    processing: 'info',
    shipped: 'info',
    delivered: 'success',
    cancelled: 'error'
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Customer Orders</h1>
      </div>

      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order #</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" style={{ textAlign: 'center' }}>Loading...</td></tr>
            ) : orders.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: 'center' }}>No orders found.</td></tr>
            ) : (
              orders.map(order => (
                <tr key={order._id}>
                  <td style={{ fontFamily: 'monospace' }}>{order.orderNumber}</td>
                  <td>
                    <div>{order.customerName}</div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--color-text-muted)' }}>{order.mobile}</div>
                  </td>
                  <td>{formatDate(order.createdAt)}</td>
                  <td>{formatPrice(order.totalAmount)}</td>
                  <td>
                    <span className={`badge badge-${statusColors[order.status] || 'primary'}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn" onClick={() => openOrderDetails(order)} title="View Details">
                      <FiEye />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && selectedOrder && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Order Details: {selectedOrder.orderNumber}</h2>
              <button className="modal-close" onClick={() => setModalOpen(false)}><FiX /></button>
            </div>
            <div className="modal-body">
              <div className="grid grid-2" style={{ gap: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-2)' }}>Customer Info</h4>
                  <p><strong>Name:</strong> {selectedOrder.customerName}</p>
                  <p><strong>Email:</strong> {selectedOrder.email}</p>
                  <p><strong>Mobile:</strong> {selectedOrder.mobile}</p>
                  <p><strong>Address:</strong> {selectedOrder.address}</p>
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-2)' }}>Order Info</h4>
                  <p><strong>Date:</strong> {formatDate(selectedOrder.createdAt)}</p>
                  <p><strong>Total Amount:</strong> {formatPrice(selectedOrder.totalAmount)}</p>
                  <p><strong>Status:</strong> <span className={`badge badge-${statusColors[selectedOrder.status]}`}>{selectedOrder.status}</span></p>
                  {selectedOrder.notes && <p><strong>Notes:</strong> {selectedOrder.notes}</p>}
                </div>
              </div>

              <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-4)' }}>Order Items</h4>
              <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                <table className="data-table" style={{ margin: 0, border: 'none' }}>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Size</th>
                      <th>Color</th>
                      <th>Qty</th>
                      <th>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items.map((item, i) => (
                      <tr key={i}>
                        <td>{item.productName}</td>
                        <td>{item.size || 'N/A'}</td>
                        <td>{item.color || 'N/A'}</td>
                        <td>{item.quantity}</td>
                        <td>{formatPrice(item.price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
              <div>
                <select 
                  className="form-input form-select" 
                  value={selectedOrder.status}
                  onChange={(e) => handleUpdateStatus(selectedOrder._id, e.target.value)}
                  style={{ width: 'auto' }}
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewOrdersPage;
