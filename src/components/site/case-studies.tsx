import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CONSULTATION_CTA } from "@/lib/portfolio-contact";
import {
  featuredProjectIds,
  findProject,
  projectHref,
  projects,
  type PortfolioProject,
} from "@/lib/projects";
import { LinkedInDemo } from "./linkedin-demo";
import { Reveal } from "./reveal";
import { Heading, Section } from "./section";

const featuredProjects = featuredProjectIds
  .map(findProject)
  .filter((project) => project !== undefined);
const projectOrder = [
  ...projects.filter((project) => project.website),
  ...featuredProjects,
  ...projects.filter((project) => !project.website && !featuredProjects.includes(project)),
];

const workflowSteps: Record<string, string[]> = {
  "enquiry-automation": [
    "Website enquiry",
    "Apps Script + Google Sheets",
    "Receipt + email notification",
  ],
  "lead-generation": ["Research request", "n8n + Apify", "Structured Google Sheets list"],
  "hr-leave": [
    "Leave request in chat",
    "HR review in Google Sheets",
    "Decision via WhatsApp or Telegram",
  ],
};

function ProjectVisual({ project }: { project: PortfolioProject }) {
  return project.image ? (
    <img
      src={project.image}
      alt={project.alt}
      width={1919}
      height={918}
      loading="lazy"
      decoding="async"
    />
  ) : (
    <div className="project-mini-flow" aria-label={`${project.title}: workflow overview`}>
      {(workflowSteps[project.id] ?? project.steps).map((step, i) => (
        <div className="mini-flow-step" key={step}>
          {i > 0 && <span aria-hidden="true">↓</span>}
          <div>{step}</div>
        </div>
      ))}
      <small>Workflow overview · Illustrated</small>
    </div>
  );
}

export function CaseStudies() {
  const [filter, setFilter] = useState("All");
  const visible = projectOrder.filter(
    (project) => filter === "All" || (filter === "Websites" ? !!project.website : !project.website),
  );
  useEffect(() => {
    // Fragments never reach the server. Card IDs also provide a no-JavaScript fallback.
    const followLegacyLink = () => {
      let id: string;
      try {
        id = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return;
      }
      const project = findProject(id);
      if (project) window.location.replace(projectHref(project.id));
    };
    followLegacyLink();
    window.addEventListener("hashchange", followLegacyLink);
    return () => window.removeEventListener("hashchange", followLegacyLink);
  }, []);

  return (
    <Section id="case-studies" className="projects-page">
      <a href="/#home" className="text-link mb-8">
        <span aria-hidden="true">←</span> Back to Home
      </a>
      <Heading as="h1" title="Projects">
        Explore the websites I helped build, try a sample leave request or listen to my AI
        receptionist book an appointment.
      </Heading>
      <div className="work-filters" role="group" aria-label="Filter projects">
        {["All", "Websites", "AI automation"].map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
        <span aria-live="polite">{visible.length} projects</span>
      </div>
      <div className="project-grid">
        {visible.map((project, i) => (
          <Reveal key={project.id} delay={i * 35}>
            <article id={project.id} className="project-card panel">
              <a
                href={projectHref(project.id)}
                style={project.website ? { viewTransitionName: `site-${project.id}` } : undefined}
                className={
                  project.website ? "project-image-link site-preview" : "project-image-link"
                }
                aria-label={`View case study: ${project.title}`}
              >
                <ProjectVisual project={project} />
                <span className="image-action">
                  <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </a>
              <div className="project-content">
                <h2>
                  <a href={projectHref(project.id)}>{project.title}</a>
                </h2>
                <p className="card-description">{project.summary}</p>
                <div className="tool-tags">
                  {project.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
                <div className="project-card-footer">
                  {project.website ? (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      Visit site <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : project.id === "hr-leave" && project.demo ? (
                    <LinkedInDemo href={project.demo} />
                  ) : (
                    <p>{project.status}</p>
                  )}
                  <a href={projectHref(project.id)} className="text-link">
                    View Case Study <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="projects-enquiry panel">
        <div>
          <h2>What would you like to build?</h2>
          <p className="card-description">
            Tell me about a website, app or workflow you have in mind.
          </p>
        </div>
        <a href="/#contact" className="site-button-primary">
          {CONSULTATION_CTA} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}
