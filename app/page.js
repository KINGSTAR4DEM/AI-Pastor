'use client';
import { useState } from 'react';
export default function Home() {
  const [tab, setTab] = useState('pray');
  const [problem, setProblem] = useState('');
  const [category, setCategory] = useState('Money / Job');
  const [language, setLanguage] = useState('Pidgin');
  const [prayer, setPrayer] = useState('');
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);
  const categories = ['Money / Job','Relationship / Marriage','Health / Healing','Family / Children','Depression / Anxiety','Exams / School','Business','Other'];
  const languages = ['Pidgin','English','Yoruba','Igbo','Hausa'];
  const verses = [
    { v: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.", ref: "Jeremiah 29:11", msg: "God already get plan for you. E no go fail." },
    { v: "Weeping may endure for a night, but joy comes in the morning.", ref: "Psalm 30:5", msg: "Your tears go turn to testimony soon." },
    { v: "Arise, shine, for your light has come, and the glory of the Lord rises upon you.", ref: "Isaiah 60:1", msg: "Today, shine. No hide your light again." },
    { v: "I can do all things through Christ who strengthens me.", ref: "Philippians 4:13", msg: "You strong pass wetin you dey face." },
    { v: "The Lord is my shepherd, I lack nothing.", ref: "Psalm 23:1", msg: "You no go lack. God go provide." }
  ];
  const prophecies = [
    "Today is your day of favour. Someone will call you with good news before 12pm. Don't argue with anyone today. Your verse: Jeremiah 29:11",
    "God says: That thing you have been crying about, it will turn to testimony this week. Be patient. Your verse: Psalm 30:5",
    "Today, doors that were shut will open. Don't fear. Walk boldly. Your verse: Isaiah 60:1"
  ];
  const midnightPrayers = [
    "Midnight Prayer: Father, as I sleep tonight, fight my battles. Every plan of darkness against me, scatter it. I wake up to good news. In Jesus name, AMEN. 🙏",
    "Midnight Prayer: Lord, while men sleep, You work. Visit my family tonight. Heal, provide, protect. Let tomorrow bring open doors. AMEN.",
    "Midnight Prayer: Tonight, I break every chain of delay, fear and poverty. My morning will be different. Joy is coming. AMEN."
  ];
  const day = new Date().getDate();
  const todayVerse = verses[day % verses.length];
  const todayProphecy = prophecies[day % prophecies.length];
  const todayMidnight = midnightPrayers[day % midnightPrayers.length];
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
  function speak(text) { if (!text) return; const u = new SpeechSynthesisUtterance(text.replace(/[*#]/g, '')); u.rate = 0.9; window.speechSynthesis.speak(u); }
  function shareWhatsApp(text) { window.open(`https://wa.me/?text=${encodeURIComponent(`🙏 AI PASTOR\n\n${text}\n\nGet yours at: https://ai-pastor-bq4y-pjorsmmct-emmanuel-s-projects-a2f62b10.vercel.app`)}`, '_blank'); }
  return (
    <>
      <style>{`
        * { box-sizing: border-box; } body { margin: 0; }
        .wrap { min-height: 100vh; background: #FFF7ED; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; padding-bottom: 90px; }
        .header { background: #0A0F1E; color: #fff; padding: 18px 16px; text-align: center; position: sticky; top: 0; z-index: 10; box-shadow: 0 2px 10px rgba(0,0,0,0.2); }
        .logo { font-size: clamp(22px, 6vw, 30px); font-weight: 900; }
        .sub { color: #CBD5E1; font-size: 13px; margin: 4px 0 0; }
        .container { max-width: 680px; margin: 0 auto; padding: 16px; width: 100%; }
        .card { background: #fff; border-radius: 22px; padding: 22px; box-shadow: 0 8px 30px rgba(0,0,0,0.06); margin-bottom: 16px; }
        .chip-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
        .chip { padding: 10px 16px; border-radius: 999px; border: 1.5px solid #E2E8F0; background: #fff; color: #334155; font-size: 13px; font-weight: 700; cursor: pointer; min-height: 42px; }
        .chip.active { background: #0A0F1E; color: #fff; border-color: #0A0F1E; }
        .chip.active-gold { background: #FFF7E6; border-color: #F5A623; color: #92400E; }
        .textarea { width: 100%; padding: 16px; border-radius: 14px; border: 1.5px solid #E2E8F0; font-size: 16px; line-height: 1.6; font-family: inherit; resize: vertical; min-height: 120px; }
        .big-btn { width: 100%; padding: 17px; background: #0A0F1E; color: #fff; border: none; border-radius: 16px; font-size: 17px; font-weight: 900; cursor: pointer; margin-top: 14px; min-height: 56px; }
        .prayer-box { margin-top: 22px; background: #FFFBEB; border-radius: 18px; padding: 20px; border: 1.5px solid #FDE68A; }
        .action-row { display: flex; gap: 10px; margin-top: 16px; } .action-row button { flex: 1; padding: 14px 8px; border-radius: 14px; border: none; font-weight: 800; cursor: pointer; font-size: 14px; min-height: 50px; }
        .bottom-nav { position: fixed; bottom: 0; left: 0; right: 0; background: #fff; border-top: 1px solid #E2E8F0; display: flex; justify-content: space-around; padding: 12px 0 calc(12px + env(safe-area-inset-bottom)); z-index: 20; }
        .bottom-nav button { background: none; border: none; text-align: center; font-size: 11px; font-weight: 700; color: #64748B; cursor: pointer; padding: 4px 12px; border-radius: 12px; }
        .bottom-nav button.active { color: #0A0F1E; background: #FFF7ED; }
        @media (max-width: 380px) { .card { padding: 16px; } .action-row { flex-direction: column; } }
      `}</style>
      <div className="wrap">
        <div className="header"><div className="logo">🙏 AI PASTOR<span style={{ color: '#F5A623' }}>.</span></div><p className="sub">Your 24/7 Prayer Companion</p></div>
        <div className="container">
          {tab === 'pray' && <>
            <div className="card" style={{ background: '#FFFBEB', border: '1.5px solid #FDE68A' }}>
              <p style={{ margin: 0, fontSize: 12, fontWeight: 900, color: '#92400E' }}>✨ TODAY'S PROPHECY</p>
              <p style={{ margin: '10px 0 0', fontSize: 16, lineHeight: 1.7, color: '#78350F' }}>{todayProphecy}</p>
            </div>
            <div className="card">
              <h1 style={{ fontSize: 'clamp(20px, 5.5vw, 26px)', margin: '0 0 6px' }}>Need Prayer? I'm Here.</h1>
              <p style={{ color: '#64748B', fontSize: 14, margin: '0 0 18px' }}>Tell me your burden. I will pray for you now. Free — {3 - count} prayers left today.</p>
              <label style={{ fontSize: 13, fontWeight: 800, display: 'block', marginBottom: 8 }}>WHAT LANGUAGE?</label>
              <div className="chip-row">{languages.map(l => <button key={l} onClick={() => setLanguage(l)} className={`chip ${language === l ? 'active' : ''}`}>{l}</button>)}</div>
              <label style={{ fontSize: 13, fontWeight: 800, display: 'block', marginBottom: 8 }}>WHAT DO YOU NEED PRAYER FOR?</label>
              <div className="chip-row">{categories.map(c => <button key={c} onClick={() => setCategory(c)} className={`chip ${category === c ? 'active-gold' : ''}`}>{c}</button>)}</div>
              <label style={{ fontSize: 13, fontWeight: 800, display: 'block', marginBottom: 8 }}>TELL ME YOUR PROBLEM</label>
              <textarea className="textarea" value={problem} onChange={e => setProblem(e.target.value)} placeholder="e.g. I lost my job, my rent don due..." />
              <button onClick={getPrayer} disabled={loading} className="big-btn" style={{ background: loading ? '#94A3B8' : '#0A0F1E' }}>{loading ? '🙏 Pastor is Praying...' : '🙏 Pray For Me Now'}</button>
              {prayer && <div className="prayer-box"><p style={{ fontSize: 12, fontWeight: 900, color: '#92400E', margin: '0 0 10px' }}>🙏 YOUR PRAYER:</p><p style={{ fontSize: 16, lineHeight: 1.85, whiteSpace: 'pre-wrap', margin: 0 }}>{prayer}</p><div className="action-row"><button onClick={() => speak(prayer)} style={{ background: '#0A0F1E', color: '#fff' }}>🔊 Listen</button><button onClick={() => shareWhatsApp(prayer)} style={{ background: '#25D366', color: '#fff' }}>📲 Share on WhatsApp</button></div></div>}
            </div>
            <div className="card" style={{ background: '#F0FDF4', border: '1.5px solid #BBF7D0' }}>
              <p style={{ margin: 0, fontSize: 12, fontWeight: 900, color: '#166534' }}>💬 TESTIMONIES</p>
              <p style={{ fontSize: 15, lineHeight: 1.7, margin: '12px 0 0' }}>"I prayed on AI Pastor on Monday, by Friday I got the job! God is good!" — <b>Chiamaka, Lagos</b></p>
              <p style={{ fontSize: 15, lineHeight: 1.7, margin: '12px 0 0' }}>"My rent was due, I prayed here, someone blessed me that same week." — <b>Emeka, Abuja</b></p>
              <p style={{ fontSize: 15, lineHeight: 1.7, margin: '12px 0 0' }}>"I was depressed, the prayer gave me peace to sleep." — <b>Sarah, Port Harcourt</b></p>
              <button onClick={() => shareWhatsApp('I just got my prayer on AI Pastor! Try it:')} style={{ width: '100%', padding: 14, background: '#fff', border: '1.5px solid #22C55E', color: '#166534', borderRadius: 12, fontWeight: 900, marginTop: 14, cursor: 'pointer' }}>📲 Share Your Testimony on WhatsApp</button>
            </div>
            <div className="card" style={{ background: '#0A0F1E', color: '#fff', textAlign: 'center' }}>
              <p style={{ margin: 0, fontSize: 18, fontWeight: 900 }}>❤️ Support AI Pastor</p>
              <p style={{ color: '#CBD5E1', fontSize: 14, lineHeight: 1.6, margin: '10px 0 0' }}>AI Pastor is free for everyone. Your support keeps it running for thousands who need prayer.</p>
              <button onClick={() => window.open('https://wa.me/2349151072310?text=' + encodeURIComponent('Hello, I want to support AI Pastor 🙏'), '_blank')} style={{ width: '100%', padding: 16, background: '#F5A623', color: '#000', border: 'none', borderRadius: 14, fontWeight: 900, fontSize: 16, marginTop: 16, cursor: 'pointer' }}>💛 Sow a Seed / Support</button>
              <p style={{ fontSize: 11, color: '#94A3B8', margin: '10px 0 0' }}>No amount is too small. God bless you.</p>
            </div>
          </>}
          {tab === 'verse' && <div className="card"><p style={{ fontSize: 12, fontWeight: 900, color: '#92400E' }}>📖 VERSE OF THE DAY</p><p style={{ fontSize: 20, lineHeight: 1.7, fontStyle: 'italic', margin: '16px 0' }}>"{todayVerse.v}"</p><p style={{ fontWeight: 900, margin: 0 }}>— {todayVerse.ref}</p><p style={{ background: '#FFFBEB', padding: 14, borderRadius: 12, marginTop: 16, lineHeight: 1.6 }}>{todayVerse.msg}</p><div className="action-row"><button onClick={() => speak(todayVerse.v)} style={{ background: '#0A0F1E', color: '#fff' }}>🔊 Listen</button><button onClick={() => shareWhatsApp(todayVerse.v + ' - ' + todayVerse.ref)} style={{ background: '#25D366', color: '#fff' }}>📲 Share</button></div></div>}
          {tab === 'midnight' && <div className="card" style={{ background: '#0A0F1E', color: '#fff' }}><p style={{ fontSize: 12, fontWeight: 900, color: '#F5A623' }}>🌙 MIDNIGHT PRAYER — 12AM</p><p style={{ fontSize: 17, lineHeight: 1.8, margin: '16px 0' }}>{todayMidnight}</p><p style={{ fontSize: 13, color: '#CBD5E1' }}>Set alarm for 12am. Pray this before you sleep. God fights at midnight.</p><div className="action-row"><button onClick={() => speak(todayMidnight)} style={{ background: '#F5A623', color: '#000' }}>🔊 Listen</button><button onClick={() => shareWhatsApp(todayMidnight)} style={{ background: '#25D366', color: '#fff' }}>📲 Share</button></div></div>}
          {tab === 'prophecy' && <div className="card" style={{ background: '#FFFBEB', border: '1.5px solid #FDE68A' }}><p style={{ fontSize: 12, fontWeight: 900, color: '#92400E' }}>✨ TODAY'S PROPHECY</p><p style={{ fontSize: 18, lineHeight: 1.8, margin: '16px 0', color: '#78350F' }}>{todayProphecy}</p><p style={{ fontWeight: 800 }}>Type AMEN if you believe 🙏</p><div className="action-row"><button onClick={() => speak(todayProphecy)} style={{ background: '#0A0F1E', color: '#fff' }}>🔊 Listen</button><button onClick={() => shareWhatsApp(todayProphecy)} style={{ background: '#25D366', color: '#fff' }}>📲 Share</button></div></div>}
          <p style={{ textAlign: 'center', fontSize: 12, color: '#94A3B8', marginTop: 20 }}>AI Pastor is a prayer companion, not a replacement for your church, pastor, or doctor.</p>
        </div>
        <div className="bottom-nav">
          <button onClick={() => setTab('pray')} className={tab === 'pray' ? 'active' : ''}><div style={{ fontSize: 20 }}>🙏</div>Pray</button>
          <button onClick={() => setTab('verse')} className={tab === 'verse' ? 'active' : ''}><div style={{ fontSize: 20 }}>📖</div>Verse</button>
          <button onClick={() => setTab('midnight')} className={tab === 'midnight' ? 'active' : ''}><div style={{ fontSize: 20 }}>🌙</div>Midnight</button>
          <button onClick={() => setTab('prophecy')} className={tab === 'prophecy' ? 'active' : ''}><div style={{ fontSize: 20 }}>✨</div>Prophecy</button>
        </div>
      </div>
    </>
  );
}
