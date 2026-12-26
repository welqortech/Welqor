import { useId } from 'react';

/* ------------------------------------------------------------------
   Drawings of the things we build, each drawn as the thing itself.
   Used by the picture wall on the landing page and the Services page.

   Square drawings are 240 x 240, wide ones 480 x 240. They keep clear of
   the top left corner, where the wall puts the name, and may run off the
   other edges.
------------------------------------------------------------------- */

const C = {
  ink: '#14201d',
  teal: '#092f35',
  pine: '#2a6a5c',
  sage: '#c5d2c1',
  sand: '#ebdcb4',
  gold: '#d8b25c',
  clay: '#b85436',
  bone: '#eff1ee',
  linen: '#fbf7ec',
};

function Site() {
  // A restaurant's home page. The dots are rice.
  const rice = Array.from({ length: 46 }, (_, i) => {
    const r = 9 * Math.sqrt(i + 0.6);
    const a = i * 2.39996;
    return [Math.round(362 + r * Math.cos(a)), Math.round(196 + r * Math.sin(a)), (i * 47) % 180];
  });
  return (
    <>
      <rect x="72" y="62" width="380" height="210" rx="11" fill={C.linen} />
      <path d="M72 88h380" stroke="#e6dcc6" />
      <text x="92" y="80" fontSize="11" fontWeight="650" fill={C.ink}>
        Spice Route
      </text>
      <g fontSize="10" fill="#6f6a5c">
        <text x="330" y="80">Menu</text>
        <text x="368" y="80">Tables</text>
        <text x="410" y="80">Order</text>
      </g>
      <text x="92" y="132" fontSize="27" fontWeight="680" letterSpacing="-1" fill={C.ink}>
        Biryani,
        <tspan x="92" dy="28">
          straight from
        </tspan>
        <tspan x="92" dy="28">
          the pot.
        </tspan>
      </text>
      <rect x="92" y="206" width="82" height="25" rx="12.5" fill={C.clay} />
      <text x="133" y="222.5" fontSize="11" fontWeight="650" textAnchor="middle" fill="#fff">
        Order now
      </text>
      <circle cx="362" cy="196" r="84" fill={C.teal} />
      <circle cx="362" cy="196" r="72" fill="#e9a93d" />
      {rice.map(([x, y, a]) => (
        <rect
          key={`${x}-${y}`}
          x={x - 6}
          y={y - 1.5}
          width="12"
          height="3"
          rx="1.5"
          fill={a % 3 ? '#fbe6b4' : '#c9601f'}
          transform={`rotate(${a} ${x} ${y})`}
        />
      ))}
      <path d="M340 176c14-16 36-14 42 0-12 12-32 12-42 0zM372 214c4-18 22-26 34-16-4 16-20 22-34 16z" fill={C.pine} />
    </>
  );
}

function Phone() {
  const clip = useId();
  return (
    <>
      <rect x="58" y="66" width="124" height="230" rx="21" fill={C.ink} />
      <clipPath id={clip}>
        <rect x="63.5" y="71.5" width="113" height="219" rx="16" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect x="60" y="70" width="120" height="180" fill="#dfe7db" />
        <g stroke="#fff" strokeWidth="8" fill="none">
          <path d="M50 150l140-34M96 60l22 200M50 214l140-22M156 60l10 200" />
        </g>
        <path d="M84 240l14-34 13-3-6-58 53-13" stroke={C.clay} strokeWidth="5" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="158" cy="132" r="9" fill={C.clay} />
        <circle cx="158" cy="132" r="3.5" fill="#fff" />
        <circle cx="105" cy="178" r="8" fill="#fff" stroke={C.teal} strokeWidth="5" />
        <rect x="71" y="88" width="98" height="33" rx="9" fill="#fff" />
        <text x="80" y="101" fontSize="8" fill="#5c6763">
          Truck 14
        </text>
        <text x="80" y="113" fontSize="10.5" fontWeight="680" fill={C.ink}>
          Arrives 6:40 PM
        </text>
      </g>
      <rect x="103" y="76" width="34" height="8" rx="4" fill={C.ink} />
    </>
  );
}

function Shirt() {
  return (
    <>
      <path d="M120 40v22" stroke={C.ink} strokeWidth="2.5" />
      <path d="M92 78l28-16 28 16" stroke={C.ink} strokeWidth="2.5" fill="none" strokeLinejoin="round" />
      <path
        d="M94 72q26 18 52 0l18 8 44 34-24 38-20-13v120H76V139l-20 13-24-38 44-34z"
        fill={C.linen}
      />
      <path d="M94 72l26 20-15 16-20-32zM146 72l-26 20 15 16 20-32z" fill="#fff" stroke="#dccfae" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M120 92v170M76 139v-16M164 139v-16" stroke="#dccfae" strokeWidth="1.5" />
      <g fill={C.clay}>
        <circle cx="120" cy="124" r="2.6" />
        <circle cx="120" cy="154" r="2.6" />
        <circle cx="120" cy="184" r="2.6" />
        <circle cx="120" cy="214" r="2.6" />
      </g>
      <path d="M134 130h20v20l-10 6-10-6z" fill="none" stroke="#dccfae" strokeWidth="1.5" />
      <g transform="rotate(8 186 190)">
        <path d="M164 139l14 34" stroke={C.ink} strokeWidth="1.2" />
        <path d="M150 180l12-12h58v36h-58l-12-12z" fill={C.teal} />
        <circle cx="163" cy="186" r="3" fill={C.sand} />
        <text x="172" y="191" fontSize="13" fontWeight="680" fill="#fff">
          ₹1,499
        </text>
      </g>
    </>
  );
}

function Bars() {
  const h = [30, 44, 38, 56, 50, 70, 46, 64, 88, 78, 104, 138, 96, 112];
  return (
    <>
      <path d="M0 216h480M0 176h480M0 136h480M0 96h480" stroke="#fff" opacity="0.1" />
      {h.map((v, i) => (
        <rect key={i} x={20 + i * 32} y={240 - v} width="22" height={v} fill={i === 11 ? C.gold : '#3b7f74'} />
      ))}
      <text x="383" y="66" fontSize="13" textAnchor="middle" fill="#b9cdc8">
        Friday
      </text>
      <text x="383" y="91" fontSize="24" fontWeight="680" letterSpacing="-0.4" textAnchor="middle" fill="#fff">
        ₹1.2 lakh
      </text>
    </>
  );
}

function People() {
  const who = ['RK', 'SD', 'AM', 'VP', 'JN', 'KS', 'MR', 'PL', 'TN', 'AB', 'GH', 'DS'];
  const tones = [C.sage, C.sand, '#dfe3df'];
  return who.map((w, i) => {
    const x = 33 + (i % 4) * 58;
    const y = 86 + Math.floor(i / 4) * 58;
    const on = i === 5;
    return (
      <g key={w}>
        <circle cx={x} cy={y} r="25" fill={on ? C.clay : tones[(i * 2 + Math.floor(i / 4)) % 3]} />
        <text x={x} y={y + 5} fontSize="14" fontWeight="650" textAnchor="middle" fill={on ? '#fff' : '#3d4a46'}>
          {w}
        </text>
      </g>
    );
  });
}

function Boxes() {
  const w = 38;
  const h = 22;
  const s = 44;
  const box = (x, y, on) => (
    <g key={`${x}-${y}`} strokeLinejoin="round" strokeWidth="1" stroke={on ? C.teal : '#b48a38'}>
      <path d={`M${x} ${y}l${w} ${h}l${-w} ${h}l${-w} ${-h}z`} fill={on ? '#3b7f74' : '#f4e2b3'} />
      <path d={`M${x - w} ${y + h}l${w} ${h}v${s}l${-w} ${-h}z`} fill={on ? C.pine : '#c79a43'} />
      <path d={`M${x + w} ${y + h}l${-w} ${h}v${s}l${w} ${-h}z`} fill={on ? C.teal : '#a97e30'} />
    </g>
  );
  return (
    <>
      {box(120, 62)}
      {box(82, 128)}
      {box(158, 128, true)}
      {box(44, 194)}
      {box(120, 194)}
      {box(196, 194)}
    </>
  );
}

function Month() {
  // January 2027 starts on a Friday.
  return (
    <>
      <text x="20" y="84" fontSize="24" fontWeight="680" letterSpacing="-0.8" fill={C.ink}>
        January
      </text>
      <circle cx="94" cy="191" r="16" fill={C.clay} />
      {Array.from({ length: 31 }, (_, i) => {
        const cell = i + 4;
        const x = 28 + (cell % 7) * 31;
        const y = 118 + Math.floor(cell / 7) * 26;
        const on = i + 1 === 20;
        const off = cell % 7 === 6;
        return (
          <text
            key={i}
            x={x}
            y={on ? 196 : y}
            fontSize="14"
            fontWeight={on ? 700 : 520}
            textAnchor="middle"
            fill={on ? '#fff' : off ? '#b98d7a' : C.ink}
          >
            {i + 1}
          </text>
        );
      })}
    </>
  );
}

function Line() {
  // One line carries an email to a sheet to "done", with nobody in between.
  const stop = (x, y, icon) => (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-27" y="-27" width="54" height="54" rx="13" fill="#fff" />
      <g fill="none" stroke={C.pine} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        {icon}
      </g>
    </g>
  );
  return (
    <g transform="translate(0 -9)">
      <path
        d="M-10 92h162a30 30 0 0 1 30 30v0a30 30 0 0 1-30 30H88a30 30 0 0 0-30 30v0a30 30 0 0 0 30 30h170"
        fill="none"
        stroke="#7fb3a4"
        strokeWidth="13"
      />
      {stop(92, 92, <path d="M-14-10h28v20h-28zM-14-9L0 3l14-12" />)}
      {stop(150, 152, <path d="M-13-13h26v26h-26zM-13-4h26M-13 5h26M-3-4v17" />)}
      {stop(92, 212, <path d="M-12 1l8 9 16-19" />)}
    </g>
  );
}

function Curve() {
  const knob = (x, y) => <rect x={x - 6} y={y - 6} width="12" height="12" fill="#fff" stroke={C.gold} strokeWidth="2.5" />;
  return (
    <>
      <path d="M-10 214C60 214 62 92 120 92S176 206 252 206" fill="none" stroke={C.gold} strokeWidth="6" />
      <path d="M48 92h144" stroke="#fff" strokeWidth="1.5" />
      <circle cx="48" cy="92" r="5.5" fill="#fff" />
      <circle cx="192" cy="92" r="5.5" fill="#fff" />
      {knob(120, 92)}
      <g transform="translate(192 92)">
        <path d="M0 0l12 38 9-13 16-3z" fill="#fff" stroke={C.teal} strokeWidth="2" strokeLinejoin="round" />
      </g>
    </>
  );
}

function Job() {
  const row = (y, name, done) => (
    <g key={name}>
      <rect x="52" y={y - 13} width="17" height="17" rx="4" fill={done ? C.pine : 'none'} stroke={done ? C.pine : '#9aa49f'} strokeWidth="2" />
      {done && <path d={`M56 ${y - 5}l3.5 4 6-7.5`} stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      <text x="80" y={y + 1} fontSize="15" fontWeight="560" fill={C.ink}>
        {name}
      </text>
    </g>
  );
  return (
    <g transform="rotate(-5 120 160)">
      <rect x="36" y="66" width="168" height="210" rx="6" fill="#fff" />
      <rect x="96" y="58" width="48" height="16" rx="4" fill={C.ink} />
      <text x="52" y="104" fontSize="19" fontWeight="680" letterSpacing="-0.5" fill={C.ink}>
        Job 4821
      </text>
      <text x="52" y="122" fontSize="12" fill="#5c6763">
        Base plate, 40 nos.
      </text>
      <path d="M52 134h136" stroke="#dfe3df" />
      {row(160, 'Cut', true)}
      {row(186, 'Drill', true)}
      {row(212, 'Paint', false)}
      {row(238, 'Dispatch', false)}
    </g>
  );
}

function Chat() {
  return (
    <>
      <path d="M262 58h172a18 18 0 0 1 18 18v26h-190a18 18 0 0 1-18-18v-8a18 18 0 0 1 18-18z" fill={C.teal} />
      <text x="348" y="86" fontSize="15.5" fontWeight="560" textAnchor="middle" fill="#fff">
        Read this invoice for me
      </text>
      <path d="M54 124h296a20 20 0 0 1 20 20v52a20 20 0 0 1-20 20H34v-72a20 20 0 0 1 20-20z" fill="#fff" />
      <text x="56" y="164" fontSize="25" fontWeight="680" letterSpacing="-0.9" fill={C.ink}>
        ₹48,200, due 30 January.
      </text>
      <text x="56" y="192" fontSize="16" fill="#5c6763">
        I have added it to your payments list.
      </text>
    </>
  );
}

function Key() {
  return (
    <>
      <circle cx="120" cy="158" r="92" fill="#a8492d" />
      <path d="M120 92a34 34 0 0 1 17 63.4l17 62.6H86l17-62.6A34 34 0 0 1 120 92z" fill={C.sand} />
    </>
  );
}

function Sheet() {
  const cursor = (x, y, name, fill) => (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0l7 23 5.5-8.5 10-1.5z" fill={fill} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="15" y="18" width={name.length * 8 + 16} height="22" rx="6" fill={fill} />
      <text x="23" y="33.5" fontSize="13" fontWeight="650" fill="#fff">
        {name}
      </text>
    </g>
  );
  return (
    <>
      <rect x="22" y="62" width="240" height="200" fill="#fff" />
      <path d="M22 62h240M22 92h240M22 122h240M22 152h240M22 182h240M22 212h240M22 62v200M88 62v200M154 62v200M220 62v200" stroke="#d3d9d5" />
      <g fontSize="13" fill="#5c6763">
        <text x="32" y="82" fontWeight="650" fill={C.ink}>Stock</text>
        <text x="98" y="82" fontWeight="650" fill={C.ink}>Shop</text>
        <text x="164" y="82" fontWeight="650" fill={C.ink}>Site</text>
        <text x="32" y="112">M8 bolt</text>
        <text x="98" y="112">1,240</text>
        <text x="164" y="112">1,240</text>
        <text x="32" y="142">M8 nut</text>
        <text x="98" y="142">960</text>
        <text x="164" y="142">960</text>
        <text x="32" y="172">Washer</text>
      </g>
      <rect x="88" y="92" width="66" height="60" fill={C.pine} fillOpacity="0.14" stroke={C.pine} strokeWidth="2.5" />
      {cursor(142, 140, 'Meera', C.pine)}
      {cursor(52, 184, 'Arjun', C.clay)}
    </>
  );
}

function Uptime() {
  // A status page: one bar a day. The gold bar is the day something was fixed.
  const row = (y, name, note, odd) => (
    <g key={name}>
      <text x="40" y={y} fontSize="14" fontWeight="640" fill={C.ink}>
        {name}
      </text>
      <text x="262" y={y} fontSize="12" textAnchor="end" fill="#5c6763">
        {note}
      </text>
      {Array.from({ length: 23 }, (_, i) => (
        <rect key={i} x={40 + i * 9.75} y={y + 10} width="6.4" height="24" rx="1.5" fill={i === odd ? C.gold : C.pine} />
      ))}
    </g>
  );
  return (
    <>
      <rect x="24" y="36" width="256" height="240" rx="12" fill="#fff" />
      {row(68, 'Website', 'Up')}
      {row(132, 'Payments', 'Up', 14)}
      {row(196, 'Backups', 'Restored')}
    </>
  );
}

const ARTS = {
  site: Site,
  phone: Phone,
  shirt: Shirt,
  bars: Bars,
  people: People,
  boxes: Boxes,
  month: Month,
  line: Line,
  curve: Curve,
  job: Job,
  chat: Chat,
  key: Key,
  sheet: Sheet,
  uptime: Uptime,
};

export default function Drawing({ name, viewBox = '0 0 240 240' }) {
  const Art = ARTS[name];
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Art />
    </svg>
  );
}
