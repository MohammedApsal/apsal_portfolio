import { ArrowUpRight, Braces, Database, Monitor, Cloud, Workflow, Sparkles } from "lucide-react";
import { Reveal } from "./reveal";
import { Section, Heading } from "./section";

const experience = [
  {
    role: "Full-stack web development",
    detail:
      "I work with clients to turn their requirements into responsive interfaces, connect APIs and databases, and test each flow before launch. My collaborative work includes NSkill India, DKN Infra, Silicon Vista and SM Enterprises.",
    link: "/#portfolio",
    label: "Explore the four websites",
  },
  {
    role: "AI automation",
    detail:
      "I build n8n workflows for research, enquiries and customer support. For this portfolio, I moved enquiry processing to Google Apps Script and tested how it handles duplicate submissions and email alerts.",
    link: "/projects/enquiry-automation",
    label: "See the enquiry workflow",
  },
  {
    role: "Content and digital marketing",
    detail:
      "I plan campaigns, design landing pages and edit captioned videos. I’ve also written three technical articles on Medium about using language models and building AI assistants that look up information in documents.",
  },
];

const skills = [
  {
    icon: Monitor,
    title: "Web & mobile",
    tools:
      "React, Next.js, React Native, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap, Vite, Shopify",
  },
  {
    icon: Braces,
    title: "Backend",
    tools: "Node.js, Java, Spring Boot, Python, FastAPI, PHP, REST APIs, webhooks",
  },
  {
    icon: Database,
    title: "Databases & reporting",
    tools:
      "SQL, MySQL, PostgreSQL, MongoDB, phpMyAdmin, Supabase, Google Sheets, Airtable, Power BI",
  },
  {
    icon: Workflow,
    title: "Automation",
    tools: "n8n, Vapi, Google Apps Script, Apify, WhatsApp, Telegram, Gmail, Google Calendar",
  },
  {
    icon: Sparkles,
    title: "AI & coding tools",
    tools:
      "OpenAI, Gemini, Claude, ChatGPT, GitHub Copilot, Amazon Q, Antigravity, prompt engineering, retrieval-augmented generation (RAG)",
  },
  {
    icon: Cloud,
    title: "Deployment",
    tools:
      "Git, GitHub, Cloudflare Workers, Vercel, Netlify, Render, Hostinger, Supabase, VPS hosting",
  },
];

export function Experience() {
  return (
    <Section id="experience">
      <div className="career-layout">
        <Heading title="Experience">
          I freelance from Chennai and work directly with clients on websites, automation and
          content.
        </Heading>
        <div className="career-list">
          {experience.map((entry) => (
            <Reveal as="article" key={entry.role}>
              <h3>{entry.role}</h3>
              <p>{entry.detail}</p>
              {entry.link && (
                <a className="text-link" href={entry.link}>
                  {entry.label} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills">
      <Heading title="Skills & tools" />
      <ul className="skill-grid">
        {skills.map(({ icon: Icon, title, tools }, index) => (
          <Reveal as="li" key={title} delay={(index % 3) * 70}>
            <Icon size={28} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{tools}</p>
          </Reveal>
        ))}
      </ul>
      <div className="credentials">
        <strong>Certifications</strong>
        <span>IBM Generative AI &amp; Prompt Engineering · 2026</span>
        <span>Google Data Analytics Professional Certificate · 2026</span>
      </div>
    </Section>
  );
}
