import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>404</h1>
      <p style={styles.text}>Page not found</p>
      <Link to="/" style={styles.link}>Go back home</Link>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '48px 24px',
    textAlign: 'center',
    minHeight: 'calc(100vh - 200px)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: {
    fontSize: '72px',
    marginBottom: '16px'
  },
  text: {
    fontSize: '20px',
    color: 'var(--color-muted)',
    marginBottom: '24px'
  },
  link: {
    fontSize: '16px',
    fontWeight: '500'
  }
};

export default NotFound;
