import Sidebar from './Sidebar';
import TopBar from './TopBar';

const Layout = ({ title, breadcrumb, children, contentClassName = '' }) => (
  <div className="app-shell">
    <Sidebar />
    <div className="app-shell__main">
      <TopBar title={title} breadcrumb={breadcrumb} />
      <main className="page">
        <div className={`page__container ${contentClassName}`.trim()}>{children}</div>
      </main>
    </div>
  </div>
);

export default Layout;
