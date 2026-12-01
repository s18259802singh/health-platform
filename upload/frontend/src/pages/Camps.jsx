// Upcoming blood donation camps. Public to browse; registering needs an account.

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { LoadMore, useLoadMore } from '../components/Pagination';
import SearchSelect from '../components/SearchSelect';
import Photo from '../components/Photo';
import Figure from '../components/Figure';
import CampApplication from '../components/CampApplication';
import { photoFor } from '../lib/photos';
import usePageMeta from '../lib/usePageMeta';

const dayLabel = (iso) => {
  const d = new Date(`${iso}T00:00:00`);
  return {
    day: d.toLocaleDateString('en-GB', { day: '2-digit' }),
    month: d.toLocaleDateString('en-GB', { month: 'short' }).toUpperCase(),
    weekday: d.toLocaleDateString('en-GB', { weekday: 'long' }),
    full: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
  };
};

export default function Camps() {
  usePageMeta('Blood donation camps', 'Find blood donation camps near you and register for a slot, or apply to run a camp at your workplace or college.');
  const [camps, setCamps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState('');
  const [when, setWhen] = useState('upcoming');
  // Applying to run one. Open to signed-out visitors by design - see
  // components/CampApplication.jsx.
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get('/camps', { params: when === 'upcoming' ? { upcoming: 'true' } : {} })
      .then((res) => setCamps(res.data))
      .finally(() => setLoading(false));
  }, [when]);

  const cities = useMemo(
    () => [...new Set(camps.map((c) => c.city).filter(Boolean))].sort(),
    [camps]
  );
  const filtered = city ? camps.filter((c) => c.city === city) : camps;
  // Card grids feel better revealing in batches than jumping between pages.
  const batch = useLoadMore(filtered, 6);
  const shown = batch.slice;

  const totalSlots = filtered.reduce((a, c) => a + (c.slots || 0), 0);
  const taken = filtered.reduce((a, c) => a + (c.registrations?.length || 0), 0);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <p className="app-eyebrow">Donation camps</p>
          <h1 className="page-h1">Find a camp near you</h1>
          <p>
            Organised drives run by blood centres, clubs and campuses. Registering
            ahead guarantees your slot and cuts the queue.
          </p>
        </div>
        {/* Organisations can apply to run a camp from here; an administrator
            approves it before it is listed. */}
        <button type="button" className="btn-primary" onClick={() => setApplying(true)}>
          Apply to run a camp
        </button>
      </div>

      <CampApplication open={applying} onClose={() => setApplying(false)} />

      {/* Counts show a loading placeholder, never "0", until the camps arrive. */}
      <div className="stat-strip">
        <div className="stat-chip accent">
          <strong><Figure value={filtered.length} ready={!loading} /></strong><span>camps listed</span>
        </div>
        <div className="stat-chip">
          <strong><Figure value={Math.max(0, totalSlots - taken)} ready={!loading} /></strong><span>slots still open</span>
        </div>
        <div className="stat-chip">
          <strong><Figure value={taken} ready={!loading} /></strong><span>donors registered</span>
        </div>
        <div className="stat-chip">
          <strong><Figure value={cities.length} ready={!loading} /></strong><span>cities covered</span>
        </div>
      </div>

      <div className="search-bar">
        <SearchSelect
          value={when}
          onChange={(e) => setWhen(e.target.value)}
          options={[
            { value: 'upcoming', label: 'Upcoming camps' },
            { value: 'all', label: 'All camps, including past' },
          ]}
        />
        <SearchSelect
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="All cities"
          searchPlaceholder="Search cities…"
          options={[{ value: '', label: 'All cities' }, ...cities.map((c) => ({ value: c, label: c }))]}
        />
      </div>

      {/* While loading: greyed cards of the right shape, so the page reads
          as "nearly there" rather than broken. */}
      {loading && (
        <div className="camp-list" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <article className="camp-card is-skeleton" key={i}>
              <span className="sk sk-photo" />
              <span className="sk sk-date" />
              <div className="camp-body">
                <span className="sk sk-line w-60" />
                <span className="sk sk-line w-40" />
                <span className="sk sk-line w-30" />
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="camp-list">
        {shown.map((c) => {
          const d = dayLabel(c.date);
          const taken = c.registrations?.length || 0;
          const left = Math.max(0, (c.slots || 0) - taken);
          const pct = c.slots ? Math.min(100, Math.round((taken / c.slots) * 100)) : 0;

          return (
            <article className={`camp-card ${c.status !== 'upcoming' ? 'past' : ''}`} key={c._id}>
              <Photo photo={photoFor(c._id)} className="camp-photo" ratio="4 / 3"
                     sizes="(max-width: 760px) 100vw, 150px" />
              <div className="camp-date" aria-hidden="true">
                <strong>{d.day}</strong>
                <span>{d.month}</span>
              </div>

              <div className="camp-body">
                <div className="camp-title-row">
                  <h3><Link to={`/camps/${c._id}`}>{c.title}</Link></h3>
                  {c.status === 'upcoming'
                    ? <span className={`camp-pill ${left === 0 ? 'full' : left < 20 ? 'low' : ''}`}>
                        {left === 0 ? 'Fully booked' : `${left} slots left`}
                      </span>
                    : <span className="camp-pill done">{c.status === 'completed' ? 'Completed' : 'Cancelled'}</span>}
                </div>

                <p className="camp-meta">
                  {d.weekday} · {c.startTime} – {c.endTime} · {c.venue}, {c.city}
                </p>
                <p className="camp-org">Organised by {c.organiser}</p>

                {c.status === 'upcoming' && (
                  <div className="camp-progress" title={`${taken} of ${c.slots} slots taken`}>
                    <span style={{ width: `${pct}%` }} />
                  </div>
                )}
              </div>

              <Link to={`/camps/${c._id}`} className="small-button camp-cta">
                {c.status === 'upcoming' ? 'View & register' : 'View details'}
              </Link>
            </article>
          );
        })}
      </div>

      <LoadMore shown={batch.shown} total={batch.total} hasMore={batch.hasMore} onMore={batch.more} label="camps" />

      {!loading && filtered.length === 0 && (
        <p className="hint">No camps listed for that filter yet. Try switching to all camps.</p>
      )}

      <section className="host-band">
        <div>
          <h3>Thinking of running one?</h3>
          <p>
            Workplaces, colleges, societies and residents' associations can all
            host a drive. A centre brings the staff, the beds and the equipment;
            you bring the hall and the people. Most camps collect between 50 and
            300 units in a day.
          </p>
          <ul className="aside-points">
            <li>No account needed to apply</li>
            <li>A coordinator rings you to fix the date and the staffing</li>
            <li>Once approved it is listed here and members can book a slot</li>
          </ul>
        </div>
        <button type="button" className="btn-primary" onClick={() => setApplying(true)}>
          Apply to run a camp
        </button>
      </section>
    </div>
  );
}
