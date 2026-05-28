const AuthCard = ({ eyebrow, title, subtitle, children, wide = false, onSubmit }) => (
  <form className={`auth-card card card--flat ${wide ? 'auth-card--wide' : ''}`} onSubmit={onSubmit}>
    <div className="auth-card__header">
      {eyebrow ? <div className="auth-card__eyebrow">{eyebrow}</div> : null}
      <h2>{title}</h2>
      {subtitle ? <p className="auth-card__subtext">{subtitle}</p> : null}
    </div>
    {children}
  </form>
);

export default AuthCard;
