export const metadata = {
  title: "Trading Academy Pro",
  description: "Advanced Trading Platform"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ background: "#0b0f19", color: "white", fontFamily: "Arial" }}>
        {children}
      </body>
    </html>
  );
}
