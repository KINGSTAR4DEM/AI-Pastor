'use client';
import { useState } from 'react';
export default function Home() {
  const [problem, setProblem] = useState('');
  const [category, setCategory] = useState('Money / Job');
  const [language, setLanguage] = useState('Pidgin');
  const [prayer, setPrayer] = useState('');
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);
  const categories = ['Money / Job','Relationship / Marriage','Health / Healing','Family / Children','Depression / Anxiety','Exams / School','Business','Other'];
  const languages = ['Pidgin','English','Yoruba','Igbo','Hausa'];
  const prophecies = [
    "Today is your day of favour. Someone will call you with good news before 12pm. Don't argue with anyone today. Your verse: Jeremiah 29:11",
    "God says: That thing you have been crying about, it will turn to testimony this week. Be patient. Your verse: Psalm 30:5 - Weeping may endure for a night, but joy comes in the morning.",
    "Today, doors that were shut will open. Don't fear. Walk boldly. Your verse: Isaiah 60:1 - Arise, shine, for your light has come."
  ];
  const todayProphecy = prophecies[new Date().getDate() % prophecies.length];
  async function getPrayer() {
    if (!problem.trim()) { alert('Please type your prayer request first'); return; }
    if (count >= 3) { alert('You have used your 3 free prayers today. Come back tomorrow!'); return; }
    setLoading(true); setPrayer('');
    try {
      const res = await fetch('/api/pray', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ problem, category, language }) });
      const d = await res.json();
      if (d.prayer) { setPrayer(d.prayer); setCount(count + 1); }
      else setPrayer('Sorry, Pastor is busy. Please try again.');
    } catch { setPrayer('Network error. Please try again.'); }
    setLoading(false);
  }
  function speak() { if (!prayer) return; const u = new SpeechSynthesisUtterance(prayer.replace(/[*#]/g, '')); u.rate = 0.9; window.speechSynthesis.speak(u); }
  function shareWhatsApp() { const text = `🙏 AI PASTOR PRAYED FOR ME\n\n${prayer}\n\nGet your own prayer at: https://ai-pastor.vercel.app`; window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank'); }
  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        .wrap { min-height: 100vh; background: #FFF7ED; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; padding-bottom: 90px; }
        .header { background: #0A0F1E; color: #fff; padding: 18px 16px; text-align: center; position: sticky; top: 0; z-index: 10; box-shadow: 0 2px 10px rgba(0,0,0,0.2); }
        .logo { font-size: clamp(22px, 6vw, 30px); font-weight: 900; letter-spacing: -0.5px; }
        .sub { color: #CBD5E1; font-size: clamp(12px, 3.5vw, 14px); margin: 4px 0 0; }
        .container { max-width: 680px; margin: 0 auto; padding: 16px; width: 100%; }
        .prophecy { background: #FFFBEB; border: 1.5px solid #FDE68A; border-radius: 18px; padding: 18px; margin-bottom: 16px; }
        .card { background: #fff; border-radius: 22px; padding: 22px; box-shadow: 0 8px 30px rgba(0,0,0,0.06); }
        .chip-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
        .chip { padding: 10px 16px; border-radius: 999px; border: 1.5px solid #E2E8F0; background: #fff; color: #334155; font-size: 13px; font-weight: 700; cursor: pointer; min-height: 42px; }
        .chip.active { background: #0A0F1E; color: #fff; border-color: #0A0F1E; }
        .chip.active-gold { background: #FFF7E6; border-color: #F5A623; color: #92400E; }
        .textarea { width: 100%; padding: 16px; border-radius: 14px; border: 1.5px solid #E2E8F0; font-size: 16px; line-height: 1.6; font-family: inherit; resize: vertical; min-height: 120px; }
        .textarea:focus { outline: none; border-color: #F5A623; box-shadow: 0 0 0 3px #FEF3C7; }
        .big-btn { width: 100%; padding: 17px; background: #0A0F1E; color: #fff; border: none; border-radius: 16px; font-size: 17px; font-weight: 900; cursor: pointer; margin-top: 14px; min-height: 56px; }
        .big-btn:active { transform: scale(0.98); }
        .prayer-box { margin-top: 22px; background: #FFFBEB; border-radius: 18px; padding: 20px; border: 1.5px solid #FDE68A; }
        .action-row { display: flex; gap: 10px; margin-top: 16px; }
        .action-row button { flex: 1; padding: 14px 8px; border-radius: 14px; border: none; font-weight: 800; cursor: pointer; font-size: 14px; min-height: 50px; }
        .bottom-nav { position: fixed; bottom: 0; left: 0; right: 0; background: #fff; border-top: 1px solid #E2E8F0; display: flex; justify-content: space-around; padding: 12px 0 calc(12px + env(safe-area-inset-bottom)); z-index: 20; }
        .bottom-nav div { text-align: center; font-size: 11px; font-weight: 700; color: #64748B; }
        .bottom-nav div.active { color: #0A0F1E; }
        @media (min-width: 768px) { .container { padding: 24px; } .card { padding: 28px; } }
        @media (max-width: 380px) { .card { padding: 16px; } .chip { padding: 8px 12px; font-size: 12px; } .action-row { flex-direction: column; } }
      `}</style>
      <div className="wrap">
        <div className="header">
          <div className="logo">🙏 AI PASTOR<span style={{ color: '#F5A623' }}>.</span></div>
          <p className="sub">Your 24/7 Prayer Companion</p>
        </div>
        <div className="container">
          <div className="prophecy">
            <p style={{ margin: 0, fontSize: 12, fontWeight: 900, color: '#92400E', letterSpacing: 1 }}>✨ TODAY'S PROPHECY</p>
            <p style={{ margin: '10px 0 0', fontSize: 16, lineHeight: 1.7, color: '#78350F' }}>{todayProphecy}</p>
            <p style={{ margin: '12px 0 0', fontSize: 13, fontWeight: 800, color: '#92400E' }}>Type AMEN if you believe 🙏</p>
          </div>
          <div className="card">
            <h1 style={{ fontSize: 'clamp(20px, 5.5vw, 26px)', margin: '0 0 6px', lineHeight: 1.2 }}>Need Prayer? I'm Here.</h1>
            <p style={{ color: '#64748B', fontSize: 14, margin: '0 0 18px', lineHeight: 1.5 }}>Tell me your burden. I will pray for you now. Free — {3 - count} prayers left today.</p>
            <label style={{ fontSize: 13, fontWeight: 800, display: 'block', marginBottom: 8 }}>WHAT LANGUAGE?</label>
            <div className="chip-row">{languages.map(l => <button key={l} onClick={() => setLanguage(l)} className={`chip ${language === l ? 'active' : ''}`}>{l}</button>)}</div>
            <label style={{ fontSize: 13, fontWeight: 800, display: 'block', marginBottom: 8 }}>WHAT DO YOU NEED PRAYER FOR?</label>
            <div className="chip-row">{categories.map(c => <button key={c} onClick={() => setCategory(c)} className={`chip ${category === c ? 'active-gold' : ''}`}>{c}</button>)}</div>
            <label style={{ fontSize: 13, fontWeight: 800, display: 'block', marginBottom: 8 }}>TELL ME YOUR PROBLEM</label>
            <textarea className="textarea" value={problem} onChange={e => setProblem(e.target.value)} placeholder="e.g. I lost my job, my rent don due, I no know wetin to do..." />
            <button onClick={getPrayer} disabled={loading} className="big-btn" style={{ background: loading ? '#94A3B8' : '#0A0F1E' }}>{loading ? '🙏 Pastor is Praying...' : '🙏 Pray For Me Now'}</button>
            {prayer && <div className="prayer-box">
              <p style={{ fontSize: 12, fontWeight: 900, color: '#92400E', margin: '0 0 10px', letterSpacing: 1 }}>🙏 YOUR PRAYER:</p>
              <p style={{ fontSize: 16, lineHeight: 1.85, whiteSpace: 'pre-wrap', margin: 0, color: '#1E293B' }}>{prayer}</p>
              <div className="action-row">
                <button onClick={speak} style={{ background: '#0A0F1E', color: '#fff' }}>🔊 Listen</button>
                <button onClick={shareWhatsApp} style={{ background: '#25D366', color: '#fff' }}>📲 Share on WhatsApp</button>
              </div>
            </div>}
          </div>
          <p style={{ textAlign: 'center', fontSize: 12, color: '#94A3B8', marginTop: 20, lineHeight: 1.7, padding: '0 8px' }}>AI Pastor is a prayer companion, not a replacement for your church, pastor, or doctor. For serious health issues, please see a doctor.</p>
        </div>
        <div className="bottom-nav">
          <div className="active"><div style={{ fontSize: 20 }}>🙏</div>Pray</div>
          <div><div style={{ fontSize: 20 }}>📖</div>Verse</div>
          <div><div style={{ fontSize: 20 }}>🌙</div>Midnight</div>
          <div><div style={{ fontSize: 20 }}>✨</div>Prophecy</div>
        </div>
      </div>
    </>
  );
}
