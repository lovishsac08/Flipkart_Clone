import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiShoppingCart } from 'react-icons/fi';
import api from '../api';
import { formatINR } from '../utils/formatCurrency';
import { FaStar } from 'react-icons/fa';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await api.get(`/products/${id}`);
      setProduct(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addToCart = async (redirect = false) => {
    try {
      await api.post('/cart', { productId: product.id, quantity: 1 });
      if (redirect) {
        navigate('/cart');
      } else {
        alert('Added to cart!');
      }
    } catch (err) {
      console.error('Failed to add to cart', err);
    }
  };

  if (!product) return <div className="container" style={{display: 'flex', gap:'16px'}}>
    <div className="skeleton" style={{width: '400px', height: '400px'}} />
    <div className="skeleton" style={{flexGrow: '1', height: '400px'}} />
  </div>;

  const originalPrice = product.price / (1 - product.discountPercent / 100);

  return (
    <div className="container">
      <div className="product-detail-layout">
        <div className="product-images">
          <img src={product.images[0]} alt={product.title} className="main-image" />
          <div className="action-buttons">
            <button className="btn btn-add-cart" onClick={() => addToCart(false)}>
              <FiShoppingCart size={18} /> ADD TO CART
            </button>
            <button className="btn btn-buy-now" onClick={() => addToCart(true)}>
              BUY NOW
            </button>
          </div>
        </div>
        
        <div className="product-info">
          <h1>{product.title}</h1>
          
          <div className="product-rating-row" style={{marginBottom: '16px'}}>
            <div className="rating-badge" style={{ fontSize: '14px', padding: '4px 8px' }}>
              {product.rating} <FaStar size={12} style={{ marginLeft: '4px' }} />
            </div>
            <span style={{ color: 'var(--text-light)', marginLeft: '10px', fontSize: '14px', fontWeight: '500' }}>
              Ratings & Reviews
            </span>
            <img 
              src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_62673a.png" 
              alt="Flipkart Assured" 
              height="21" 
              style={{ marginLeft: '20px' }}
            />
          </div>

          <div className="price-container">
            <div className="price-main">{formatINR(product.price)}</div>
            {product.discountPercent > 0 && (
              <>
                <div className="price-original">{formatINR(originalPrice)}</div>
                <div className="price-discount">{product.discountPercent}% off</div>
              </>
            )}
          </div>
          
          <div style={{ marginBottom: '24px' }}>
            <div className="section-title">Description</div>
            <p style={{ lineHeight: '1.6' }}>{product.description}</p>
          </div>

          {product.specifications && (
            <div>
              <div className="section-title">Specifications</div>
              <table className="specs-table">
                <tbody>
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <tr key={key}>
                      <td>{key}</td>
                      <td>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
