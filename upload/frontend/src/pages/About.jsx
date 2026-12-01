import { Link } from 'react-router-dom';
import usePageMeta from '../lib/usePageMeta';

export default function About() {
  usePageMeta(
    'About LifeLink',
    'LifeLink is a health emergency and blood donor platform that connects donors, patients, hospitals and blood banks.',
  );

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <p className="app-eyebrow">About</p>
          <h1>About LifeLink</h1>
          <p>
            A health emergency and blood donor platform that brings donors,
            patients, hospitals and blood banks into one place.
          </p>
        </div>
      </div>

      <div className="article-body legal-body">
        <h2>What LifeLink does</h2>
        <p>
          When someone needs blood, the hardest part is often finding it quickly.
          LifeLink puts the main steps in one place:
        </p>
        <ul>
          <li>Search blood stock at blood banks and hospitals by area and blood group</li>
          <li>Find willing donors by blood group and town</li>
          <li>Post a blood request that signed-in members can answer</li>
          <li>Find and register for blood donation camps</li>
          <li>Book an appointment with a doctor at a listed hospital</li>
          <li>Carry an emergency QR code that shows your blood group, allergies and emergency contact</li>
        </ul>

        <h2>A demo project</h2>
        <p>
          LifeLink is a student software project. The donors, blood stock figures,
          camps, stories and leaderboard on this site are sample data created to
          show how the platform works. Do not rely on them in a real emergency —
          call <a href="tel:112">112</a> or contact a blood bank directly.
        </p>

        <h2>How it is built</h2>
        <p>
          The website is built with React. The server runs on Node.js and Express,
          and data is stored in a MongoDB database. Passwords are never stored as
          plain text, and contact details are shown only to signed-in members.
        </p>

        <h2>Contact</h2>
        <p>
          Questions or feedback? Use the <strong>Help</strong> button at the bottom
          of any page to send a message to the LifeLink team.
        </p>
        <p>
          Read how your information is handled in our{' '}
          <Link to="/privacy">privacy policy</Link>.
        </p>
      </div>
    </div>
  );
}
