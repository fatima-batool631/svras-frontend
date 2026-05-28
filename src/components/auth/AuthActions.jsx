import { Link } from 'react-router-dom';

const AuthActions = ({ submitLabel, loadingLabel, loading, footerText, footerLinkText, footerTo, children }) => (
  <div className="auth-actions">
    <button type="submit" className="btn btn--primary btn--full" disabled={loading}>
      {loading ? loadingLabel : submitLabel}
    </button>
    {children}
    {footerText && footerTo ? (
      <p className="auth-card__footer">
        {footerText}{' '}
        <Link to={footerTo} className="link link--accent">
          {footerLinkText}
        </Link>
      </p>
    ) : null}
  </div>
);

export default AuthActions;
