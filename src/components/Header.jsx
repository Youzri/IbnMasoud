import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Sun,
  Moon,
  Search,
  Menu,
  ChevronDown,
  X,
  Clock,
  Facebook,
  Linkedin,
  Youtube,
} from "lucide-react";
import { NAV_ITEMS } from "../data/siteData";
import { IbnMasudLogo } from "./Ornaments";

function SocialIcons() {
  return (
    <>
      <a href="#facebook" aria-label="Facebook">
        <Facebook size={12} />
      </a>
      <a href="#x" aria-label="X">
        <span style={{ fontWeight: 700, fontSize: 11 }}>X</span>
      </a>
      <a href="#linkedin" aria-label="LinkedIn">
        <Linkedin size={12} />
      </a>
      <a href="#youtube" aria-label="YouTube">
        <Youtube size={12} />
      </a>
    </>
  );
}

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <>
      {/* Top Utility Bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <a href="mailto:support@example.com" className="top-bar-item">
              <Mail size={14} /> support@example.com
            </a>
            <span className="top-bar-item">
              <Phone size={14} /> +998524 522 655
            </span>
            <span className="top-bar-item">
              <MapPin size={14} /> 3500 Lenox Road , USA
            </span>
          </div>

          <img
            src="/assets/img/icons/bismillah.svg"
            alt="Bismillah"
            style={{ height: 28, width: 'auto' }}
          />

          <div className="top-bar-right">
            <span className="top-bar-item">
              <Sun size={14} /> Sunrise At: 5.30 aM
            </span>
            <span className="top-bar-item">
              <Moon size={14} /> Sunset At: 5.30 pM
            </span>
            <div className="top-bar-social">
              <SocialIcons />
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="main-header">
        <div className="container navbar-inner">
          <Link to="/" aria-label="Ibn Masud Quran Academy Home">
            <IbnMasudLogo />
          </Link>

          <nav aria-label="Main navigation">
            <ul className="nav-menu">
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="nav-item">
                  <Link to={item.to} className="nav-link">
                    {item.label}
                    {item.children && <ChevronDown size={14} />}
                  </Link>
                  {item.children && (
                    <div className="nav-dropdown">
                      {item.children.map((sub) => (
                        <Link key={sub.label} to={sub.to}>
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-square-btn"
              aria-label="Open search"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={18} />
            </button>

            <Link to="/register" className="IbnMasud-btn green_btn">
              JOIN NOW
            </Link>

            <button
              type="button"
              className="icon-square-btn"
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div className="search-overlay" onClick={() => setSearchOpen(false)}>
          <div className="search-bar-box" onClick={(e) => e.stopPropagation()}>
            <form
              className="search-bar-form"
              onSubmit={(e) => {
                e.preventDefault();
                setSearchOpen(false);
              }}
            >
              <input
                type="text"
                placeholder="What are you looking For?"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
              <button type="submit" className="IbnMasud-btn green_btn">
                Search
              </button>
              <button
                type="button"
                className="circle-close-btn"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                <X size={18} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Offcanvas Drawer */}
      {drawerOpen && (
        <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <IbnMasudLogo />
              <button
                type="button"
                className="circle-close-btn"
                aria-label="Close menu"
                onClick={() => setDrawerOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <nav className="drawer-mobile-nav" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setDrawerOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <p style={{ fontSize: 14, margin: 0 }}>
              The Jamia Islamic Center offers structured online Quran, Tajweed,
              Arabic, and Islamic studies programs for learners worldwide.
            </p>

            <div>
              <h4 style={{ fontSize: 16, marginBottom: 14 }}>Contact Info</h4>
              <div className="drawer-contact-list">
                <div className="drawer-contact-item">
                  <MapPin size={16} className="drawer-contact-icon" />
                  <span>6391 Elgin St. Celina, 10299</span>
                </div>
                <div className="drawer-contact-item">
                  <Mail size={16} className="drawer-contact-icon" />
                  <span>info@example.com</span>
                </div>
                <div className="drawer-contact-item">
                  <Clock size={16} className="drawer-contact-icon" />
                  <span>Mod-friday, 06am -02pm</span>
                </div>
                <div className="drawer-contact-item">
                  <Phone size={16} className="drawer-contact-icon" />
                  <span>(629) 555-0129</span>
                </div>
              </div>
            </div>

            <Link
              to="/contact"
              className="IbnMasud-btn green_btn"
              onClick={() => setDrawerOpen(false)}
            >
              CONTACT US
            </Link>

            <div>
              <h4 style={{ fontSize: 15, marginBottom: 12 }}>Social Link</h4>
              <div className="top-bar-social">
                <a
                  href="#facebook"
                  style={{ borderColor: "#cbd5e1", color: "#222" }}
                  aria-label="Facebook"
                >
                  <Facebook size={13} />
                </a>
                <a
                  href="#x"
                  style={{ borderColor: "#cbd5e1", color: "#222" }}
                  aria-label="X"
                >
                  <span style={{ fontWeight: 700, fontSize: 11 }}>X</span>
                </a>
                <a
                  href="#linkedin"
                  style={{ borderColor: "#cbd5e1", color: "#222" }}
                  aria-label="LinkedIn"
                >
                  <Linkedin size={13} />
                </a>
                <a
                  href="#youtube"
                  style={{ borderColor: "#cbd5e1", color: "#222" }}
                  aria-label="YouTube"
                >
                  <Youtube size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
