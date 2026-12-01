// A member's own donation record, tier progress, and their certificates.
// The certificate renders to a print-friendly layout, so "Download" is just
// the browser's own print-to-PDF - no extra library, works on every device.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Certificate from '../components/Certificate';
import BloodGroup from '../components/BloodGroup';
import DataTable from '../components/DataTable';
import StatusTag from '../components/StatusTag';
import usePageMeta from '../lib/usePageMeta';

export default function MyDonations() {
  usePageMeta('My donations', '', { noindex: true });
  const [data, setData] = useState(null);
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState('');

  const load = () => {
    setError('');
    api.get('/donations/mine')
      .then((res) => setData(res.data))
      .catch((err) => {
        // A 404 here means the server is running a build without the donation
        // routes, which is a deployment state rather than a user problem - so
        // say which it is instead of one generic failure message.
        setError(err.response?.status === 404 ? 'missing' : 'failed');
      });
  };

  useEffect(load, []);

  const openCertificate = async (id) => {
    try {
      const { data: cert } = await api.get(`/donations/${id}/certificate`);
      setCertificate(cert);
    } catch (err) {
      setError(err.response?.status === 409
        ? 'That certificate has not been issued yet. It is issued once your donation has been confirmed.'
        : 'Could not open that certificate.');
    }
  };

  if (error) {
    return (
      <div className="page">
        <div className="page-head">
          <div>
            <p className="app-eyebrow">My record</p>
            <h1 className="page-h1">Donation history</h1>
          </div>
        </div>

        <div className="bento">
          <div className="tile t-12 state-tile">
            <span className="state-icon" aria-hidden="true">!</span>
            <strong>
              {error === 'missing'
                ? 'This part of the service is not available yet'
                : 'We could not load your donation record'}
            </strong>
            <p>
              {error === 'missing'
                ? 'Your donation history isn\'t available right now. Nothing of yours has been lost — please try again later.'
                : 'We couldn\'t connect just now. This is usually temporary — please try again in a moment.'}
            </p>
            <div className="state-actions">
              <button type="button" className="btn-primary" onClick={load}>Try again</button>
              <Link to="/dashboard" className="btn-secondary">Back to dashboard</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!data) return <p className="hint">Loading your record…</p>;

  const { summary, donations, member } = data;
  const progress = summary.nextTier
    ? Math.round((summary.count / (summary.count + summary.nextTier.needed)) * 100)
    : 100;

  return (
    <div className="page">
      <p className="app-eyebrow">My record</p>
      <h2 className="page-title">Donation history</h2>

      <div className="donor-summary">
        <div className="donor-tier">
          <span className={`tier-badge big ${summary.tier.toLowerCase()}`}>{summary.tier}</span>
          <strong>{member.name}</strong>
          <small>{[member.bloodGroup, member.city].filter(Boolean).join(' · ')}</small>
        </div>

        <div className="donor-stats">
          <div><strong>{summary.count}</strong><span>donations</span></div>
          <div><strong>{summary.units}</strong><span>units</span></div>
          <div className="accent"><strong>{summary.livesTouched}</strong><span>people potentially helped</span></div>
        </div>

        {summary.nextTier && (
          <div className="tier-progress">
            <div className="tier-progress-bar"><span style={{ width: `${progress}%` }} /></div>
            <small>
              {summary.nextTier.needed} more donation{summary.nextTier.needed === 1 ? '' : 's'} to reach{' '}
              <strong>{summary.nextTier.label}</strong>
            </small>
          </div>
        )}
      </div>

      {donations.length === 0 ? (
        <div className="bento">
          <div className="tile t-12 state-tile">
            <span className="state-icon soft" aria-hidden="true">+</span>
            <strong>No donations recorded yet</strong>
            <p>
              Your donation is recorded after you give, and it appears here
              within a day or two with a downloadable certificate. Your tier and your
              place on the leaderboard both come from these records.
            </p>
            <div className="state-actions">
              <Link to="/camps" className="btn-primary">Find a camp near you</Link>
              <Link to="/guides" className="btn-secondary">Check if I can donate</Link>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="section-header"><h3>Every donation</h3></div>
          {summary?.certificatesPending > 0 && (
            <p className="cert-note">
              {summary.certificatesPending} of your {donations.length} donations{' '}
              {summary.certificatesPending === 1 ? 'is' : 'are'} waiting on a certificate.
              A blood centre issues each one after confirming the donation — usually
              within a few days. Nothing is missing from your record in the meantime.
            </p>
          )}
          <DataTable
            caption="donations"
            rows={donations}
            rowKey={(d) => d._id}
            exportName="my-donations"
            initialSort={{ key: 'donatedAt', dir: 'desc' }}
            defaultPerPage={10}
            searchKeys={['locationName', 'bloodGroup', (d) => d.hospitalId?.name, (d) => d.campId?.title]}
            searchPlaceholder="Search your record…"
            filters={[
              {
                key: 'certificateIssued',
                label: 'Certificate',
                options: [
                  { value: 'true', label: 'Issued' },
                  { value: 'false', label: 'Awaiting issue' },
                ],
                match: (d, v) => String(Boolean(d.certificateIssued)) === v,
              },
              {
                key: 'year',
                label: 'Year',
                options: [...new Set(donations.map((d) => new Date(d.donatedAt).getFullYear()))]
                  .sort((a, b) => b - a).map((y) => ({ value: String(y), label: String(y) })),
                match: (d, v) => String(new Date(d.donatedAt).getFullYear()) === v,
              },
            ]}
            empty={{ title: 'Nothing matches that', message: 'Clear the filters to see your whole record.' }}
            columns={[
              {
                key: 'donatedAt',
                header: 'Date',
                defaultDir: 'desc',
                width: '140px',
                render: (d) => new Date(d.donatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
                sortValue: (d) => new Date(d.donatedAt).getTime(),
              },
              { key: 'bloodGroup', header: 'Group', width: '96px',
                render: (d) => <BloodGroup group={d.bloodGroup} variant="badge" /> },
              { key: 'units', header: 'Units', align: 'center', width: '80px',
                render: (d) => <strong>{d.units}</strong> },
              {
                key: 'locationName',
                header: 'Where',
                render: (d) => d.locationName || d.hospitalId?.name || d.campId?.title || '—',
              },
              {
                key: 'certificateIssued',
                header: 'Certificate',
                align: 'right',
                width: '170px',
                sortValue: (d) => (d.certificateIssued ? 0 : 1),
                render: (d) => (d.certificateIssued ? (
                  <button type="button" className="small-button" onClick={() => openCertificate(d._id)}>
                    View certificate
                  </button>
                ) : (
                  // A certificate is issued by a blood centre, not minted the
                  // moment a record lands. Saying so beats a button that
                  // fails, or a blank cell that looks like a bug.
                  <StatusTag label="Awaiting issue" tone="warn" size="sm" />
                )),
                csv: (d) => (d.certificateIssued ? 'issued' : 'awaiting issue'),
              },
            ]}
          />
        </>
      )}

      {certificate && <Certificate data={certificate} onClose={() => setCertificate(null)} />}
    </div>
  );
}
