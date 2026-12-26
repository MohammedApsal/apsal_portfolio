import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Bell,
  CalendarCheck,
  ClipboardList,
  MessageSquareText,
  Play,
  UserCheck,
} from "lucide-react";
import { featuredProjectIds, findProject, projectHref } from "@/lib/projects";
import { LinkedInDemo } from "./linkedin-demo";
import { WebsiteGallery } from "./website-gallery";
import { Reveal } from "./reveal";
import { Heading, Section } from "./section";

const icon = (name: string) => <img alt="" src={`/tools/${name}.svg`} width="44" height="44" />;

const previews = {
  "voice-assistant-project": {
    title: "AI voice receptionist",
    steps: [<AudioLines />, icon("n8n"), icon("google-calendar")],
    result: "Appointment confirmed",
    ResultIcon: CalendarCheck,
  },
  "hr-leave": {
    title: "HR leave assistant",
    steps: [icon("whatsapp-icon"), icon("google-sheets"), <UserCheck />],
    result: "HR decision shared",
    ResultIcon: Bell,
  },
  "real-estate": {
    title: "Real estate lead scoring",
    steps: [icon("whatsapp-icon"), icon("gemini"), <MessageSquareText />],
    result: "Flag for follow-up",
    ResultIcon: MessageSquareText,
  },
  "enquiry-automation": {
    title: "Website enquiry alerts",
    steps: [<ClipboardList />, icon("google-sheets"), icon("gmail")],
    result: "Enquiry saved",
    ResultIcon: ClipboardList,
  },
};

function WorkflowIllustration({
  steps,
  result,
  ResultIcon,
}: (typeof previews)[keyof typeof previews]) {
  return (
    <Reveal className="flow-art">
      <div className="flow-diagram" aria-hidden="true">
        <span>{steps[0]}</span>
        <ArrowRight />
        <span>{steps[1]}</span>
        <ArrowRight />
        <span>{steps[2]}</span>
      </div>
      <div className="flow-result" aria-hidden="true">
        <ResultIcon size={16} />
        {result}
      </div>
    </Reveal>
  );
}

export function SelectedWork() {
  return (
    <Section id="selected-work" className="selected-work-section">
      <WebsiteGallery />
      <div className="selected-work-heading">
        <Heading title="AI automation" />
        <a href="/projects" className="text-link">
          All projects <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
      <div className="work-gallery">
        {featuredProjectIds.map((id) => {
          const project = findProject(id);
          if (!project) return null;
          const isVoice = id === "voice-assistant-project";
          const preview = previews[id];
          const { title } = preview;
          const href = projectHref(project.id);
          return (
            <article key={project.id} className="selected-work-card panel">
              <a
                href={href}
                className={`work-cover cover-${project.id}`}
                aria-label={`View case study: ${title}`}
              >
                <WorkflowIllustration {...preview} />
              </a>
              <h3>
                <a href={href}>{title}</a>
              </h3>
              <p className="card-description">{project.summary}</p>
              <p className="work-status">
                {project.id === "real-estate"
                  ? "Built workflow · Implementation preview"
                  : project.status}
              </p>
              {project.demo ? (
                <LinkedInDemo href={project.demo} />
              ) : isVoice ? (
                <a href={`${href}#voice-booking`} className="text-link">
                  <Play size={15} fill="currentColor" aria-hidden="true" /> Watch the booking demo
                </a>
              ) : (
                <a href={href} className="text-link">
                  View case study <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              )}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
