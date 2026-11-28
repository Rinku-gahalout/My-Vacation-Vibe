import PageHeader from '../components/PageHeader';
import { BlogCard } from '../components/BlogPreview';
import { blogs } from '../data/content';

export default function Blog() {
  return (
    <>
      <PageHeader title="Travel Blog" subtitle="Guides, tips and destination ideas" />
      <section className="py-section">
        <div className="container">
          <div className="row g-4">
            {blogs.map((b) => <div className="col-md-6 col-lg-4" key={b.id}><BlogCard post={b} /></div>)}
          </div>
        </div>
      </section>
    </>
  );
}
