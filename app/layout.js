export const metadata = { 
  title: 'AI Pastor - Pray Anytime', 
  description: 'Your 24/7 Prayer Companion in Pidgin, Yoruba, Igbo, Hausa & English',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1'
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: '#FFF7ED' }}>{children}</body>
    </html>
  );
}
