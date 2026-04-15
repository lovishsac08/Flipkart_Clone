import { Link } from 'react-router-dom';
import { formatINR } from '../utils/formatCurrency';
import { FaStar, FaHeart } from 'react-icons/fa';
import api from '../api';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const ProductCard = ({ product, onAddToCart, onBuyNow }) => {
  const originalPrice = product.price / (1 - product.discountPercent / 100);
  const { user } = useContext(AuthContext);

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return alert('Please login to add to wishlist');
    try {
      await api.post('/wishlist', { productId: product.id });
      alert('Added to wishlist!');
    } catch (err) {
      if (err.response?.status === 400) {
        alert('Already in wishlist');
      } else {
        console.error(err);
      }
    }
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-link-wrapper" style={{ position: 'relative' }}>
        <div 
          onClick={handleWishlist}
          style={{
            position: 'absolute', top: '16px', right: '16px', zIndex: 10,
            cursor: 'pointer', color: '#c2c2c2', background: 'white', borderRadius: '50%', padding: '6px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.1)'
          }}
          title="Add to Wishlist"
        >
          <FaHeart size={16} />
        </div>
        
        <div className="product-image-container">
          <img src={product.images[0]} alt={product.title} className="product-image" />
        </div>
        
        <div className="product-info-wrapper">
          <div className="product-title">{product.title}</div>
          
          <div className="product-rating-row">
            <div className="rating-badge">
              {product.rating} <FaStar size={10} style={{ marginLeft: '2px', paddingBottom: '1px' }} />
            </div>
            <img 
              src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_62673a.png" 
              alt="Flipkart Assured" 
              height="21" 
              style={{ marginLeft: '10px' }}
            />
          </div>

          <div className="product-pricing">
            <span className="price-current">{formatINR(product.price)}</span>
            {product.discountPercent > 0 && (
              <>
                <span className="price-original">{formatINR(originalPrice)}</span>
                <span className="price-discount">{product.discountPercent}% off</span>
              </>
            )}
          </div>
        </div>
      </Link>

      <div className="product-card-actions">
        <button 
          className="btn btn-add-cart" 
          onClick={(e) => { e.preventDefault(); onAddToCart(product.id); }}
        >
          Add to Cart
        </button>
        <button 
          className="btn btn-buy-now" 
          onClick={(e) => { e.preventDefault(); onBuyNow(product.id); }}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
