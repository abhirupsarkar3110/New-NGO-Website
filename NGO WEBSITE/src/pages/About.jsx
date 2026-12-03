import React from 'react';
import { useLanguage } from '../context/languageContext';
import FounderPhoto from '../assets/Founder.jpeg';
import  DirectorPhoto from '../assets/Director.jpeg';

export default function About() {
  const { lang } = useLanguage();

  const t = {
    en: {
      heroTag: 'Our Identity & Leadership',
      heroTitle1: 'About ',
      heroTitleHighlight: 'Sampooran-Vikash Foundation',
      heroLead: 'Committed to promoting inclusive and sustainable development across India through compassion, transparency, and community participation.',
      whoTitle: 'Who We Are',
      whoP1: 'Sampooran-Vikash Foundation (SVF) is a Section 8 non-profit organization committed to promoting inclusive and sustainable development through education, healthcare, women empowerment, skill development, environmental protection, and social welfare.',
      whoP2: 'Working closely with underserved and vulnerable communities, SVF bridges critical resource gaps and empowers families to become healthy, educated, and self-reliant.',
      profileTitle: 'Organization Profile',
      profileItems: [
        ['Organization Name:', 'Sampooran-Vikash Foundation (SVF)'],
        ['Legal Status:', 'Section 8 Company (Non-Profit)'],
        ['Date of Registration:', '29 August 2025'],
        ['Registered Office:', 'Dhanbad, Jharkhand'],
        ['Present Workbase:', 'Patna, Bihar'],
        ['Area of Operation:', 'Pan-India'],
        ['Official Email:', 'sampooranfoundation@gmail.com']
      ],
      boardTitle: 'Board of Directors & Leadership',
      boardSubtitle: 'Guided by dedicated leadership combining social compassion with strategic execution.',
      photoLabel: 'Photo',
      founderName: 'Dr. Kanchan Rani',
      founderRole: 'Founder & Chairperson',
      founderMsg: [
        '“I believe that every individual deserves an opportunity to live with dignity, equality, and respect. The vision behind establishing Sampooran-Vikash Foundation (SVF) is to create meaningful social change through education, healthcare, women empowerment, skill development, environmental protection, and community participation.”',
        '“Our journey is driven by the belief that even small efforts, when made with dedication and compassion, can bring significant changes to society. At SVF, we are committed to working with communities, especially the underprivileged and vulnerable sections, to build a better, healthier, and self-reliant society.”',
        '“I invite everyone to join hands with us in this mission of service, cooperation, and dedication.”'
      ],
      directorName: 'Mr. Sujit Kumar',
      directorRole: 'Director',
      directorMsg: [
        '“At Sampooran-Vikash Foundation, we believe that sustainable development begins with collective efforts, strong leadership, and a commitment to serving society.”',
        '“With nearly 20 years of experience in the corporate sector, I believe that effective management, teamwork, and strategic planning can bring meaningful positive changes to communities. Through SVF, we aim to contribute towards building an inclusive society by supporting education, healthcare, women empowerment, skill development, and social welfare.”',
        '“I sincerely invite individuals, organizations, and well-wishers to join us in this journey of creating a better and more sustainable future.”'
      ]
    },
    hi: {
      heroTag: 'हमारी पहचान एवं नेतृत्व',
      heroTitle1: 'परिचय: ',
      heroTitleHighlight: 'संपूर्ण-विकास फाउंडेशन',
      heroLead: 'करुणा, पारदर्शिता और सामुदायिक भागीदारी के माध्यम से पूरे भारत में समावेशी और सतत विकास को बढ़ावा देने के लिए प्रतिबद्ध।',
      whoTitle: 'हम कौन हैं',
      whoP1: 'संपूर्ण-विकास फाउंडेशन (SVF) एक धारा 8 गैर-लाभकारी संस्था है, जो शिक्षा, स्वास्थ्य सेवा, महिला सशक्तिकरण, कौशल विकास, पर्यावरण संरक्षण और समाज कल्याण के माध्यम से समावेशी और सतत विकास को बढ़ावा देने के लिए प्रतिबद्ध है।',
      whoP2: 'वंचित और कमजोर समुदायों के साथ मिलकर काम करते हुए, SVF संसाधनों की कमी को दूर करता है और परिवारों को स्वस्थ, शिक्षित और आत्मनिर्भर बनने के लिए सशक्त बनाता है।',
      profileTitle: 'संस्था का विवरण',
      profileItems: [
        ['संस्था का नाम:', 'संपूर्ण-विकास फाउंडेशन (SVF)'],
        ['वैधानिक स्थिति:', 'धारा 8 कंपनी (गैर-लाभकारी संस्था)'],
        ['पंजीकरण तिथि:', '29 अगस्त 2025'],
        ['पंजीकृत कार्यालय:', 'धनबाद, झारखंड'],
        ['वर्तमान कार्यस्थल:', 'पटना, बिहार'],
        ['कार्यक्षेत्र:', 'अखिल भारतीय (Pan-India)'],
        ['आधिकारिक ईमेल:', 'sampooranfoundation@gmail.com']
      ],
      boardTitle: 'निदेशक मंडल एवं नेतृत्व',
      boardSubtitle: 'सामाजिक करुणा और रणनीतिक कार्यकुशलता के संगम से प्रेरित नेतृत्व।',
      photoLabel: 'फोटो',
      founderName: 'डॉ. कंचन रानी',
      founderRole: 'संस्थापक एवं अध्यक्ष',
      founderMsg: [
        '“मेरा मानना है कि प्रत्येक व्यक्ति को गरिमा, समानता और सम्मान के साथ जीने का अधिकार है। संपूर्ण-विकास फाउंडेशन (SVF) की स्थापना के पीछे की दृष्टि शिक्षा, स्वास्थ्य सेवा, महिला सशक्तिकरण, कौशल विकास, पर्यावरण संरक्षण और सामुदायिक भागीदारी के माध्यम से समाज में सार्थक बदलाव लाना है।”',
        '“हमारी यात्रा इस विश्वास से प्रेरित है कि समर्पण और करुणा के साथ किए गए छोटे-छोटे प्रयास भी समाज में बड़ा परिवर्तन ला सकते हैं। SVF में हम विशेष रूप से वंचित और कमजोर वर्गों के साथ मिलकर एक बेहतर, स्वस्थ और आत्मनिर्भर समाज के निर्माण के लिए प्रतिबद्ध हैं।”',
        '“मैं सेवा, सहयोग और समर्पण के इस मिशन में सभी को हमारे साथ जुड़ने के लिए आमंत्रित करती हूं।”'
      ],
      directorName: 'श्री सुजीत कुमार',
      directorRole: 'निदेशक',
      directorMsg: [
        '“संपूर्ण-विकास फाउंडेशन में हमारा मानना है कि सतत विकास की शुरुआत सामूहिक प्रयासों, मजबूत नेतृत्व और समाज सेवा के प्रति समर्पण से होती है।”',
        '“कॉर्पोरेट क्षेत्र में लगभग 20 वर्षों के अनुभव के साथ, मेरा विश्वास है कि प्रभावी प्रबंधन, टीम वर्क और रणनीतिक योजना समुदायों में सकारात्मक बदलाव ला सकती है। SVF के माध्यम से हम शिक्षा, स्वास्थ्य, महिला सशक्तिकरण, कौशल विकास और समाज कल्याण का समर्थन कर एक समावेशी समाज बनाने का लक्ष्य रखते हैं।”',
        '“मैं एक बेहतर और सतत भविष्य के निर्माण की इस यात्रा में सभी व्यक्तियों, संस्थाओं और शुभचिंतकों को हार्दिक रूप से आमंत्रित करता हूं।”'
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

      {/* Institutional Credentials */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div className="reveal-left">
              <h2 style={{ color: 'var(--primary-blue)', marginBottom: '1rem' }}>{t.whoTitle}</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>{t.whoP1}</p>
              <p style={{ color: 'var(--text-muted)' }}>{t.whoP2}</p>
            </div>

            <div className="card reveal-right" style={{ background: 'var(--light-blue-bg)', borderTop: '4px solid #0284c7' }}>
              <h3 style={{ color: 'var(--primary-blue)', marginBottom: '1rem' }}>{t.profileTitle}</h3>
              <ul style={{ listStyle: 'none', lineHeight: 2 }}>
                {t.profileItems.map(([label, val], idx) => (
                  <li key={idx}><strong>{label}</strong> {val}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Messages */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title reveal">{t.boardTitle}</h2>
          <p className="section-subtitle reveal">{t.boardSubtitle}</p>

          <div className="grid-2">
            {/* Founder */}
            <div className="card reveal-left">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.25rem' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--primary-blue)', flexShrink: 0 }}>
                  {FounderPhoto ? (
                    <img src={FounderPhoto} alt="Founder" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                  ) : (
                    <span>{t.photoLabel}</span>
                  )}
                </div>
                <div>
                  <h3 style={{ color: 'var(--primary-blue)', fontSize: '1.3rem' }}>{t.founderName}</h3>
                  <span style={{ color: 'var(--secondary-blue)', fontWeight: 600 }}>{t.founderRole}</span>
                </div>
              </div>
              <blockquote style={{ color: 'var(--text-muted)', fontSize: '0.96rem', borderLeft: '3px solid var(--primary-blue)', paddingLeft: '1rem' }}>
                {t.founderMsg.map((p, i) => (
                  <p key={i} style={{ marginBottom: i < t.founderMsg.length - 1 ? '0.75rem' : 0 }}>{p}</p>
                ))}
              </blockquote>
            </div>

            {/* Director */}
            <div className="card reveal-right">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.25rem' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--primary-blue)', flexShrink: 0 }}>
                  {DirectorPhoto ? (
                    <img src={DirectorPhoto} alt="Director" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                  ) : (
                    <span>{t.photoLabel}</span>
                  )}
                </div>
                <div>
                  <h3 style={{ color: 'var(--primary-blue)', fontSize: '1.3rem' }}>{t.directorName}</h3>
                  <span style={{ color: 'var(--secondary-blue)', fontWeight: 600 }}>{t.directorRole}</span>
                </div>
              </div>
              <blockquote style={{ color: 'var(--text-muted)', fontSize: '0.96rem', borderLeft: '3px solid var(--accent-amber)', paddingLeft: '1rem' }}>
                {t.directorMsg.map((p, i) => (
                  <p key={i} style={{ marginBottom: i < t.directorMsg.length - 1 ? '0.75rem' : 0 }}>{p}</p>
                ))}
              </blockquote>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}