import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>Store</Link>
        
        <div style={styles.links}>
          <Link to="/" style={styles.link}>Products</Link>
          <Link to="/cart" style={styles.link}>
            Cart {itemCount > 0 && `(${itemCount})`}
          </Link>
          
          {user ? (
            <>
              <Link to="/orders" style={styles.link}>Orders</Link>
              <button onClick={logout} style={styles.button}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.link}>Login</Link>
              <Link to="/register" style={styles.link}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: 'var(--color-surface)',
    borderBottom: '1px solid var(--color-border)',
    padding: '16px 0'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    fontFamily: 'var(--font-heading)',
    fontSize: '24px',
    color: 'var(--color-text)',
    textDecoration: 'none'
  },
  links: {
    display: 'flex',
    gap: '24px',
    alignItems: 'center'
  },
  link: {
    color: 'var(--color-text)',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '500'
  },
  button: {
    background: 'transparent',
    border: '1px solid var(--color-border)',
    borderRadius: '6px',
    padding: '8px 16px',
    fontSize: '14px',
    fontWeight: '500',
    color: 'var(--color-text)'
  }
};

export default Navbar;
