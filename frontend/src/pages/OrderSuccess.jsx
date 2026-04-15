import { Link, useParams } from 'react-router-dom';

const OrderSuccess = () => {
  const { id } = useParams();

  return (
    <div className="container" style={{ textAlign: 'center', marginTop: '60px' }}>
      <img 
        src="https://rukminim1.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" 
        alt="Success"
        style={{ width: '200px', marginBottom: '24px' }}
      />
      <h1 style={{ color: 'var(--primary-blue)', marginBottom: '16px' }}>Order Placed Successfully!</h1>
      <p style={{ fontSize: '18px', color: 'var(--text-light)', marginBottom: '32px' }}>
        Thank you for shopping with us. Your Order ID is <strong>#{id}</strong>.
      </p>
      <Link to="/" className="btn btn-add-cart" style={{ padding: '14px 32px' }}>
        CONTINUE SHOPPING
      </Link>
    </div>
  );
};

export default OrderSuccess;
