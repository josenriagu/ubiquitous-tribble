// drawn rather than typed: the fonts here have no arrow character, so a typed
// one would look different on every device
const Arrow = () => (
  <svg
    viewBox="0 0 12 12"
    width="0.62em"
    height="0.62em"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ marginLeft: '0.35em', verticalAlign: '0.04em' }}
    aria-hidden="true"
    focusable="false"
  >
    <path d="M2 10 10 2M3.5 2H10v6.5" />
  </svg>
);

// link that opens in a new tab and says so to assistive technology
const ExternalLink = ({ href, className, arrow, children }) => {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      {arrow && <Arrow />}
      <span className="sr-only">{' (opens in a new tab)'}</span>
    </a>
  );
};

export default ExternalLink;
