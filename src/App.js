
import React, { useEffect, useState } from "react";
import "./App.css";

const EVENT = {
  name: "Birthday Celebration",
  theme: "Desert Vibes • Moroccan Style",
  date: "Date to be announced",
  time: "7:00 PM",
  venue: "The Marrakech Event Hall",
  address: "Rochester Hills, Michigan",
  dressCode: "Moroccan Chic",
  rsvpDeadline: "Please RSVP before the deadline.",
  eventDate: "", // Example: 2027-11-22T19:00:00
};

const experiences = [
  { icon: "♨", title: "Moroccan", subtitle: "Cuisine" },
  { icon: "🍸", title: "Signature", subtitle: "Cocktails" },
  { icon: "♫", title: "Live Music", subtitle: "& Entertainment" },
  { icon: "✧", title: "Belly Dancing", subtitle: "& More" },
];

const gallery = [
  "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=700",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700",
  "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=700",
  "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=700",
];

function App() {
  const [timeLeft, setTimeLeft] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    guests: "1",
    attendance: "yes",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!EVENT.eventDate) return;

    const updateCountdown = () => {
      const difference = new Date(EVENT.eventDate).getTime() - Date.now();

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference / 3600000) % 24),
        minutes: Math.floor((difference / 60000) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">✺</span>
          <span>Birthday<br />Celebration</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#details">Details</a>
          <a href="#experience">Experience</a>
          <a href="#gallery">Gallery</a>
          <a href="#rsvp">RSVP</a>
        </nav>

        <a href="#rsvp" className="nav-button">RSVP Now</a>
      </header>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="eyebrow">YOU'RE INVITED TO</span>

          <h1>{EVENT.name}</h1>

          <div className="hero-divider">
            <span></span> ✧ <span></span>
          </div>

          <p className="hero-subtitle">{EVENT.theme}</p>

          <p className="hero-description">
            An unforgettable evening of magic, culture and celebration.
          </p>

          <div className="countdown">
            {timeLeft ? (
              Object.entries(timeLeft).map(([label, value]) => (
                <div className="countdown-item" key={label}>
                  <strong>{String(value).padStart(2, "0")}</strong>
                  <span>{label}</span>
                </div>
              ))
            ) : (
              <div className="countdown-coming">
                A NIGHT TO REMEMBER
              </div>
            )}
          </div>

          <a href="#details" className="gold-button">
            Discover the Celebration
          </a>
        </div>

        <div className="hero-bottom">
          <span>AN EVENING INSPIRED BY MOROCCO</span>
        </div>
      </section>

      {/* Invitation and details */}
      <section className="invitation-section" id="details">
        <div className="invitation-inner">
          <div className="invitation-copy">
            <span className="section-eyebrow">A SPECIAL INVITATION</span>
            <h2>The Invitation</h2>

            <p>
              Join us for an unforgettable birthday celebration filled
              with delicious food, beautiful music, laughter and
              Moroccan charm.
            </p>

            <p className="invitation-quote">
              Your presence will make this celebration truly special.
            </p>

            <a href="#rsvp" className="wine-button">
              Let's Celebrate
            </a>
          </div>

          <div className="invitation-divider"></div>

          <div className="event-details">
            <span className="section-eyebrow">SAVE THE DATE</span>
            <h2>Event Details</h2>

            <div className="detail-row">
              <span className="detail-icon">▦</span>
              <div>
                <strong>Date</strong>
                <p>{EVENT.date}</p>
                <p>{EVENT.time}</p>
              </div>
            </div>

            <div className="detail-row">
              <span className="detail-icon">⌖</span>
              <div>
                <strong>Location</strong>
                <p>{EVENT.venue}</p>
                <p>{EVENT.address}</p>
              </div>
            </div>

            <div className="detail-row">
              <span className="detail-icon">♛</span>
              <div>
                <strong>Dress Code</strong>
                <p>{EVENT.dressCode}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="experience-section" id="experience">
        <div className="section-heading">
          <span></span>
          <h2>The Experience</h2>
          <span></span>
        </div>

        <p className="experience-intro">
          An evening filled with unforgettable moments.
        </p>

        <div className="experience-grid">
          {experiences.map((item) => (
            <div className="experience-item" key={item.title}>
              <div className="experience-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="gallery-section" id="gallery">
        <div className="light-heading">
          <span></span>
          <h2>Moments & Memories</h2>
          <span></span>
        </div>

        <p className="gallery-intro">
          A glimpse into the magic of a Moroccan celebration.
        </p>

        <div className="gallery-grid">
          {gallery.map((image, index) => (
            <div className="gallery-image" key={image}>
              <img src={image} alt={`Moroccan celebration inspiration ${index + 1}`} />
            </div>
          ))}
        </div>
      </section>

      {/* RSVP */}
      <section className="rsvp-section" id="rsvp">
        <div className="rsvp-decoration"></div>

        <div className="rsvp-content">
          <div className="rsvp-copy">
            <span className="section-eyebrow">WE WOULD LOVE TO SEE YOU</span>
            <h2>RSVP</h2>
            <p>
              Kindly confirm your attendance and join us
              for an extraordinary evening.
            </p>
            <div className="rsvp-divider">✧</div>
            <span className="rsvp-deadline">{EVENT.rsvpDeadline}</span>
          </div>

          <div className="rsvp-form-wrapper">
            {submitted ? (
              <div className="success-message">
                <span>✧</span>
                <h3>Thank You!</h3>
                <p>
                  Your response has been received on this page.
                  We look forward to celebrating with you!
                </p>
                <button onClick={() => setSubmitted(false)}>
                  Edit Response
                </button>
              </div>
            ) : (
              <form className="rsvp-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Full Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email Address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

                <select
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5 Guests</option>
                  <option value="6">6 Guests</option>
                </select>

                <select
                  name="attendance"
                  value={form.attendance}
                  onChange={handleChange}
                >
                  <option value="yes">Joyfully Accept</option>
                  <option value="no">Regretfully Decline</option>
                </select>

                <textarea
                  name="message"
                  placeholder="Leave a special message (optional)"
                  value={form.message}
                  onChange={handleChange}
                  rows="3"
                />

                <button type="submit" className="rsvp-submit">
                  Submit RSVP <span>✧</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-logo">✺</div>
        <h3>{EVENT.name}</h3>
        <p>An evening of magic, memories and Moroccan charm.</p>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#details">Details</a>
          <a href="#gallery">Gallery</a>
          <a href="#rsvp">RSVP</a>
        </div>
        <div className="footer-bottom">
          Made with love for a special celebration.
        </div>
      </footer>
    </main>
  );
}

export default App;
