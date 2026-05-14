import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        setError('Product not found');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      navigate('/cart');
    }
  };

  if (loading) return <div style={styles.container}>Loading...</div>;
  if (error) return <div style={styles.container}>{error}</div>;
  if (!product) return <div style={styles.container}>Product not found</div>;

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <img src={product.imageUrl} alt={product.name} style={styles.image} />
        
        <div style={styles.details}>
          <h1 style={styles.title}>{product.name}</h1>
          <p style={styles.brand}>{product.brand}</p>
          <p style={styles.price}>${product.price}</p>
          
          <p style={styles.description}>{product.description}</p>
          
          <div style={styles.stock}>
            {product.stock > 0 ? (
              <span style={styles.inStock}>In Stock ({product.stock} available)</span>
            ) : (
              <span style={styles.outOfStock}>Out of Stock</span>
            )}
          </div>

          {product.stock > 0 && (
            <div style={styles.actions}>
              <div style={styles.quantitySelector}>
                <label style={styles.label}>Quantity:</label>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  style={styles.quantityInput}
                />
              </div>
              
              <button onClick={handleAddToCart} style={styles.addButton}>
                Add to Cart
              </button>
            </div>
          )}
        </div>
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
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '48px'
  },
  image: {
    width: '100%',
    height: '500px',
    objectFit: 'cover',
    borderRadius: '6px',
    border: '1px solid var(--color-border)'
  },
  details: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  title: {
    fontSize: '40px'
  },
  brand: {
    fontSize: '16px',
    color: 'var(--color-muted)'
  },
  price: {
    fontFamily: 'var(--font-mono)',
    fontSize: '28px',
    fontWeight: '500'
  },
  description: {
    fontSize: '16px',
    lineHeight: '1.6',
    color: 'var(--color-muted)',
    marginTop: '8px'
  },
  stock: {
    marginTop: '16px'
  },
  inStock: {
    color: '#2e7d32',
    fontSize: '14px',
    fontWeight: '500'
  },
  outOfStock: {
    color: '#d32f2f',
    fontSize: '14px',
    fontWeight: '500'
  },
  actions: {
    marginTop: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  quantitySelector: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  label: {
    fontSize: '14px',
    fontWeight: '500'
  },
  quantityInput: {
    width: '80px',
    padding: '8px 12px',
    fontSize: '16px',
    border: '1px solid var(--color-border)',
    borderRadius: '6px',
    backgroundColor: 'var(--color-surface)'
  },
  addButton: {
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: '500',
    backgroundColor: 'var(--color-accent)',
    color: 'white',
    border: 'none',
    borderRadius: '6px'
  }
};

export default ProductDetail;
