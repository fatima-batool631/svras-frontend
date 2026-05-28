const PageHero = ({ badge, title, subtitle, children }) => (
  <section className="page-hero">
    <div className="page-hero-content">
      {badge && <span className="badge">{badge}</span>}
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </div>
    {children && <div className="page-hero-actions">{children}</div>}
  </section>
);

export default PageHero;
