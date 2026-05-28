import { ShieldLockIcon, CheckIcon } from '../Icons';

const defaultFeatures = [
  'Enterprise-ready security posture visibility',
  'Centralized scanning workflow and reporting',
  'Audit-grade activity logging for compliance',
];

const AuthLayout = ({ children, eyebrow = 'Enterprise Security', title = 'SVRAS', subtitle = 'Enterprise Vulnerability Intelligence Platform', features = defaultFeatures }) => (
  <main className="auth-shell">
    <section className="auth-layout">
      <aside className="auth-brand-panel" aria-label="SVRAS security platform">
        <div className="auth-hero-icon">
          <ShieldLockIcon className="auth-hero-icon__svg" />
        </div>
        <div>
          <div className="auth-card__eyebrow">{eyebrow}</div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        <ul className="feature-list">
          {features.map((feature) => (
            <li key={feature}>
              <CheckIcon className="feature-list__icon" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </aside>

      <section className="auth-form-panel">{children}</section>
    </section>
  </main>
);

export default AuthLayout;
