const LoadingSpinner = ({ small }) => (
  <div className={`spinner ${small ? 'spinner--small' : ''}`}>
    <div className="spinner-ring"></div>
  </div>
);

export default LoadingSpinner;
