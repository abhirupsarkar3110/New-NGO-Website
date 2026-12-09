import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/languageContext';
import ActivityPhoto1 from '../assets/Activity-Image1.jpeg';

export default function Home() {
  const { lang } = useLanguage();

  const content = {
    en: {
      ticker: [
        '★ Sampooran-Vikash Foundation (SVF) — Section 8 Non-Profit Organization | 12A & 80G Registered | CSR-1 Approved',
        '★ Recent Drive: Educational Materials & School Kits Distributed at Anganwadi Centre, Danapur (Patna)',
        '★ Join Hands in Education, Healthcare, Women Empowerment & Environmental Protection',
        '★ Official Contact: sampooranfoundation@gmail.com'
      ],
      heroTag: 'Every Small Effort Brings Meaningful Change',
      heroTitle1: 'Bringing ',
      heroTitleHighlight: 'Dignity, Education & Hope',
      heroTitle2: ' to Every Underserved Community',
      heroLead: 'Sampooran-Vikash Foundation (SVF) works directly with vulnerable families across India to nurture healthy childhoods, empower women, and build self-reliant communities.',
      donateBtn: '♥ Donate Now',
      volunteerBtn: 'Become a Volunteer',
      credentials: [
        { title: 'Section 8', subtitle: 'Companies Act, 2013' },
        { title: '12A', subtitle: 'Income tax exempt' },
        { title: '80G', subtitle: 'Donor tax benefit' },
        { title: 'CSR-1', subtitle: 'CSR00105465' },
        { title: 'NGO Darpan', subtitle: 'JH/2025/0810141' }
      ],
      causeTitle: 'Support a Grassroots Initiative',
      causeSubtitle: 'Choose a welfare cause close to your heart. All donations are eligible for tax exemption under Section 80G.',
      campaigns: [
        {
          tag: 'Education & Child Welfare',
          amount: '₹500 / Child',
          title: 'Anganwadi School & Learning Kit',
          desc: 'Provide notebooks, slates, pencils, and foundational learning materials to an underprivileged child.',
          progress: '78%',
          goalText: 'Active Drive • Danapur & Patna'
        },
        {
          tag: 'Healthcare & Nutrition',
          amount: '₹1,500 / Family',
          title: 'Maternal & Child Nutrition Care',
          desc: 'Support preventive health awareness, hygiene essentials, and nutritional supplements for vulnerable families.',
          progress: '62%',
          goalText: 'Community Wellness Initiative'
        },
        {
          tag: 'Women & Skill Empowerment',
          amount: '₹2,500 / Trainee',
          title: 'Self-Reliant Livelihood Workshop',
          desc: 'Equip women and rural youth with practical vocational training and financial literacy for lasting dignity.',
          progress: '54%',
          goalText: 'Pan-India Empowerment Mission'
        }
      ],
      donateCauseBtn: 'Donate for This Cause',
      visionTag: 'Where We Are Headed',
      visionTitle: 'Our Vision',
      visionText: 'To build a better and sustainable society through empowered individuals, healthy families, and inclusive, self-reliant communities.',
      missionTag: 'How We Serve Daily',
      missionTitle: 'Our Mission',
      missionText: 'To promote education, healthcare, skill development, women empowerment, environmental protection, and social welfare through community participation and sustainable development initiatives.',
      focusTitle: 'Our Six Key Focus Areas',
      focusSubtitle: 'Holistic, people-first programs designed for long-term social transformation.',
      focusAreas: [
        { title: 'Education & Child Welfare', desc: 'School kits, early childhood support, and Anganwadi outreach.' },
        { title: 'Healthcare & Nutrition', desc: 'Preventive medical camps, sanitation, and maternal-child nutrition.' },
        { title: 'Women Empowerment', desc: 'Self-help groups, financial independence, and social dignity.' },
        { title: 'Skill Development', desc: 'Vocational training and sustainable livelihood pathways.' },
        { title: 'Environmental Protection', desc: 'Community tree plantation and clean, green neighborhood drives.' },
        { title: 'Social Welfare', desc: 'Inclusive relief and grassroots upliftment for vulnerable sections.' }
      ],
      exploreBtn: 'Explore All Focus Areas →',
      fieldBadge: 'FIELD IMPACT • PATNA, BIHAR',
      fieldPhoto: '[Activity Photo: Danapur Anganwadi Drive]',
      fieldTitle: 'Educational Support Initiative at Danapur Anganwadi Centre',
      fieldDesc: 'SVF distributed educational materials and school kits to children at an Anganwadi Centre in Danapur, Patna—helping young learners step into the classroom with confidence, joy, and essential study tools.',
      fieldBtn: 'View Full Story & Gallery'
    },
    hi: {
      ticker: [
        '★ संपूर्ण-विकास फाउंडेशन (SVF) — धारा 8 गैर-लाभकारी संस्था | 12A एवं 80G पंजीकृत | CSR-1 अनुमोदित',
        '★ हालिया अभियान: दानापुर (पटना) के आंगनवाड़ी केंद्र में बच्चों को शैक्षणिक सामग्री और स्कूल किट वितरित किए गए',
        '★ शिक्षा, स्वास्थ्य सेवा, महिला सशक्तिकरण और पर्यावरण संरक्षण में हमारे साथ जुड़ें',
        '★ आधिकारिक ईमेल: sampooranfoundation@gmail.com'
      ],
      heroTag: 'हर छोटा प्रयास लाता है सार्थक बदलाव',
      heroTitle1: 'हर वंचित समुदाय तक ',
      heroTitleHighlight: 'सम्मान, शिक्षा और आशा',
      heroTitle2: ' पहुँचाने का संकल्प',
      heroLead: 'संपूर्ण-विकास फाउंडेशन (SVF) पूरे भारत में जरूरतमंद परिवारों के साथ मिलकर बच्चों के उज्ज्वल भविष्य, महिला सशक्तिकरण और आत्मनिर्भर समाज के निर्माण के लिए कार्य कर रहा है।',
      donateBtn: '♥ अभी दान करें',
      volunteerBtn: 'स्वयंसेवक बनें',
      credentials: [
        { title: 'Section 8', subtitle: 'कंपनी अधिनियम, 2013' },
        { title: '12A', subtitle: 'आयकर से मुक्त' },
        { title: '80G', subtitle: 'दानकर्ता कर लाभ' },
        { title: 'CSR-1', subtitle: 'CSR00105465' },
        { title: 'NGO Darpan', subtitle: 'JH/2025/0810141' }
      ],
      causeTitle: 'जमीनी कल्याण अभियान का समर्थन करें',
      causeSubtitle: 'अपने हृदय के करीब किसी सामाजिक उद्देश्य को चुनें। सभी दान धारा 80G के तहत कर छूट के पात्र हैं।',
      campaigns: [
        {
          tag: 'शिक्षा एवं बाल कल्याण',
          amount: '₹500 / बच्चा',
          title: 'आंगनवाड़ी स्कूल एवं शिक्षण किट',
          desc: 'एक वंचित बच्चे को कॉपियां, स्लेट, पेंसिल और प्रारंभिक शिक्षण सामग्री उपलब्ध कराएं।',
          progress: '78%',
          goalText: 'सक्रिय अभियान • दानापुर एवं पटना'
        },
        {
          tag: 'स्वास्थ्य एवं पोषण',
          amount: '₹1,500 / परिवार',
          title: 'मातृ एवं शिशु पोषण देखभाल',
          desc: 'जरूरतमंद परिवारों के लिए निवारक स्वास्थ्य जागरूकता, स्वच्छता सामग्री और पोषण सहायता में योगदान दें।',
          progress: '62%',
          goalText: 'सामुदायिक स्वास्थ्य पहल'
        },
        {
          tag: 'महिला एवं कौशल सशक्तिकरण',
          amount: '₹2,500 / प्रशिक्षु',
          title: 'आत्मनिर्भर आजीविका कार्यशाला',
          desc: 'महिलाओं और ग्रामीण युवाओं को व्यावहारिक व्यावसायिक प्रशिक्षण और वित्तीय साक्षरता प्रदान करें।',
          progress: '54%',
          goalText: 'अखिल भारतीय सशक्तिकरण मिशन'
        }
      ],
      donateCauseBtn: 'इस उद्देश्य के लिए दान करें',
      visionTag: 'हमारा लक्ष्य',
      visionTitle: 'हमारी दृष्टि (Vision)',
      visionText: 'सशक्त व्यक्तियों, स्वस्थ परिवारों और समावेशी, आत्मनिर्भर समुदायों के माध्यम से एक बेहतर और सतत समाज का निर्माण करना।',
      missionTag: 'हमारी कार्यप्रणाली',
      missionTitle: 'हमारा मिशन (Mission)',
      missionText: 'सामुदायिक भागीदारी और सतत विकास पहलों के माध्यम से शिक्षा, स्वास्थ्य सेवा, कौशल विकास, महिला सशक्तिकरण, पर्यावरण संरक्षण और समाज कल्याण को बढ़ावा देना।',
      focusTitle: 'हमारे छह प्रमुख कार्यक्षेत्र',
      focusSubtitle: 'दीर्घकालिक सामाजिक परिवर्तन के लिए तैयार किए गए जन-केंद्रित कार्यक्रम।',
      focusAreas: [
        { title: 'शिक्षा एवं बाल कल्याण', desc: 'स्कूल किट वितरण, प्रारंभिक बाल शिक्षा और आंगनवाड़ी सहयोग।' },
        { title: 'स्वास्थ्य एवं पोषण', desc: 'निवारक स्वास्थ्य शिविर, स्वच्छता और मातृ-शिशु पोषण।' },
        { title: 'महिला सशक्तिकरण', desc: 'स्वयं सहायता समूह, आर्थिक आत्मनिर्भरता और सामाजिक सम्मान।' },
        { title: 'कौशल विकास एवं आजीविका', desc: 'व्यावसायिक प्रशिक्षण और सतत रोजगार के अवसर।' },
        { title: 'पर्यावरण संरक्षण', desc: 'सामुदायिक वृक्षारोपण और स्वच्छ, हरित वातावरण अभियान।' },
        { title: 'समाज कल्याण', desc: 'वंचित वर्गों के लिए समावेशी राहत और सामुदायिक उत्थान।' }
      ],
      exploreBtn: 'सभी कार्यक्षेत्र विस्तार से देखें →',
      fieldBadge: 'जमीनी प्रभाव • पटना, बिहार',
      fieldPhoto: '[गतिविधि फोटो: दानापुर आंगनवाड़ी अभियान]',
      fieldTitle: 'दानापुर आंगनवाड़ी केंद्र में शैक्षणिक सहायता पहल',
      fieldDesc: 'SVF द्वारा दानापुर, पटना स्थित एक आंगनवाड़ी केंद्र के बच्चों को शैक्षणिक सामग्री और स्कूल किट वितरित किए गए, जिससे नन्हे विद्यार्थियों को आत्मविश्वास और उत्साह के साथ पढ़ाई करने की प्रेरणा मिली।',
      fieldBtn: 'पूरी कहानी और गैलरी देखें'
    }
  }[lang];

  return (
    <div>
      {/* Continuous Welfare Mission Ticker */}
      <div className="welfare-ticker">
        <div className="welfare-ticker-track">
          {content.ticker.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
          {content.ticker.slice(0, 2).map((item, i) => (
            <span key={`dup-${i}`}>{item}</span>
          ))}
        </div>
      </div>

      {/* Emotional Welfare Hero Banner */}
      <section className="welfare-hero">
        <div className="welfare-hero-bg" />
        <div className="container">
          <div className="welfare-hero-content">
            <span className="hero-tag">{content.heroTag}</span>
            <h1 className="hero-heading">
              {content.heroTitle1}
              <span>{content.heroTitleHighlight}</span>
              {content.heroTitle2}
            </h1>
            <p className="hero-lead">{content.heroLead}</p>
            <div className="hero-cta-group">
              <Link to="/donate" className="btn btn-donate" style={{ fontSize: '1.05rem', padding: '0.95rem 2.1rem' }}>
                {content.donateBtn}
              </Link>
              <Link
                to="/get-involved"
                className="btn"
                style={{ background: '#ffffff', color: '#0a2540', fontSize: '1.05rem', padding: '0.95rem 2rem' }}
              >
                {content.volunteerBtn}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Legal & Compliance Credentials Bar */}
      <section className="credentials-section">
        <div className="container">
          <div className="credentials-grid">
            {content.credentials.map((cred, idx) => (
              <div key={idx} className={`credential-item reveal delay-${(idx % 3) + 1}`}>
                <h3 className="credential-title">{cred.title}</h3>
                <p className="credential-subtitle">{cred.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsor a Welfare Cause */}
      <section className="section">
        <div className="container">
          <h2 className="section-title reveal">{content.causeTitle}</h2>
          <p className="section-subtitle reveal">{content.causeSubtitle}</p>

          <div className="grid-3">
            {content.campaigns.map((camp, idx) => (
              <div className={`cause-card reveal delay-${idx + 1}`} key={idx}>
                <div className="cause-banner">
                  <span className="cause-amount-pill">{camp.amount}</span>
                  <h3 style={{ fontSize: '1.25rem', lineHeight: 1.3 }}>{camp.title}</h3>
                </div>
                <div className="cause-body">
                  <div>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0284c7', textTransform: 'uppercase' }}>
                      {camp.tag}
                    </span>
                    <p style={{ color: '#475569', fontSize: '0.95rem', marginTop: '0.5rem' }}>
                      {camp.desc}
                    </p>
                  </div>

                  <div style={{ marginTop: '1.25rem' }}>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: camp.progress }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#64748b', marginBottom: '1.1rem' }}>
                      <span>{camp.goalText}</span>
                      <strong>{camp.progress}</strong>
                    </div>
                    <Link to="/donate" className="btn btn-donate" style={{ width: '100%' }}>
                      {content.donateCauseBtn}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Split Vision & Mission Reveal */}
      <section className="section section-alt">
        <div className="container">
          <div className="grid-2">
            <div className="card reveal-left" style={{ borderLeft: '5px solid #0284c7' }}>
              <span style={{ color: '#0284c7', fontWeight: 700, fontSize: '0.82rem', textTransform: 'uppercase' }}>
                {content.visionTag}
              </span>
              <h2 style={{ color: '#0a2540', margin: '0.4rem 0 0.85rem' }}>{content.visionTitle}</h2>
              <p style={{ color: '#475569', fontSize: '1.05rem' }}>{content.visionText}</p>
            </div>

            <div className="card reveal-right" style={{ borderLeft: '5px solid #f59e0b' }}>
              <span style={{ color: '#d97706', fontWeight: 700, fontSize: '0.82rem', textTransform: 'uppercase' }}>
                {content.missionTag}
              </span>
              <h2 style={{ color: '#0a2540', margin: '0.4rem 0 0.85rem' }}>{content.missionTitle}</h2>
              <p style={{ color: '#475569', fontSize: '1.05rem' }}>{content.missionText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Six Key Focus Areas */}
      <section className="section">
        <div className="container">
          <h2 className="section-title reveal">{content.focusTitle}</h2>
          <p className="section-subtitle reveal">{content.focusSubtitle}</p>
          <div className="grid-3">
            {content.focusAreas.map((item, idx) => (
              <div className={`card reveal delay-${(idx % 3) + 1}`} key={idx}>
                <h3 style={{ color: '#0a2540', marginBottom: '0.5rem' }}>{item.title}</h3>
                <p style={{ color: '#475569', fontSize: '0.95rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }} className="reveal">
            <Link to="/focus-areas" className="btn btn-outline">
              {content.exploreBtn}
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Field Story: Danapur Anganwadi */}
      <section className="section section-alt">
        <div className="container">
          <div className="card reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: '2.25rem', alignItems: 'center' }}>
            <div style={{ flex: '1 1 340px', background: 'linear-gradient(135deg, #dbeafe, #eff6ff)', height: '260px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0a2540', fontWeight: 700, border: '1px dashed #93c5fd' }}>
              {ActivityPhoto1 ? (
                <img src={ActivityPhoto1} alt="Danapur Anganwadi Drive" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }} />
              ) : (
                <span style={{ color: '#93c5fd' }}>Photo Unavailable</span>
              )}
            </div>
            <div style={{ flex: '1 1 420px' }}>
              <span style={{ background: '#dcfce7', color: '#166534', padding: '0.3rem 0.75rem', borderRadius: '99px', fontWeight: 700, fontSize: '0.8rem' }}>
                {content.fieldBadge}
              </span>
              <h2 style={{ color: '#0a2540', margin: '0.75rem 0 1rem' }}>{content.fieldTitle}</h2>
              <p style={{ color: '#475569', marginBottom: '1.5rem' }}>{content.fieldDesc}</p>
              <Link to="/projects" className="btn btn-primary">
                {content.fieldBtn}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}