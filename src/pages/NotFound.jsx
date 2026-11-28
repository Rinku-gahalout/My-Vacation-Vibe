import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container py-5 text-center" style={{ minHeight: '55vh' }}>
      <h1 className="display-1 fw-bold text-orange">404</h1>
      <p className="lead">Oops! This destination doesn’t exist.</p>
      <Link to="/" className="btn btn-orange">Back To Home</Link>
    </div>
  );
}
