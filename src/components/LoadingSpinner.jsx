const LoadingSpinner = ({ message = 'Loading...' }) => (
  <div className="page-loader">
    <span className="spinner spinner-lg" />
    <p className="loading-text">{message}</p>
  </div>
);

export default LoadingSpinner;
