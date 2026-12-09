import { RBI, NSE, INDIAPOST, LAST_CHECKED, officesClosedOn } from '@/lib/data';
import { dow, fmtLong, fmtDMs, fmtDowLong } from '@/lib/date';
import { Crumb, Pill, Source, Share, Faq } from './ui';
import { SvcIcon } from './icons';

export const XMAS = '2026-12-25';
const NEIGHBOURS = ['2026-12-24', '2026-12-26', '2026-12-28'];

export function xmasData() {
  const closed = officesClosedOn(XMAS);
  const total = Object.keys(RBI.offices).length;
  const around = NEIGHBOURS.map((d) => ({ d, closed: officesClosedOn(d) }));
  const nse = NSE.holidays.find((h) => h.d === XMAS);
  const post = INDIAPOST.circles['All India']?.find((h) => h.d === XMAS);
  const sat = dow('2026-12-26') === 6;
  return { closed, total, around, nse, post, sat };
}
export function xmasTitle() {
  const { closed, total } = xmasData();
  return closed.length === total
    ? `Banks closed on Christmas, Fri 25 Dec 2026, at all ${total} RBI centres`
    : `Christmas 25 Dec 2026: banks closed at ${closed.length} of ${total} RBI centres`;
}
export function xmasDescription() {
  const { closed, total } = xmasData();
  const lead = closed.length === total ? `Yes, banks are closed on Christmas, Friday 25 Dec 2026, at all ${total} RBI centres.` : `Banks are closed at ${closed.length} of ${total} RBI centres on Christmas, Friday 25 Dec 2026.`;
  return `${lead} 26 Dec is the fourth Saturday and 27 Dec is a Sunday, so branches reopen on Monday 28 Dec. NSE is closed; post offices are closed.`;
}
export function xmasFaq() {
  const { closed, total, around } = xmasData();
  const a24 = around[0].closed.map((o) => o.name).join(', ');
  const a26 = around[1].closed.map((o) => o.name).join(', ');
  return [
    { q: 'Are banks closed on 25 December 2026?', a: closed.length === total ? `Yes. The RBI holiday matrix lists Christmas on 25 December 2026 (a Friday) as a holiday under the Negotiable Instruments Act at all ${total} RBI centres.` : `Banks are closed at ${closed.length} of ${total} RBI centres on 25 December 2026. See the list on this page.` },
    { q: 'Are banks open on 24 December 2026?', a: `On Thursday 24 December 2026 the RBI list shows a holiday only at ${a24} (Christmas Eve). Banks elsewhere follow a normal working day.` },
    { q: 'Are banks open on 26 December 2026?', a: `26 December 2026 is a Saturday, the fourth Saturday of the month, and all scheduled and non-scheduled banks observe a public holiday on second and fourth Saturdays. The RBI list also shows a local holiday at ${a26}.` },
    { q: 'When do banks reopen after Christmas 2026?', a: `Friday 25 December is a holiday, 26 December is the fourth Saturday and 27 December is a Sunday, so the RBI list shows banks reopening on Monday 28 December ${around[2].closed.length ? `except at ${around[2].closed.map((o) => o.name).join(', ')}` : 'at all RBI centres'}.` },
    { q: 'Is the share market open on 25 December 2026?', a: 'No. NSE lists 25 December 2026 (Christmas) as a trading holiday.' },
    { q: 'Are post offices open on Christmas 2026?', a: 'India Post lists Christmas Day, 25 December 2026, in its All-India holiday list, so post offices are closed.' },
    { q: 'Do co-operative banks follow this list?', a: 'Scheduled banks follow the RBI list. Some co-operative banks and regional rural banks may follow a different state list, so check with your branch.' },
  ];
}

export function ChristmasView() {
  const { closed, total, around, sat } = xmasData();
  const path = '/is-bank-open-on-christmas-2026';
  const allClosed = closed.length === total;
  return (
    <div className="layout narrow">
      <div>
        <Crumb lang="en" items={[{ href: '/', label: 'Home' }, { href: '/bank-holidays/december-2026', label: 'December 2026' }, { label: 'Christmas' }]} />
        <section className="card hero" aria-labelledby="ans">
          <SvcIcon s="bank" size="lg" />
          <h1 className="qh">{xmasTitle()}</h1>
          <p className="big" id="ans">{allClosed ? `Banks closed at all ${total} centres` : `Banks closed at ${closed.length} of ${total} centres`}</p>
          <div className="statusrow"><Pill v="no" size="lg">{allClosed ? 'Closed' : 'Mostly closed'}</Pill><span className="dt t">{fmtLong(XMAS, 'en')}</span></div>
          <p className="answer"><b>{allClosed ? 'Yes, banks are closed.' : 'Mostly closed.'}</b> Christmas is on {fmtDowLong(XMAS, 'en')} {fmtDMs(XMAS, 'en')}. {sat ? 'The next day, 26 Dec, is the fourth Saturday, and 27 Dec is a Sunday, so ' : 'Branches '}banks reopen on Monday 28 Dec. UPI and ATMs keep working. (<a href={RBI.source} rel="noopener">RBI holiday matrix</a>)</p>
        </section>
        <Source tag="RBI · NSE · India Post" checked={LAST_CHECKED} lang="en">
          <a href={RBI.source} rel="noopener">RBI</a>, <a href={NSE.source} rel="noopener">NSE</a>, <a href={INDIAPOST.source} rel="noopener">India Post</a>
        </Source>
        <div className="two">
          <div className="card mini"><div className="k">Share market (NSE)</div><Pill v="no" size="xs">Closed</Pill><div className="s">Equity trading holiday</div></div>
          <div className="card mini"><div className="k">Post office</div><Pill v="no" size="xs">Closed</Pill><div className="s">India Post All-India list</div></div>
          <div className="card mini"><div className="k">UPI · ATM</div><Pill v="yes" size="xs">Working</Pill><div className="s">Cheque clearing waits for the next working day</div></div>
        </div>
        <div className="sech"><h2>The days around Christmas</h2></div>
        <div className="card list">
          <div className="row"><div className="nm"><b>Thu 24 Dec, Christmas Eve</b><small>{around[0].closed.length ? `RBI holiday at ${around[0].closed.map((o) => o.name).join(', ')}` : 'No RBI holiday'}. Banks elsewhere are open.</small></div><Pill v="neu" size="xs">Mostly open</Pill></div>
          <div className="row"><div className="nm"><b>Fri 25 Dec, Christmas</b><small>RBI holiday at {closed.length} of {total} centres</small></div><Pill v="no" size="xs">Closed</Pill></div>
          <div className="row"><div className="nm"><b>Sat 26 Dec</b><small>Fourth Saturday: all banks closed{around[1].closed.length ? `. Local RBI holiday at ${around[1].closed.map((o) => o.name).join(', ')}` : ''}</small></div><Pill v="no" size="xs">Closed</Pill></div>
          <div className="row"><div className="nm"><b>Sun 27 Dec</b><small>Sunday</small></div><Pill v="no" size="xs">Closed</Pill></div>
          <div className="row"><div className="nm"><b>Mon 28 Dec</b><small>{around[2].closed.length ? `RBI holiday at ${around[2].closed.map((o) => o.name).join(', ')}` : 'No RBI holiday at any centre'}</small></div><Pill v={around[2].closed.length ? 'neu' : 'yes'} size="xs">{around[2].closed.length ? 'Mostly open' : 'Open'}</Pill></div>
        </div>
        <div className="sech"><h2>Banks closed on Christmas</h2><span>{closed.length} centres</span></div>
        <div className="card list">
          {closed.map((o) => (
            <div className="row" key={o.slug}><div className="nm"><a href={`/bank-holidays-2026/${o.state.slug}`}><b>{o.name}</b></a> · {o.state.name}<small>RBI: {o.h.n}</small></div><Pill v="no" size="xs">Closed</Pill></div>
          ))}
        </div>
        <p className="note"><b>Mapping:</b> Punjab and Haryana have no RBI office of their own; they use the RBI Chandigarh list. Co-operative banks and RRBs may differ.</p>
        <Share lang="en" text="Banks are closed on Christmas, Fri 25 Dec 2026, and reopen Mon 28 Dec" path={path} />
        <div className="sech"><h2>Questions people ask</h2></div>
        <Faq items={xmasFaq()} />
        <p className="footsrc"><a href="/bank-holidays/december-2026">All December 2026 bank holidays</a> · <a href="/bank-holiday-today">Bank holiday today</a> · <a href="/long-weekends">Long weekends</a> · <a href="/saturday-bank-holiday">Saturday bank holidays</a></p>
      </div>
      <aside className="side">
        <div className="card panel"><div className="top"><h2>December 2026</h2></div>
          <div className="prow"><a href="/bank-holidays/december-2026">All December holidays</a></div>
          <div className="prow"><a href="/saturday-bank-holiday">Fourth Saturday: 26 Dec</a></div>
          <div className="prow"><a href="/nse-bse-holidays-2026">NSE and BSE holidays 2026</a></div>
        </div>
      </aside>
    </div>
  );
}
