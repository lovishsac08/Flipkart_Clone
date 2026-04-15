import { useEffect, useState } from 'react';
import api from '../api';
import { formatINR } from '../utils/formatCurrency';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (err) {
      console.error('Failed to fetch orders', err);
    }
    setLoading(false);
  };

  if (loading) return <div className="container" style={{ marginTop: '40px' }}><div className="skeleton skeleton-card" /></div>;

  if (orders.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '40px', background: 'white', padding: '60px', boxShadow: 'var(--shadow-sm)' }}>
        <h2>You have no past orders</h2>
      </div>
    );
  }

  return (
    <div className="container" style={{ marginTop: '20px' }}>
      <h2 style={{ marginBottom: '20px' }}>My Orders</h2>
      {orders.map(order => (
        <div key={order.id} style={{ background: 'white', padding: '24px', marginBottom: '16px', boxShadow: 'var(--shadow-sm)', borderRadius: '2px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', marginBottom: '16px' }}>
            <div>
              <div style={{ color: 'var(--text-light)', fontSize: '14px' }}>ORDER PLACED</div>
              <div>{new Date(order.createdAt).toLocaleDateString()}</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-light)', fontSize: '14px' }}>TOTAL</div>
              <div style={{ fontWeight: '500' }}>{formatINR(order.totalAmount)}</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-light)', fontSize: '14px' }}>ORDER # {order.id}</div>
              <div style={{ color: 'var(--green)', fontWeight: '500' }}>{order.status}</div>
            </div>
          </div>

          <div>
            {order.orderItems.map(item => (
              <div key={item.id} style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
                <img src={item.product.images[0]} alt={item.product.title} style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
                <div>
                  <div style={{ fontWeight: '500', marginBottom: '8px' }}>{item.product.title}</div>
                  <div style={{ color: 'var(--text-light)', fontSize: '14px' }}>Qty: {item.quantity}  •  Price: {formatINR(item.price)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;
