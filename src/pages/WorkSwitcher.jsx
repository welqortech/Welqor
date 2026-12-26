import { Link } from '../router';

const WAYS = [
  { to: '/work', label: 'Overview' },
  { to: '/work/project', label: 'Project' },
  { to: '/work/team', label: 'Team' },
  { to: '/work/care', label: 'Care plan' },
];

// The local menu at the top of each ways-to-work page (styles: Work.css).
export default function WorkSwitcher({ current }) {
  return (
    <nav className="wk-menu" aria-label="Ways to work with us">
      {WAYS.map((w) => (
        <Link key={w.to} to={w.to} aria-current={current === w.to ? 'page' : undefined}>
          {w.label}
        </Link>
      ))}
    </nav>
  );
}
