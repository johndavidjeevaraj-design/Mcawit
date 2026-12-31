import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://mcawit.com"),
  title: {
    default: "MCAWIT Technologies — Building What Comes Next",
    template: "%s | MCAWIT Technologies",
  },
  description:
    "MCAWIT Technologies explores and builds intelligent digital products, software, and emerging technology.",
  openGraph: {
    title: "MCAWIT Technologies",
    description:
      "Building intelligent digital products and exploring what comes next.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
