import { site } from '../data/site';

export default function TopBar() {
  return (
    <div className="topbar d-none d-lg-block">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="d-flex gap-4">
          <a href={`tel:${site.phone}`}><i className="bi bi-telephone-fill"></i> {site.phone}</a>
          <a href={`mailto:${site.email}`}><i className="bi bi-envelope-fill"></i> {site.email}</a>
          <span><i className="bi bi-clock-fill"></i> {site.hours}</span>
        </div>
        <div className="d-flex gap-3">
          {Object.entries(site.socials).map(([k, v]) => (
            <a key={k} href={v} target="_blank" rel="noreferrer" aria-label={k}><i className={`bi bi-${k}`}></i></a>
          ))}
        </div>
      </div>
    </div>
  );
}
