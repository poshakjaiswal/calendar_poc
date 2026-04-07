import React from 'react';

/**
 * ErrorMessage Component
 *
 * Displays error messages with optional retry action.
 * User-friendly error UI.
 */
function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-container" role="alert">
      <div className="error-icon" aria-hidden="true">⚠️</div>
      <p className="error-message">{message}</p>
      {onRetry && (
        <button className="btn-primary" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
