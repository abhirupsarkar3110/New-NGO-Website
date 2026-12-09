import React, { useState } from 'react';
import { useLanguage } from '../context/languageContext';

export default function GetInvolved() {
  const [csrSubmitted, setCsrSubmitted] = useState(false);
  const { lang } = useLanguage();

  const VOLUNTEER_GOOGLE_FORM_URL = 'https://forms.gle/v3AYn4SaTobmJWWY6';
  const MEMBERSHIP_GOOGLE_FORM_URL = 'https://forms.gle/v3AYn4SaTobmJWWY6';

  const t = {
    en: {
      heroTag: 'Join Hands With Us',
      heroTitle1: 'Get Involved With ',
      heroTitleHighlight: 'SVF',
      heroLead: 'Contribute your time, skills, or institutional partnership to build an inclusive, healthier, and self-reliant society.',
      volTag: 'Field & Community Action',
      volTitle: 'Volunteer Registration',
      volDesc: 'Contribute your time, teaching skills, healthcare expertise, or event coordination to support our on-ground drives in Patna, Dhanbad, and across India.',
      volBtn: 'Open Volunteer Registration Form ↗',
      memTag: 'Long-Term Commitment',
      memTitle: 'Membership Registration',
      memDesc: 'Become an active member of Sampooran-Vikash Foundation to participate regularly in planning, community welfare initiatives, and long-term social programs.',
      memBtn: 'Open Membership Registration Form ↗',
      csrTag: 'CORPORATE SOCIAL RESPONSIBILITY (CSR)',
      csrTitle: 'CSR & Institutional Partnerships',
      csrDesc: 'Sampooran-Vikash Foundation (Section 8 Company) collaborates with corporates, institutions, and philanthropic foundations to execute transparent, high-impact projects in Education, Healthcare, Women Empowerment, and Skill Development.',
      deskLabel: 'Direct Partnership Desk:',
      formTitle: 'Request CSR Proposal',
      thankYou: 'Thank you! Your CSR inquiry has been recorded. Our leadership team will contact you shortly.',
      phOrg: 'Organization / Company Name',
      phPerson: 'Contact Person & Designation',
      phEmail: 'Official Email Address',
      phFocus: 'Focus Area of Interest (Education, Health, Skill Development...)',
      submitBtn: 'Submit CSR Inquiry',
      benefits: {
        csrHeading: 'For CSR Partners',
        csrItems: [
          'MCA-registered implementing agency (CSR-1)',
          'Projects aligned to Schedule VII',
          'Geo-tagged evidence and beneficiary data for CSR reporting'
        ],
        donorHeading: 'For Individual Donors',
        donorItems: [
          'Tax deduction under Section 80G',
          'Donation receipt and Form 10BE certificate',
          'Governed by a Board under the Companies Act'
        ]
      }
    },
    hi: {
      heroTag: 'हमारे साथ हाथ मिलाएं',
      heroTitle1: 'संपूर्ण-विकास फाउंडेशन से ',
      heroTitleHighlight: 'जुड़ें',
      heroLead: 'एक समावेशी, स्वस्थ और आत्मनिर्भर समाज के निर्माण के लिए अपना समय, कौशल या संस्थागत सहयोग प्रदान करें।',
      volTag: 'जमीनी एवं सामुदायिक कार्य',
      volTitle: 'स्वयंसेवक पंजीकरण (Volunteer)',
      volDesc: 'पटना, धनबाद और पूरे भारत में हमारे जमीनी अभियानों का समर्थन करने के लिए अपना समय, शिक्षण कौशल, स्वास्थ्य विशेषज्ञता या कार्यक्रम समन्वय योगदान दें।',
      volBtn: 'स्वयंसेवक पंजीकरण फॉर्म खोलें ↗',
      memTag: 'दीर्घकालिक प्रतिबद्धता',
      memTitle: 'सदस्यता पंजीकरण (Membership)',
      memDesc: 'योजना निर्माण, सामुदायिक कल्याण पहलों और दीर्घकालिक सामाजिक कार्यक्रमों में नियमित रूप से भाग लेने के लिए संपूर्ण-विकास फाउंडेशन के सक्रिय सदस्य बनें।',
      memBtn: 'सदस्यता पंजीकरण फॉर्म खोलें ↗',
      csrTag: 'कॉर्पोरेट सामाजिक उत्तरदायित्व (CSR)',
      csrTitle: 'CSR एवं संस्थागत भागीदारी',
      csrDesc: 'संपूर्ण-विकास फाउंडेशन (धारा 8 कंपनी) शिक्षा, स्वास्थ्य सेवा, महिला सशक्तिकरण और कौशल विकास में पारदर्शी और प्रभावशाली परियोजनाओं के क्रियान्वयन के लिए कॉर्पोरेट्स और संस्थाओं के साथ सहयोग करता है।',
      deskLabel: 'प्रत्यक्ष भागीदारी डेस्क:',
      formTitle: 'CSR प्रस्ताव का अनुरोध करें',
      thankYou: 'धन्यवाद! आपकी CSR पूछताछ दर्ज कर ली गई है। हमारी नेतृत्व टीम शीघ्र ही आपसे संपर्क करेगी।',
      phOrg: 'संस्था / कंपनी का नाम',
      phPerson: 'संपर्क व्यक्ति एवं पदनाम',
      phEmail: 'आधिकारिक ईमेल पता',
      phFocus: 'रुचि का प्रमुख क्षेत्र (शिक्षा, स्वास्थ्य, कौशल विकास...)',
      submitBtn: 'CSR अनुरोध सबमिट करें',
      benefits: {
        csrHeading: 'CSR साझेदारों के लिए (For CSR Partners)',
        csrItems: [
          'MCA-पंजीकृत कार्यान्वयन एजेंसी (CSR-1)',
          'अनुसूची VII (Schedule VII) के अनुरूप परियोजनाएं',
          'CSR रिपोर्टिंग के लिए जियो-टैग्ड प्रमाण और लाभार्थी डेटा'
        ],
        donorHeading: 'व्यक्तिगत दाताओं के लिए (For Individual Donors)',
        donorItems: [
          'धारा 80G के अंतर्गत आयकर छूट',
          'दान रसीद और फॉर्म 10BE प्रमाणपत्र',
          'कंपनी अधिनियम के अंतर्गत बोर्ड द्वारा शासित'
        ]
      }
    }
  }[lang];

  return (
    <div>
      {/* Animated Welfare Hero Banner */}
      <section className="welfare-hero" style={{ minHeight: '290px' }}>
        <div className="welfare-hero-bg" />
        <div className="container">
          <div className="welfare-hero-content" style={{ padding: '3.5rem 0' }}>
            <span className="hero-tag">{t.heroTag}</span>
            <h1 className="hero-heading" style={{ fontSize: '2.45rem' }}>
              {t.heroTitle1}<span>{t.heroTitleHighlight}</span>
            </h1>
            <p className="hero-lead" style={{ marginBottom: 0 }}>{t.heroLead}</p>
          </div>
        </div>
      </section>

      {/* Volunteer & Membership Google Form Cards */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div className="card reveal-left" style={{ borderTop: '4px solid var(--secondary-blue)' }}>
              <span style={{ color: '#0284c7', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase' }}>
                {t.volTag}
              </span>
              <h2 style={{ color: 'var(--primary-blue)', margin: '0.4rem 0 0.75rem' }}>{t.volTitle}</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{t.volDesc}</p>
              <a
                href={VOLUNTEER_GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {t.volBtn}
              </a>
            </div>

            <div className="card reveal-right" style={{ borderTop: '4px solid var(--accent-amber)' }}>
              <span style={{ color: '#d97706', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase' }}>
                {t.memTag}
              </span>
              <h2 style={{ color: 'var(--primary-blue)', margin: '0.4rem 0 0.75rem' }}>{t.memTitle}</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{t.memDesc}</p>
              <a
                href={MEMBERSHIP_GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {t.memBtn}
              </a>
            </div>
          </div>

          {/* CSR Partnership Section */}
          <div className="card reveal" style={{ marginTop: '3.5rem', background: 'var(--light-blue-bg)', borderColor: '#bfdbfe' }}>
            <div className="grid-2" style={{ alignItems: 'center' }}>
              <div className="reveal-left">
                <span style={{ color: 'var(--secondary-blue)', fontWeight: 700, fontSize: '0.85rem' }}>
                  {t.csrTag}
                </span>
                <h2 style={{ color: 'var(--primary-blue)', margin: '0.5rem 0 1rem' }}>{t.csrTitle}</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>{t.csrDesc}</p>
                <p style={{ fontSize: '0.95rem' }}>
                  <strong>{t.deskLabel}</strong>{' '}
                  <a href="mailto:sampooranfoundation@gmail.com" style={{ color: 'var(--primary-blue)', fontWeight: 700 }}>
                    sampooranfoundation@gmail.com
                  </a>
                </p>
              </div>

              <div className="card reveal-right" style={{ background: '#ffffff' }}>
                <h3 style={{ color: 'var(--primary-blue)', marginBottom: '1rem' }}>{t.formTitle}</h3>
                {csrSubmitted ? (
                  <div style={{ padding: '1rem', background: '#dcfce7', color: '#166534', borderRadius: '8px' }}>
                    {t.thankYou}
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setCsrSubmitted(true);
                    }}
                    className="csr-form"
                  >
                    <input type="text" placeholder={t.phOrg} required className="csr-input" />
                    <input type="text" placeholder={t.phPerson} required className="csr-input" />
                    <input type="email" placeholder={t.phEmail} required className="csr-input" />
                    <textarea rows="3" placeholder={t.phFocus} required className="csr-input" />
                    <button type="submit" className="btn btn-primary">{t.submitBtn}</button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* CSR Partners & Individual Donors Benefits Card */}
          <div className="svf-benefits-card reveal">
            <div className="svf-benefits-grid">
              <div className="svf-benefit-col">
                <h3 className="svf-benefit-heading">{t.benefits.csrHeading}</h3>
                <ul className="svf-benefit-list">
                  {t.benefits.csrItems.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="svf-benefit-col">
                <h3 className="svf-benefit-heading">{t.benefits.donorHeading}</h3>
                <ul className="svf-benefit-list">
                  {t.benefits.donorItems.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}