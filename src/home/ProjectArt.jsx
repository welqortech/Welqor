// Pictures of the projects. Yaazhmugai and Agaram are real screens of the two
// sites (src/images). The others are drawn in HTML and SVG so they stay
// sharp at any size; their names, files and dates are sample data.
// Decorative only: every use is hidden from screen readers.
import agaramHome from '../images/agaram-home.webp';
import agaramPhone from '../images/agaram-phone.webp';
import shopHome from '../images/yaazhmugai-home.webp';
import shopProduct from '../images/yaazhmugai-product.webp';
import shopSalwar from '../images/yaazhmugai-salwar.webp';

const at = (n) => Number(n.toFixed(1));

/* A DN80 PN16 flange, drawn to its real proportions (1 unit = 1 mm):
   200 outside, 160 bolt circle, 138 raised face, 8 holes of 18, 20 thick. */
export function Flange() {
  const cx = 130;
  const cy = 128;
  const holes = Array.from({ length: 8 }, (_, i) => {
    const a = ((22.5 + i * 45) * Math.PI) / 180;
    return [at(cx + 80 * Math.cos(a)), at(cy + 80 * Math.sin(a))];
  });
  return (
    <svg className="fl" viewBox="0 0 420 300" fill="none" stroke="currentColor">
      <g strokeWidth="1.5">
        <circle cx={cx} cy={cy} r="100" />
        <circle cx={cx} cy={cy} r="44.5" />
        {holes.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="9" />
        ))}
      </g>
      <circle cx={cx} cy={cy} r="69" strokeWidth="0.8" />
      <g strokeWidth="0.6" strokeDasharray="12 3 2 3" opacity="0.75">
        <circle cx={cx} cy={cy} r="80" />
        <path d={`M${cx - 114} ${cy}h228M${cx} ${cy - 114}v228M284 ${cy}h52`} />
      </g>

      {/* side view, cut through the middle */}
      <g strokeWidth="1.5">
        <path d="M300 28h20v55.5h-20zM300 172.5h20V228h-20zM300 59h-3v24.5M300 197h-3v-24.5M300 83.5v89M320 83.5v89" />
      </g>
      <g strokeWidth="0.5" opacity="0.8">
        <path d="M300 38l10-10M300 48l20-20M300 58l20-20M300 68l20-20M300 78l20-20M304.5 83.5l15.5-15.5M314.5 83.5l5.5-5.5" />
        <path d="M300 182.5l10-10M300 192.5l20-20M300 202.5l20-20M300 212.5l20-20M300 222.5l20-20M304.5 228l15.5-15.5M314.5 228l5.5-5.5" />
      </g>

      {/* dimensions */}
      <g strokeWidth="0.6">
        <path d="M322 28h36M322 228h36M352 28v200M300 230v22M320 230v22M286 246h48" />
        <path d={`M${holes[7][0] + 7} ${holes[7][1] - 6}L238 48h34`} />
      </g>
      <g fill="currentColor" stroke="none">
        <path d="M352 28l-2.5 9h5zM352 228l-2.5-9h5zM300 246l-9-2.5v5zM320 246l9-2.5v5z" />
        <g className="fl__text">
          <text x="359" y="131">Ø200</text>
          <text x="338" y="249">20</text>
          <text x="240" y="44">8 × Ø18</text>
          <text x="22" y="284">Flange DN80 PN16</text>
          <text x="194" y="284">Scale 1:2</text>
          <text x="284" y="284">Rev 4</text>
        </g>
      </g>
      <path d="M12 268h396M182 268v24M272 268v24M12 292h396V8H12z" strokeWidth="0.8" opacity="0.6" />
    </svg>
  );
}

const FILES = [
  ['Flange DN80 PN16', 'Rev 4', 'Engineering'],
  ['Pump housing, front', 'Rev 2', 'Engineering'],
  ['Impeller, 5 vane', 'Rev 7', 'Production'],
  ['Drive shaft', 'Rev 3', 'Engineering'],
  ['Bearing cap', 'Rev 1', 'Production'],
  ['Coupling guard', 'Rev 2', 'Vendors'],
  ['Base plate', 'Rev 5', 'Production'],
  ['Gland follower', 'Rev 1', 'Engineering'],
  ['Wear ring', 'Rev 3', 'Production'],
];

/* DocVault on the laptop: folders, files, and the drawing that is open. */
export function DocVaultScreen() {
  return (
    <div className="dv">
      <div className="dv__side">
        <strong>DocVault</strong>
        <span>All files</span>
        <span className="is-on">Drawings</span>
        <span>Contracts</span>
        <span>Quality</span>
        <span>Shared links</span>
        <span className="dv__end">Audit trail</span>
      </div>
      <div className="dv__list">
        <div className="dv__top">
          <strong>Drawings</strong>
          <span>Search drawings</span>
        </div>
        <ul>
          {FILES.map(([name, rev, who], i) => (
            <li key={name} className={i === 0 ? 'is-on' : undefined}>
              <span>{name}</span>
              <span>{rev}</span>
              <span>{who}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="dv__open">
        <Flange />
        <strong>Flange DN80 PN16</strong>
        <small>Rev 4, released 12 November</small>
        <dl>
          <div>
            <dt>Engineering</dt>
            <dd>Can edit</dd>
          </div>
          <div>
            <dt>Production</dt>
            <dd>Can view</dd>
          </div>
          <div>
            <dt>Vendors</dt>
            <dd>No access</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

const MORNING = ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30'];
const EVENING = ['4:00', '4:30', '5:00'];
const TAKEN = new Set(['9:30', '10:30', '4:00']);

/* The hospital booking app on the phone. */
export function BookingScreen() {
  const slots = (list) => (
    <div className="bk-s__slots">
      {list.map((t) => (
        <span key={t} className={TAKEN.has(t) ? 'is-taken' : t === '11:00' ? 'is-on' : undefined}>
          {t}
        </span>
      ))}
    </div>
  );
  return (
    <div className="bk-s">
      <div className="bk-s__status">
        <span>10:24</span>
        <i />
      </div>
      <strong className="bk-s__title">Book a visit</strong>
      <div className="bk-s__who">
        <span className="is-on">For me</span>
        <span>For family</span>
      </div>
      <div className="bk-s__doc">
        <i />
        <span>
          <strong>Dr. Meera Nair</strong>
          <small>Cardiology</small>
        </span>
      </div>
      <div className="bk-s__days">
        {[
          ['Mon', 18],
          ['Tue', 19],
          ['Wed', 20],
          ['Thu', 21],
          ['Fri', 22],
        ].map(([d, n]) => (
          <span key={d} className={n === 20 ? 'is-on' : undefined}>
            {d}
            <b>{n}</b>
          </span>
        ))}
      </div>
      <small className="bk-s__part">Morning</small>
      {slots(MORNING)}
      <small className="bk-s__part">Evening</small>
      {slots(EVENING)}
      <span className="bk-s__go">Confirm booking</span>
    </div>
  );
}

const DEPARTMENTS = [
  ['Computer Science', 12, 14],
  ['Electronics', 9, 12],
  ['Mechanical', 8, 11],
  ['Civil', 5, 8],
  ['Exam cell', 4, 6],
];

/* TaskFlow on the tablet: the principal's view of the week. */
export function TaskFlowScreen() {
  return (
    <div className="tf">
      <small>TaskFlow</small>
      <strong className="tf__title">This week</strong>
      <p className="tf__sum">
        <b>38</b> of 51 tasks done
      </p>
      <ul className="tf__depts">
        {DEPARTMENTS.map(([name, done, all]) => (
          <li key={name}>
            <span>{name}</span>
            <span>
              {done}/{all}
            </span>
            <i style={{ '--v': `${Math.round((done / all) * 100)}%` }} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Pictures for the project stage ---------------- */

/* A phone with a real screen on it. */
function Phone({ src }) {
  return (
    <div className="pa-phone">
      <img src={src} alt="" width="624" height="1350" loading="lazy" decoding="async" />
    </div>
  );
}

/* Three phones; the middle one stands taller. */
function Shop() {
  return (
    <div className="pa-shop">
      <Phone src={shopProduct} />
      <Phone src={shopHome} />
      <Phone src={shopSalwar} />
    </div>
  );
}

/* The same home page on a computer and on a phone. */
function School() {
  return (
    <div className="pa-school">
      <div className="pa-school__wide">
        <img src={agaramHome} alt="" width="2176" height="1360" loading="lazy" decoding="async" />
      </div>
      <Phone src={agaramPhone} />
    </div>
  );
}

function Vault() {
  return (
    <div className="pa-vault">
      <div className="pa-vault__sheet">
        <Flange />
      </div>
      <div className="pa-access">
        <strong>Who can open this</strong>
        <ul>
          <li>
            <span>Engineering</span>
            <span>Can edit</span>
          </li>
          <li>
            <span>Production</span>
            <span>Can view</span>
          </li>
          <li className="is-off">
            <span>Vendors</span>
            <span>No access</span>
          </li>
        </ul>
        <p>
          <span>10:42</span> R. Kumar opened Rev 4
        </p>
        <p>
          <span>10:15</span> S. Devi downloaded Rev 4
        </p>
        <p>
          <span>09:58</span> Rev 3 was archived
        </p>
      </div>
    </div>
  );
}

const MESSAGES = [
  ['Mon 18, 9:12 AM', 'You are booked with Dr. Meera Nair on Wednesday at 11:00 AM.'],
  ['Tue 19, 6:00 PM', 'Your visit is tomorrow at 11:00 AM. Reply 1 to change the time.'],
  ['Tue 19, 6:04 PM', 'Done. You are now booked for Thursday at 10:00 AM.'],
];

/* The booking app, and the messages one patient gets around it. */
function Booking() {
  return (
    <div className="pa-booking">
      <div className="pa-phone">
        <div className="pa-booking__screen">
          <div>
            <BookingScreen />
          </div>
        </div>
      </div>
      <ul className="pa-notes">
        {MESSAGES.map(([when, text]) => (
          <li key={when}>
            <span>{when}</span>
            <strong>{text}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

const BOARD = [
  ['To do', [['Lab stock check', 'Electronics'], ['Bus route list', 'Office'], ['Alumni day invites', 'Office'], ['ID card reprints', 'Office'], ['Fee receipts', 'Office']]],
  ['Doing', [['Internal marks, CSE\u00a0B', 'Computer Science'], ['Library audit', 'Library'], ['Timetable draft', 'Mechanical'], ['Project reviews', 'Electronics'], ['Seminar hall list', 'Civil']]],
  ['Done', [['Hall tickets', 'Exam cell'], ['Workshop roster', 'Mechanical'], ['Survey camp bus', 'Civil'], ['Question papers', 'Exam cell'], ['Lab manuals', 'Electronics']]],
];

function Board() {
  return (
    <div className="pa-board">
      {BOARD.map(([name, cards]) => (
        <div key={name}>
          <strong>{name}</strong>
          {cards.map(([task, dept]) => (
            <p key={task}>
              {task}
              <span>{dept}</span>
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

// Heights of the sound wave, in percent.
const WAVE = [18, 34, 58, 30, 72, 96, 54, 80, 40, 66, 100, 62, 36, 78, 50, 88, 44, 26, 60, 34, 70, 42, 22, 48, 28, 14];

/* Voizon: one question of a practice interview. */
function Voice() {
  return (
    <div className="pa-voice">
      <div className="pa-voice__room">
        <div className="pa-voice__bar">
          <strong>Voizon</strong>
          <span>Question 3 of 8</span>
        </div>
        <p className="pa-voice__ask">Tell me about a bug that took you days to find.</p>
        <div className="pa-voice__wave">
          {WAVE.map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} />
          ))}
          <span>Listening</span>
        </div>
        <p className="pa-voice__said">
          Our cart kept emptying itself, but only on some phones. So I read the logs for one of those
          phones, line by line, and found that <span>two tabs were saving over each other.</span>
        </p>
        <ul className="pa-voice__past">
          <li>
            <span>Walk me through your last project.</span>
            <span>9/10</span>
          </li>
          <li>
            <span>Why do you want this role?</span>
            <span>7/10</span>
          </li>
        </ul>
      </div>
      <div className="pa-voice__score">
        <span>Your answer</span>
        <strong>
          8<small>/10</small>
        </strong>
        <p>Clear, and in the right order. Say what the fix changed for the customer.</p>
        <span>Next question</span>
        <p>What would have caught it sooner?</p>
      </div>
    </div>
  );
}

const NIGHT = [
  ['11:42 PM', 'Payment found', 'The shopper had closed the page. The order is confirmed anyway.'],
  ['11:42 PM', 'Emails sent', 'One to the shopper, one to the store.'],
  ['11:58 PM', 'Stock freed', 'An order stayed unpaid for 30 minutes. Its 2 pieces are on sale again.'],
  ['12:16 AM', 'Refund sent', 'A paid order was cancelled. The money is on its way back.'],
  ['12:41 AM', 'Refund held up', 'Razorpay could not be reached. Trying again in 30 minutes.'],
  ['1:11 AM', 'Refund sent', 'The second try went through.'],
];

/* Order automation: one night's work, and the email a shopper gets. */
function Orders() {
  return (
    <div className="pa-orders">
      <div className="pa-orders__log">
        <div className="pa-orders__top">
          <strong>While the store was closed</strong>
          <span>Checks every minute</span>
        </div>
        <ul>
          {NIGHT.map(([when, what, how]) => (
            <li key={when + what} className={what === 'Refund held up' ? 'is-late' : undefined}>
              <span>{when}</span>
              <strong>{what}</strong>
              <span>{how}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="pa-orders__mail">
        <span>To the shopper, 12:17 AM</span>
        <strong>Your refund is on its way</strong>
        <p>We’ve refunded ₹1,890. It goes back to the way you paid, usually within 5 to 7 business days.</p>
      </div>
    </div>
  );
}

const ARTS = { shop: Shop, school: School, voice: Voice, orders: Orders, vault: Vault, booking: Booking, board: Board };

export default function ProjectArt({ kind }) {
  const Art = ARTS[kind];
  return Art ? <Art /> : null;
}
