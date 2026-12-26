import { GraduationCap, Download, ArrowUpRight } from "lucide-react";
import { CONSULTATION_CTA, PORTFOLIO_CONTACT } from "@/lib/portfolio-contact";
import { Reveal } from "./reveal";
import { Section } from "./section";
export function About() {
  return (
    <Section id="about">
      <div className="about-layout">
        <Reveal className="about-portrait">
          <img
            src="/images/apsal-portrait-cutout.webp"
            alt="Mohammed Apsal M"
            width={960}
            height={1433}
            loading="lazy"
            decoding="async"
          />
          <div>
            <p>Mohammed Apsal M</p>
            <span>{PORTFOLIO_CONTACT.location}</span>
          </div>
        </Reveal>
        <Reveal className="about-copy">
          <h2>Hi, I’m Apsal.</h2>
          <div className="about-introduction">
            <p>
              I’m a <strong>full-stack developer</strong> and{" "}
              <strong>AI automation specialist</strong> based in Chennai. I work directly with
              clients, from the first sketch of a screen to the API, database and deployment.
            </p>
            <p>
              I like working on what happens after someone clicks a button. When you send an enquiry
              here, for example, the site saves it in Google Sheets and sends me an email so I can
              follow up.
            </p>
            <p className="about-secondary">
              I also share what I learn about AI and automation as I build my personal brand.
            </p>
          </div>
          <div className="education">
            <GraduationCap size={24} className="shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h3>B.Tech in Artificial Intelligence and Data Science</h3>
              <p>Saveetha University, Chennai</p>
            </div>
          </div>
          <div className="about-actions">
            <a className="text-link" href="/resume.pdf" download="Mohammed-Apsal-M-Resume.pdf">
              Download résumé <Download size={16} aria-hidden="true" />
            </a>
            <a href="#contact" className="text-link">
              {CONSULTATION_CTA} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
