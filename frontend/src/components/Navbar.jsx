import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiSearch, FiUser, FiHeart, FiPackage, FiLogOut } from 'react-icons/fi';
import { FaShoppingCart, FaSearch } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/?search=${search}`);
    } else {
      navigate(`/`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo-link">
          Flipkart
          <div className="logo-sub">
            Explore <span>Plus</span>
            <img width="10" src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/plus_aef861.png" alt="plus" />
          </div>
        </Link>
        
        <form onSubmit={handleSearch} className="search-bar">
          <input 
            type="text" 
            placeholder="Search for products, brands and more" 
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" style={{background: 'none', border: 'none'}}>
            <FaSearch className="search-icon" />
          </button>
        </form>

        <div className="nav-actions">
          {user ? (
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
              <span className="nav-link" style={{ cursor: 'pointer', fontWeight: 'bold' }}>
                Hi, {user.name.split(' ')[0]}
              </span>
              <Link to="/orders" className="nav-link">Orders</Link>
              <Link to="/wishlist" className="nav-link">Wishlist</Link>
              <button 
                onClick={handleLogout} 
                style={{ background: 'none', border: '1px solid white', color: 'white', padding: '4px 12px', borderRadius: '2px', cursor: 'pointer', fontWeight: '500' }}
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="nav-link" style={{ background: 'white', color: 'var(--primary-blue)', padding: '4px 24px', borderRadius: '2px', fontWeight: 'bold' }}>
              Login
            </Link>
          )}

          <Link to="/cart" className="nav-link">
            <FaShoppingCart size={18} style={{ marginRight: '6px' }} />
            Cart
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
