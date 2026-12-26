import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import './Dropdown.css';

/* ------------------------------------------------------------------
   The site's one dropdown, used instead of the browser's own <select>.

   look="text"   part of a sentence: an underlined word with an arrow
   look="field"  a form box, as wide as the inputs beside it

   Options are strings, or { value, label }. It works like a normal menu:
   arrow keys, Home and End, Enter or Space, Escape, or typing the first
   letters. The list opens upwards when there is no room below.
------------------------------------------------------------------- */

const GAP = 10; // between the word and its list
const EDGE = 16; // kept free at the sides of the screen

// "a website" is also found by typing "web"
const plain = (s) => s.toLowerCase().replace(/^(an?|the) /, '');

export default function Dropdown({ options, value, onChange, label, labelledBy, id, look = 'text' }) {
  const items = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  const selected = Math.max(0, items.findIndex((o) => o.value === value));

  const uid = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(selected);
  const root = useRef(null);
  const button = useRef(null);
  const menu = useRef(null);
  const typed = useRef({ text: '', at: 0 });

  const show = (i = selected) => {
    setActive(i);
    setOpen(true);
    button.current.focus({ preventScroll: true }); // Safari does not focus a clicked button
  };
  const choose = (i) => {
    setOpen(false);
    if (items[i].value !== value) onChange(items[i].value);
  };

  // Put the list where it fits: below or above, and never past the sides.
  useLayoutEffect(() => {
    if (!open) return undefined;
    const place = () => {
      const m = menu.current;
      const b = button.current.getBoundingClientRect();
      m.style.maxHeight = '';
      m.style.left = '0px';
      const bar = document.querySelector('.nav')?.getBoundingClientRect().bottom || 0;
      const below = window.innerHeight - b.bottom - GAP - EDGE;
      const above = b.top - Math.max(0, bar) - GAP - EDGE;
      const up = m.offsetHeight > below && above > below;
      m.classList.toggle('is-up', up);
      m.style.maxHeight = `${Math.max(150, up ? above : below)}px`;
      const right = document.documentElement.clientWidth - EDGE;
      m.style.left = `${Math.max(EDGE - b.left, Math.min(0, right - b.left - m.offsetWidth))}px`;
    };
    place();
    const outside = (e) => {
      if (!root.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener('resize', place);
    document.addEventListener('pointerdown', outside);
    return () => {
      window.removeEventListener('resize', place);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open]);

  // Keep the highlighted option in view inside a long list.
  useEffect(() => {
    if (!open) return;
    const m = menu.current;
    const o = m.children[active];
    if (o.offsetTop < m.scrollTop) m.scrollTop = o.offsetTop - 6;
    else if (o.offsetTop + o.offsetHeight > m.scrollTop + m.clientHeight)
      m.scrollTop = o.offsetTop + o.offsetHeight - m.clientHeight + 6;
  }, [open, active]);

  const find = (key) => {
    const t = typed.current;
    const now = Date.now();
    t.text = now - t.at > 700 ? key : t.text + key;
    t.at = now;
    const from = open ? active : selected;
    // the first letter again moves on to the next match
    const start = t.text.length === 1 ? from + 1 : from;
    for (let n = 0; n < items.length; n += 1) {
      const i = (start + n) % items.length;
      const name = items[i].label.toLowerCase();
      if (name.startsWith(t.text) || plain(name).startsWith(t.text)) return i;
    }
    return -1;
  };

  const onKeyDown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const last = items.length - 1;
    const typing = e.key.length === 1 && (e.key !== ' ' || Date.now() - typed.current.at < 700);
    if (typing) {
      const i = find(e.key.toLowerCase());
      e.preventDefault();
      if (i >= 0) show(i);
      return;
    }
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    const to = { ArrowDown: Math.min(last, active + 1), ArrowUp: Math.max(0, active - 1), Home: 0, End: last }[e.key];
    if (to !== undefined) {
      e.preventDefault();
      setActive(to);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      choose(active);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === 'Tab') {
      choose(active);
    }
  };

  return (
    <span className={`dd dd--${look}${open ? ' is-open' : ''}`} ref={root}>
      <button
        ref={button}
        id={id}
        type="button"
        className="dd__btn"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${uid}list`}
        aria-activedescendant={open ? `${uid}${active}` : undefined}
        aria-label={label}
        aria-labelledby={labelledBy}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onKeyUp={(e) => e.key === ' ' && e.preventDefault()} // Firefox would click as well
        onBlur={() => setOpen(false)}
      >
        {items[selected].label}
        <svg className="dd__arrow" viewBox="0 0 12 8" aria-hidden="true" focusable="false">
          <path d="m1.5 1.5 4.5 4.5 4.5-4.5" />
        </svg>
      </button>

      {open && (
        <span
          ref={menu}
          id={`${uid}list`}
          className="dd__menu"
          role="listbox"
          aria-label={label}
          aria-labelledby={labelledBy}
          onMouseDown={(e) => e.preventDefault()} // keep the focus on the button
        >
          {items.map((o, i) => (
            // keys are handled on the button, which keeps the focus
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/interactive-supports-focus
            <span
              key={o.value}
              id={`${uid}${i}`}
              className={`dd__opt${i === active ? ' is-active' : ''}`}
              role="option"
              aria-selected={i === selected}
              onClick={() => choose(i)}
              onPointerMove={() => i !== active && setActive(i)}
            >
              {o.label}
              <svg className="dd__tick" viewBox="0 0 16 12" aria-hidden="true" focusable="false">
                <path d="m1.5 6.2 4.2 4.2 8.8-8.8" />
              </svg>
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
