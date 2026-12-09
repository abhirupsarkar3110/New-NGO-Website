import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useLanguage } from '../context/languageContext';
import './Header.css';
import Logo from '../assets/LOGO.jpeg';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();

  const closeMenu = () => setMenuOpen(false);

  const t = {
    en: {
      orgName: 'Sampooran-Vikash Foundation',
      tagline: 'Section 8 Non-Profit | Pan-India',
      home: 'Home',
      about: 'About Us',
      focus: 'Our Focus Areas',
      projects: 'Projects & Activities',
      trust: 'Trust & Transparency',
      involved: 'Get Involved',
      switchBtn: 'हिंदी में देखें',
      donate: 'Donate Now'
    },
    hi: {
      orgName: 'संपूर्ण-विकास फाउंडेशन (SVF)',
      tagline: 'धारा 8 गैर-लाभकारी संस्था | अखिल भारतीय',
      home: 'होम',
      about: 'हमारे बारे में',
      focus: 'हमारे प्रमुख क्षेत्र',
      projects: 'परियोजनाएं एवं गतिविधियां',
      trust: 'विश्वास एवं पारदर्शिता',
      involved: 'जुड़ें',
      switchBtn: 'Switch to English',
      donate: 'अभी दान करें'
    }
  }[lang];

  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <img src={Logo} alt="Sampooran-Vikash Foundation Logo" className="brand-logo" />
          <div className="brand-text">
            <h1>{t.orgName}</h1>
            <span>{t.tagline}</span>
          </div>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Navigation"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><NavLink to="/" end onClick={closeMenu}>{t.home}</NavLink></li>
          <li><NavLink to="/about" onClick={closeMenu}>{t.about}</NavLink></li>
          <li><NavLink to="/focus-areas" onClick={closeMenu}>{t.focus}</NavLink></li>
          <li><NavLink to="/projects" onClick={closeMenu}>{t.projects}</NavLink></li>
          <li><NavLink to="/trust" onClick={closeMenu}>{t.trust}</NavLink></li>
          <li><NavLink to="/get-involved" onClick={closeMenu}>{t.involved}</NavLink></li>
          <li>
            <button
              type="button"
              onClick={() => {
                toggleLang();
                closeMenu();
              }}
              className="lang-badge"
              style={{ cursor: 'pointer' }}
              title="Translate Website"
            >
              🌐 {t.switchBtn}
            </button>
          </li>
          <li>
            <Link to="/donate" className="btn btn-donate" onClick={closeMenu}>
              {t.donate}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}