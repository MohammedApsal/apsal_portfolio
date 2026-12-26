import type { Enquiry } from "./enquiry";

export const serviceChoices = [
  { value: "AI Workflow Automation", label: "Workflow automation" },
  { value: "Website Development", label: "Websites & full-stack development" },
  { value: "AI Agents & Customer Support", label: "AI chatbots & customer support" },
  { value: "AI Voice Assistant", label: "AI voice assistant" },
  { value: "CRM Automation", label: "Lead qualification & follow-up" },
  { value: "E-commerce", label: "E-commerce & Shopify" },
  { value: "Mobile App Development", label: "Mobile app development" },
  { value: "Digital Marketing & Lead Generation", label: "Digital marketing" },
  { value: "Not Sure Yet", label: "Not sure yet" },
] as const;
export type ServiceChoice = (typeof serviceChoices)[number]["value"];

// The existing intake accepts a fixed list of categories. Keep the exact
// request in the description for new types, without changing the live script.
export function enquiryCategory(service: ServiceChoice): Enquiry["service"] {
  if (service === "E-commerce") return "Website Development";
  if (service === "Mobile App Development") return "Not Sure Yet";
  return service;
}

export function prepareEnquiry(data: Enquiry, service: ServiceChoice): Enquiry {
  const category = enquiryCategory(service);
  return {
    ...data,
    service: category,
    details: category === service ? data.details : service + "\n\n" + data.details,
  };
}
