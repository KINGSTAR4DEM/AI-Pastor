import { jsx as _jsx } from "react/jsx-runtime";
import "./globals.css";
export const metadata = {
    title: "AI Pastor — A prayer companion, anytime",
    description: "A gentle, 24/7 companion for prayer, reflection, and hope.",
};
export default function RootLayout({ children }) {
    return (_jsx("html", { lang: "en", children: _jsx("body", { style: { margin: 0, fontFamily: "Arial, Helvetica, sans-serif", WebkitFontSmoothing: "antialiased" }, children: children }) }));
}
