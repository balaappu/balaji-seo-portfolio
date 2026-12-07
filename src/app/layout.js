import "./globals.css";

export const metadata = {
  title: "Balaji S | SEO Analyst & Local SEO Portfolio",
  description: "Balaji S — SEO Analyst with 1.5+ years of experience in technical SEO, Local SEO, on-page and off-page SEO. Explore evidence-backed SEO case studies, project results, skills and resume.",
  metadataBase: new URL("https://balaji-seo-portfolio.netlify.app"),
  openGraph: {
    title: "Balaji S | SEO Analyst & Local SEO Portfolio",
    description: "Practical SEO experience, client case studies and measurable search performance results.",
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
