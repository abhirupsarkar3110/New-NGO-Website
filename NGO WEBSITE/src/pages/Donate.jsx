import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/languageContext';
import { addDonation, getPaymentConfig } from '../utils/svfStore';

export default function Donate() {
  const { lang } = useLanguage();

  const [paymentConfig, setPaymentConfig] = useState({
    upiId: 'sampooranfoundation@sbi',
    payeeName: 'Sampooran-Vikash Foundation',
    accountName: 'Sampooran-Vikash Foundation',
    accountNumber: '000000000000',
    ifsc: 'SBIN0000000',
    bankName: 'State Bank of India',
    branch: 'Patna, Bihar'
  });

  const [frequency, setFrequency] = useState('once');
  const [amount, setAmount] = useState('1000');
  const [focusArea, setFocusArea] = useState('General Welfare');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [donorPan, setDonorPan] = useState('');
  const [utrNumber, setUtrNumber] = useState('');
  const [copiedText, setCopiedText] = useState('');
  const [slideIndex, setSlideIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    getPaymentConfig().then((cfg) => setPaymentConfig(cfg));
  }, []);

  const t = {
    en: {
      heroTag: 'Transform Lives Today',
      heroTitle1: 'Your Kindness Powers ',
      heroTitleHighlight: 'Real Grassroots Change',
      heroLead:
        'Support Sampooran-Vikash Foundation (Section 8 Non-Profit) in delivering education, healthcare, and sustainable livelihoods across India.',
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
      upiLabel: 'UPI ID:',
      copyBtn: 'Copy',
      copiedBtn: 'Copied!',
      openUpiBtn: 'Open UPI App to Pay',
      accNameLabel: 'Account Name:',
      accNoLabel: 'Account No.:',
      ifscLabel: 'IFSC Code:',
      bankLabel: 'Bank & Branch:',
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
      thankYouMsg1: 'Your contribution of',
      thankYouMsg2: 'with Transaction / UTR ID',
      thankYouMsg3: 'has been recorded for verification. An acknowledgement receipt will be emailed to',
      donateAgainBtn: 'Make Another Contribution',
      phAmount: 'Custom Amount in INR (₹) *',
      phName: 'Donor Full Name *',
      phEmail: 'Email Address (for receipt) *',
      phPhone: 'Phone / WhatsApp Number *',
      phPan: 'PAN Number (Optional, e.g. ABCDE1234F)',
      phUtr: 'Transaction / UPI Ref / UTR Number *',
      submitBtn: (freq, amt, busy) =>
        busy
          ? 'Recording Contribution...'
          : `♥ Submit ${freq === 'monthly' ? 'Monthly ' : ''}Donation of ₹${amt || 0}`
    },
    hi: {
      heroTag: 'आज ही जीवन में बदलाव लाएं',
      heroTitle1: 'आपकी उदारता लाती है ',
      heroTitleHighlight: 'वास्तविक जमीनी परिवर्तन',
      heroLead:
        'पूरे भारत में शिक्षा, स्वास्थ्य सेवा और सतत आजीविका पहुंचाने में संपूर्ण-विकास फाउंडेशन (धारा 8 गैर-लाभकारी संस्था) का सहयोग करें।',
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
      upiLabel: 'UPI आईडी:',
      copyBtn: 'कॉपी करें',
      copiedBtn: 'कॉपी हो गया!',
      openUpiBtn: 'UPI ऐप खोलें',
      accNameLabel: 'खाता नाम:',
      accNoLabel: 'खाता संख्या:',
      ifscLabel: 'IFSC कोड:',
      bankLabel: 'बैंक एवं शाखा:',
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
      thankYouMsg2: 'का योगदान (ट्रांजेक्शन / UTR आईडी:',
      thankYouMsg3: ') सत्यापन के लिए दर्ज कर लिया गया है। पावती रसीद आपके ईमेल पर भेजी जाएगी:',
      donateAgainBtn: 'एक और योगदान करें',
      phAmount: 'कस्टम राशि (₹ INR में) *',
      phName: 'दानदाता का पूरा नाम *',
      phEmail: 'ईमेल पता (रसीद के लिए) *',
      phPhone: 'फ़ोन / व्हाट्सएप नंबर *',
      phPan: 'पैन नंबर (वैकल्पिक)',
      phUtr: 'ट्रांजेक्शन / UPI रेफरेंस / UTR नंबर *',
      submitBtn: (freq, amt, busy) =>
        busy
          ? 'योगदान दर्ज हो रहा है...'
          : `♥ ₹${amt || 0} का ${freq === 'monthly' ? 'मासिक ' : ''}दान दर्ज करें`
    }
  }[lang];

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % t.slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [t.slides.length]);

  const numericAmount = Number(amount) > 0 ? Number(amount) : 0;

  const upiUri = (() => {
    const params = new URLSearchParams({
      pa: paymentConfig.upiId,
      pn: paymentConfig.payeeName,
      am: numericAmount.toFixed(2),
      cu: 'INR',
      tn: `SVF ${focusArea}`
    });
    return `upi://pay?${params.toString()}`;
  })();

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
    upiUri
  )}`;

  const handleCopy = (value, key) => {
    navigator.clipboard.writeText(value);
    setCopiedText(key);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const handleDonationSubmit = async (e) => {
    e.preventDefault();
    if (!numericAmount || submitting) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const saved = await addDonation({
        fullName: donorName,
        email: donorEmail,
        phone: donorPhone,
        pan: donorPan.trim().toUpperCase(),
        amount: numericAmount,
        frequency: frequency === 'monthly' ? 'Monthly' : 'One-Time',
        focusArea,
        paymentMethod,
        utrNumber: utrNumber.trim()
      });
      setSubmittedRecord(saved);
    } catch (err) {
      setSubmitError(
        err.message || 'Unable to connect to server. Please ensure the backend API is running.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setUtrNumber('');
    setSubmitError('');
  };

  return (
    <div>
      {/* Top Banner */}
      <section className="welfare-hero" style={{ minHeight: '280px' }}>
        <div className="welfare-hero-bg" />
        <div className="container">
          <div className="welfare-hero-content" style={{ padding: '3.25rem 0' }}>
            <span className="hero-tag">{t.heroTag}</span>
            <h1 className="hero-heading" style={{ fontSize: '2.45rem' }}>
              {t.heroTitle1}
              <span>{t.heroTitleHighlight}</span>
            </h1>
            <p className="hero-lead" style={{ marginBottom: 0 }}>
              {t.heroLead}
            </p>
          </div>
        </div>
      </section>

      {/* Split Welfare Donation Portal */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            {/* Left Column: Auto-Rotating Welfare Impact Story + Live UPI/Bank */}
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
                  <span
                    style={{
                      background: 'rgba(245, 158, 11, 0.2)',
                      color: '#fbbf24',
                      padding: '0.3rem 0.8rem',
                      borderRadius: '99px',
                      fontSize: '0.78rem',
                      fontWeight: 700
                    }}
                  >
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

              {/* Official UPI & Bank Card (Synced with Admin Panel / SQL Database) */}
              <div className="card reveal-left" style={{ background: '#eff6ff', borderColor: '#bfdbfe' }}>
                <h3 style={{ color: '#0a2540', marginBottom: '0.85rem' }}>{t.upiTitle}</h3>
                <div
                  style={{
                    background: '#ffffff',
                    border: '2px dashed #60a5fa',
                    borderRadius: '10px',
                    padding: '1.35rem',
                    textAlign: 'center',
                    marginBottom: '1rem'
                  }}
                >
                  <img
                    src={qrImageUrl}
                    alt="Official SVF UPI QR Code"
                    style={{
                      width: '170px',
                      height: '170px',
                      margin: '0 auto 0.75rem',
                      display: 'block',
                      borderRadius: '8px'
                    }}
                  />
                  <p
                    style={{
                      fontWeight: 700,
                      color: '#0a2540',
                      fontSize: '0.92rem',
                      marginBottom: '0.6rem'
                    }}
                  >
                    {t.upiLabel} <span style={{ color: '#0284c7' }}>{paymentConfig.upiId}</span>{' '}
                    <button
                      type="button"
                      onClick={() => handleCopy(paymentConfig.upiId, 'upi')}
                      style={copyBtnStyle}
                    >
                      {copiedText === 'upi' ? t.copiedBtn : t.copyBtn}
                    </button>
                  </p>
                  <a
                    href={upiUri}
                    className="btn btn-primary"
                    style={{ padding: '0.55rem 1.1rem', fontSize: '0.86rem' }}
                  >
                    {t.openUpiBtn} (₹{numericAmount.toLocaleString('en-IN')})
                  </a>
                </div>

                <div style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.8 }}>
                  <div>
                    <strong>{t.accNameLabel}</strong> {paymentConfig.accountName}
                  </div>
                  <div>
                    <strong>{t.accNoLabel}</strong> {paymentConfig.accountNumber}{' '}
                    <button
                      type="button"
                      onClick={() => handleCopy(paymentConfig.accountNumber, 'acc')}
                      style={copyBtnStyle}
                    >
                      {copiedText === 'acc' ? t.copiedBtn : t.copyBtn}
                    </button>
                  </div>
                  <div>
                    <strong>{t.ifscLabel}</strong> {paymentConfig.ifsc}{' '}
                    <button
                      type="button"
                      onClick={() => handleCopy(paymentConfig.ifsc, 'ifsc')}
                      style={copyBtnStyle}
                    >
                      {copiedText === 'ifsc' ? t.copiedBtn : t.copyBtn}
                    </button>
                  </div>
                  <div>
                    <strong>{t.bankLabel}</strong> {paymentConfig.bankName}, {paymentConfig.branch}
                  </div>
                  <div>
                    <strong>{t.statusLabel}</strong> {t.statusVal}
                  </div>
                  <div>
                    <strong>{t.receiptLabel}</strong> sampooranfoundation@gmail.com
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Donation Box */}
            <div className="card reveal-right" style={{ borderTop: '5px solid #f59e0b' }}>
              <h2 style={{ color: '#0a2540', marginBottom: '0.4rem' }}>{t.boxTitle}</h2>
              <p style={{ color: '#475569', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                {t.boxSubtitle}
              </p>

              {/* Frequency Toggle */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0.5rem',
                  background: '#f1f5f9',
                  padding: '0.35rem',
                  borderRadius: '8px',
                  marginBottom: '1.35rem'
                }}
              >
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
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0.75rem',
                  marginBottom: '1.35rem'
                }}
              >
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
                    <div style={{ fontWeight: 800, color: '#0a2540', fontSize: '1.05rem' }}>
                      {tier.label}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#0284c7', fontWeight: 600 }}>
                      {tier.note}
                    </div>
                  </button>
                ))}
              </div>

              {submittedRecord ? (
                <div
                  style={{
                    padding: '1.35rem',
                    background: '#dcfce7',
                    color: '#166534',
                    borderRadius: '8px'
                  }}
                >
                  <strong>
                    {t.thankYouTitle}
                    {donorName ? `, ${donorName}` : ''}!
                  </strong>
                  {submittedRecord.receiptCode && (
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, marginTop: '0.35rem' }}>
                      Reference ID: {submittedRecord.receiptCode}
                    </div>
                  )}
                  <p style={{ marginTop: '0.5rem', marginBottom: '1rem', fontSize: '0.92rem' }}>
                    {t.thankYouMsg1} <strong>₹{numericAmount.toLocaleString('en-IN')}</strong>{' '}
                    {t.thankYouMsg2} <strong>{submittedRecord.utrNumber}</strong> {t.thankYouMsg3}{' '}
                    <strong>{donorEmail}</strong>.
                  </p>
                  <button type="button" className="btn btn-primary" onClick={handleReset}>
                    {t.donateAgainBtn}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleDonationSubmit}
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

                  <select
                    value={focusArea}
                    onChange={(e) => setFocusArea(e.target.value)}
                    style={inputStyle}
                  >
                    <option value="General Welfare">Where Most Needed (General Welfare)</option>
                    <option value="Education & Child Welfare">Education & Child Welfare</option>
                    <option value="Healthcare & Nutrition">Healthcare & Nutrition</option>
                    <option value="Women Empowerment">Women Empowerment</option>
                    <option value="Skill Development & Livelihood">
                      Skill Development & Livelihood
                    </option>
                    <option value="Environmental Protection">Environmental Protection</option>
                  </select>

                  <input
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder={t.phName}
                    required
                    style={inputStyle}
                  />
                  <input
                    type="email"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    placeholder={t.phEmail}
                    required
                    style={inputStyle}
                  />
                  <input
                    type="tel"
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    placeholder={t.phPhone}
                    required
                    style={inputStyle}
                  />
                  <input
                    type="text"
                    maxLength="10"
                    value={donorPan}
                    onChange={(e) => setDonorPan(e.target.value.toUpperCase())}
                    placeholder={t.phPan}
                    style={inputStyle}
                  />

                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={inputStyle}
                  >
                    <option value="UPI">UPI (GPay / PhonePe / Paytm / BHIM)</option>
                    <option value="Bank Transfer">Direct Bank Transfer (NEFT / IMPS / RTGS)</option>
                  </select>

                  <input
                    type="text"
                    value={utrNumber}
                    onChange={(e) => setUtrNumber(e.target.value)}
                    placeholder={t.phUtr}
                    required
                    style={inputStyle}
                  />

                  {submitError && (
                    <div
                      style={{
                        background: '#fee2e2',
                        color: '#991b1b',
                        padding: '0.65rem 0.85rem',
                        borderRadius: '8px',
                        fontSize: '0.88rem',
                        fontWeight: 600
                      }}
                    >
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-donate"
                    style={{ fontSize: '1.05rem', padding: '0.95rem' }}
                  >
                    {t.submitBtn(frequency, amount, submitting)}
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

const copyBtnStyle = {
  marginLeft: '0.4rem',
  padding: '0.15rem 0.55rem',
  fontSize: '0.76rem',
  fontWeight: 700,
  borderRadius: '5px',
  border: '1px solid #93c5fd',
  background: '#ffffff',
  color: '#0a2540',
  cursor: 'pointer'
};