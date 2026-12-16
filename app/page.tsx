import type { Metadata } from "next";
import Image from "next/image";
import { Montserrat, Dancing_Script } from "next/font/google";
import * as icons from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { profile, contact, projects, experience, education, whatIDo } from "@/data/profile";
import Motion from "./Motion";
import ThemeToggle from "./ui/ThemeToggle";
import { GoogleAdsLogo, RedisLogo } from "./ui/BrandLogos";
import { DeveloperIllustration, MailIllustration } from "./ui/Illustrations";
import { StackDiagram } from "./ui/StackDiagram";
import "./ui/light.css";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--lf-font", display: "swap" });
const script = Dancing_Script({ subsets: ["latin"], weight: "700", variable: "--lf-script", display: "swap" });

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.seoDescription,
};

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;
const delay = (i: number, step = 0.08): CSSVars => ({ "--d": `${i * step}s` });

const techIcons: [string, SimpleIcon][] = [
  ["Node.js", icons.siNodedotjs],
  ["TypeScript", icons.siTypescript],
  ["JavaScript", icons.siJavascript],
  ["Express", icons.siExpress],
  ["GraphQL", icons.siGraphql],
  ["MySQL", icons.siMysql],
  ["PostgreSQL", icons.siPostgresql],
  ["Redis", icons.siRedis],
  ["RabbitMQ", icons.siRabbitmq],
  ["Elasticsearch", icons.siElasticsearch],
  ["Docker", icons.siDocker],
  ["Nginx", icons.siNginx],
  ["PM2", icons.siPm2],
  ["Git", icons.siGit],
  ["Next.js", icons.siNextdotjs],
  ["PHP", icons.siPhp],
  ["Laravel", icons.siLaravel],
  ["CodeIgniter", icons.siCodeigniter],
  ["Google Ads", icons.siGoogleads],
];

// Very dark brand colours are drawn in the text colour so they stay visible in dark mode.
const iconFill = (hex: string) => {
  const n = parseInt(hex, 16);
  const lum = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum < 60 ? "currentColor" : `#${hex}`;
};

function Icon({ icon, size = 20 }: { icon: SimpleIcon; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
}

const LinkedInPath =
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z";
const PhonePath =
  "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z";

function Socials() {
  const telHref = `tel:${contact.phone.replace(/\s/g, "")}`;
  return (
    <div className="lf-socials">
      <a href={contact.github} target="_blank" rel="noopener" aria-label="GitHub" style={{ background: "#333" }}>
        <Icon icon={icons.siGithub} size={18} />
      </a>
      <a href={contact.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" style={{ background: "#0e76a8" }}>
        <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden="true"><path d={LinkedInPath} fill="currentColor" /></svg>
      </a>
      <a href={`mailto:${contact.email}`} aria-label="Email" style={{ background: "#ea4335" }}>
        <Icon icon={icons.siGmail} size={17} />
      </a>
      <a href={telHref} aria-label="Phone" style={{ background: "#16a34a" }}>
        <svg viewBox="0 0 24 24" width={17} height={17} aria-hidden="true"><path d={PhonePath} fill="currentColor" /></svg>
      </a>
    </div>
  );
}

const companyColors = ["#6d28d9", "#0e7490", "#c2410c"];
const initials = (s: string) => s.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
const projectEmoji: Record<string, string> = { Adtunez: "📈", Ranktunez: "🔎", SocialBlaze: "📣" };

const impact = [
  { emoji: "💸", value: "50%", label: "server cost cut through real-time processing" },
  { emoji: "🧩", value: "20+", label: "microservices running in production" },
  { emoji: "📊", value: "Millions", label: "advertising records processed" },
  { emoji: "🚀", value: "4–8", label: "releases a month with Docker + CI/CD" },
];

export default function LightPortfolio() {
  const first = profile.name.split(" ")[0];

  return (
    <div className={`v2 ${montserrat.variable} ${script.variable}`} suppressHydrationWarning>
      <script
        dangerouslySetInnerHTML={{
          __html: "try{if(localStorage.getItem('lf-theme')==='dark')document.currentScript.parentElement.classList.add('dark')}catch(e){}",
        }}
      />
      <Motion />

      {/* HEADER */}
      <header className="lf-header">
        <div className="lf-wrap lf-header-inner">
          <a href="#top" className="lf-logo">
            <span className="lf-logo-brk">&lt;</span>
            <span className="lf-logo-name">{first}</span>
            <span className="lf-logo-brk">/&gt;</span>
          </a>
          <nav className="lf-nav">
            <a href="#skills">Skills</a>
            <a href="#experience">Work Experiences</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact Me</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="top">
        {/* GREETING */}
        <section className="lf-wrap lf-greeting">
          <div className="lf-greeting-text">
            <h1 className="rise" style={delay(0)}>
              {/* Full name and role for search engines and screen readers; not shown on screen. */}
              <span className="sr-only">{profile.name}, {profile.role}. </span>
              Hi all, I&apos;m {first} <span className="lf-wave" aria-hidden="true">👋</span>
            </h1>
            <p className="lf-greeting-sub rise" style={delay(1)}>
              A passionate {profile.role} 🚀 with 7+ years of building scalable Node.js systems:
              event-driven microservices, high-volume data pipelines and multi-tenant SaaS platforms.
            </p>
            <div className="rise" style={delay(2)}><Socials /></div>
            <div className="lf-buttons rise" style={delay(3)}>
              <a className="lf-btn" href="#contact">Contact me</a>
              <a className="lf-btn" href={profile.resume} target="_blank" rel="noopener">Download my resume</a>
            </div>
          </div>
          <div className="lf-greeting-art rise" style={delay(2)}>
            <div className="lf-photo">
              <div className="lf-photo-blob" aria-hidden="true" />
              <div className="lf-photo-frame">
                <Image src={profile.photo} alt={`Photo of ${profile.name}`} width={900} height={1200} priority />
              </div>
              <span className="lf-chip lf-chip-1">⚡ 7+ years</span>
              <span className="lf-chip lf-chip-2">
                <span style={{ color: `#${icons.siNodedotjs.hex}`, display: "inline-flex" }}><Icon icon={icons.siNodedotjs} size={16} /></span> Node.js
              </span>
              <span className="lf-chip lf-chip-3">🧩 20+ microservices</span>
            </div>
          </div>
        </section>

        {/* WHAT I DO */}
        <section id="skills" className="lf-wrap lf-section">
          <h2 data-reveal>What I do</h2>
          <p className="lf-caps" data-reveal>Crazy about building backends that scale and never sleep</p>
          <div className="lf-skills">
            <ul className="lf-icons" data-reveal>
              {techIcons.map(([name, icon], i) => (
                <li key={name} style={{ ...delay(i, 0.03), color: iconFill(icon.hex) }} title={name}>
                  {icon === icons.siGoogleads ? <GoogleAdsLogo size={34} /> : icon === icons.siRedis ? <RedisLogo size={34} /> : <Icon icon={icon} size={34} />}
                  <span>{name}</span>
                </li>
              ))}
            </ul>
            <ul className="lf-bullets">
              {whatIDo.map((w, i) => (
                <li key={w} data-reveal style={delay(i)}>
                  <span aria-hidden="true">⚡</span> {w}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* STACK IN ACTION */}
        <section id="stack" className="lf-wrap lf-section">
          <h2 data-reveal>My stack in action ⚙️</h2>
          <p className="lf-caps" data-reveal>Every skill, wired together the way I build production systems</p>
          <div className="lf-stack-card" data-reveal>
            <StackDiagram />
          </div>
        </section>

        {/* IMPACT */}
        <section className="lf-wrap lf-section">
          <h2 className="lf-center" data-reveal>Impact in numbers 🏆</h2>
          <p className="lf-caps lf-center" data-reveal>Results from systems I&apos;ve designed and shipped</p>
          <div className="lf-impact">
            {impact.map((m, i) => (
              <div className="lf-impact-card" key={m.label} data-reveal style={delay(i)}>
                <span className="lf-impact-emoji">{m.emoji}</span>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="lf-wrap lf-section">
          <h2 data-reveal>Experiences</h2>
          <div className="lf-exp">
            {experience.map((e, i) => (
              <article className="lf-exp-card" key={e.company} data-reveal style={delay(i)}>
                <div className="lf-exp-banner" style={{ background: companyColors[i % companyColors.length] }}>
                  <span className="lf-exp-company">{e.company}</span>
                </div>
                <div className="lf-exp-logo" style={{ color: companyColors[i % companyColors.length] }}>
                  {initials(e.company)}
                </div>
                <div className="lf-exp-body">
                  <h3>{e.role}</h3>
                  <p className="lf-exp-date">{e.period} · {e.location}</p>
                  <ul>
                    {e.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="lf-wrap lf-section">
          <h2 data-reveal>Big Projects</h2>
          <p className="lf-caps" data-reveal>Products I&apos;ve built the backend for</p>
          <div className="lf-projects">
            {projects.map((p, i) => (
              <article className="lf-project" key={p.name} data-reveal style={delay(i)}>
                <div className="lf-project-img">
                  {p.images[0] ? (
                    <Image src={p.images[0].src} alt={p.images[0].alt} width={1500} height={763} />
                  ) : (
                    <div className="lf-project-ph"><span>{projectEmoji[p.name] ?? "✨"}</span></div>
                  )}
                </div>
                <div className="lf-project-body">
                  <h3>{projectEmoji[p.name]} {p.name}</h3>
                  <p className="lf-project-head">{p.headline}</p>
                  <p className="lf-project-desc">{p.description}</p>
                  <details className="lf-built">
                    <summary>What I built <span>({p.highlights.length})</span></summary>
                    <ul>
                      {p.highlights.map((h) => <li key={h}>{h}</li>)}
                    </ul>
                  </details>
                  <div className="lf-chips">
                    {p.stack.slice(0, 8).map((t) => <span key={t}>{t}</span>)}
                  </div>
                  <a className="lf-btn lf-btn-sm" href={p.url} target="_blank" rel="noopener">Visit website</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="lf-wrap lf-section">
          <h2 data-reveal>Education</h2>
          <div className="lf-edu-row">
            <div className="lf-edu">
              {education.map((ed, i) => (
                <div className="lf-edu-card" key={ed.degree} data-reveal style={delay(i)}>
                  <div className="lf-edu-logo">🎓</div>
                  <div>
                    <h3>{ed.school}</h3>
                    <p className="lf-edu-degree">{ed.degree}</p>
                    <p className="lf-edu-year">{ed.level} · {ed.year}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="lf-edu-art" data-reveal>
              <DeveloperIllustration />
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="lf-wrap lf-section lf-contact">
          <div>
            <h2 data-reveal>Reach Out to me! ☎️</h2>
            <p className="lf-caps" data-reveal>Discuss a project or just want to say hi? My inbox is open for all.</p>
            <a className="lf-contact-big" href={`tel:${contact.phone.replace(/\s/g, "")}`} data-reveal>{contact.phone}</a>
            <a className="lf-contact-mail" href={`mailto:${contact.email}`} data-reveal>{contact.email}</a>
            <div data-reveal><Socials /></div>
          </div>
          <div className="lf-contact-art" data-reveal>
            <MailIllustration />
          </div>
        </section>
      </main>

      <footer className="lf-footer">
        <p>Made with ❤️ by {profile.name}</p>
      </footer>
    </div>
  );
}
