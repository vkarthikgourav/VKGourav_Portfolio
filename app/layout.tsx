import "./globals.css";
import Background from "../components/Background";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { site } from "../lib/data";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font" });
const description = "Explore Karthik's portfolio, software projects, technical skills and interests in Go, backend engineering, distributed systems and emerging AI technologies.";
export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Karthik | Backend Developer & Computer Science Student", template: "%s | Karthik" },
  description, keywords: ["Karthik Gourav Visinigiri", "VKG", "Go developer", "backend developer", "distributed systems", "Andhra University"], authors: [{ name: site.name }], alternates: { canonical: "./" },
  openGraph: { title: site.name, description, type: "website" }, twitter: { card: "summary_large_image" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const person = { "@context": "https://schema.org", "@type": "Person", name: site.name, url: site.url, jobTitle: "Computer Science Student", alumniOf: "Andhra University", knowsAbout: ["Go", "Backend Engineering", "Distributed Systems", "AI Engineering"], sameAs: [site.github, site.linkedin] };
  return <html lang="en" className={font.variable}>
    <body>
      <Background />
      <nav className="sticky top-0 z-10 flex flex-wrap gap-4 justify-center items-center p-3 border-b border-[var(--line)] bg-[var(--bg)]">
        <Link href="/" className="font-black text-[var(--blue)]"><span className="bg-[#6650C4] text-white rounded-lg px-2 py-1">VKG</span></Link>
        {["About", "Projects", "Skills", "Contact"].map(x => <Link key={x} href={`/#${x.toLowerCase()}`}>{x}</Link>)}
        
      </nav>
      <main className="max-w-4xl mx-auto px-5">{children}</main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    </body>
  </html>;
}
