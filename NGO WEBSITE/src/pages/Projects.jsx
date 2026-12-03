import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/languageContext';
import ActivityPhoto1 from '../assets/Activity-Image1.jpeg';
import ActivityPhoto2 from '../assets/Activity-Image2.jpeg';
import ActivityPhoto3 from '../assets/Activity-Image3.jpeg';
import ActivityPhoto4 from '../assets/Activity-Image4.jpeg';
import ActivityPhoto5 from '../assets/Activity-Image5.jpeg';
import ActivityPhoto6 from '../assets/Activity-Image6.jpeg';
import ActivityPhoto7 from '../assets/Activity-Image7.jpeg';
import ActivityPhoto8 from '../assets/Activity-Image8.jpeg';
import ActivityPhoto9 from '../assets/Activity-Image9.jpeg';
import ActivityPhoto10 from '../assets/Activity-Image10.jpeg';
import ActivityPhoto11 from '../assets/Activity-Image11.jpeg';

const galleryImages = [
  ActivityPhoto1,
  ActivityPhoto2,
  ActivityPhoto3,
  ActivityPhoto4,
  ActivityPhoto5,
  ActivityPhoto6,
  ActivityPhoto7,
  ActivityPhoto8,
  ActivityPhoto9,
  ActivityPhoto10,
  ActivityPhoto11
];

export default function Projects() {
  const { lang } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const t = {
    en: {
      heroTag: 'Action on the Ground',
      heroTitle1: 'Projects & ',
      heroTitleHighlight: 'Field Activities',
      heroLead: 'Documenting our grassroots work, community outreach, and impact milestones across India.',
      badge: 'COMPLETED INITIATIVE • EDUCATION & CHILD WELFARE',
      projectTitle: 'Educational Support Initiative at Anganwadi Centre, Danapur (Patna)',
      projectDesc:
        'Sampooran-Vikash Foundation organized an educational support drive for young children enrolled at an Anganwadi Centre in Danapur, Patna. Essential learning materials, notebooks, and school kits were distributed directly to the children to strengthen early learning access and support underprivileged families.',
      meta: [
        ['Location:', 'Danapur, Patna, Bihar'],
        ['Focus Area:', 'Education & Child Welfare'],
        ['Status:', 'Completed']
      ],
      galleryTitle: 'Activity Photo Gallery',
      gallerySubtitle: 'Browse through 11 snapshots from our field initiatives and community drives.',
      photoLabel: 'Activity Photo',
      slides: [
        { tag: 'Education', caption: 'School Kit Distribution — Anganwadi Centre, Danapur (Photo 1)' },
        { tag: 'Child Welfare', caption: 'Children Receiving Learning Materials — Danapur, Patna (Photo 2)' },
        { tag: 'Education', caption: 'Interactive Early Learning Session at Anganwadi Centre (Photo 3)' },
        { tag: 'Community Outreach', caption: 'SVF Team Engaging with Local Parents & Teachers (Photo 4)' },
        { tag: 'Child Welfare', caption: 'Notebooks & Stationery Distribution Drive — Patna (Photo 5)' },
        { tag: 'Education', caption: 'Joyful Classroom Participation — Danapur Drive (Photo 6)' },
        { tag: 'Social Welfare', caption: 'Grassroots Community Support & Awareness (Photo 7)' },
        { tag: 'Child Welfare', caption: 'Supporting Foundational Literacy for Young Learners (Photo 8)' },
        { tag: 'Education', caption: 'Group Moment with Anganwadi Children & Volunteers (Photo 9)' },
        { tag: 'Community Development', caption: 'Strengthening Local Educational Access in Bihar (Photo 10)' },
        { tag: 'SVF Impact', caption: 'Sampooran-Vikash Foundation Field Team in Action (Photo 11)' }
      ],
      sponsorBtn: '♥ Sponsor Our Next School Kit Drive'
    },
    hi: {
      heroTag: 'जमीनी स्तर पर कार्य',
      heroTitle1: 'परियोजनाएं एवं ',
      heroTitleHighlight: 'जमीनी गतिविधियां',
      heroLead: 'पूरे भारत में हमारे जमीनी कार्यों, सामुदायिक संपर्क और प्रभाव उपलब्धियों का विवरण।',
      badge: 'संपन्न पहल • शिक्षा एवं बाल कल्याण',
      projectTitle: 'आंगनवाड़ी केंद्र, दानापुर (पटना) में शैक्षणिक सहायता पहल',
      projectDesc:
        'संपूर्ण-विकास फाउंडेशन द्वारा दानापुर, पटना स्थित एक आंगनवाड़ी केंद्र में नामांकित छोटे बच्चों के लिए शैक्षणिक सहायता अभियान आयोजित किया गया। प्रारंभिक शिक्षा को सुदृढ़ करने और वंचित परिवारों की सहायता के लिए बच्चों को आवश्यक शिक्षण सामग्री, कॉपियां और स्कूल किट सीधे वितरित किए गए।',
      meta: [
        ['स्थान:', 'दानापुर, पटना, बिहार'],
        ['कार्यक्षेत्र:', 'शिक्षा एवं बाल कल्याण'],
        ['स्थिति:', 'संपन्न']
      ],
      galleryTitle: 'गतिविधि फोटो गैलरी',
      gallerySubtitle: 'हमारे जमीनी अभियानों और सामुदायिक पहलों की 11 झलकियां देखें।',
      photoLabel: 'गतिविधि फोटो',
      slides: [
        { tag: 'शिक्षा', caption: 'स्कूल किट वितरण — आंगनवाड़ी केंद्र, दानापुर (फोटो 1)' },
        { tag: 'बाल कल्याण', caption: 'शिक्षण सामग्री प्राप्त करते बच्चे — दानापुर, पटना (फोटो 2)' },
        { tag: 'शिक्षा', caption: 'आंगनवाड़ी केंद्र में संवादात्मक प्रारंभिक शिक्षण सत्र (फोटो 3)' },
        { tag: 'सामुदायिक संपर्क', caption: 'स्थानीय अभिभावकों और शिक्षकों के साथ SVF टीम (फोटो 4)' },
        { tag: 'बाल कल्याण', caption: 'कॉपियां एवं स्टेशनरी वितरण अभियान — पटना (फोटो 5)' },
        { tag: 'शिक्षा', caption: 'कक्षा में उत्साहपूर्ण सहभागिता — दानापुर अभियान (फोटो 6)' },
        { tag: 'समाज कल्याण', caption: 'जमीनी सामुदायिक सहयोग एवं जागरूकता (फोटो 7)' },
        { tag: 'बाल कल्याण', caption: 'नन्हे विद्यार्थियों की प्रारंभिक शिक्षा को संबल (फोटो 8)' },
        { tag: 'शिक्षा', caption: 'आंगनवाड़ी बच्चों और स्वयंसेवकों के साथ सामूहिक क्षण (फोटो 9)' },
        { tag: 'सामुदायिक विकास', caption: 'बिहार में स्थानीय शैक्षणिक पहुंच को सुदृढ़ करना (फोटो 10)' },
        { tag: 'SVF प्रभाव', caption: 'संपूर्ण-विकास फाउंडेशन की क्षेत्रीय टीम कार्यरत (फोटो 11)' }
      ],
      sponsorBtn: '♥ हमारे अगले स्कूल किट अभियान को प्रायोजित करें'
    }
  }[lang];

  const totalSlides = t.slides.length;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  // Auto-advance every 4 seconds unless paused
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, totalSlides]);

  // Keyboard arrow navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const activeItem = t.slides[currentSlide];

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

      {/* Flagship Project */}
      <section className="section">
        <div className="container">
          <div className="card reveal" style={{ borderLeft: '5px solid #0284c7' }}>
            <span style={{ background: '#dcfce7', color: '#166534', padding: '0.35rem 0.85rem', borderRadius: '99px', fontSize: '0.82rem', fontWeight: 700 }}>
              {t.badge}
            </span>
            <h2 style={{ color: 'var(--primary-blue)', margin: '1rem 0 0.75rem' }}>
              {t.projectTitle}
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>{t.projectDesc}</p>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', fontSize: '0.95rem', color: 'var(--text-dark)' }}>
              {t.meta.map(([label, val], idx) => (
                <span key={idx}><strong>{label}</strong> {val}</span>
              ))}
            </div>
          </div>

          {/* 11-Image Interactive Slideshow */}
          <h2 className="section-title reveal" style={{ marginTop: '4.5rem' }}>{t.galleryTitle}</h2>
          <p className="section-subtitle reveal">{t.gallerySubtitle}</p>

          <div
            className="card reveal"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            style={{ padding: '1.25rem', maxWidth: '940px', margin: '0 auto' }}
          >
            {/* Main Stage */}
            <div
              style={{
                position: 'relative',
                height: '430px',
                borderRadius: '12px',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #0a2540 0%, #0284c7 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff'
              }}
            >
              {/* Slide Counter Pill */}
              <span
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: 'rgba(10, 37, 64, 0.78)',
                  color: '#ffffff',
                  padding: '0.35rem 0.85rem',
                  borderRadius: '99px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  zIndex: 2
                }}
              >
                {currentSlide + 1} / {totalSlides}
              </span>

              {/* Replace this placeholder block with <img src={activeItem.image} alt={activeItem.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> */}
              <img
                src={galleryImages[currentSlide]}
                alt={activeItem.caption}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  backgroundColor: '#0a2540'
                }}
              />

              {/* Left Arrow */}
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous Photo"
                style={navBtnStyle('left')}
              >
                ‹
              </button>

              {/* Right Arrow */}
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next Photo"
                style={navBtnStyle('right')}
              >
                ›
              </button>

              {/* Bottom Caption Overlay */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(to top, rgba(10, 37, 64, 0.94), rgba(10, 37, 64, 0.45), transparent)',
                  padding: '2.25rem 1.5rem 1.15rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: '0.75rem'
                }}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      background: '#f59e0b',
                      color: '#0a2540',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      padding: '0.2rem 0.65rem',
                      borderRadius: '99px',
                      textTransform: 'uppercase',
                      marginBottom: '0.35rem'
                    }}
                  >
                    {activeItem.tag}
                  </span>
                  <p style={{ fontWeight: 700, fontSize: '1.05rem', color: '#ffffff', margin: 0 }}>
                    {activeItem.caption}
                  </p>
                </div>
              </div>
            </div>

            {/* 11-Thumbnail Selector Strip */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(11, minmax(56px, 1fr))',
                gap: '0.5rem',
                marginTop: '1rem',
                overflowX: 'auto',
                paddingBottom: '0.25rem'
              }}
            >
              {t.slides.map((slide, idx) => {
                const isActive = idx === currentSlide;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    title={slide.caption}
                    style={{
                      height: '52px',
                      borderRadius: '8px',
                      border: isActive ? '2.5px solid #f97316' : '1px solid #cbd5e1',
                      background: isActive ? '#0a2540' : '#eff6ff',
                      color: isActive ? '#ffffff' : '#0a2540',
                      fontWeight: 800,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      transform: isActive ? 'translateY(-2px)' : 'none',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="reveal" style={{ textAlign: 'center', marginTop: '3.25rem' }}>
            <Link to="/donate" className="btn btn-donate">
              {t.sponsorBtn}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function navBtnStyle(side) {
  return {
    position: 'absolute',
    top: '50%',
    [side]: '1rem',
    transform: 'translateY(-50%)',
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    border: 'none',
    background: 'rgba(255, 255, 255, 0.9)',
    color: '#0a2540',
    fontSize: '1.65rem',
    fontWeight: 800,
    lineHeight: 1,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)',
    zIndex: 2
  };
}