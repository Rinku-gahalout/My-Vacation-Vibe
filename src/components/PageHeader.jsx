import { Link } from 'react-router-dom';

export default function PageHeader({ title, subtitle, image }) {
  const bg = image || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1800&q=80';
  return (
    <section className="page-header" style={{ backgroundImage: `linear-gradient(rgba(8,28,48,.7), rgba(8,28,48,.7)), url(${bg})` }}>
      <div className="container text-center text-white">
        <h1>{title}</h1>
        {subtitle && <p className="lead">{subtitle}</p>}
        <nav className="crumbs"><Link to="/">Home</Link><span>/</span>{title}</nav>
      </div>
    </section>
  );
}
