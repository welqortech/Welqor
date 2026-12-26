import { useEffect, useState } from 'react';
import { readStudio } from '../studio-hours';

/* ------------------------------------------------------------------
   The date you will hear back by if you send a message now ("within one
   working day", skipping weekends), and whether the studio is in.
   The hours are in studio-hours.js.
------------------------------------------------------------------- */

export default function ReplyClock() {
  const [t, setT] = useState(readStudio);

  useEffect(() => {
    const id = setInterval(() => setT(readStudio()), 10000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rc">
      <h2 className="h-title">Send something now and you will hear back by {t.replyBy}.</h2>
      <p className="p-sub">
        It is {t.time} in our studio.{' '}
        {t.open ? 'The team is in and reading messages.' : `We are back ${t.reopens}.`}
      </p>
    </div>
  );
}
