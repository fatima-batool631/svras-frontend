const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <div>
        <div className="footer-brand">SVRAS</div>
        <p className="footer-tagline">
          Software Vulnerability & Risk Analysis System
        </p>
      </div>
      <p className="footer-copy">
        © {new Date().getFullYear()} SVRAS. Enterprise-grade security intelligence.
      </p>
    </div>
  </footer>
);

export default Footer;
