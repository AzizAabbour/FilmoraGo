import { useState } from 'react';
import { EnvelopeClosedIcon } from '@radix-ui/react-icons';
import { useToast } from '../../context/ToastContext';
import './NewsletterForm.css';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    showToast('Welcome to the Marquee Club', `Subscribed ${email} to weekly classic releases.`);
    setEmail('');
  };

  return (
    <section className="rf-newsletter container">
      <div className="rf-newsletter-card">
        <div className="rf-newsletter-text">
          <span className="rf-newsletter-eyebrow">The Marquee Dispatch</span>
          <h2>Join Our Classic Cinema Society</h2>
          <p>
            Receive curated notes on newly restored 4K classics, rare archival trailers,
            and collector edition releases.
          </p>
        </div>
        <form className="rf-newsletter-form" onSubmit={handleSubmit}>
          <div className="rf-newsletter-input-wrap">
            <EnvelopeClosedIcon className="rf-newsletter-icon" width={18} height={18} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.name@cinema.com"
              aria-label="Email address"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
