import { Github, Linkedin } from "lucide-react";
import Link from "next/link";
import Preview from "../components/Preview";
import { ContactForm } from "../components/Client";
import { projects, site } from "../lib/data";
import { about, facts, headline, skills, certificates } from "../lib/content";

export default function Home() {
  return <>
    <section className="grid md:grid-cols-[1fr_270px] gap-8 items-center">
      <div>
        <p className="chip inline-block mb-5"><span className="beat inline-block w-2 h-2 rounded-full bg-green-500 mr-2" />Open to software opportunities</p>
        <h1>Karthik Gourav Visinigiri</h1>
        <p className="text-xl my-5 text-[var(--muted)]">{headline}</p>
        <div className="flex flex-wrap gap-3">
          <a className="btn primary" href="#projects">Explore projects</a>
          <a className="btn" href="#contact">Contact me</a>
          <a className="btn" href="/resume.pdf" target="_blank" rel="noopener">Preview resume</a>
          <a className="btn" href="/resume.pdf" download="Karthik_Gourav_Resume.pdf">Download resume</a>
        </div>
        <p className="mt-4 flex gap-3"><a className="btn !p-3" href={site.github} aria-label="GitHub"><Github size={20} /></a><a className="btn !p-3" href={site.linkedin} aria-label="LinkedIn"><Linkedin size={20} /></a></p>
      </div>
      <div className="justify-self-center order-first md:order-none rounded-full p-1.5 bg-gradient-to-br from-[#C8B6E2] via-[#B0DDD4] to-[#F9CBB3]">
        <img src="/avatar.jpg" alt="Illustrated portrait of Karthik Gourav" width={260} height={260} className="rounded-full w-52 md:w-64" />
      </div>
    </section>
    <section id="about"><h2>About me</h2>
      <div className="grid md:grid-cols-[2fr_1fr] gap-8">
        <div className="space-y-4">{about.map(t => <p key={t}>{t}</p>)}</div>
        <dl className="card p-5 space-y-3 self-start">{facts.map(([k, v]) => <div key={k}><dt className="text-sm text-[var(--muted)]">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
      </div>
    </section>
    <section id="projects"><h2>Projects</h2>
      <div className="grid md:grid-cols-2 gap-6">{projects.map(p => <article key={p.slug} className="card">
        <Preview slug={p.slug} color={p.color} />
        <div className="p-5"><p className="text-sm">{p.kind}</p><h3 className="text-2xl font-bold">{p.name}</h3>
          <p className="my-2">{p.text}</p><p className="text-sm mb-3">{p.stack.join(", ")}</p>
          <p className="flex gap-4 font-bold"><Link href={`/projects/${p.slug}`}>Read about {p.name}</Link>
            {p.repo && <a href={site.github + p.repo}>GitHub</a>}{p.demo && <a href={p.demo}>Live demo</a>}</p>
        </div></article>)}</div>
    </section>
    <section id="skills"><h2>Skills</h2><div className="grid sm:grid-cols-2 gap-4">
      {skills.map(([k, list]) => <div key={k} className="card p-5"><h3 className="font-bold mb-3">{k}</h3><ul className="flex flex-wrap gap-2">{list.map(x => <li key={x} className="chip">{x}</li>)}</ul></div>)}
    </div></section>
    <section id="education"><h2>Education</h2>
      <p className="font-bold">B.Tech in Computer Science and Engineering</p><p>Andhra University College of Engineering, expected April 2027</p>
      <h2 className="mt-10">Certificates</h2>
      <ul className="grid sm:grid-cols-2 gap-4">{certificates.map(c => <li key={c} className="card p-5">{c}</li>)}</ul>
    </section>
    <section id="contact"><h2>Get in touch</h2><p className="mb-4"><a href={`mailto:${site.email}`}>{site.email}</a></p><ContactForm /></section>
  </>;
}
