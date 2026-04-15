import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.token, res.data.user);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', marginTop: '60px' }}>
      <div className="checkout-box" style={{ width: '400px' }}>
        <h2 style={{ marginBottom: '24px', textAlign: 'center', color: 'var(--primary-blue)' }}>Login</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <input 
              type="email" 
              className="form-input" 
              placeholder="Email Address" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <input 
              type="password" 
              className="form-input" 
              placeholder="Password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              required 
            />
          </div>
          <button className="btn btn-buy-now" style={{ width: '100%', padding: '14px' }}>Login</button>
        </form>
        <div style={{ marginTop: '16px', textAlign: 'center', fontSize: '14px' }}>
          New to Flipkart? <Link to="/signup" style={{ color: 'var(--primary-blue)', textDecoration: 'none', fontWeight: '500' }}>Create an account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
