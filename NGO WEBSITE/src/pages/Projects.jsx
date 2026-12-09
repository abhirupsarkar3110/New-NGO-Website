import React, { useState, useEffect, useRef } from 'react';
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

function AnimatedCounter({ target, isVisible, duration = 2400 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let frameId;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target, isVisible, duration]);

  return <>{count}</>;
}

function AnimatedDateDisplay({ isVisible }) {
  const [dayText, setDayText] = useState('01 Sep');

  useEffect(() => {
    if (!isVisible) return;

    const previewDays = ['07 Sep', '15 Sep', '23 Sep', '29 Sep'];
    let stepIndex = 0;

    const interval = setInterval(() => {
      setDayText(previewDays[stepIndex]);
      stepIndex += 1;
      if (stepIndex >= previewDays.length) {
        clearInterval(interval);
      }
    }, 420);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <span className="svf-date-stack">
      <span className={`svf-date-line ${isVisible ? 'is-visible' : ''}`}>{dayText}</span>
      <span className={`svf-date-line svf-date-year ${isVisible ? 'is-visible' : ''}`}>2026</span>
    </span>
  );
}

export default function Projects() {
  const { lang } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef(null);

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
      stats: {
        childrenTarget: 30,
        childrenLabel: 'children reached',
        centreTarget: 1,
        centreLabel: 'Anganwadi centre',
        dateLabel: 'programme date',
        sdgCode: 'SDG 4',
        sdgLabel: 'Quality Education'
      },
      galleryTitle: 'Activity Photo Gallery',
      gallerySubtitle: 'Browse through 11 snapshots from our field initiatives and community drives.',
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
      stats: {
        childrenTarget: 30,
        childrenLabel: 'बच्चों तक पहुंच',
        centreTarget: 1,
        centreLabel: 'आंगनवाड़ी केंद्र',
        dateLabel: 'कार्यक्रम तिथि',
        sdgCode: 'SDG 4',
        sdgLabel: 'गुणवत्तापूर्ण शिक्षा'
      },
      galleryTitle: 'गतिविधि फोटो गैलरी',
      gallerySubtitle: 'हमारे जमीनी अभियानों और सामुदायिक पहलों की 11 झलकियां देखें।',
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

  // Trigger counter & date animations when stats grid enters viewport
  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setStatsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStatsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Continuous auto-advance every 3.5s (resets cleanly after manual clicks)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 3500);
    return () => clearInterval(timer);
  }, [currentSlide, totalSlides]);

  // Keyboard arrow navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') setCurrentSlide((prev) => (prev + 1) % totalSlides);
      if (e.key === 'ArrowLeft') setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalSlides]);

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
            <span
              style={{
                background: '#dcfce7',
                color: '#166534',
                padding: '0.35rem 0.85rem',
                borderRadius: '99px',
                fontSize: '0.82rem',
                fontWeight: 700
              }}
            >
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

          {/* Animated Impact & Programme Metrics Strip */}
          <div ref={statsRef} className="svf-stats-strip">
            <div className="svf-stat-card">
              <div className="svf-stat-value svf-stat-accent">
                <AnimatedCounter target={t.stats.childrenTarget} isVisible={statsVisible} duration={1100} />
              </div>
              <div className="svf-stat-label">{t.stats.childrenLabel}</div>
            </div>

            <div className="svf-stat-card">
              <div className="svf-stat-value svf-stat-accent">
                <AnimatedCounter target={t.stats.centreTarget} isVisible={statsVisible} duration={700} />
              </div>
              <div className="svf-stat-label">{t.stats.centreLabel}</div>
            </div>

            <div className="svf-stat-card">
              <div className="svf-stat-value svf-stat-navy">
                <AnimatedDateDisplay isVisible={statsVisible} />
              </div>
              <div className="svf-stat-label">{t.stats.dateLabel}</div>
            </div>

            <div className="svf-stat-card">
              <div className={`svf-stat-value svf-stat-navy svf-sdg-pop ${statsVisible ? 'is-visible' : ''}`}>
                {t.stats.sdgCode}
              </div>
              <div className="svf-stat-label">{t.stats.sdgLabel}</div>
            </div>
          </div>

          {/* 11-Image Automatic Slideshow */}
          <h2 className="section-title reveal" style={{ marginTop: '4.5rem' }}>{t.galleryTitle}</h2>
          <p className="section-subtitle reveal">{t.gallerySubtitle}</p>

          <div className="svf-carousel reveal">
            {/* Top Auto-Advance Progress Bar */}
            <div key={currentSlide} className="svf-carousel-progress" />

            {/* Slide Counter Pill */}
            <span className="svf-carousel-counter">
              {currentSlide + 1} / {totalSlides}
            </span>

            {/* Horizontal Sliding Track */}
            <div
              className="svf-carousel-track"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {t.slides.map((slide, idx) => (
                <div
                  key={idx}
                  className={`svf-carousel-slide ${idx === currentSlide ? 'is-active' : ''}`}
                >
                  <img
                    src={galleryImages[idx]}
                    alt={slide.caption}
                    className="svf-carousel-img"
                  />
                  <div className="svf-carousel-overlay">
                    <span className="svf-carousel-tag">{slide.tag}</span>
                    <p className="svf-carousel-caption">{slide.caption}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Left & Right Arrows */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous Photo"
              className="svf-carousel-arrow prev"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next Photo"
              className="svf-carousel-arrow next"
            >
              ›
            </button>

            {/* Bottom Dot Indicators */}
            <div className="svf-carousel-dots">
              {t.slides.map((slide, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={slide.caption}
                  className={`svf-carousel-dot ${idx === currentSlide ? 'active' : ''}`}
                />
              ))}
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