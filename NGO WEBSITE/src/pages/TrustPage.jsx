import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/languageContext';

export default function TrustPage() {
  const { lang } = useLanguage();

  const content = {
    en: {
      eyebrow: 'TRUST & TRANSPARENCY',
      title: 'Legal & Statutory Registrations',
      subtitle:
        'Fully registered to receive tax-deductible donations and CSR funds. 12A and 80G approvals are provisional for AY 2026-27 to AY 2028-29.',
      headers: {
        registration: 'Registration',
        number: 'Number',
        authority: 'Authority',
        date: 'Date'
      },
      rows: [
        {
          registration: 'Incorporation (Sec. 8)',
          number: 'U88900JH2025NPL025686',
          authority: 'MCA, CRC Manesar',
          date: '29 Aug 2025'
        },
        {
          registration: 'PAN / TAN',
          number: 'ABRCS1467N / RCHS11146C',
          authority: 'Income Tax Dept.',
          date: '29 Aug 2025'
        },
        {
          registration: '12A (provisional)',
          number: 'ABRCS1467NE20251',
          authority: 'CIT (Exemptions)',
          date: '18 Sep 2025'
        },
        {
          registration: '80G (provisional)',
          number: 'ABRCS1467NF20251',
          authority: 'CIT (Exemptions)',
          date: '18 Sep 2025'
        },
        {
          registration: 'CSR-1',
          number: 'CSR00105465',
          authority: 'ROC Ranchi',
          date: '18 Feb 2026'
        },
        {
          registration: 'NGO Darpan',
          number: 'JH/2025/0810141',
          authority: 'NITI Aayog',
          date: '10 Sep 2025'
        }
      ],
      noteTitle: 'Donor & CSR Compliance Note',
      noteText:
        'Sampooran-Vikash Foundation (SVF) operates under Section 8 of the Companies Act, 2013, and maintains statutory records for institutional CSR partnerships and Section 80G donor tax receipts.',
      donateBtn: '♥ Donate Now',
      contactBtn: 'Contact for Verification'
    },
    hi: {
      eyebrow: 'विश्वास एवं पारदर्शिता',
      title: 'कानूनी एवं वैधानिक पंजीकरण',
      subtitle:
        'कर-कटौती योग्य दान और CSR निधि प्राप्त करने के लिए पूर्णतः पंजीकृत। 12A और 80G अनुमोदन AY 2026-27 से AY 2028-29 तक अनंतिम (provisional) हैं।',
      headers: {
        registration: 'पंजीकरण',
        number: 'क्रमांक / संख्या',
        authority: 'प्राधिकरण',
        date: 'तिथि'
      },
      rows: [
        {
          registration: 'निगमन (धारा 8)',
          number: 'U88900JH2025NPL025686',
          authority: 'MCA, CRC Manesar',
          date: '29 Aug 2025'
        },
        {
          registration: 'PAN / TAN',
          number: 'ABRCS1467N / RCHS11146C',
          authority: 'Income Tax Dept.',
          date: '29 Aug 2025'
        },
        {
          registration: '12A (अनंतिम / provisional)',
          number: 'ABRCS1467NE20251',
          authority: 'CIT (Exemptions)',
          date: '18 Sep 2025'
        },
        {
          registration: '80G (अनंतिम / provisional)',
          number: 'ABRCS1467NF20251',
          authority: 'CIT (Exemptions)',
          date: '18 Sep 2025'
        },
        {
          registration: 'CSR-1',
          number: 'CSR00105465',
          authority: 'ROC Ranchi',
          date: '18 Feb 2026'
        },
        {
          registration: 'NGO Darpan',
          number: 'JH/2025/0810141',
          authority: 'NITI Aayog',
          date: '10 Sep 2025'
        }
      ],
      noteTitle: 'दाता एवं CSR अनुपालन विवरण',
      noteText:
        'संपूर्ण-विकास फाउंडेशन (SVF) कंपनी अधिनियम, 2013 की धारा 8 के अंतर्गत कार्यरत है और CSR साझेदारी तथा धारा 80G दान रसीदों के लिए आवश्यक वैधानिक अभिलेख संधारित करता है।',
      donateBtn: '♥ अभी दान करें',
      contactBtn: 'सत्यापन हेतु संपर्क करें'
    }
  }[lang];

  return (
    <section className="trust-page section">
      <div className="container">
        <div className="trust-header reveal">
          <span className="trust-eyebrow">{content.eyebrow}</span>
          <h1 className="trust-title">{content.title}</h1>
          <p className="trust-subtitle">{content.subtitle}</p>
        </div>

        <div className="trust-table-card reveal">
          <div className="trust-table-wrapper">
            <table className="trust-table">
              <thead>
                <tr>
                  <th>{content.headers.registration}</th>
                  <th>{content.headers.number}</th>
                  <th>{content.headers.authority}</th>
                  <th>{content.headers.date}</th>
                </tr>
              </thead>
              <tbody>
                {content.rows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="trust-reg-name">{row.registration}</td>
                    <td className="trust-reg-number">{row.number}</td>
                    <td>{row.authority}</td>
                    <td>{row.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="trust-footer-box reveal">
          <div>
            <h2 className="trust-note-title">{content.noteTitle}</h2>
            <p className="trust-note-text">{content.noteText}</p>
          </div>
          <div className="trust-actions">
            <Link to="/donate" className="btn btn-donate">
              {content.donateBtn}
            </Link>
            <Link to="/contact" className="btn btn-outline">
              {content.contactBtn}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}