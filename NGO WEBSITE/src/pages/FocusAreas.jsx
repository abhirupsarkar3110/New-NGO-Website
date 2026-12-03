import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/languageContext';

export default function FocusAreas() {
  const { lang } = useLanguage();

  const t = {
    en: {
      heroTag: 'Pillars of Grassroots Change',
      heroTitle1: 'Our Six ',
      heroTitleHighlight: 'Key Focus Areas',
      heroLead: 'Comprehensive, community-driven interventions addressing the core pillars of human dignity and sustainable growth.',
      donateBtn: '♥ Support a Cause',
      partnerBtn: 'Partner With Us',
      areas: [
        {
          title: '1. Education and Child Welfare',
          summary: 'Ensuring every child has access to foundational learning tools, school kits, and a nurturing academic environment.',
          initiatives: ['Distribution of school kits & stationery at Anganwadi centres', 'Remedial learning & early childhood support', 'Child nutrition and welfare awareness'],
          accent: '#0284c7'
        },
        {
          title: '2. Healthcare and Nutrition',
          summary: 'Strengthening community health through preventive care, hygiene awareness, and maternal-child nutrition support.',
          initiatives: ['Primary health check-up & awareness camps', 'Malnutrition prevention & nutritional support', 'Sanitation and preventive hygiene drives'],
          accent: '#0d9488'
        },
        {
          title: '3. Women Empowerment',
          summary: 'Promoting dignity, financial literacy, self-help groups, and leadership opportunities for women.',
          initiatives: ['Women self-help group (SHG) capacity building', 'Financial & legal rights awareness workshops', 'Micro-enterprise & livelihood encouragement'],
          accent: '#f97316'
        },
        {
          title: '4. Skill Development and Livelihood',
          summary: 'Equipping youth and adults with practical, market-relevant vocational skills for sustainable income.',
          initiatives: ['Vocational & digital literacy workshops', 'Youth career guidance and employability readiness', 'Support for local artisans and self-employment'],
          accent: '#1d4ed8'
        },
        {
          title: '5. Environmental Protection',
          summary: 'Protecting ecosystems through community plantation drives, waste reduction, and climate awareness.',
          initiatives: ['Community tree plantation & greening drives', 'Cleanliness, plastic reduction & waste management', 'Environmental education in schools and localities'],
          accent: '#16a34a'
        },
        {
          title: '6. Social Welfare and Community Development',
          summary: 'Standing with vulnerable families through inclusive welfare outreach and collective civic action.',
          initiatives: ['Seasonal relief & essential kit distribution', 'Support for elderly and marginalized households', 'Participatory rural and urban community development'],
          accent: '#f59e0b'
        }
      ]
    },
    hi: {
      heroTag: 'जमीनी परिवर्तन के आधार स्तंभ',
      heroTitle1: 'हमारे छह ',
      heroTitleHighlight: 'प्रमुख कार्यक्षेत्र',
      heroLead: 'मानवीय गरिमा और सतत विकास के मुख्य स्तंभों को सशक्त करने वाले व्यापक, समुदाय-संचालित कार्यक्रम।',
      donateBtn: '♥ किसी उद्देश्य का समर्थन करें',
      partnerBtn: 'हमारे साथ भागीदारी करें',
      areas: [
        {
          title: '1. शिक्षा एवं बाल कल्याण',
          summary: 'प्रत्येक बच्चे तक प्रारंभिक शिक्षण सामग्री, स्कूल किट और सुरक्षित शैक्षणिक वातावरण की पहुंच सुनिश्चित करना।',
          initiatives: ['आंगनवाड़ी केंद्रों में स्कूल किट एवं स्टेशनरी का वितरण', 'उपचारात्मक शिक्षण एवं प्रारंभिक बाल शिक्षा सहायता', 'बाल पोषण एवं कल्याण जागरूकता कार्यक्रम'],
          accent: '#0284c7'
        },
        {
          title: '2. स्वास्थ्य सेवा एवं पोषण',
          summary: 'निवारक स्वास्थ्य देखभाल, स्वच्छता जागरूकता और मातृ-शिशु पोषण सहायता के माध्यम से सामुदायिक स्वास्थ्य को मजबूत करना।',
          initiatives: ['प्राथमिक स्वास्थ्य जांच एवं जागरूकता शिविर', 'कुपोषण रोकथाम एवं पोषण सहायता अभियान', 'स्वच्छता एवं निवारक स्वास्थ्य जागरूकता ड्राइव'],
          accent: '#0d9488'
        },
        {
          title: '3. महिला सशक्तिकरण',
          summary: 'महिलाओं के लिए सम्मान, वित्तीय साक्षरता, स्वयं सहायता समूहों और नेतृत्व के अवसरों को बढ़ावा देना।',
          initiatives: ['महिला स्वयं सहायता समूह (SHG) क्षमता निर्माण', 'वित्तीय एवं कानूनी अधिकार जागरूकता कार्यशालाएं', 'सूक्ष्म उद्यम एवं आजीविका प्रोत्साहन'],
          accent: '#f97316'
        },
        {
          title: '4. कौशल विकास एवं आजीविका',
          summary: 'युवाओं और वयस्कों को स्थायी आय के लिए व्यावहारिक और रोजगारपरक कौशल से लैस करना।',
          initiatives: ['व्यावसायिक एवं डिजिटल साक्षरता कार्यशालाएं', 'युवा करियर मार्गदर्शन एवं रोजगार तैयारी', 'स्थानीय कारीगरों और स्वरोजगार को समर्थन'],
          accent: '#1d4ed8'
        },
        {
          title: '5. पर्यावरण संरक्षण',
          summary: 'सामुदायिक वृक्षारोपण, अपशिष्ट न्यूनीकरण और जलवायु जागरूकता के माध्यम से पारिस्थितिकी तंत्र की रक्षा करना।',
          initiatives: ['सामुदायिक वृक्षारोपण एवं हरित अभियान', 'स्वच्छता, प्लास्टिक उन्मूलन एवं अपशिष्ट प्रबंधन', 'विद्यालयों और मोहल्लों में पर्यावरण शिक्षा'],
          accent: '#16a34a'
        },
        {
          title: '6. समाज कल्याण एवं सामुदायिक विकास',
          summary: 'समावेशी कल्याण कार्यक्रमों और सामूहिक नागरिक भागीदारी के माध्यम से जरूरतमंद परिवारों के साथ खड़े रहना।',
          initiatives: ['मौसमी राहत एवं आवश्यक सामग्री किट वितरण', 'बुजुर्गों और वंचित परिवारों को सहायता', 'सहभागी ग्रामीण एवं शहरी सामुदायिक विकास'],
          accent: '#f59e0b'
        }
      ]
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

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {t.areas.map((area, index) => (
              <div
                className={`card ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}
                style={{ borderLeft: `5px solid ${area.accent}` }}
                key={index}
              >
                <h2 style={{ color: 'var(--primary-blue)', fontSize: '1.35rem', marginBottom: '0.75rem' }}>
                  {area.title}
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>{area.summary}</p>
                <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-dark)', fontSize: '0.95rem' }}>
                  {area.initiatives.map((item, idx) => (
                    <li key={idx} style={{ marginBottom: '0.4rem' }}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="reveal" style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <Link to="/donate" className="btn btn-donate" style={{ marginRight: '1rem' }}>
              {t.donateBtn}
            </Link>
            <Link to="/get-involved" className="btn btn-primary">
              {t.partnerBtn}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}