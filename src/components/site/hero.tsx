import type { PointerEvent } from "react";
import { ArrowDown, ArrowUpRight, CodeXml, MapPin, Workflow } from "lucide-react";
import { PORTFOLIO_CONTACT } from "@/lib/portfolio-contact";
import { BookingSample } from "./booking-sample";
import { HeroDots } from "./hero-dots";

const tools = [
  ["n8n", "n8n"],
  ["react", "React"],
  ["gemini", "Gemini"],
  ["supabase", "supabase"],
  ["whatsapp-icon", "WhatsApp"],
  ["nodejs", "Node.js"],
];

function moveArtwork(event: PointerEvent<HTMLDivElement>) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const stage = event.currentTarget;
  const rect = stage.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  stage.style.setProperty("--art-x", (x * 21).toFixed(1) + "px");
  stage.style.setProperty("--art-y", (y * 17).toFixed(1) + "px");
}

function resetArtwork(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--art-x");
  event.currentTarget.style.removeProperty("--art-y");
}

export function Hero() {
  return (
    <>
      <section id="home" className="automation-hero">
        <HeroDots />
        <div className="site-container automation-hero-layout">
          <div className="automation-hero-copy">
            <h1>
              <span>AI automation</span>{" "}
              <span>
                &amp;{" "}
                <em>
                  full-stack dev.
                  <svg
                    className="ink-stroke"
                    viewBox="0 0 420 26"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      pathLength="1"
                      d="M5 20 Q183 -3 414 12 Q356 12 285 20"
                      stroke="currentColor"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </em>
              </span>
            </h1>
            <p className="hero-summary">
              I’m Mohammed Apsal M, a full-stack developer in Chennai. I build websites, online
              stores and AI assistants that answer questions and book appointments.
            </p>
            <div className="automation-hero-actions">
              <a href="#contact" className="site-button-primary">
                Free consultation <ArrowUpRight size={19} aria-hidden="true" />
              </a>
              <a href="#selected-work" className="work-jump">
                See my work <ArrowDown size={18} aria-hidden="true" />
              </a>
            </div>
            <div className="availability">
              <span>Available for projects</span>
              <span>
                <MapPin size={16} aria-hidden="true" /> {PORTFOLIO_CONTACT.location}
              </span>
            </div>
          </div>
          <div className="portrait-stage" onPointerMove={moveArtwork} onPointerLeave={resetArtwork}>
            <div className="portrait-orbit" aria-hidden="true" />
            <div className="portrait-token code-token" aria-hidden="true">
              <CodeXml />
            </div>
            <div className="portrait-token workflow-token" aria-hidden="true">
              <Workflow />
            </div>
            <div className="portrait-disc">
              <img
                src="/images/apsal-portrait-cutout.webp"
                alt="Mohammed Apsal M"
                width={960}
                height={1433}
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <svg
              className="portrait-lines"
              aria-hidden="true"
              viewBox="0 0 70 70"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
            >
              <path pathLength="1" d="M13 50 Q23 49 36 53 M17 19 Q32 28 43 41 M48 8 Q49 21 56 31" />
            </svg>
            <div className="portrait-hello" aria-hidden="true">
              Hey, I’m Apsal!
              <svg
                viewBox="0 0 96 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  pathLength="1"
                  d="M86 6 C88 42 42 60 39 35 C37 20 70 30 46 47 Q32 57 7 49 M20 41 L5 49 L17 61"
                />
              </svg>
            </div>
            <BookingSample />
          </div>
        </div>
      </section>
      <div className="tool-band">
        <div className="site-container">
          <ul aria-label="Tools I build with">
            {tools.map(([slug, label]) => (
              <li key={slug}>
                <img src={`/tools/${slug}.svg`} alt="" width="32" height="32" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
