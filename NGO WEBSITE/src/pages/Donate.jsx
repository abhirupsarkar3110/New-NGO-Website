import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/languageContext';

export default function Donate() {
  const [frequency, setFrequency] = useState('once');
  const [amount, setAmount] = useState('1000');
  const [donorName, setDonorName] = useState('');
  const [slideIndex, setSlideIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const { lang } = useLanguage();

  const t = {
    en: {
      heroTag: 'Transform Lives Today',
      heroTitle1: 'Your Kindness Powers ',
      heroTitleHighlight: 'Real Grassroots Change',
      heroLead: 'Support Sampooran-Vikash Foundation (Section 8 Non-Profit) in delivering education, healthcare, and sustainable livelihoods across India.',
      slides: [
        {
          badge: 'Education & Child Welfare',
          title: 'Put a School Kit in a Child’s Hands',
          text: 'At our Danapur Anganwadi outreach in Patna, notebooks and school kits sparked immediate enthusiasm among young learners.'
        },
        {
          badge: 'Healthcare & Nutrition',
          title: 'Healthy Families Build Strong Communities',
          text: 'Your support helps us organize preventive health awareness and nutritional support for underserved households.'
        },
        {
          badge: 'Women & Skill Empowerment',
          title: 'Empowering Women Toward Self-Reliance',
          text: 'Together, we equip women and youth with practical vocational skills and dignity of livelihood.'
        }
      ],
      upiTitle: 'Direct UPI & Bank Transfer',
      qrPlaceholder: '[Official SVF UPI QR Code]',
      upiLabel: 'UPI ID:',
      upiStatus: 'To be updated by SVF',
      accNameLabel: 'Account Name:',
      accName: 'Sampooran-Vikash Foundation',
      statusLabel: 'Status:',
      statusVal: 'Section 8 Non-Profit Organization',
      receiptLabel: 'Receipt Support:',
      boxTitle: 'Choose Your Contribution',
      boxSubtitle: '100% of your contribution supports SVF’s grassroots social welfare drives.',
      giveOnce: 'Give Once',
      giveMonthly: 'Monthly Support',
      tiers: [
        { value: '500', label: '₹500', note: '1 School Kit' },
        { value: '1000', label: '₹1,000', note: '2 Children Supported' },
        { value: '2500', label: '₹2,500', note: 'Nutrition & Health Pack' },
        { value: '5000', label: '₹5,000', note: 'Skill Workshop Sponsor' }
      ],
      thankYouTitle: 'Thank you',
      thankYouMsg1: 'Your contribution pledge of',
      thankYouMsg2: 'has been noted. Please complete the payment via the official UPI QR or bank details on the left and share your transaction ID at',
      thankYouMsg3: 'for your acknowledgement receipt.',
      phAmount: 'Custom Amount in INR (₹)',
      phName: 'Donor Full Name',
      phEmail: 'Email Address (for receipt)',
      phPhone: 'Phone / WhatsApp Number',
      submitBtn: (freq, amt) => `♥ Complete ${freq === 'monthly' ? 'Monthly ' : ''}Donation of ₹${amt}`
    },
    hi: {
      heroTag: 'आज ही जीवन में बदलाव लाएं',
      heroTitle1: 'आपकी उदारता लाती है ',
      heroTitleHighlight: 'वास्तविक जमीनी परिवर्तन',
      heroLead: 'पूरे भारत में शिक्षा, स्वास्थ्य सेवा और सतत आजीविका पहुंचाने में संपूर्ण-विकास फाउंडेशन (धारा 8 गैर-लाभकारी संस्था) का सहयोग करें।',
      slides: [
        {
          badge: 'शिक्षा एवं बाल कल्याण',
          title: 'एक बच्चे के हाथों में स्कूल किट दें',
          text: 'पटना के दानापुर आंगनवाड़ी अभियान में कॉपियां और स्कूल किट पाकर नन्हे विद्यार्थियों में पढ़ाई के प्रति नया उत्साह जागा।'
        },
        {
          badge: 'स्वास्थ्य एवं पोषण',
          title: 'स्वस्थ परिवार से ही बनता है सशक्त समाज',
          text: 'आपका सहयोग हमें वंचित परिवारों के लिए निवारक स्वास्थ्य जागरूकता और पोषण सहायता आयोजित करने में मदद करता है।'
        },
        {
          badge: 'महिला एवं कौशल सशक्तिकरण',
          title: 'महिलाओं को आत्मनिर्भरता की ओर सशक्त बनाना',
          text: 'हम मिलकर महिलाओं और युवाओं को व्यावहारिक व्यावसायिक कौशल और सम्मानजनक आजीविका प्रदान करते हैं।'
        }
      ],
      upiTitle: 'सीधा UPI एवं बैंक ट्रांसफर',
      qrPlaceholder: '[आधिकारिक SVF UPI QR कोड]',
      upiLabel: 'UPI आईडी:',
      upiStatus: 'SVF द्वारा शीघ्र अपडेट किया जाएगा',
      accNameLabel: 'खाता नाम:',
      accName: 'Sampooran-Vikash Foundation',
      statusLabel: 'स्थिति:',
      statusVal: 'धारा 8 गैर-लाभकारी संस्था',
      receiptLabel: 'रसीद सहायता:',
      boxTitle: 'अपना योगदान चुनें',
      boxSubtitle: 'आपका 100% योगदान SVF के जमीनी समाज कल्याण अभियानों में उपयोग किया जाता है।',
      giveOnce: 'एक बार दान करें',
      giveMonthly: 'मासिक सहयोग',
      tiers: [
        { value: '500', label: '₹500', note: '1 स्कूल किट' },
        { value: '1000', label: '₹1,000', note: '2 बच्चों की सहायता' },
        { value: '2500', label: '₹2,500', note: 'पोषण एवं स्वास्थ्य पैक' },
        { value: '5000', label: '₹5,000', note: 'कौशल कार्यशाला प्रायोजन' }
      ],
      thankYouTitle: 'धन्यवाद',
      thankYouMsg1: 'आपका',
      thankYouMsg2: 'का योगदान संकल्प दर्ज कर लिया गया है। कृपया बाईं ओर दिए गए आधिकारिक UPI QR या बैंक विवरण के माध्यम से भुगतान पूरा करें और पावती रसीद के लिए अपनी ट्रांजेक्शन आईडी',
      thankYouMsg3: 'पर साझा करें।',
      phAmount: 'कस्टम राशि (₹ INR में)',
      phName: 'दानदाता का पूरा नाम',
      phEmail: 'ईमेल पता (रसीद के लिए)',
      phPhone: 'फ़ोन / व्हाट्सएप नंबर',
      submitBtn: (freq, amt) => `♥ ₹${amt} का ${freq === 'monthly' ? 'मासिक ' : ''}दान पूरा करें`
    }
  }[lang];

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % t.slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [t.slides.length]);

  return (
    <div>
      {/* Top Banner */}
      <section className="welfare-hero" style={{ minHeight: '280px' }}>
        <div className="welfare-hero-bg" />
        <div className="container">
          <div className="welfare-hero-content" style={{ padding: '3.25rem 0' }}>
            <span className="hero-tag">{t.heroTag}</span>
            <h1 className="hero-heading" style={{ fontSize: '2.45rem' }}>
              {t.heroTitle1}<span>{t.heroTitleHighlight}</span>
            </h1>
            <p className="hero-lead" style={{ marginBottom: 0 }}>{t.heroLead}</p>
          </div>
        </div>
      </section>

      {/* Split Welfare Donation Portal */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            {/* Left Column: Auto-Rotating Welfare Impact Story + Official UPI/Bank */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div
                className="card reveal-left"
                style={{
                  background: 'linear-gradient(145deg, #0a2540 0%, #0f3d75 100%)',
                  color: '#ffffff',
                  minHeight: '290px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <span style={{ background: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24', padding: '0.3rem 0.8rem', borderRadius: '99px', fontSize: '0.78rem', fontWeight: 700 }}>
                    {t.slides[slideIndex].badge}
                  </span>
                  <h2 style={{ fontSize: '1.55rem', margin: '1rem 0 0.75rem', lineHeight: 1.3 }}>
                    {t.slides[slideIndex].title}
                  </h2>
                  <p style={{ color: '#cbd5e1', fontSize: '0.98rem', lineHeight: 1.7 }}>
                    {t.slides[slideIndex].text}
                  </p>
                </div>

                {/* Slide Dots */}
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
                  {t.slides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSlideIndex(i)}
                      aria-label={`Slide ${i + 1}`}
                      style={{
                        width: slideIndex === i ? '28px' : '10px',
                        height: '10px',
                        borderRadius: '99px',
                        border: 'none',
                        background: slideIndex === i ? '#f59e0b' : 'rgba(255,255,255,0.35)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Official UPI & Bank Card */}
              <div className="card reveal-left" style={{ background: '#eff6ff', borderColor: '#bfdbfe' }}>
                <h3 style={{ color: '#0a2540', marginBottom: '0.85rem' }}>{t.upiTitle}</h3>
                <div style={{ background: '#ffffff', border: '2px dashed #60a5fa', borderRadius: '10px', padding: '1.5rem', textAlign: 'center', marginBottom: '1rem' }}>
                  <div style={{ width: '150px', height: '150px', margin: '0 auto 0.75rem', background: '#f1f5f9', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.82rem', color: '#475569' }}>
                    {t.qrPlaceholder}
                  </div>
                  <p style={{ fontWeight: 700, color: '#0a2540', fontSize: '0.92rem' }}>
                    {t.upiLabel} <span style={{ color: '#0284c7' }}>{t.upiStatus}</span>
                  </p>
                </div>
                <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.7 }}>
                  <strong>{t.accNameLabel}</strong> {t.accName}<br />
                  <strong>{t.statusLabel}</strong> {t.statusVal}<br />
                  <strong>{t.receiptLabel}</strong> sampooranfoundation@gmail.com
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Donation Box */}
            <div className="card reveal-right" style={{ borderTop: '5px solid #f59e0b' }}>
              <h2 style={{ color: '#0a2540', marginBottom: '0.4rem' }}>{t.boxTitle}</h2>
              <p style={{ color: '#475569', fontSize: '0.92rem', marginBottom: '1.25rem' }}>{t.boxSubtitle}</p>

              {/* Frequency Toggle */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', background: '#f1f5f9', padding: '0.35rem', borderRadius: '8px', marginBottom: '1.35rem' }}>
                <button
                  type="button"
                  onClick={() => setFrequency('once')}
                  style={{
                    padding: '0.6rem',
                    borderRadius: '6px',
                    border: 'none',
                    fontWeight: 700,
                    cursor: 'pointer',
                    background: frequency === 'once' ? '#0a2540' : 'transparent',
                    color: frequency === 'once' ? '#ffffff' : '#475569'
                  }}
                >
                  {t.giveOnce}
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency('monthly')}
                  style={{
                    padding: '0.6rem',
                    borderRadius: '6px',
                    border: 'none',
                    fontWeight: 700,
                    cursor: 'pointer',
                    background: frequency === 'monthly' ? '#0a2540' : 'transparent',
                    color: frequency === 'monthly' ? '#ffffff' : '#475569'
                  }}
                >
                  {t.giveMonthly}
                </button>
              </div>

              {/* Impact Tier Pills */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.35rem' }}>
                {t.tiers.map((tier) => (
                  <button
                    key={tier.value}
                    type="button"
                    onClick={() => setAmount(tier.value)}
                    style={{
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: amount === tier.value ? '2px solid #0284c7' : '1px solid #cbd5e1',
                      background: amount === tier.value ? '#eff6ff' : '#ffffff',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ fontWeight: 800, color: '#0a2540', fontSize: '1.05rem' }}>{tier.label}</div>
                    <div style={{ fontSize: '0.78rem', color: '#0284c7', fontWeight: 600 }}>{tier.note}</div>
                  </button>
                ))}
              </div>

              {submitted ? (
                <div style={{ padding: '1.25rem', background: '#dcfce7', color: '#166534', borderRadius: '8px' }}>
                  <strong>{t.thankYouTitle}{donorName ? `, ${donorName}` : ''}!</strong>
                  <p style={{ marginTop: '0.4rem', fontSize: '0.92rem' }}>
                    {t.thankYouMsg1} <strong>₹{amount}</strong> {t.thankYouMsg2}{' '}
                    <strong>sampooranfoundation@gmail.com</strong> {t.thankYouMsg3}
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}
                >
                  <input
                    type="number"
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder={t.phAmount}
                    required
                    style={inputStyle}
                  />
                  <input
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder={t.phName}
                    required
                    style={inputStyle}
                  />
                  <input type="email" placeholder={t.phEmail} required style={inputStyle} />
                  <input type="tel" placeholder={t.phPhone} required style={inputStyle} />
                  <button type="submit" className="btn btn-donate" style={{ fontSize: '1.05rem', padding: '0.95rem' }}>
                    {t.submitBtn(frequency, amount)}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const inputStyle = {
  padding: '0.78rem 0.95rem',
  borderRadius: '8px',
  border: '1px solid #cbd5e1',
  fontSize: '0.95rem',
  width: '100%'
};