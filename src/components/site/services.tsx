import {
  ArrowUpRight,
  Check,
  GitBranch,
  MessagesSquare,
  Plus,
  Workflow,
  Smartphone,
  Code2,
  ShoppingBag,
  Megaphone,
} from "lucide-react";
import type { ServiceChoice } from "@/lib/service-choices";
import { Heading, Section } from "./section";

const services = [
  {
    icon: Workflow,
    title: "Workflow automation",
    desc: "Connect your apps so your team can stop copying the same details from one place to another.",
    items: [
      "n8n workflows, APIs, and webhooks",
      "Google Sheets, Airtable, and CRM updates",
      "Notifications and recurring tasks",
    ],
    cta: "Discuss a workflow",
    service: "AI Workflow Automation",
  },
  {
    icon: Code2,
    title: "Website development",
    desc: "Give people a clear path from discovering your business to making an enquiry or using your product.",
    items: [
      "Landing pages and corporate websites",
      "Full-stack web apps and SaaS products",
      "REST APIs, databases, testing and deployment",
    ],
    cta: "Discuss a website",
    service: "Website Development",
  },
  {
    icon: GitBranch,
    title: "Lead qualification and follow-up",
    desc: "Collect the details your sales team needs and flag enquiries that deserve a personal reply.",
    items: [
      "Capture and qualify incoming enquiries",
      "Route leads and update your CRM",
      "Set up email or WhatsApp follow-up",
    ],
    cta: "Discuss lead automation",
    service: "CRM Automation",
  },
  {
    icon: MessagesSquare,
    title: "AI chatbots and voice assistants",
    desc: "Help customers find approved business information and route requests to the right workflow or person.",
    items: [
      "LLM integrations and voice workflows",
      "Document search and grounded answers with RAG",
      "Appointment requests and human handoffs",
    ],
    cta: "Discuss an AI assistant",
    service: "AI Agents & Customer Support",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce",
    desc: "Help customers find a product, compare variations and complete a purchase on any screen.",
    items: [
      "Shopify and custom stores",
      "Product search, filters and collections",
      "Wishlists, shopping carts and customer accounts",
    ],
    cta: "Discuss an online store",
    service: "E-commerce",
  },
  {
    icon: Smartphone,
    title: "Mobile app development",
    desc: "Build an app for customers or staff who need to use your service on the go.",
    items: [
      "Cross-platform apps with React Native",
      "Android and iOS interfaces",
      "Account access and API integration",
    ],
    cta: "Discuss a mobile app",
    service: "Mobile App Development",
  },
  {
    icon: Megaphone,
    title: "Digital marketing",
    desc: "Connect search, social posts and ads to a landing page with one clear next step.",
    items: [
      "Search engine optimisation (SEO)",
      "Social media and captioned videos",
      "Ad campaigns and lead generation",
    ],
    cta: "Discuss a campaign",
    service: "Digital Marketing & Lead Generation",
  },
] satisfies Array<{
  icon: typeof Workflow;
  title: string;
  desc: string;
  items: string[];
  cta: string;
  service: ServiceChoice;
}>;

export function Services() {
  return (
    <Section id="services">
      <div className="service-layout">
        <Heading title="Services">
          From a customer’s first visit to the follow-up email, I build the website and the systems
          that keep things moving.
        </Heading>
        <div className="service-list">
          {services.map((item, index) => (
            <article className="service-card panel" key={item.title}>
              <details open={index === 0}>
                <summary>
                  <item.icon size={26} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <Plus size={23} aria-hidden="true" />
                </summary>
                <div className="service-body">
                  <p>{item.desc}</p>
                  <ul>
                    {item.items.map((entry) => (
                      <li key={entry}>
                        <Check size={17} aria-hidden="true" />
                        {entry}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="text-link"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("select-service", { detail: item.service }),
                      )
                    }
                  >
                    {item.cta} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </details>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
