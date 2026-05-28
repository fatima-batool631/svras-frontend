const StatCard = ({ label, value, trend, icon: Icon, accent = 'blue' }) => (
  <article className={`stat-card stat-card--${accent}`}>
    <div className="stat-card__top">
      <div className="stat-card__icon" aria-hidden="true">
        <Icon className="stat-card__icon-svg" />
      </div>
      <div className="stat-card__label">{label}</div>
    </div>
    <div className="stat-card__content">
      <div className="stat-card__value">{value}</div>
      <div className="stat-card__trend">{trend}</div>
    </div>
  </article>
);

export default StatCard;
