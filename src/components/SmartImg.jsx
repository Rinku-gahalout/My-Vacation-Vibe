// Image with automatic fallback so the site never shows a broken image
export default function SmartImg({ src, alt = 'travel', className = '', ...rest }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={(e) => {
        if (!e.currentTarget.dataset.fallback) {
          e.currentTarget.dataset.fallback = '1';
          e.currentTarget.src = `https://picsum.photos/seed/${encodeURIComponent(alt)}/900/600`;
        }
      }}
      {...rest}
    />
  );
}
