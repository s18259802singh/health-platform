import { Link } from 'react-router-dom';
import usePageMeta from '../lib/usePageMeta';

export default function Privacy() {
  usePageMeta(
    'Privacy policy',
    'What information LifeLink collects, who can see it, and how it is protected.',
  );

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <p className="app-eyebrow">Privacy</p>
          <h1>Privacy policy</h1>
          <p>What we collect, who can see it, and how it is protected.</p>
        </div>
      </div>

      <div className="article-body legal-body">
        <p>
          LifeLink is a student demo project. This page explains how the
          information you enter on this site is used.
        </p>

        <h2>What we collect</h2>
        <p>When you create an account, we store:</p>
        <ul>
          <li>Your name, email address and mobile number</li>
          <li>Your blood group, any allergies you enter, and your city or area</li>
          <li>The name and number of your emergency contact</li>
          <li>Whether you have chosen to join the donor register</li>
          <li>Your password, stored only as an encrypted hash — never as plain text</li>
        </ul>
        <p>We also store what you create while using the site:</p>
        <ul>
          <li>Blood requests you post</li>
          <li>Doctor appointments you book</li>
          <li>Camp registrations and recorded donations</li>
          <li>Messages you send through the Help chat, with any name or contact you add</li>
        </ul>

        <h2>Who can see your information</h2>
        <ul>
          <li>
            <strong>Your emergency QR page</strong> is public. Anyone who scans your
            code sees your name, blood group, allergies and emergency contact — and
            nothing else.
          </li>
          <li>
            <strong>If you join the donor register</strong>, signed-in members who
            search for donors can see your name, blood group, town and phone number.
          </li>
          <li>
            <strong>If you post a blood request</strong>, signed-in members can see
            your name and phone number so they can contact you.
          </li>
          <li>
            <strong>The leaderboard</strong> shows a shortened name and your town,
            never your contact details.
          </li>
          <li>
            <strong>Administrators</strong> can see account details in order to run
            the site, for example to record donations and answer messages.
          </li>
        </ul>

        <h2>Your location</h2>
        <p>
          If you choose “Use my current location” on Find care, your location is
          used only to sort centres by distance. It is not saved to your account.
        </p>

        <h2>How it is stored</h2>
        <p>
          Data is stored in a MongoDB database. The site is served over HTTPS, and
          sign-in uses secure tokens. Your browser keeps your sign-in on this device
          until you sign out.
        </p>

        <h2>Your choices</h2>
        <ul>
          <li>You can update your details at any time on <Link to="/profile">My profile</Link>.</li>
          <li>You can leave the donor register by unticking “I am willing to donate blood”.</li>
          <li>
            To have your account deleted, send a request through the
            <strong> Help</strong> button at the bottom of any page.
          </li>
        </ul>

        <h2>Changes to this policy</h2>
        <p>
          If this policy changes, the updated version will be published on this page.
        </p>
      </div>
    </div>
  );
}
