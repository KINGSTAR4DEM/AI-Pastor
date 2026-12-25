import { NextResponse } from "next/server";
const allowedLanguages = new Set(["Pidgin", "English", "Yoruba", "Igbo", "Hausa"]);
const allowedTopics = new Set([
    "Money",
    "Relationship",
    "Health",
    "Family",
    "Depression",
    "Exams",
    "Business",
]);
export async function POST(request) {
    let body;
    try {
        body = await request.json();
    }
    catch {
        return NextResponse.json({ error: "Please send a valid prayer request." }, { status: 400 });
    }
    if (typeof body !== "object" || body === null) {
        return NextResponse.json({ error: "Please send a valid prayer request." }, { status: 400 });
    }
    const { request: prayerRequest, topic, language } = body;
    if (typeof prayerRequest !== "string" ||
        prayerRequest.length > 1200 ||
        (prayerRequest.trim().length === 0 && topic == null)) {
        return NextResponse.json({ error: "Share a request of up to 1,200 characters or choose a topic." }, { status: 400 });
    }
    if (language !== undefined && (typeof language !== "string" || !allowedLanguages.has(language))) {
        return NextResponse.json({ error: "Please choose a supported language." }, { status: 400 });
    }
    if (topic != null && (typeof topic !== "string" || !allowedTopics.has(topic))) {
        return NextResponse.json({ error: "Please choose a supported prayer topic." }, { status: 400 });
    }
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return NextResponse.json({ error: "Prayer generation isn’t configured yet. Add GEMINI_API_KEY to the app environment." }, { status: 503 });
    }
    const languageName = typeof language === "string" ? language : "English";
    const prompt = [
        "Write a personal, compassionate Christian prayer in the language requested below.",
        "Keep it warm, respectful, hopeful, and grounded; do not promise specific outcomes or claim to speak for God.",
        "For health or depression concerns, offer spiritual comfort without diagnosing or replacing professional care.",
        "If the request suggests immediate danger, encourage reaching out to a trusted person or local emergency support.",
        "Keep the prayer to 100–160 words. Return only the prayer, with no heading or explanation.",
        `Language: ${languageName}`,
        `Topic: ${typeof topic === "string" ? topic : "not specified"}`,
        `Request: ${prayerRequest.trim() || "Please offer a general prayer for this topic."}`,
    ].join("\n");
    let response;
    try {
        response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": apiKey,
            },
            body: JSON.stringify({
                system_instruction: {
                    parts: [{ text: "You are a gentle prayer-writing companion. Be empathetic and never present generated text as prophecy." }],
                },
                contents: [{ role: "user", parts: [{ text: prompt }] }],
                generationConfig: { temperature: 0.65, maxOutputTokens: 500 },
            }),
            signal: AbortSignal.timeout(20000),
        });
    }
    catch (error) {
        console.error("Gemini prayer request failed:", error);
        return NextResponse.json({ error: "The prayer service could not be reached. Please try again shortly." }, { status: 502 });
    }
    if (!response.ok) {
        console.error("Gemini prayer request returned status:", response.status);
        return NextResponse.json({ error: "The prayer service is temporarily unavailable. Please try again shortly." }, { status: 502 });
    }
    let result;
    try {
        result = (await response.json());
    }
    catch {
        console.error("Gemini returned an unreadable prayer response.");
        return NextResponse.json({ error: "We couldn’t prepare a prayer just now. Please try again." }, { status: 502 });
    }
    const prayer = result.candidates?.[0]?.content?.parts
        ?.map((part) => part.text ?? "")
        .join("")
        .trim();
    if (!prayer) {
        return NextResponse.json({ error: "We couldn’t prepare a prayer just now. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ prayer });
}
