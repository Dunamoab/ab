import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronRight,
  Code2,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Phone,
  Send,
  Smartphone,
  Sparkles,
  Sun,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

const skills = [
  "Flutter",
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "MySQL",
  "REST APIs",
  "Git / GitHub",
  "WordPress",
  "Graphic Design",
];

const softSkills = ["UI Design", "UX Design", "Team Player", "Analytical", "Creative", "Leadership", "Communication"];

const portfolioTechnologies = ["React", "TypeScript", "Vite", "Tailwind CSS", "Lucide Icons", "Responsive UI"];

const cvText = `ABEL GEBRE
FULL STACK DEVELOPER

Contact
Ethiopia | +251 922 556 994 | hagasimos77@gmail.com
GitHub: https://github.com/Dunamoab

ABOUT
Motivated Full Stack Developer with hands-on experience building web and mobile applications using Flutter, React, Node.js, Express.js, PostgreSQL, and MySQL. Currently a fifth-year Software Engineering student seeking a Software Engineer, Full Stack Developer, or Flutter Developer role.

EXPERIENCE
Software Engineering Intern — LT Software Engineering PLC
June 23, 2025 – September 10, 2025
Contributed to a logistics mobile application and researched application security, testing, payment integration, project management tools, and application design tools.

Full Stack Developer — Church Management System
Built a React frontend, Node.js/Express backend, PostgreSQL database, authentication, and CRUD operations.

SKILLS
Flutter, React, Node.js, Express.js, PostgreSQL, MySQL, REST APIs, Git/GitHub

EDUCATION
B.Sc. in Software Engineering (5th Year)
CGPA: 3.37/4.00
Expected Graduation: 17/01/2027

Languages: English (fluent), Amharic (fluent)
`;

const experience = [
  {
    period: "JUN — SEP 2025",
    role: "Software Engineering Intern",
    company: "LT Software Engineering PLC",
    description:
      "Contributed to a logistics mobile application and researched application security, testing, payment integration, and project management tools.",
    tags: ["Flutter", "Application testing", "Security research"],
  },
  {
    period: "PROJECT WORK",
    role: "Full Stack Developer",
    company: "Church Management System",
    description:
      "Built a complete management platform with a React frontend, Node.js/Express backend, PostgreSQL database, authentication, and CRUD operations.",
    tags: ["React", "Express", "PostgreSQL"],
  },
];

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.18em] text-[#6b777a] dark:text-[#9ab0a8]">
      <span className="h-px w-8 bg-[#d1d8d2] dark:bg-[#466158]" />
      {children}
    </div>
  );
}

export default function Index() {
  const [isDark, setIsDark] = useState(() => localStorage.getItem("abel-theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    localStorage.setItem("abel-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const downloadCv = () => {
    const blob = new Blob([cvText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "abel-gebre-cv.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="overflow-hidden bg-[#f8f9f6] text-[#162330] transition-colors duration-300 dark:bg-[#101817] dark:text-[#edf5ef]">
      <section className="relative min-h-[740px] border-b border-[#dfe4df] bg-[#f8f9f6] dark:border-[#2c443e] dark:bg-[#101817]">
        <div className="absolute -right-20 top-28 h-96 w-96 rounded-full bg-[#e6f0e8] blur-3xl dark:bg-[#17352d]" />
        <div className="absolute left-[44%] top-0 h-full w-px bg-[#e1e6e1] dark:bg-[#29423a]" />
        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-10">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#162f2b] font-mono text-sm font-medium text-white">AG</span>
            <span className="hidden text-sm font-extrabold tracking-tight sm:block">abel gebre</span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-[#526065] md:flex dark:text-[#b3c7c0]">
            <a href="#about" className="transition hover:text-[#0d6058]">About</a>
            <a href="#work" className="transition hover:text-[#0d6058]">Experience</a>
            <a href="#skills" className="transition hover:text-[#0d6058]">Skills</a>
            <a href="#contact" className="transition hover:text-[#0d6058]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setIsDark((value) => !value)} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} className="grid h-10 w-10 place-items-center rounded-full border border-[#bdc8c0] transition hover:border-[#0d6058] hover:bg-[#eef7f0] dark:border-[#47635b] dark:hover:bg-[#203a34]">
              {isDark ? <Sun className="h-4 w-4 text-[#98d9b4]" /> : <Moon className="h-4 w-4 text-[#526065]" />}
            </button>
            <button type="button" onClick={downloadCv} className="hidden items-center gap-2 rounded-full border border-[#bdc8c0] px-4 py-2.5 text-sm font-bold transition hover:border-[#0d6058] hover:bg-[#eef7f0] sm:inline-flex dark:border-[#47635b] dark:hover:bg-[#203a34]"><Download className="h-4 w-4" /> CV</button>
            <a href="mailto:hagasimos77@gmail.com" className="group inline-flex items-center gap-2 rounded-full border border-[#bdc8c0] px-4 py-2.5 text-sm font-bold transition hover:border-[#0d6058] hover:bg-[#0d6058] hover:text-white dark:border-[#47635b]">
              Let&apos;s talk <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </header>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-16 lg:grid-cols-[1.25fr_0.75fr] lg:px-10 lg:pb-28 lg:pt-24">
          <div>
            <div className="mb-8 flex items-end gap-4">
              <div className="h-40 w-40 overflow-hidden rounded-full border-4 border-white bg-[#dcebe0] shadow-float ring-8 ring-[#dcebe0]/70 dark:border-[#d3e7dc] dark:bg-[#28483d] dark:ring-[#28483d]/70 sm:h-52 sm:w-52">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fd1582d7bbb864212beab740e79a3acd0%2F0ec72977724e43679e13d1142072c667?format=webp&width=800&height=1200"
                  alt="Abel Gebre"
                  className="h-full w-full object-cover object-center transition duration-500 hover:scale-105"
                />
              </div>
              <div className="pb-1 font-mono text-[11px] font-medium tracking-[0.16em] text-[#9ab0a8]">HELLO, I&apos;M ABEL<span className="ml-1 text-[#0d766b]">↗</span></div>
            </div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#cfe1d5] bg-[#eef7f0] px-3 py-1.5 font-mono text-[11px] font-medium tracking-wide text-[#276555] dark:border-[#3d6655] dark:bg-[#193a30] dark:text-[#b8dfc5]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3cb47d]" />
              OPEN TO OPPORTUNITIES
            </div>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-[#9ab0a8]">Software Engineer · Ethiopia</p>
            <h1 className="max-w-3xl text-[clamp(3.25rem,8vw,7.4rem)] font-extrabold leading-[0.9] tracking-[-0.075em] text-[#162330] dark:text-[#edf5ef]">
              I build clear,
              <br />
              useful digital
              <span className="relative ml-3 inline-block text-[#0d766b]">systems<span className="absolute -bottom-3 left-0 h-2 w-full -rotate-1 rounded-full bg-[#b9dfc7]" /></span>.
            </h1>
            <p className="mt-9 max-w-xl text-lg leading-8 text-[#526065] dark:text-[#b3c7c0]">
              Full Stack Developer and fifth-year Software Engineering student creating thoughtful web and mobile products with modern, dependable technology.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-[#162f2b] px-5 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#0d6058]">
                View my work <ArrowDownRight className="h-4 w-4" />
              </a>
              <button type="button" onClick={downloadCv} className="inline-flex items-center gap-2 rounded-full border border-[#bdc8c0] bg-white px-5 py-3.5 text-sm font-bold transition hover:-translate-y-0.5 hover:border-[#162f2b] dark:border-[#47635b] dark:bg-[#1b2b28] dark:hover:border-[#98d9b4]"><Download className="h-4 w-4" /> Download CV</button>
              <a href="https://github.com/Dunamoab" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#bdc8c0] bg-white px-5 py-3.5 text-sm font-bold transition hover:-translate-y-0.5 hover:border-[#162f2b] dark:border-[#47635b] dark:bg-[#1b2b28]">
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>
          </div>

          <div className="self-end lg:pl-10">
            <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-[#162f2b] p-7 text-white shadow-float sm:p-9">
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border-[22px] border-[#2c6b62]" />
              <Sparkles className="relative h-6 w-6 text-[#98d9b4]" />
              <p className="relative mt-14 font-mono text-[11px] font-medium tracking-[0.18em] text-[#9cbdb7]">CURRENT FOCUS</p>
              <p className="relative mt-3 text-3xl font-extrabold leading-tight tracking-[-0.04em]">Web & mobile experiences that solve real problems.</p>
              <div className="relative mt-12 flex items-center justify-between border-t border-white/15 pt-5 text-sm text-[#c1d6d1]">
                <span>Based in Ethiopia</span>
                <MapPin className="h-4 w-4 text-[#98d9b4]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-8 mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[0.72fr_1.28fr] lg:px-10 lg:py-32 dark:bg-[#101817]">
        <div><SectionLabel>01 / ABOUT ME</SectionLabel></div>
        <div>
          <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.03] tracking-[-0.055em] sm:text-5xl dark:text-[#edf5ef]">A developer grounded in curiosity and collaboration.</h2>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#59676a] dark:text-[#b3c7c0]">I enjoy taking ideas from a rough brief to a working product—whether that means shaping a responsive interface, connecting REST APIs, or designing the database behind it. I bring care, steady learning, and a practical team mindset to each project.</p>
          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#dfe4df] bg-[#dfe4df] dark:border-[#2c443e] dark:bg-[#2c443e] sm:grid-cols-4">
            {[['5th', 'Year student'], ['3.37', 'CGPA / 4.00'], ['2+', 'Core projects'], ['2', 'Languages']].map(([value, label]) => <div key={label} className="bg-[#f8f9f6] px-5 py-6 dark:bg-[#182623]"><p className="text-3xl font-extrabold tracking-[-0.06em] text-[#0d766b]">{value}</p><p className="mt-1 text-xs font-semibold text-[#697779]">{label}</p></div>)}
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-8 border-y border-[#dfe4df] bg-[#eef3ee] dark:border-[#2c443e] dark:bg-[#15221f]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <SectionLabel>02 / SELECTED EXPERIENCE</SectionLabel>
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-xl text-4xl font-extrabold leading-[1.03] tracking-[-0.055em] sm:text-5xl dark:text-[#edf5ef]">Building where engineering meets impact.</h2>
            <p className="max-w-sm text-base leading-7 text-[#59676a] dark:text-[#b3c7c0]">Hands-on experience across mobile development, product research, and full-stack web applications.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {experience.map((item, index) => <article key={item.role} className="group flex min-h-[350px] flex-col rounded-[1.75rem] border border-[#d8e0d9] bg-[#f8f9f6] p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-float dark:border-[#2c443e] dark:bg-[#182623] sm:p-9">
              <div className="flex items-start justify-between"><span className="font-mono text-[11px] tracking-[0.14em] text-[#6b777a]">{item.period}</span><span className="grid h-10 w-10 place-items-center rounded-full bg-[#dcebe0] text-[#0d766b]"><BriefcaseBusiness className="h-5 w-5" /></span></div>
              <div className="mt-auto"><p className="text-sm font-bold text-[#0d766b]">{item.company}</p><h3 className="mt-2 text-2xl font-extrabold tracking-[-0.04em]">{item.role}</h3><p className="mt-4 leading-7 text-[#59676a]">{item.description}</p><div className="mt-7 flex flex-wrap gap-2">{item.tags.map((tag) => <span key={tag} className="rounded-full border border-[#d5ddd6] px-3 py-1.5 text-xs font-bold text-[#526065]">{tag}</span>)}</div></div>
            </article>)}
          </div>
        </div>
      </section>

      <section id="skills" className="scroll-mt-8 mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[0.72fr_1.28fr] lg:px-10 lg:py-32 dark:bg-[#101817]">
        <div><SectionLabel>03 / TOOLKIT</SectionLabel><h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.055em] dark:text-[#edf5ef]">The tools I use to make ideas real.</h2></div>
        <div className="grid gap-3 sm:grid-cols-2">
          {skills.map((skill, index) => <div key={skill} className="flex items-center justify-between rounded-2xl border border-[#dfe4df] bg-white px-5 py-5 transition hover:border-[#a1b7a7] hover:bg-[#f2f8f3] dark:border-[#2c443e] dark:bg-[#182623] dark:hover:border-[#5d8a78]"><span className="font-bold">{skill}</span><span className="font-mono text-xs text-[#8b9997]">0{index + 1}</span></div>)}
          <div className="sm:col-span-2 mt-3 grid gap-4 rounded-2xl bg-[#172f2b] p-6 text-white sm:grid-cols-3 sm:p-7">
            <div className="flex items-center gap-3"><Code2 className="h-5 w-5 text-[#98d9b4]" /><span className="text-sm font-bold">Frontend</span></div><div className="flex items-center gap-3"><Database className="h-5 w-5 text-[#98d9b4]" /><span className="text-sm font-bold">Backend & data</span></div><div className="flex items-center gap-3"><Smartphone className="h-5 w-5 text-[#98d9b4]" /><span className="text-sm font-bold">Mobile apps</span></div>
          </div>
          <div className="sm:col-span-2 mt-8 border-t border-[#dfe4df] pt-8 dark:border-[#2c443e]"><div className="mb-5 flex items-center justify-between"><p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#6b777a]">THIS PORTFOLIO IS BUILT WITH</p><Code2 className="h-4 w-4 text-[#0d766b]" /></div><div className="flex flex-wrap gap-2">{portfolioTechnologies.map((technology) => <span key={technology} className="rounded-full border border-[#cfdad1] bg-[#f2f8f3] px-3.5 py-2 text-xs font-bold text-[#276555] dark:border-[#3c5a50] dark:bg-[#1d332e] dark:text-[#a9d9bd]">{technology}</span>)}</div></div>
          <div className="sm:col-span-2 mt-4 rounded-2xl border border-[#dfe4df] bg-[#f8f9f6] p-6 dark:border-[#2c443e] dark:bg-[#182623]"><div className="mb-4 flex items-center justify-between"><p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#6b777a]">SOFT SKILLS</p><Sparkles className="h-4 w-4 text-[#0d766b]" /></div><div className="flex flex-wrap gap-2">{softSkills.map((skill) => <span key={skill} className="rounded-full bg-[#e5f0e7] px-3.5 py-2 text-xs font-bold text-[#276555] dark:bg-[#28483d] dark:text-[#b8dfc5]">{skill}</span>)}</div></div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-8 bg-[#ddede1] dark:bg-[#19342d]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <SectionLabel>04 / GET IN TOUCH</SectionLabel>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div><h2 className="max-w-3xl text-5xl font-extrabold leading-[0.95] tracking-[-0.07em] sm:text-7xl">Let&apos;s create something <span className="text-[#0d766b]">useful.</span></h2><p className="mt-7 max-w-xl text-lg leading-8 text-[#526065]">I&apos;m looking for a Software Engineer, Full Stack Developer, or Flutter Developer role where I can contribute and continue growing.</p><a href="mailto:hagasimos77@gmail.com" className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#162f2b] px-5 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#0d6058]">Send an email <Send className="h-4 w-4" /></a></div>
            <div className="rounded-[1.5rem] bg-[#f8f9f6] p-6 sm:p-7 dark:border dark:border-[#2c443e] dark:bg-[#182623]"><p className="mb-5 font-mono text-[11px] font-medium tracking-[0.16em] text-[#6b777a]">CONTACT DETAILS</p><a className="group flex items-center gap-4 border-t border-[#dfe4df] py-4" href="mailto:hagasimos77@gmail.com"><Mail className="h-5 w-5 text-[#0d766b]" /><span className="flex-1 font-semibold">hagasimos77@gmail.com</span><ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" /></a><a className="group flex items-center gap-4 border-t border-[#dfe4df] py-4" href="tel:+251922556994"><Phone className="h-5 w-5 text-[#0d766b]" /><span className="flex-1 font-semibold">+251 922 556 994</span><ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" /></a><a className="group flex items-center gap-4 border-t border-[#dfe4df] py-4" href="https://github.com/Dunamoab" target="_blank" rel="noreferrer"><Github className="h-5 w-5 text-[#0d766b]" /><span className="flex-1 font-semibold">github.com/Dunamoab</span><ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" /></a><a className="group flex items-center gap-4 border-y border-[#dfe4df] py-4" href="https://www.linkedin.com/in/dunamo" target="_blank" rel="noreferrer"><Linkedin className="h-5 w-5 text-[#0d766b]" /><span className="flex-1 font-semibold">linkedin.com/in/dunamo</span><ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" /></a></div>
          </div>
        </div>
      </section>
      <footer className="bg-[#162f2b] px-6 py-10 text-sm text-[#b8cfca] lg:px-10"><div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center"><Link to="/" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#dcebe0] font-mono text-sm font-medium text-[#162f2b]">AG</span><span className="text-sm font-extrabold tracking-tight text-white">abel gebre</span></Link><nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold"><a href="#about" className="transition hover:text-white">About</a><a href="#work" className="transition hover:text-white">Experience</a><a href="#skills" className="transition hover:text-white">Skills</a><a href="#contact" className="transition hover:text-white">Contact</a></nav><div className="flex items-center gap-2"><button type="button" onClick={() => setIsDark((value) => !value)} className="grid h-10 w-10 place-items-center rounded-full border border-[#47635b] transition hover:bg-[#27463e]" aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}>{isDark ? <Sun className="h-4 w-4 text-[#98d9b4]" /> : <Moon className="h-4 w-4" />}</button><button type="button" onClick={downloadCv} className="inline-flex items-center gap-2 rounded-full border border-[#47635b] px-4 py-2.5 text-xs font-bold transition hover:bg-[#27463e]"><Download className="h-4 w-4" /> Download CV</button></div></div><div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 sm:flex-row"><span>© {new Date().getFullYear()} Abel Gebre</span><div className="flex items-center gap-4"><a href="https://www.linkedin.com/in/dunamo" target="_blank" rel="noreferrer" className="transition hover:text-white">LinkedIn</a><a href="https://github.com/Dunamoab" target="_blank" rel="noreferrer" className="transition hover:text-white">GitHub</a><span className="font-mono text-xs tracking-wide">FULL STACK DEVELOPER</span></div></div></div></footer>
    </main>
  );
}
