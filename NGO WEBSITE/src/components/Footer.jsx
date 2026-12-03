import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/languageContext';
import './Footer.css';

export default function Footer() {
  const { lang } = useLanguage();

  const t = {
    en: {
      orgName: 'Sampooran-Vikash Foundation',
      desc: 'A Section 8 non-profit organization registered on 29 August 2025, dedicated to inclusive and sustainable community development across India.',
      regOfficeLabel: 'Registered Office:',
      regOffice: 'Dhanbad, Jharkhand',
      workbaseLabel: 'Present Workbase:',
      workbase: 'Patna, Bihar',
      areaLabel: 'Area of Operation:',
      area: 'Pan-India',
      quickLinks: 'Quick Links',
      about: 'About Us & Leadership',
      focus: 'Our Six Focus Areas',
      projects: 'Projects & Activities',
      involved: 'Volunteer & Membership',
      donateLink: 'Support & Donate',
      contact: 'Contact Us',
      emailLabel: 'Official Email:',
      donateBtn: 'Donate Now',
      copyright: 'Sampooran-Vikash Foundation (SVF). All Rights Reserved. | Section 8 Company'
    },
    hi: {
      orgName: 'संपूर्ण-विकास फाउंडेशन (SVF)',
      desc: '29 अगस्त 2025 को पंजीकृत एक धारा 8 गैर-लाभकारी संस्था, जो पूरे भारत में समावेशी और सतत सामुदायिक विकास के लिए समर्पित है।',
      regOfficeLabel: 'पंजीकृत कार्यालय:',
      regOffice: 'धनबाद, झारखंड',
      workbaseLabel: 'वर्तमान कार्यस्थल:',
      workbase: 'पटना, बिहार',
      areaLabel: 'कार्यक्षेत्र:',
      area: 'अखिल भारतीय (Pan-India)',
      quickLinks: 'त्वरित लिंक',
      about: 'हमारे बारे में और नेतृत्व',
      focus: 'हमारे छह प्रमुख क्षेत्र',
      projects: 'परियोजनाएं एवं गतिविधियां',
      involved: 'स्वयंसेवक एवं सदस्यता',
      donateLink: 'सहयोग एवं दान',
      contact: 'संपर्क करें',
      emailLabel: 'आधिकारिक ईमेल:',
      donateBtn: 'अभी दान करें',
      copyright: 'संपूर्ण-विकास फाउंडेशन (SVF)। सर्वाधिकार सुरक्षित। | धारा 8 कंपनी'
    }
  }[lang];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>{t.orgName}</h3>
            <p>{t.desc}</p>
            <p style={{ marginTop: '0.75rem' }}>
              <strong>{t.regOfficeLabel}</strong> {t.regOffice}<br />
              <strong>{t.workbaseLabel}</strong> {t.workbase}<br />
              <strong>{t.areaLabel}</strong> {t.area}
            </p>
          </div>

          <div>
            <h3>{t.quickLinks}</h3>
            <ul>
              <li><Link to="/about">{t.about}</Link></li>
              <li><Link to="/focus-areas">{t.focus}</Link></li>
              <li><Link to="/projects">{t.projects}</Link></li>
              <li><Link to="/get-involved">{t.involved}</Link></li>
              <li><Link to="/donate">{t.donateLink}</Link></li>
            </ul>
          </div>

          <div>
            <h3>{t.contact}</h3>
            <p>
              <strong>{t.emailLabel}</strong><br />
              <a href="mailto:sampooranfoundation@gmail.com">
                sampooranfoundation@gmail.com
              </a>
            </p>
            <div style={{ marginTop: '1.25rem' }}>
              <Link to="/donate" className="btn btn-donate">
                {t.donateBtn}
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} {t.copyright}
        </div>
      </div>
    </footer>
  );
}