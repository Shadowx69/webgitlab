import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const Cart = () => {
  const navigate = useNavigate();
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const { token } = useAuth();
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    postalCode: '',
    country: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showLasers, setShowLasers] = useState(false);

  const handleCheckout = async () => {
    if (!token) {
      navigate('/login');
      return;
    }

    if (!shippingAddress.street || !shippingAddress.city || !shippingAddress.postalCode || !shippingAddress.country) {
      setError('Please fill in all shipping address fields');
      return;
    }

    try {
      setLoading(true);
      setShowLasers(true);
      setError('');

      const orderItems = items.map(item => ({
        product: item.product._id,
        quantity: item.quantity
      }));

      await api.post('/orders', {
        items: orderItems,
        shippingAddress
      });

      setIsSuccess(true);
      
      setTimeout(() => {
        clearCart();
        navigate('/orders');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
      setShowLasers(false);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>Your Cart</h1>
        <p>Your cart is empty</p>
      </div>
    );
  }

  return (
    <>
      {showLasers && (
        <div style={styles.fullscreenLaserContainer} className="screen-shake">
          <div style={styles.fullscreenLaser1} className="fullscreen-laser"></div>
          <div style={styles.fullscreenLaser2} className="fullscreen-laser"></div>
          <div style={styles.fullscreenLaser3} className="fullscreen-laser"></div>
          <div style={styles.fullscreenLaser4} className="fullscreen-laser"></div>
          <div style={styles.fullscreenLaser5} className="fullscreen-laser"></div>
          <div style={styles.fullscreenLaser6} className="fullscreen-laser"></div>
          <div style={styles.fullscreenLaser7} className="fullscreen-laser"></div>
          <div style={styles.fullscreenLaser8} className="fullscreen-laser"></div>
        </div>
      )}
      
      <div style={styles.container}>
        <h1 style={styles.title}>Your Cart</h1>

        <div style={styles.content}>
          <div style={styles.items}>
            {items.map(item => (
              <div key={item.product._id} style={styles.item}>
                <img src={item.product.imageUrl} alt={item.product.name} style={styles.itemImage} />
                
                <div style={styles.itemDetails}>
                  <h3 style={styles.itemName}>{item.product.name}</h3>
                  <p style={styles.itemPrice}>${item.product.price}</p>
                </div>

                <div style={styles.itemActions}>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.product._id, parseInt(e.target.value) || 1)}
                    style={styles.quantityInput}
                  />
                  <button
                    onClick={() => removeFromCart(item.product._id)}
                    style={styles.removeButton}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={styles.summary}>
            <h2 style={styles.summaryTitle}>Order Summary</h2>
            
            <div style={styles.summaryRow}>
              <span>Subtotal</span>
              <span style={styles.summaryPrice}>${subtotal.toFixed(2)}</span>
            </div>

            <div style={styles.shippingForm}>
              <h3 style={styles.formTitle}>Shipping Address</h3>
              <input
                type="text"
                placeholder="123 Main Street"
                value={shippingAddress.street}
                onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                style={styles.input}
              />
              <input
                type="text"
                placeholder="New York"
                value={shippingAddress.city}
                onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                style={styles.input}
              />
              <input
                type="text"
                placeholder="10001"
                value={shippingAddress.postalCode}
                onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                style={styles.input}
              />
              <input
                type="text"
                placeholder="United States"
                value={shippingAddress.country}
                onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                style={styles.input}
              />
            </div>

            {error && <p style={styles.error}>{error}</p>}

            <div style={styles.buttonContainer}>
              <button
                onClick={handleCheckout}
                disabled={loading || isSuccess}
                style={{
                  ...styles.checkoutButton,
                  ...(isSuccess ? styles.successButton : {}),
                  ...(loading ? styles.loadingButton : {})
                }}
                className={isSuccess ? 'success-bubble' : ''}
              >
                {isSuccess ? (
                  <svg style={styles.checkIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : loading ? (
                  'Processing...'
                ) : (
                  'Checkout'
                )}
              </button>
            </div>

            <style>{`
              @keyframes screenShake {
                0%, 100% { transform: translate(0, 0) rotate(0deg); }
                10% { transform: translate(-5px, 2px) rotate(-0.5deg); }
                20% { transform: translate(5px, -2px) rotate(0.5deg); }
                30% { transform: translate(-3px, 4px) rotate(-0.3deg); }
                40% { transform: translate(3px, -4px) rotate(0.3deg); }
                50% { transform: translate(-4px, 2px) rotate(-0.4deg); }
                60% { transform: translate(4px, -2px) rotate(0.4deg); }
                70% { transform: translate(-2px, 3px) rotate(-0.2deg); }
                80% { transform: translate(2px, -3px) rotate(0.2deg); }
                90% { transform: translate(-1px, 1px) rotate(-0.1deg); }
              }

              @keyframes fullscreenLaserShoot {
                0% {
                  transform: translateX(-100%) scaleX(0);
                  opacity: 0;
                }
                20% {
                  opacity: 1;
                }
                100% {
                  transform: translateX(100vw) scaleX(1);
                  opacity: 0;
                }
              }

              @keyframes pulse {
                0%, 100% {
                  transform: scale(1);
                }
                50% {
                  transform: scale(1.05);
                }
              }

              @keyframes morphToBubble {
                0% {
                  border-radius: 6px;
                  transform: scale(1);
                }
                50% {
                  transform: scale(1.15);
                }
                100% {
                  border-radius: 50%;
                  transform: scale(1);
                  width: 60px;
                  height: 60px;
                }
              }

              @keyframes checkAppear {
                0% {
                  transform: scale(0) rotate(-45deg);
                  opacity: 0;
                }
                50% {
                  transform: scale(1.3) rotate(5deg);
                }
                100% {
                  transform: scale(1) rotate(0deg);
                  opacity: 1;
                }
              }

              .screen-shake {
                animation: screenShake 0.6s ease-in-out;
              }

              .fullscreen-laser {
                animation: fullscreenLaserShoot 0.8s ease-out;
              }

              .success-bubble {
                animation: morphToBubble 0.6s ease-out forwards;
              }

              .success-bubble svg {
                animation: checkAppear 0.5s ease-out 0.4s forwards;
              }

              button:not(:disabled):hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(43, 92, 230, 0.3);
              }
            `}</style>
          </div>
        </div>
      </div>
    </>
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
  content: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '32px'
  },
  items: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  item: {
    display: 'flex',
    gap: '16px',
    padding: '16px',
    backgroundColor: 'var(--color-surface)',
    border: '1px solid var(--color-border)',
    borderRadius: '6px'
  },
  itemImage: {
    width: '100px',
    height: '100px',
    objectFit: 'cover',
    borderRadius: '6px'
  },
  itemDetails: {
    flex: 1
  },
  itemName: {
    fontSize: '18px',
    marginBottom: '4px'
  },
  itemPrice: {
    fontFamily: 'var(--font-mono)',
    fontSize: '16px'
  },
  itemActions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    alignItems: 'flex-end'
  },
  quantityInput: {
    width: '60px',
    padding: '6px',
    fontSize: '14px',
    border: '1px solid var(--color-border)',
    borderRadius: '6px'
  },
  removeButton: {
    padding: '6px 12px',
    fontSize: '14px',
    border: '1px solid var(--color-border)',
    borderRadius: '6px',
    backgroundColor: 'transparent',
    color: 'var(--color-text)'
  },
  summary: {
    padding: '24px',
    backgroundColor: 'var(--color-surface)',
    border: '1px solid var(--color-border)',
    borderRadius: '6px',
    height: 'fit-content'
  },
  summaryTitle: {
    fontSize: '24px',
    marginBottom: '16px'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '24px',
    fontSize: '18px'
  },
  summaryPrice: {
    fontFamily: 'var(--font-mono)',
    fontWeight: '500'
  },
  shippingForm: {
    marginBottom: '24px'
  },
  formTitle: {
    fontSize: '16px',
    marginBottom: '12px'
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    fontSize: '14px',
    border: '1px solid var(--color-border)',
    borderRadius: '6px',
    marginBottom: '8px',
    backgroundColor: 'var(--color-surface)'
  },
  checkoutButton: {
    width: '100%',
    padding: '12px',
    fontSize: '16px',
    fontWeight: '500',
    backgroundColor: 'var(--color-accent)',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'visible'
  },
  loadingButton: {
    animation: 'pulse 1s ease-in-out infinite'
  },
  successButton: {
    backgroundColor: '#2e7d32',
    width: '60px',
    height: '60px',
    margin: '0 auto',
    padding: 0
  },
  checkIcon: {
    width: '32px',
    height: '32px',
    opacity: 0
  },
  buttonContainer: {
    position: 'relative',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    overflow: 'hidden'
  },
  fullscreenLaserContainer: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    pointerEvents: 'none',
    zIndex: 9999,
    overflow: 'hidden'
  },
  fullscreenLaser1: {
    position: 'absolute',
    top: '10%',
    left: 0,
    width: '100%',
    height: '4px',
    background: 'linear-gradient(90deg, transparent, #00ff88, #00ff88, transparent)',
    boxShadow: '0 0 20px #00ff88, 0 0 40px #00ff88, 0 0 60px #00ff88',
    zIndex: 10,
    animationDelay: '0s'
  },
  fullscreenLaser2: {
    position: 'absolute',
    top: '25%',
    left: 0,
    width: '100%',
    height: '3px',
    background: 'linear-gradient(90deg, transparent, #00ddff, #00ddff, transparent)',
    boxShadow: '0 0 15px #00ddff, 0 0 30px #00ddff, 0 0 45px #00ddff',
    zIndex: 10,
    animationDelay: '0.1s'
  },
  fullscreenLaser3: {
    position: 'absolute',
    top: '40%',
    left: 0,
    width: '100%',
    height: '5px',
    background: 'linear-gradient(90deg, transparent, #ff00ff, #ff00ff, transparent)',
    boxShadow: '0 0 25px #ff00ff, 0 0 50px #ff00ff, 0 0 75px #ff00ff',
    zIndex: 10,
    animationDelay: '0.2s'
  },
  fullscreenLaser4: {
    position: 'absolute',
    top: '55%',
    left: 0,
    width: '100%',
    height: '3px',
    background: 'linear-gradient(90deg, transparent, #ffff00, #ffff00, transparent)',
    boxShadow: '0 0 15px #ffff00, 0 0 30px #ffff00, 0 0 45px #ffff00',
    zIndex: 10,
    animationDelay: '0.15s'
  },
  fullscreenLaser5: {
    position: 'absolute',
    top: '70%',
    left: 0,
    width: '100%',
    height: '4px',
    background: 'linear-gradient(90deg, transparent, #ff0088, #ff0088, transparent)',
    boxShadow: '0 0 20px #ff0088, 0 0 40px #ff0088, 0 0 60px #ff0088',
    zIndex: 10,
    animationDelay: '0.25s'
  },
  fullscreenLaser6: {
    position: 'absolute',
    top: '85%',
    left: 0,
    width: '100%',
    height: '3px',
    background: 'linear-gradient(90deg, transparent, #00ffff, #00ffff, transparent)',
    boxShadow: '0 0 15px #00ffff, 0 0 30px #00ffff, 0 0 45px #00ffff',
    zIndex: 10,
    animationDelay: '0.3s'
  },
  fullscreenLaser7: {
    position: 'absolute',
    top: '18%',
    left: 0,
    width: '100%',
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #88ff00, #88ff00, transparent)',
    boxShadow: '0 0 10px #88ff00, 0 0 20px #88ff00, 0 0 30px #88ff00',
    zIndex: 10,
    animationDelay: '0.05s'
  },
  fullscreenLaser8: {
    position: 'absolute',
    top: '62%',
    left: 0,
    width: '100%',
    height: '4px',
    background: 'linear-gradient(90deg, transparent, #ff8800, #ff8800, transparent)',
    boxShadow: '0 0 20px #ff8800, 0 0 40px #ff8800, 0 0 60px #ff8800',
    zIndex: 10,
    animationDelay: '0.18s'
  },
  error: {
    color: '#d32f2f',
    fontSize: '14px',
    marginBottom: '12px'
  }
};

export default Cart;
