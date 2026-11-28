const stats = [
  { n: '5000+', l: 'Happy Travellers', i: 'bi-people-fill' },
  { n: '60+', l: 'Destinations', i: 'bi-geo-alt-fill' },
  { n: '10+', l: 'Years Experience', i: 'bi-award-fill' },
  { n: '4.8/5', l: 'Customer Rating', i: 'bi-star-fill' },
];

export default function Stats() {
  return (
    <section className="stats-strip">
      <div className="container">
        <div className="row text-center g-4">
          {stats.map((s) => (
            <div className="col-6 col-md-3" key={s.l}>
              <i className={`bi ${s.i}`}></i>
              <h2>{s.n}</h2>
              <span>{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
