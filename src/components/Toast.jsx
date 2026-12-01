export default function Toast() {
  return (
    <div id="toast" className="toast">
      <div className="toast-content">
        <div className="toast-icon" aria-hidden="true">
          <svg className="icon" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 14.2-3.7-3.7 1.4-1.4 2.3 2.3 5-5 1.4 1.4L11 16.2z"
            />
          </svg>
        </div>
        <div className="toast-message">
          <div className="toast-title">Success</div>
          <div className="toast-description">Your message has been sent successfully!</div>
        </div>
      </div>
    </div>
  );
}
