import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../context/AuthContext';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/signup', { name, email, password });
      login(res.data.token, res.data.user);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.error || 'Signup failed');
    }
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', marginTop: '60px' }}>
      <div className="checkout-box" style={{ width: '400px' }}>
        <h2 style={{ marginBottom: '24px', textAlign: 'center', color: 'var(--primary-blue)' }}>Sign Up</h2>
        <form onSubmit={handleSignup}>
          <div className="form-group">
            <input 
              type="text" 
              className="form-input" 
              placeholder="Full Name" 
              value={name}
              onChange={e => setName(e.target.value)}
              required 
            />
          </div>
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
          <button className="btn btn-buy-now" style={{ width: '100%', padding: '14px' }}>Sign Up</button>
        </form>
        <div style={{ marginTop: '16px', textAlign: 'center', fontSize: '14px' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary-blue)', textDecoration: 'none', fontWeight: '500' }}>Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
