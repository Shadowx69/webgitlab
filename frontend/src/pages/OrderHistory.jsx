import { useState, useEffect } from 'react';
import api from '../api/axios';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get('/orders/my-orders');
        setOrders(response.data);
      } catch (err) {
        setError('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      pending: '#f57c00',
      processing: '#1976d2',
      shipped: '#0288d1',
      delivered: '#2e7d32',
      cancelled: '#d32f2f'
    };
    return colors[status] || '#6B6863';
  };

  if (loading) return <div style={styles.container}>Loading...</div>;
  if (error) return <div style={styles.container}>{error}</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Order History</h1>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        <div style={styles.orders}>
          {orders.map(order => (
            <div key={order._id} style={styles.order}>
              <div style={styles.orderHeader}>
                <div>
                  <p style={styles.orderId}>Order #{order._id.slice(-8)}</p>
                  <p style={styles.orderDate}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span
                  style={{
                    ...styles.status,
                    backgroundColor: getStatusColor(order.status)
                  }}
                >
                  {order.status}
                </span>
              </div>

              <div style={styles.orderItems}>
                {order.items.map((item, index) => (
                  <div key={index} style={styles.orderItem}>
                    <span>{item.name}</span>
                    <span>x{item.quantity}</span>
                    <span style={styles.itemPrice}>${item.price}</span>
                  </div>
                ))}
              </div>

              <div style={styles.orderFooter}>
                <div>
                  <p style={styles.addressLabel}>Shipping to:</p>
                  <p style={styles.address}>
                    {order.shippingAddress.street}, {order.shippingAddress.city}
                  </p>
                  <p style={styles.address}>
                    {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                  </p>
                </div>
                <div style={styles.total}>
                  <span>Total:</span>
                  <span style={styles.totalPrice}>${order.totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '48px 24px'
  },
  title: {
    fontSize: '48px',
    marginBottom: '32px'
  },
  orders: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  order: {
    padding: '24px',
    backgroundColor: 'var(--color-surface)',
    border: '1px solid var(--color-border)',
    borderRadius: '6px'
  },
  orderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '16px',
    paddingBottom: '16px',
    borderBottom: '1px solid var(--color-border)'
  },
  orderId: {
    fontFamily: 'var(--font-mono)',
    fontSize: '14px',
    fontWeight: '500'
  },
  orderDate: {
    fontSize: '14px',
    color: 'var(--color-muted)',
    marginTop: '4px'
  },
  status: {
    padding: '6px 12px',
    fontSize: '12px',
    fontWeight: '500',
    color: 'white',
    borderRadius: '6px',
    textTransform: 'capitalize'
  },
  orderItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginBottom: '16px'
  },
  orderItem: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '14px'
  },
  itemPrice: {
    fontFamily: 'var(--font-mono)'
  },
  orderFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    paddingTop: '16px',
    borderTop: '1px solid var(--color-border)'
  },
  addressLabel: {
    fontSize: '12px',
    fontWeight: '500',
    color: 'var(--color-muted)',
    marginBottom: '4px'
  },
  address: {
    fontSize: '14px',
    color: 'var(--color-muted)'
  },
  total: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '4px'
  },
  totalPrice: {
    fontFamily: 'var(--font-mono)',
    fontSize: '20px',
    fontWeight: '500'
  }
};

export default OrderHistory;
