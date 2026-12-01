// This page is PUBLIC - it is what opens when someone scans a user's QR code.
// It uses the shared `api` instance only for its base URL (localhost in dev,
// VITE_API_URL on Vercel). The backend route itself has no JWT check on
// purpose - a stranger scanning the QR has no account.

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios';
import BloodGroup from '../components/BloodGroup';
import usePageMeta from '../lib/usePageMeta';

export default function EmergencyPage() {
  usePageMeta('Emergency medical information', '', { noindex: true });
  const { userId } = useParams();
  const [info, setInfo] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/emergency/${userId}`)
      .then((res) => setInfo(res.data))
      .catch((err) => setError(err.response?.status === 404
        ? 'No emergency record found for this QR code.'
        : 'We couldn\'t load this emergency record just now. Please try again in a moment.'));
  }, [userId]);

  if (error) {
    return (
      <div className="emergency-card">
        <p className="error-text">{error}</p>
        <Link to="/" className="banner-button">Back to home</Link>
      </div>
    );
  }
  if (!info) return <p>Loading…</p>;

  return (
    <div className="emergency-card">
      <h1 className="page-h1">Emergency medical information</h1>
      <p className="emergency-sub">Scanned from a QR code — no sign-in needed</p>
      <div className="emergency-row"><span>Name</span><strong>{info.name}</strong></div>
      <div className="emergency-row"><span>Blood group</span><BloodGroup group={info.bloodGroup} /></div>
      <div className="emergency-row"><span>Allergies</span><strong>{info.allergies}</strong></div>
      <div className="emergency-row"><span>Emergency contact</span><strong>{info.emergencyContact.name} — {info.emergencyContact.number}</strong></div>
    </div>
  );
}
