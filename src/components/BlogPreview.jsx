import { blogs } from '../data/content';
import SectionTitle from './SectionTitle';
import SmartImg from './SmartImg';

export function BlogCard({ post }) {
  // Opens the blog link in a new tab (external site). Set `link` in data/content.js
  const href = post.link || '#';
  const open = { href, target: '_blank', rel: 'noopener noreferrer' };
  return (
    <div className="blog-card h-100">
      <a {...open} className="blog-img d-block">
        <SmartImg src={post.image} alt={post.title} />
        <span className="type-pill domestic">{post.category}</span>
      </a>
      <div className="p-4">
        <small className="text-muted"><i className="bi bi-geo-alt me-1"></i>{post.date}</small>
        <h5 className="mt-2"><a {...open}>{post.title}</a></h5>
        <p className="text-muted">{post.excerpt}</p>
        <a {...open} className="read-more">Read More <i className="bi bi-arrow-right"></i></a>
      </div>
    </div>
  );
}

export default function BlogPreview() {
  return (
    <section className="py-section bg-sand">
      <div className="container">
        <SectionTitle eyebrow="Travel Blog" title="Travel Tips & Inspiration" subtitle="Guides and ideas to plan your next holiday" />
        <div className="row g-4">
          {blogs.map((b) => <div className="col-md-4" key={b.id}><BlogCard post={b} /></div>)}
        </div>
      </div>
    </section>
  );
}
