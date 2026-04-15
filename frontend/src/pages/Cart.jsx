import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { formatINR } from '../utils/formatCurrency';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart');
      setCartItems(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const updateQuantity = async (id, newQty) => {
    if (newQty < 1) return;
    try {
      await api.put(`/cart/${id}`, { quantity: newQty });
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const removeItem = async (id) => {
    try {
      await api.delete(`/cart/${id}`);
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const totalAmount = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  
  // Calculate original amount to show total discount
  const originalTotal = cartItems.reduce((acc, item) => {
    const original = item.product.price / (1 - item.product.discountPercent / 100);
    return acc + (original * item.quantity);
  }, 0);
  
  const discountTotal = originalTotal - totalAmount;

  if (loading) {
    return <div className="container" style={{display: 'flex', gap:'16px'}}>
      <div className="skeleton" style={{flexGrow: '1', height: '400px'}} />
      <div className="skeleton" style={{width: '300px', height: '300px'}} />
    </div>;
  }

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '40px', background: 'white', padding: '60px', borderRadius: '2px', boxShadow: 'var(--shadow-sm)' }}>
        <img src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" alt="empty cart" height={160} />
        <h2>Your Cart is Empty!</h2>
        <p style={{ margin: '16px 0', color: 'var(--text-light)' }}>Explore our wide selection and find something you like</p>
        <button onClick={() => navigate('/')} className="btn btn-add-cart" style={{ boxShadow: 'var(--shadow-sm)' }}>Shop Now</button>
      </div>
    );
  }

  return (
    <div className="container cart-layout">
      <div className="cart-main">
        <div className="cart-header">
          My Cart ({cartItems.length})
        </div>
        {cartItems.map(item => {
          const originalPrice = item.product.price / (1 - item.product.discountPercent / 100);

          return (
            <div key={item.id} className="cart-item">
              <div>
                <img src={item.product.images[0]} alt={item.product.title} className="cart-item-img" />
                <div className="qty-controls">
                  <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <div style={{ padding: '0 12px', border: '1px solid #c2c2c2', height: '28px', display: 'flex', alignItems: 'center' }}>
                    {item.quantity}
                  </div>
                  <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
              </div>
              <div className="cart-item-details">
                <Link to={`/product/${item.product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div style={{ fontSize: '16px', fontWeight: '500', marginBottom: '8px' }}>
                    {item.product.title}
                  </div>
                </Link>
                <div style={{ color: 'var(--text-light)', fontSize: '14px', marginBottom: '16px' }}>
                  Seller: RetailNet <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_62673a.png" alt="assured" height={14} style={{marginLeft:'8px'}}/>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {item.product.discountPercent > 0 && <span className="price-original">{formatINR(originalPrice * item.quantity)}</span>}
                  <span style={{ fontSize: '18px', fontWeight: 'bold' }}>{formatINR(item.product.price * item.quantity)}</span>
                  {item.product.discountPercent > 0 && <span className="price-discount">{item.product.discountPercent}% Off</span>}
                </div>
                <button 
                  onClick={() => removeItem(item.id)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-dark)', fontWeight: '500', marginTop: '24px', cursor: 'pointer', fontSize: '16px', textTransform:'uppercase' }}
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
        <div style={{ padding: '16px', display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-color)', boxShadow: '0 -2px 10px 0 rgba(0,0,0,.08)' }}>
          <button className="btn btn-buy-now" style={{ padding: '16px 32px' }} onClick={() => navigate('/checkout')}>
            PLACE ORDER
          </button>
        </div>
      </div>

      <div className="cart-summary">
        <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)', color: 'var(--text-light)', fontWeight: '500' }}>
          PRICE DETAILS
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
          <span>Total Amount</span>
          <span>{formatINR(totalAmount)}</span>
        </div>
        <div style={{ padding: '16px', color: 'var(--green)', fontWeight: '500', borderTop: '1px dashed var(--border-color)' }}>
          You will save {formatINR(discountTotal)} on this order
        </div>
      </div>
    </div>
  );
};

export default Cart;
