"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
const languages = [
    { name: "Pidgin", code: "Pidgin" },
    { name: "English", code: "English" },
    { name: "Yoruba", code: "Yoruba" },
    { name: "Igbo", code: "Igbo" },
    { name: "Hausa", code: "Hausa" },
];
const topics = [
    { name: "Money", icon: "₦" },
    { name: "Relationship", icon: "♡" },
    { name: "Health", icon: "+" },
    { name: "Family", icon: "⌂" },
    { name: "Depression", icon: "☼" },
    { name: "Exams", icon: "✎" },
    { name: "Business", icon: "↗" },
];
const speechLanguages = {
    English: "en-NG",
    Pidgin: "en-NG",
    Yoruba: "yo-NG",
    Igbo: "ig-NG",
    Hausa: "ha-NG",
};
const cardStyle = {
    background: "#FFFFFF",
    border: "1px solid #F0E8DC",
    borderRadius: 22,
    boxShadow: "0 10px 35px rgba(10, 15, 30, 0.045)",
};
const labelStyle = {
    color: "#0A0F1E",
    fontSize: 14,
    fontWeight: 700,
    letterSpacing: "0.01em",
};
export default function Home() {
    const [language, setLanguage] = useState("English");
    const [topic, setTopic] = useState(null);
    const [request, setRequest] = useState("");
    const [prayer, setPrayer] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [isSpeaking, setIsSpeaking] = useState(false);
    async function handlePray(event) {
        event.preventDefault();
        if (!request.trim() && !topic) {
            setError("Please share a prayer request or choose a topic first.");
            return;
        }
        setError("");
        setPrayer("");
        setIsLoading(true);
        try {
            const response = await fetch("/api/prayer", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ request: request.trim(), topic, language }),
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || "Your prayer could not be prepared. Please try again.");
            }
            if (!data.prayer) {
                throw new Error("We couldn't prepare a prayer just now. Please try again.");
            }
            setPrayer(data.prayer);
        }
        catch (caughtError) {
            setError(caughtError instanceof Error
                ? caughtError.message
                : "Your prayer could not be prepared. Please try again.");
        }
        finally {
            setIsLoading(false);
        }
    }
    function handleListen() {
        if (!prayer || !("speechSynthesis" in window)) {
            setError("Audio playback isn’t available in this browser.");
            return;
        }
        if (isSpeaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
            return;
        }
        const utterance = new SpeechSynthesisUtterance(prayer);
        utterance.lang = speechLanguages[language] ?? "en-NG";
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
    }
    function handleShare() {
        const text = `A prayer for you from AI Pastor:\n\n${prayer}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    }
    return (_jsxs("main", { style: {
            minHeight: "100vh",
            background: "#FFF7ED",
            color: "#0A0F1E",
            paddingBottom: 64,
        }, children: [_jsxs("header", { style: {
                    height: 76,
                    background: "#0A0F1E",
                    color: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 max(24px, calc((100vw - 1120px) / 2))",
                    borderBottom: "1px solid rgba(255,255,255,.09)",
                }, children: [_jsxs("a", { href: "#home", "aria-label": "AI Pastor home", style: { display: "inline-flex", alignItems: "center", gap: 11, textDecoration: "none", color: "inherit" }, children: [_jsx("span", { "aria-hidden": "true", style: {
                                    width: 38,
                                    height: 38,
                                    display: "grid",
                                    placeItems: "center",
                                    borderRadius: 13,
                                    color: "#0A0F1E",
                                    background: "#F5A623",
                                    fontSize: 22,
                                    fontWeight: 800,
                                }, children: "\u2733" }), _jsxs("span", { style: { fontSize: 16, fontWeight: 800, letterSpacing: "0.105em" }, children: ["AI ", _jsx("span", { style: { color: "#F5A623" }, children: "PASTOR" })] })] }), _jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, color: "#D7D8DD", fontSize: 12 }, children: [_jsx("span", { "aria-hidden": "true", style: { display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "#69C991" } }), "HERE FOR YOU, ANYTIME"] })] }), _jsxs("div", { id: "home", className: "page-content", style: { maxWidth: 900, margin: "0 auto", padding: "42px 24px 0" }, children: [_jsxs("section", { "aria-labelledby": "welcome-title", style: { textAlign: "center", margin: "0 auto 28px", maxWidth: 640 }, children: [_jsxs("div", { style: {
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 7,
                                    color: "#A86A08",
                                    background: "#FFF0D5",
                                    borderRadius: 99,
                                    padding: "7px 12px",
                                    fontSize: 11,
                                    fontWeight: 800,
                                    letterSpacing: "0.08em",
                                    marginBottom: 15,
                                }, children: [_jsx("span", { "aria-hidden": "true", children: "\u2726" }), " A LITTLE SPACE FOR FAITH & HOPE"] }), _jsxs("h1", { id: "welcome-title", style: {
                                    fontSize: "clamp(32px, 6vw, 48px)",
                                    lineHeight: 1.12,
                                    letterSpacing: "-0.045em",
                                    margin: "0 auto 12px",
                                    fontWeight: 800,
                                }, children: ["You don\u2019t have to carry it ", _jsx("span", { style: { color: "#D58A12" }, children: "alone." })] }), _jsx("p", { style: { color: "#77746E", fontSize: 15, lineHeight: 1.7, margin: "0 auto", maxWidth: 490 }, children: "Share what\u2019s on your heart. We\u2019ll help you find the words for a prayer, any time of day." })] }), _jsxs("section", { "aria-labelledby": "prophecy-title", style: {
                            position: "relative",
                            overflow: "hidden",
                            display: "flex",
                            alignItems: "center",
                            gap: 18,
                            color: "#FFFFFF",
                            background: "linear-gradient(115deg, #121A2D 0%, #202640 100%)",
                            borderRadius: 22,
                            padding: "23px 27px",
                            marginBottom: 20,
                            boxShadow: "0 12px 30px rgba(10,15,30,.14)",
                        }, children: [_jsx("div", { "aria-hidden": "true", style: {
                                    flex: "0 0 48px",
                                    height: 48,
                                    display: "grid",
                                    placeItems: "center",
                                    background: "rgba(245,166,35,.14)",
                                    color: "#F5A623",
                                    border: "1px solid rgba(245,166,35,.25)",
                                    borderRadius: 15,
                                    fontSize: 23,
                                }, children: "\u2728" }), _jsxs("div", { children: [_jsx("p", { style: { color: "#F5A623", fontSize: 10, fontWeight: 800, letterSpacing: ".15em", margin: "0 0 6px" }, children: "TODAY'S PROPHECY" }), _jsxs("h2", { id: "prophecy-title", style: { fontSize: 16, lineHeight: 1.5, fontWeight: 600, margin: 0 }, children: ["\u201CBe still, and know that I am God.\u201D ", _jsx("span", { style: { color: "#B7BAC4", fontWeight: 400 }, children: "\u2014 Psalm 46:10" })] }), _jsx("p", { style: { color: "#B7BAC4", fontSize: 12, lineHeight: 1.6, margin: "5px 0 0" }, children: "Take a breath. You are held, even in the waiting." })] }), _jsx("span", { "aria-hidden": "true", style: { position: "absolute", right: -22, top: -48, color: "rgba(245,166,35,.08)", fontSize: 155 }, children: "\u2733" })] }), _jsxs("form", { onSubmit: handlePray, style: { ...cardStyle, padding: "clamp(20px, 5vw, 32px)" }, children: [_jsxs("div", { className: "form-top-row", style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, marginBottom: 25 }, children: [_jsxs("div", { children: [_jsx("h2", { style: { fontSize: 19, letterSpacing: "-.02em", margin: 0 }, children: "What\u2019s on your heart?" }), _jsx("p", { style: { color: "#88847E", fontSize: 13, margin: "5px 0 0" }, children: "Every prayer begins with a moment of honesty." })] }), _jsxs("label", { style: { display: "grid", gap: 6, minWidth: 130 }, children: [_jsx("span", { style: { ...labelStyle, fontSize: 11, color: "#77746E" }, children: "PRAY IN" }), _jsx("select", { value: language, onChange: (event) => setLanguage(event.target.value), "aria-label": "Choose prayer language", style: {
                                                    height: 39,
                                                    padding: "0 30px 0 11px",
                                                    border: "1px solid #E9E2D8",
                                                    background: "#FFFCF8",
                                                    borderRadius: 10,
                                                    color: "#0A0F1E",
                                                    font: "inherit",
                                                    fontSize: 13,
                                                    fontWeight: 600,
                                                    cursor: "pointer",
                                                }, children: languages.map((item) => (_jsx("option", { value: item.code, children: item.name }, item.code))) })] })] }), _jsxs("fieldset", { style: { border: 0, padding: 0, margin: "0 0 24px" }, children: [_jsxs("legend", { style: { ...labelStyle, marginBottom: 11 }, children: ["Choose a topic ", _jsx("span", { style: { color: "#9B968F", fontWeight: 400 }, children: "(optional)" })] }), _jsx("div", { className: "category-grid", style: { display: "flex", flexWrap: "wrap", gap: 9 }, children: topics.map((item) => {
                                            const selected = topic === item.name;
                                            return (_jsxs("button", { type: "button", "aria-pressed": selected, onClick: () => setTopic(selected ? null : item.name), style: {
                                                    display: "inline-flex",
                                                    alignItems: "center",
                                                    gap: 7,
                                                    padding: "9px 12px",
                                                    border: `1px solid ${selected ? "#F5A623" : "#EDE6DC"}`,
                                                    borderRadius: 99,
                                                    background: selected ? "#FFF1D7" : "#FFFCF8",
                                                    color: selected ? "#8C5700" : "#55534F",
                                                    font: "inherit",
                                                    fontSize: 12,
                                                    fontWeight: selected ? 700 : 500,
                                                    cursor: "pointer",
                                                    transition: "all .18s ease",
                                                }, children: [_jsx("span", { "aria-hidden": "true", style: { color: selected ? "#C47A00" : "#9A8B76", fontSize: 15, lineHeight: 1 }, children: item.icon }), item.name] }, item.name));
                                        }) })] }), _jsx("label", { htmlFor: "prayer-request", style: { ...labelStyle, display: "block", marginBottom: 10 }, children: "Your prayer request" }), _jsx("textarea", { id: "prayer-request", value: request, onChange: (event) => setRequest(event.target.value), maxLength: 1200, placeholder: "Share as much or as little as you\u2019d like\u2026", rows: 5, style: {
                                    display: "block",
                                    width: "100%",
                                    minHeight: 140,
                                    resize: "vertical",
                                    border: "1px solid #E9E2D8",
                                    borderRadius: 14,
                                    outline: "none",
                                    padding: 15,
                                    background: "#FFFCF8",
                                    color: "#0A0F1E",
                                    font: "inherit",
                                    fontSize: 14,
                                    lineHeight: 1.65,
                                    transition: "border .2s, box-shadow .2s",
                                }, onFocus: (event) => {
                                    event.currentTarget.style.borderColor = "#F5A623";
                                    event.currentTarget.style.boxShadow = "0 0 0 3px rgba(245,166,35,.13)";
                                }, onBlur: (event) => {
                                    event.currentTarget.style.borderColor = "#E9E2D8";
                                    event.currentTarget.style.boxShadow = "none";
                                } }), _jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginTop: 8 }, children: [_jsx("span", { style: { color: "#98938B", fontSize: 11 }, children: "Your words stay private." }), _jsxs("span", { style: { color: "#98938B", fontSize: 11 }, children: [request.length, "/1200"] })] }), error && (_jsx("p", { role: "alert", style: { color: "#A33131", background: "#FFF0EE", borderRadius: 10, padding: "11px 13px", margin: "16px 0 0", fontSize: 13, lineHeight: 1.5 }, children: error })), _jsxs("button", { type: "submit", disabled: isLoading, style: {
                                    width: "100%",
                                    minHeight: 54,
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    gap: 10,
                                    marginTop: 21,
                                    border: 0,
                                    borderRadius: 13,
                                    background: isLoading ? "#D9A94E" : "#F5A623",
                                    color: "#0A0F1E",
                                    font: "inherit",
                                    fontSize: 15,
                                    fontWeight: 800,
                                    boxShadow: "0 7px 16px rgba(245,166,35,.22)",
                                    cursor: isLoading ? "wait" : "pointer",
                                    transition: "transform .18s, background .18s",
                                }, children: [_jsx("span", { "aria-hidden": "true", children: isLoading ? "✦" : "🙏" }), isLoading ? "Preparing your prayer…" : "Pray For Me Now"] }), _jsx("p", { style: { textAlign: "center", color: "#9A958D", fontSize: 11, lineHeight: 1.5, margin: "13px 0 0" }, children: "A gentle companion for prayer, not a replacement for professional care." })] }), prayer && (_jsxs("section", { "aria-labelledby": "prayer-result-title", "aria-live": "polite", style: { ...cardStyle, padding: "clamp(20px, 5vw, 30px)", marginTop: 20, borderTop: "3px solid #F5A623" }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }, children: [_jsx("span", { "aria-hidden": "true", style: { width: 40, height: 40, display: "grid", placeItems: "center", borderRadius: 13, background: "#FFF1D7", fontSize: 20 }, children: "\uD83D\uDD4A\uFE0F" }), _jsxs("div", { children: [_jsx("h2", { id: "prayer-result-title", style: { fontSize: 18, margin: 0 }, children: "A prayer for you" }), _jsxs("p", { style: { color: "#969087", fontSize: 12, margin: "4px 0 0" }, children: ["Made with care \u00B7 ", language] })] })] }), _jsx("p", { style: { color: "#45434A", fontSize: 15, lineHeight: 1.85, whiteSpace: "pre-wrap", margin: "0 0 21px" }, children: prayer }), _jsxs("div", { className: "result-actions", style: { display: "flex", gap: 10 }, children: [_jsxs("button", { type: "button", onClick: handleListen, style: { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 42, padding: "0 15px", border: "1px solid #E9E2D8", borderRadius: 11, background: "#FFFCF8", color: "#0A0F1E", font: "inherit", fontSize: 13, fontWeight: 700, cursor: "pointer" }, children: [_jsx("span", { "aria-hidden": "true", children: isSpeaking ? "◼" : "▶" }), isSpeaking ? "Stop listening" : "Listen"] }), _jsxs("button", { type: "button", onClick: handleShare, style: { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 42, padding: "0 15px", border: "1px solid #C8E6D2", borderRadius: 11, background: "#EFF9F2", color: "#176A3A", font: "inherit", fontSize: 13, fontWeight: 700, cursor: "pointer" }, children: [_jsx("span", { "aria-hidden": "true", children: "\u2197" }), "Share on WhatsApp"] })] })] }))] }), _jsx("footer", { style: { maxWidth: 900, margin: "28px auto 0", padding: "0 24px", textAlign: "center", color: "#A19B91", fontSize: 11 }, children: "A quiet moment. A little hope. Whenever you need it." }), _jsx("style", { children: `
        * { box-sizing: border-box; }
        button:focus-visible, select:focus-visible, a:focus-visible { outline: 3px solid rgba(245,166,35,.65); outline-offset: 3px; }
        @media (max-width: 600px) {
          .page-content { padding: 30px 16px 0 !important; }
          .form-top-row { align-items: flex-start !important; flex-direction: column; }
          .form-top-row label { width: 100%; }
          .form-top-row select { width: 100%; }
          .category-grid { gap: 8px !important; }
          .result-actions { flex-direction: column; }
          .result-actions button { width: 100%; }
        }
      ` })] }));
}
