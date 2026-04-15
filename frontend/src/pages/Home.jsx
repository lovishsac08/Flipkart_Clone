import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const navigate = useNavigate();

  // Filters State
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    priceLabel: undefined,
  });

  const [sort, setSort] = useState('relevance');

  useEffect(() => {
    fetchProducts();
  }, [search, filters, sort]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let url = '/products';
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (filters.category) params.append('category', filters.category);
      if (filters.minPrice !== '') params.append('minPrice', filters.minPrice);
      if (filters.maxPrice !== '') params.append('maxPrice', filters.maxPrice);
      if (sort !== 'relevance') params.append('sort', sort);
      
      if (params.toString()) url += `?${params.toString()}`;

      const res = await api.get(url);
      setProducts(res.data);
      
      // Extract unique categories for sidebar ONLY on initial load without category filter
      if (!filters.category && !search && categories.length === 0) {
        const uniqueCategories = [...new Set(res.data.map(p => p.category))];
        setCategories(uniqueCategories);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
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

  return (
    <div className="container home-layout">
      <FilterSidebar 
        categories={categories} 
        onFilterChange={handleFilterChange} 
        selectedCategory={filters.category} 
        selectedPriceRange={{ label: filters.priceLabel }}
      />
      
      <div className="content-area">
        <div className="sort-bar">
          <span className="sort-label">Sort By</span>
          <div 
            className={`sort-option ${sort === 'relevance' ? 'active' : ''}`}
            onClick={() => setSort('relevance')}
          >
            Relevance
          </div>
          <div 
            className={`sort-option ${sort === 'price_asc' ? 'active' : ''}`}
            onClick={() => setSort('price_asc')}
          >
            Price -- Low to High
          </div>
          <div 
            className={`sort-option ${sort === 'price_desc' ? 'active' : ''}`}
            onClick={() => setSort('price_desc')}
          >
            Price -- High to Low
          </div>
        </div>

        {loading ? (
          <div className="products-grid">
            {[1, 2, 3, 4, 5, 6].map(n => <div key={n} className="skeleton skeleton-card" />)}
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <img src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" alt="empty" height={150} style={{ opacity: 0.5 }} />
            <h2 style={{ marginTop: '20px', color: 'var(--text-light)' }}>Sorry, no results found!</h2>
            <p style={{ marginTop: '10px', color: 'var(--text-light)' }}>Please check the spelling or try searching for something else</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart}
                onBuyNow={buyNow}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
