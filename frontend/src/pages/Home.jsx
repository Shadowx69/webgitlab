import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const categories = ['Electronics', 'Fashion', 'Furniture'];

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);

    return () => clearTimeout(timerId);
  }, [searchTerm]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        if (debouncedSearch) params.append('search', debouncedSearch);
        if (selectedCategory) params.append('category', selectedCategory);

        const response = await api.get(`/products?${params}`);
        setProducts(response.data);
        setError('');
      } catch (err) {
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [debouncedSearch, selectedCategory]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Products</h1>

      <div style={styles.filters}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />

        <div style={styles.categoryButtons}>
          <button
            onClick={() => setSelectedCategory('')}
            style={{
              ...styles.categoryButton,
              ...(selectedCategory === '' ? styles.categoryButtonActive : {})
            }}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                ...styles.categoryButton,
                ...(selectedCategory === cat ? styles.categoryButtonActive : {})
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.grid}>
        {products.map(product => (
          <Link key={product._id} to={`/product/${product._id}`} style={styles.card}>
            <img src={product.imageUrl} alt={product.name} style={styles.image} />
            <div style={styles.cardContent}>
              <h3 style={styles.productName}>{product.name}</h3>
              <p style={styles.brand}>{product.brand}</p>
              <p style={styles.price}>${product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '48px 24px'
  },
  title: {
    fontSize: '48px',
    marginBottom: '32px'
  },
  filters: {
    marginBottom: '40px'
  },
  searchInput: {
    width: '100%',
    padding: '12px 16px',
    fontSize: '16px',
    border: '1px solid var(--color-border)',
    borderRadius: '6px',
    backgroundColor: 'var(--color-surface)',
    marginBottom: '16px',
    outline: 'none'
  },
  categoryButtons: {
    display: 'flex',
    gap: '8px'
  },
  categoryButton: {
    padding: '8px 16px',
    fontSize: '14px',
    border: '1px solid var(--color-border)',
    borderRadius: '6px',
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text)',
    fontWeight: '500'
  },
  categoryButtonActive: {
    backgroundColor: 'var(--color-accent)',
    color: 'white',
    borderColor: 'var(--color-accent)'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '24px'
  },
  card: {
    backgroundColor: 'var(--color-surface)',
    border: '1px solid var(--color-border)',
    borderRadius: '6px',
    overflow: 'hidden',
    textDecoration: 'none',
    color: 'var(--color-text)',
    boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
  },
  image: {
    width: '100%',
    height: '240px',
    objectFit: 'cover'
  },
  cardContent: {
    padding: '16px'
  },
  productName: {
    fontSize: '18px',
    marginBottom: '4px'
  },
  brand: {
    fontSize: '14px',
    color: 'var(--color-muted)',
    marginBottom: '8px'
  },
  price: {
    fontFamily: 'var(--font-mono)',
    fontSize: '16px',
    fontWeight: '500'
  },
  error: {
    color: '#d32f2f',
    marginBottom: '16px'
  }
};

export default Home;
