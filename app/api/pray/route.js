export async function POST(req) {
  const { problem, category, language } = await req.json();
  const low = (problem || '').toLowerCase();
  if (low.includes('kill myself') || low.includes('suicide') || low.includes('end my life')) {
    return Response.json({ prayer: "My child, please don't. Your life matters. Please talk to someone you trust right now, or call a helpline in your country. God loves you. You are not alone. If you feel unsafe, please go to the nearest hospital or tell a family member immediately. I am praying for you." });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json({ prayer: `My child, I hear you about: ${problem}\n\nTake a deep breath. God has not forgotten you.\n\nVerse: Jeremiah 29:11 - For I know the plans I have for you, plans to prosper you and not to harm you.\n\nPrayer: Father, I lift this child up to You. You see their burden about ${category}. Open a door no man can shut. Give them peace tonight, strength tomorrow, and good news this week. In Jesus name, AMEN.` });
  }
  try {
    const prompt = `You are AI Pastor, a kind, warm Nigerian pastor. User language: ${language}. Category: ${category}. User problem: "${problem}". Respond in ${language} (if Pidgin, use Nigerian Pidgin). Structure: 1) 2 sentences comfort. 2) One Bible verse + explanation. 3) Personal prayer 80-120 words, warm, hopeful. Do NOT claim to be real pastor, do NOT ask for money, do NOT say stop medicine, do NOT diagnose disease. End with AMEN.`;
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await res.json();
    const prayer = data?.candidates?.[0]?.content?.parts?.[0]?.text || "God bless you, my child. I am praying for you. Stay strong.";
    return Response.json({ prayer });
  } catch (e) {
    return Response.json({ prayer: "My child, Pastor is busy. Please try again. God bless you." }, { status: 500 });
  }
}
