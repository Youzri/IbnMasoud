import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUp, Facebook, Linkedin, Youtube } from 'lucide-react';
import { IbnMasudLogo, MosqueTinyIcon } from './Ornaments';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setScrollPct(total > 0 ? Math.round((window.scrollY / total) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <footer className="site-footer">
        <img src="/assets/img/shapes/fstars.svg" alt="" aria-hidden="true" className="footer-shape footer-shape-stars" />
        <img src="/assets/img/shapes/fcircle.svg" alt="" aria-hidden="true" className="footer-shape footer-shape-circle" />
        <img src="/assets/img/shapes/fdots.svg" alt="" aria-hidden="true" className="footer-shape footer-shape-dots" />
        <img src="/assets/img/shapes/vline.svg" alt="" aria-hidden="true" className="footer-shape footer-shape-vline" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="footer-grid">
            {/* Col 1: Brand & Contact */}
            <div>
              <Link to="/" aria-label="Ibn Masud Quran Academy Home">
                <IbnMasudLogo light />
              </Link>
              <div className="footer-contact-list">
                <div className="footer-contact-item">
                  <MapPin size={16} />
                  <span>3600 Las Vegas Blvd S, Las Vegas, NV</span>
                </div>
                <div className="footer-contact-item">
                  <Phone size={16} />
                  <span>+9801736895478</span>
                </div>
                <div className="footer-contact-item">
                  <Mail size={16} />
                  <span>Support@islamic.com</span>
                </div>
              </div>
            </div>

            {/* Col 2: Company */}
            <div>
              <div className="footer-col-title">
                <MosqueTinyIcon />
                <span>COMPANY</span>
              </div>
              <ul className="footer-links">
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <Link to="/courses">Course</Link>
                </li>
                <li>
                  <Link to="/instructors">Instructor</Link>
                </li>
                <li>
                  <Link to="/events">Events</Link>
                </li>
                <li>
                  <Link to="/instructor-details">Instructor Details</Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Quick Links */}
            <div>
              <div className="footer-col-title">
                <MosqueTinyIcon />
                <span>QUICK LINKS</span>
              </div>
              <ul className="footer-links">
                <li>
                  <Link to="/courses">Online Courses</Link>
                </li>
                <li>
                  <Link to="/audio-listening">Audio Listening</Link>
                </li>
                <li>
                  <Link to="/sehri-iftar">Sehri &amp; Iftar</Link>
                </li>
                <li>
                  <Link to="/events">Events</Link>
                </li>
                <li>
                  <Link to="/quran-hifz">Quran Hifz</Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Newsletter */}
            <div>
              <div className="footer-col-title">
                <MosqueTinyIcon />
                <span>LATEST NEWSLETTER</span>
              </div>
              <p style={{ fontSize: 14, margin: 0, color: 'rgba(255,255,255,0.82)' }}>
                Subscribe us &amp; receive our offers and updates in your inbox directly.
              </p>
              <form onSubmit={handleSubscribe}>
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Enter Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="newsletter-btn">
                  {subscribed ? 'SUBSCRIBED!' : 'SUBSCRIBE NOW'}
                </button>
              </form>
            </div>
          </div>

          <div className="footer-social-bar">
            <a href="#facebook" aria-label="Facebook">
              <Facebook size={15} />
            </a>
            <a href="#x" aria-label="X">
              <span style={{ fontWeight: 700, fontSize: 13 }}>X</span>
            </a>
            <a href="#linkedin" aria-label="LinkedIn">
              <Linkedin size={15} />
            </a>
            <a href="#youtube" aria-label="YouTube">
              <Youtube size={15} />
            </a>
          </div>

          <div className="footer-copyright">Copyright 2026 All Rights Reserved Ibn Masud Quran Academy</div>
        </div>
      </footer>

      {/* Scroll-to-Top Button */}
      <button
        type="button"
        className="scroll-top-btn"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{
          background: `conic-gradient(#820004 ${scrollPct}%, #e2e8f0 ${scrollPct}% 100%)`,
          padding: 3,
        }}
      >
        <span
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ArrowUp size={18} />
        </span>
      </button>
    </>
  );
}
