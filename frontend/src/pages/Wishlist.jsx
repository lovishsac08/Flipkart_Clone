import { useEffect, useState, useContext } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) fetchWishlist();
  }, [user]);

  const fetchWishlist = async () => {
    try {
      const res = await api.get('/wishlist');
      setWishlist(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const removeFromWishlist = async (id) => {
    try {
      await api.delete(`/wishlist/${id}`);
      fetchWishlist();
    } catch (err) {
      console.error(err);
    }
  };

  const addToCart = async (productId) => {
    try {
      await api.post('/cart', { productId, quantity: 1 });
      alert('Added to cart successfully!');
    } catch (err) {
      console.error(err);
    }
  };

  const buyNow = async (productId) => {
    try {
      await api.post('/cart', { productId, quantity: 1 });
      navigate('/checkout');
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) return <div className="container" style={{ marginTop: '40px' }}><h2>Please log in to view your wishlist</h2></div>;
  if (loading) return <div className="container" style={{ marginTop: '40px' }}><div className="skeleton skeleton-card" /></div>;

  return (
    <div className="container content-area" style={{ marginTop: '20px' }}>
      <h2 style={{ marginBottom: '20px' }}>My Wishlist ({wishlist.length})</h2>
      
      {wishlist.length === 0 ? (
        <div className="empty-state">
          <img src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" alt="empty" height={150} style={{ opacity: 0.5 }} />
          <h2 style={{ marginTop: '20px', color: 'var(--text-light)' }}>Empty Wishlist</h2>
          <p style={{ marginTop: '10px', color: 'var(--text-light)' }}>You have no items in your wishlist. Start adding!</p>
        </div>
      ) : (
        <div className="products-grid">
          {wishlist.map(item => (
            <div key={item.id} style={{ position: 'relative' }}>
              <ProductCard 
                product={item.product} 
                onAddToCart={addToCart}
                onBuyNow={buyNow}
              />
              <button 
                onClick={() => removeFromWishlist(item.id)}
                style={{
                  position: 'absolute', top: '10px', right: '10px', zIndex: 10,
                  background: 'white', border: '1px solid #ccc', borderRadius: '50%',
                  width: '30px', height: '30px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
                title="Remove from wishlist"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
