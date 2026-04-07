import React from 'react';

/**
 * LoadingSpinner Component
 *
 * Displays a loading indicator with optional message.
 * Accessible with ARIA live region.
 */
function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="loading-container" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true"></div>
      {message && <p className="loading-message">{message}</p>}
    </div>
  );
}

export default LoadingSpinner;
