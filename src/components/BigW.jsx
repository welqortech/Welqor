// The logo's W on its own, for large sizes on dark teal: the white stroke is
// B, the gold one P. Used on the About page's card.
export default function BigW({ className = '' }) {
  return (
    <svg className={className} viewBox="7.7 11.7 32.6 24.6" fill="none" aria-hidden="true" focusable="false">
      <g strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 14l6 20 8-16" stroke="#fff" />
        <path d="M24 18l8 16 6-20" stroke="#d8b25c" />
      </g>
    </svg>
  );
}
