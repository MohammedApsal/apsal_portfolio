import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { CONSULTATION_CTA } from "@/lib/portfolio-contact";
import type { PortfolioProject } from "@/lib/projects";
import { EnquiryWorkflowPreview } from "./enquiry-workflow-preview";
import { EnquiryRecording } from "./enquiry-recording";
import { LinkedInDemo } from "./linkedin-demo";
import { LeaveExample } from "./leave-example";
import { VoiceArchitecture } from "./voice-architecture";
import { VoiceRecordings } from "./voice-recordings";

export function ProjectDetail({ project }: { project: PortfolioProject }) {
  const isLeaveProject = project.id === "hr-leave";
  const isVoiceProject = project.id === "voice-assistant-project";

  return (
    <section id={project.id} className="project-detail-page site-section">
      <div className="project-detail-intro">
        <div className="site-container">
          <a href="/projects" className="text-link project-back">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Projects
          </a>
          <div className={project.website ? "web-intro" : undefined}>
            <header className="project-detail-heading">
              <h1>{project.title}</h1>
              <p className="section-description">{project.summary}</p>
              <p className="work-status">{project.status}</p>
              {project.website && (
                <a
                  href={project.website}
                  className="site-button-primary"
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit live website <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
              {isLeaveProject && project.demo && <LinkedInDemo href={project.demo} primary />}
              {isVoiceProject && (
                <a href="#voice-booking" className="site-button-primary">
                  Watch the booking demo <ArrowDown size={17} aria-hidden="true" />
                </a>
              )}
            </header>
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noreferrer"
                style={{ viewTransitionName: `site-${project.id}` }}
                aria-label={`Open ${project.title} website`}
              >
                <img alt={project.alt} src={project.image} fetchPriority="high" />
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="site-container">
        <article className="case-study-detail panel">
          {project.id === "enquiry-automation" && (
            <>
              <EnquiryWorkflowPreview />
              <EnquiryRecording
                durationLabel="0:59 walkthrough"
                note="Silent walkthrough · edited for privacy. Recorded on 17 October 2026 using the earlier n8n version. The current enquiry backend uses Google Apps Script."
                steps={[
                  {
                    time: "00:00",
                    label: "Choose a service and describe the project. The email field is masked.",
                  },
                  {
                    time: "00:20",
                    label: "Add optional business details. Contact information is hidden.",
                  },
                  { time: "00:34", label: "Submit the enquiry and wait for the result." },
                  { time: "00:41", label: "The website confirms that the enquiry was received." },
                  { time: "00:44", label: "The matching n8n execution shows Succeeded." },
                  {
                    time: "00:48",
                    label:
                      "Google Sheets contains the saved lead and Notification Status: Sent. Identifying cells are masked.",
                  },
                  {
                    time: "00:54",
                    label:
                      "Gmail shows the owner notification. Contact details and the enquiry ID are masked.",
                  },
                ]}
              />
            </>
          )}
          {isLeaveProject && <LeaveExample />}
          {isVoiceProject && <VoiceRecordings />}
          <div className="case-study-grid">
            <section>
              <h2>Business problem</h2>
              <p>{project.problem}</p>
            </section>
            <section>
              <h2>{project.website ? "What we built" : "What I built"}</h2>
              <p>{project.contribution}</p>
            </section>
            <section>
              <h2>{project.website ? "Features" : "Tools & integrations"}</h2>
              <div className="tool-tags">
                {project.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </section>
            <section>
              <h2>How it works</h2>
              <ol>
                {project.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>
            <section>
              <h2>{project.website ? "Try it on the site" : "Testing & evidence"}</h2>
              <p>{project.testing}</p>
              {!isLeaveProject && project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="text-link mt-4">
                  Watch Demo on LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </section>
            <section>
              <h2>{project.website ? "What visitors can do" : "Outcome & current status"}</h2>
              <p>{project.outcome}</p>
            </section>
          </div>
          {!project.website && project.image && (
            <figure className="case-study-figure">
              <a
                href={project.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`View full workflow image: ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  width={1919}
                  height={918}
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <figcaption>
                <span>Actual implementation screenshot</span>
                <a href={project.image} target="_blank" rel="noreferrer" className="text-link">
                  View Workflow Image <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          )}
          {isVoiceProject && <VoiceArchitecture />}
        </article>
        <div className="project-detail-actions">
          <a href="/projects" className="text-link">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Projects
          </a>
          <a href="/#contact" className="site-button-primary">
            {CONSULTATION_CTA} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
