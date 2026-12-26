import './Loader.css';

/* ------------------------------------------------------------------
   Entry loader: a web page gets designed and built in front of you.

   1. Sketch  - thin ink lines draw a wireframe page
   2. Build   - the wireframe fills with colour and becomes the home page
   3. Launch  - a cursor clicks the button, and the little page zooms
                toward you and becomes the real site

   Shown on the landing page only: when the site is opened at / and
   when going back to it.
   App.jsx drives the phases ("in", "play", "out").
------------------------------------------------------------------- */

const WORDS = ['Sketch.', 'Build.', 'Launch.'];

export default function Loader({ phase }) {
  if (phase === 'idle') return null;

  return (
    <div className={`ld is-${phase}`} aria-hidden="true">
      {phase !== 'in' && (
        <div className="ld__stage">
          <svg className="ld__page" viewBox="0 0 320 210">
            {/* fills (step 2) sit under the lines */}
            <g className="ld-fill">
              <rect className="ld-fill__frame" x="4" y="4" width="312" height="202" rx="16" />
              <rect className="ld-fill__bar" x="4" y="4" width="312" height="26" rx="16" />
              <rect className="ld-fill__logo" x="20" y="12" width="10" height="10" rx="2.5" />
              <rect className="ld-fill__h1" x="80" y="50" width="160" height="16" rx="5" />
              <rect className="ld-fill__btn" x="128" y="94" width="64" height="20" rx="10" />
              <path className="ld-fill__laptop" d="M84 206v-66a8 8 0 0 1 8-8h136a8 8 0 0 1 8 8v66z" />
              <path className="ld-fill__tablet" d="M40 206v-46a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v46z" />
              <path className="ld-fill__phone" d="M242 206v-42a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v42z" />
            </g>

            {/* sketch lines (step 1) */}
            <g className="ld-lines" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <rect style={{ '--i': 0 }} x="4" y="4" width="312" height="202" rx="16" pathLength="1" />
              <path style={{ '--i': 1 }} d="M4 30h312" pathLength="1" />
              <rect style={{ '--i': 2 }} x="20" y="12" width="10" height="10" rx="2.5" pathLength="1" />
              <path style={{ '--i': 2 }} d="M200 17h22M234 17h22M268 17h32" pathLength="1" />
              <path style={{ '--i': 3 }} d="M80 58h160" pathLength="1" />
              <path style={{ '--i': 3 }} d="M106 80h108" pathLength="1" />
              <rect style={{ '--i': 4 }} x="128" y="94" width="64" height="20" rx="10" pathLength="1" />
              <path style={{ '--i': 4 }} d="M84 206v-66a8 8 0 0 1 8-8h136a8 8 0 0 1 8 8v66" pathLength="1" />
              <path style={{ '--i': 5 }} d="M40 206v-46a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v46" pathLength="1" />
              <path style={{ '--i': 5 }} d="M242 206v-42a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v42" pathLength="1" />
            </g>

            {/* button label appears once it is built */}
            <text className="ld-btn-text" x="160" y="107.3" textAnchor="middle">
              Launch
            </text>

            {/* the cursor (step 3) */}
            <g className="ld-cursor">
              <path d="M0 0l0 17 4.6-4.4 3.3 7.4 3-1.4-3.2-7.2h6.3z" />
            </g>
          </svg>

          <p className="ld__words">
            {WORDS.map((w, i) => (
              <span key={w} style={{ '--i': i }}>
                {w}
              </span>
            ))}
          </p>
        </div>
      )}
    </div>
  );
}
