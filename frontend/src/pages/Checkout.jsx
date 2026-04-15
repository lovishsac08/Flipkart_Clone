import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { formatINR } from '../utils/formatCurrency';

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart');
      setCartItems(res.data);
      if (res.data.length === 0) {
        navigate('/cart');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const placeOrder = async (e) => {
    e.preventDefault();
    if (!address.trim()) {
      alert('Please enter delivery address');
      return;
    }
    setLoading(true);
    try {
      const res = await api.post('/orders', { shippingAddress: address });
      navigate(`/order-success/${res.data.id}`);
    } catch (err) {
      console.error(err);
      alert('Failed to place order');
      setLoading(false);
    }
  };

  const totalAmount = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  
  const originalTotal = cartItems.reduce((acc, item) => {
    const original = item.product.price / (1 - item.product.discountPercent / 100);
    return acc + (original * item.quantity);
  }, 0);
  
  const discountTotal = originalTotal - totalAmount;

  return (
    <div className="container cart-layout">
      <div className="cart-main" style={{ background: 'transparent', boxShadow: 'none' }}>
        <div className="checkout-box">
          <div style={{ fontSize: '18px', fontWeight: '500', marginBottom: '16px', color: 'var(--primary-blue)' }}>
            DELIVERY ADDRESS
          </div>
          <form onSubmit={placeOrder}>
            <div className="form-group">
              <textarea 
                className="form-input" 
                rows="4" 
                placeholder="Enter complete address (e.g. 123 React Street, JS City, 456789)..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              ></textarea>
            </div>
            <button className="btn btn-buy-now" type="submit" disabled={loading} style={{ padding: '16px 32px' }}>
              {loading ? 'PLACING ORDER...' : 'SUBMIT & PAY'}
            </button>
          </form>
        </div>
      </div>

      <div className="cart-summary">
        <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)', color: 'var(--text-light)', fontWeight: '500' }}>
          ORDER SUMMARY
        </div>
        <div className="summary-row">
          <span>Price ({cartItems.length} items)</span>
          <span>{formatINR(originalTotal)}</span>
        </div>
        <div className="summary-row">
          <span>Discount</span>
          <span style={{ color: 'var(--green)' }}>−{formatINR(discountTotal)}</span>
        </div>
        <div className="summary-row">
          <span>Delivery Charges</span>
          <span style={{ color: 'var(--green)' }}>Free</span>
        </div>
        <div className="total-row">
          <span>Total Payable</span>
          <span>{formatINR(totalAmount)}</span>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
