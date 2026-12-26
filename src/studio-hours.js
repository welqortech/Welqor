/* ------------------------------------------------------------------
   Is the studio in right now, when does it open again, and by which
   working day will a message sent now be answered? Used by the contact
   page (ReplyClock) and the footer.
   Studio hours match SITE.hours: Monday to Friday, 9:30 AM to 6:30 PM IST.
------------------------------------------------------------------- */

const OPEN = { days: [1, 2, 3, 4, 5], from: 9.5, to: 18.5 };
const IST = 330;

const istNow = () => {
  const now = new Date();
  return new Date(now.getTime() + (now.getTimezoneOffset() + IST) * 60000);
};

const isWorkday = (d) => OPEN.days.includes(d.getDay());

const nextWorkday = (from) => {
  const d = new Date(from);
  do d.setDate(d.getDate() + 1);
  while (!isWorkday(d));
  return d;
};

const dateLabel = (d) => d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });

export function readStudio() {
  const ist = istNow();
  const hour = ist.getHours() + ist.getMinutes() / 60;
  const open = isWorkday(ist) && hour >= OPEN.from && hour < OPEN.to;
  // Studio opens again: later today (before 9:30 on a workday) or the next workday.
  const reopens = isWorkday(ist) && hour < OPEN.from ? ist : nextWorkday(ist);
  return {
    time: `${((ist.getHours() + 11) % 12) + 1}:${String(ist.getMinutes()).padStart(2, '0')} ${ist.getHours() < 12 ? 'AM' : 'PM'}`,
    open,
    reopens: reopens === ist ? 'today at 9:30 AM' : `${dateLabel(reopens)} at 9:30 AM`,
    reopensDay: reopens === ist ? 'today' : dateLabel(reopens),
    replyBy: dateLabel(nextWorkday(ist)),
  };
}
