import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  LoaderCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { enquirySchema, INDUSTRY_OPTIONS, BUDGET_OPTIONS, type Enquiry } from "@/lib/enquiry";
import { PORTFOLIO_CONTACT } from "@/lib/portfolio-contact";
import {
  serviceChoices,
  enquiryCategory,
  prepareEnquiry,
  type ServiceChoice,
} from "@/lib/service-choices";
import { Reveal } from "./reveal";
import { Heading, Section } from "./section";

const mapQuery = encodeURIComponent(PORTFOLIO_CONTACT.location);

const emptyForm: Omit<Enquiry, "service"> & { service: ServiceChoice } = {
  name: "",
  company: "",
  email: "",
  whatsapp: "",
  service: "Not Sure Yet",
  industry: "Other",
  budget: "Prefer to discuss",
  details: "",
  website: "",
};
type EnquiryField = Exclude<keyof Enquiry, "website">;
type FieldErrors = Partial<Record<EnquiryField, string>>;

export function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const focusInvalidField = useRef(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const pendingSubmission = useRef<{ payload: string; id: string } | null>(null);
  const [feedback, setFeedback] = useState<{ text: string; error: boolean } | null>(null);
  useEffect(() => {
    const chooseService = (event: Event) => {
      const requestedService = (event as CustomEvent<string>).detail;
      const service = serviceChoices.find(({ value }) => value === requestedService)?.value;
      if (service) setForm((current) => ({ ...current, service }));
    };
    window.addEventListener("select-service", chooseService);
    return () => window.removeEventListener("select-service", chooseService);
  }, []);
  useEffect(() => {
    if (!focusInvalidField.current) return;
    focusInvalidField.current = false;

    const field = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    if (!field) return;
    const disclosure = field.closest("details");
    if (disclosure) disclosure.open = true;
    field.focus({ preventScroll: true });
    field.scrollIntoView({ block: "center", behavior: "instant" });
  }, [fieldErrors]);

  const change = (key: keyof Enquiry, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (key !== "website" && fieldErrors[key]) {
      setFieldErrors((current) => {
        const remaining = { ...current };
        delete remaining[key];
        return remaining;
      });
    }
  };
  const errorAttributes = (field: EnquiryField) =>
    fieldErrors[field]
      ? { "aria-invalid": true, "aria-describedby": `enquiry-${field}-error` }
      : {};
  const fieldError = (field: EnquiryField) =>
    fieldErrors[field] && (
      <p className="field-error" id={`enquiry-${field}-error`}>
        {fieldErrors[field]}
      </p>
    );

  const validated = () => {
    const result = enquirySchema.safeParse({ ...form, service: enquiryCategory(form.service) });
    setFeedback(null);
    if (!result.success) {
      const errors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof Enquiry | undefined;
        if (field && field !== "website") errors[field] ??= issue.message;
      }
      focusInvalidField.current = Object.keys(errors).length > 0;
      setFieldErrors(errors);
      if (!focusInvalidField.current) {
        setFeedback({ text: "Please check the enquiry fields and try again.", error: true });
      }
      return null;
    }
    const data = prepareEnquiry(result.data, form.service);
    if (data.details.length > 3000) {
      setFieldErrors({
        details:
          "Please shorten the project description by " +
          (data.details.length - 3000) +
          " characters.",
      });
      focusInvalidField.current = true;
      return null;
    }
    return data;
  };
  const openDraft = () => {
    const data = validated();
    if (!data) return;
    const body = [
      "Name: " + data.name,
      "Business: " + (data.company || "Not provided"),
      "Email: " + data.email,
      "WhatsApp: " + (data.whatsapp || "Not provided"),
      "Service: " + form.service,
      "Industry: " + data.industry,
      "Budget: " + data.budget,
      "",
      "Business challenge:",
      data.details,
    ].join("\n");
    window.location.href =
      "mailto:" +
      PORTFOLIO_CONTACT.email +
      "?subject=" +
      encodeURIComponent("Free consultation request — " + form.service) +
      "&body=" +
      encodeURIComponent(body);
    setFeedback({
      text: "Your email draft is ready to open. Review and send it in your email app; the website has not sent it. If your email app did not open, use the email or WhatsApp link.",
      error: false,
    });
  };
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const data = validated();
    if (!data) return;
    setBusy(true);
    try {
      const payload = JSON.stringify(data);
      if (pendingSubmission.current?.payload !== payload)
        pendingSubmission.current = { payload, id: window.crypto.randomUUID() };
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": pendingSubmission.current.id,
        },
        body: payload,
        signal: AbortSignal.timeout(30000),
      });
      const result = (await response.json()) as { message?: string };
      setFeedback({
        text: result.message || "We could not confirm receipt. Please use email or WhatsApp.",
        error: !response.ok,
      });
      if (response.ok) {
        pendingSubmission.current = null;
        setForm(emptyForm);
      }
    } catch {
      setFeedback({
        text: "We could not confirm that your enquiry was received. Please use an email draft or WhatsApp.",
        error: true,
      });
    } finally {
      setBusy(false);
    }
  };
  return (
    <Section id="contact">
      <div className="contact-layout">
        <div>
          <Heading title="Request a free consultation">
            Tell me what you want to build or automate. We’ll talk through the scope, timeline and
            what a first version could look like.
          </Heading>
          <Reveal>
            <div className="contact-details">
              <a href={`mailto:${PORTFOLIO_CONTACT.email}`}>
                <Mail size={18} aria-hidden="true" />
                {PORTFOLIO_CONTACT.email}
              </a>
              <a href="tel:+919952337599">
                <Phone size={18} aria-hidden="true" />
                {PORTFOLIO_CONTACT.phone}
              </a>
              <a
                className="contact-location"
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={18} aria-hidden="true" />
                {PORTFOLIO_CONTACT.location}
                <span className="sr-only">Open in Google Maps in a new tab</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <div className="flex gap-6 mt-2">
                <a href={PORTFOLIO_CONTACT.linkedInUrl} target="_blank" rel="noreferrer">
                  <Linkedin size={17} aria-hidden="true" />
                  LinkedIn
                </a>
                <a href={PORTFOLIO_CONTACT.githubUrl} target="_blank" rel="noreferrer">
                  <Github size={17} aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </div>
            <a
              href={PORTFOLIO_CONTACT.projectWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="site-button-secondary mt-8"
            >
              <MessageCircle size={17} aria-hidden="true" /> Message me on WhatsApp{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <iframe
              className="contact-map"
              title={`Map of ${PORTFOLIO_CONTACT.location}`}
              src={`https://www.google.com/maps?q=${mapQuery}&z=11&output=embed`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </Reveal>
        </div>
        <Reveal delay={80}>
          <form
            id="project-enquiry"
            ref={formRef}
            method="post"
            noValidate
            onSubmit={submit}
            className="enquiry-form panel"
            aria-describedby="enquiry-help enquiry-next-step"
          >
            <h3>Tell me about your project</h3>
            <p id="enquiry-help" className="form-help">
              Fields marked * are required.
            </p>
            <p id="enquiry-next-step" className="form-help">
              I’ll review your request and reply to arrange a free consultation.
            </p>
            <div className="form-fields">
              <div>
                <label htmlFor="enquiry-name">Full name *</label>
                <input
                  id="enquiry-name"
                  name="name"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  className="form-field"
                  {...errorAttributes("name")}
                  value={form.name}
                  onChange={(e) => change("name", e.target.value)}
                  placeholder="Your full name"
                />
                {fieldError("name")}
              </div>

              <div>
                <label htmlFor="enquiry-email">Email address *</label>
                <input
                  id="enquiry-email"
                  name="email"
                  required
                  type="email"
                  maxLength={254}
                  autoComplete="email"
                  className="form-field"
                  {...errorAttributes("email")}
                  value={form.email}
                  onChange={(e) => change("email", e.target.value)}
                  placeholder="you@business.com"
                />
                {fieldError("email")}
              </div>

              <div className="form-wide">
                <label htmlFor="enquiry-service">Service of interest *</label>
                <select
                  id="enquiry-service"
                  name="service"
                  required
                  className="form-field"
                  {...errorAttributes("service")}
                  value={form.service}
                  onChange={(e) => change("service", e.target.value)}
                >
                  {serviceChoices.map((choice) => (
                    <option key={choice.value} value={choice.value}>
                      {choice.label}
                    </option>
                  ))}
                </select>
                {fieldError("service")}
              </div>

              <div className="form-wide">
                <label htmlFor="enquiry-details">Project description *</label>
                <textarea
                  id="enquiry-details"
                  name="details"
                  rows={4}
                  minLength={15}
                  maxLength={3000}
                  required
                  className="form-field"
                  {...errorAttributes("details")}
                  value={form.details}
                  onChange={(e) => change("details", e.target.value)}
                  placeholder="What would you like to improve? Tell me about your goal or current process."
                />
                {fieldError("details")}
              </div>
              <details className="optional-fields form-wide">
                <summary>
                  Add phone, budget and business details <span>(optional)</span>
                </summary>
                <div className="form-fields">
                  <div>
                    <label htmlFor="enquiry-company">
                      Business name <span>(optional)</span>
                    </label>
                    <input
                      id="enquiry-company"
                      name="company"
                      maxLength={150}
                      autoComplete="organization"
                      className="form-field"
                      {...errorAttributes("company")}
                      value={form.company}
                      onChange={(e) => change("company", e.target.value)}
                      placeholder="Your business"
                    />
                    {fieldError("company")}
                  </div>
                  <div>
                    <label htmlFor="enquiry-whatsapp">
                      WhatsApp number <span>(optional)</span>
                    </label>
                    <input
                      id="enquiry-whatsapp"
                      name="whatsapp"
                      type="tel"
                      maxLength={30}
                      autoComplete="tel"
                      className="form-field"
                      {...errorAttributes("whatsapp")}
                      value={form.whatsapp}
                      onChange={(e) => change("whatsapp", e.target.value)}
                      placeholder="+91…"
                    />
                    {fieldError("whatsapp")}
                  </div>
                  <div>
                    <label htmlFor="enquiry-industry">
                      Industry <span>(optional)</span>
                    </label>
                    <select
                      id="enquiry-industry"
                      name="industry"
                      className="form-field"
                      {...errorAttributes("industry")}
                      value={form.industry}
                      onChange={(e) => change("industry", e.target.value)}
                    >
                      {INDUSTRY_OPTIONS.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                    {fieldError("industry")}
                  </div>
                  <div>
                    <label htmlFor="enquiry-budget">
                      Budget range <span>(optional)</span>
                    </label>
                    <select
                      id="enquiry-budget"
                      name="budget"
                      className="form-field"
                      {...errorAttributes("budget")}
                      value={form.budget}
                      onChange={(e) => change("budget", e.target.value)}
                    >
                      {BUDGET_OPTIONS.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                    {fieldError("budget")}
                  </div>
                </div>
              </details>
              <div hidden aria-hidden="true">
                <label htmlFor="enquiry-website">Website</label>
                <input
                  id="enquiry-website"
                  name="website"
                  autoComplete="off"
                  tabIndex={-1}
                  value={form.website}
                  onChange={(e) => change("website", e.target.value)}
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={busy}
              className="site-button-primary mt-6 w-full disabled:opacity-60"
            >
              {busy ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Sending
                  request…
                </>
              ) : (
                <>
                  Send consultation request <ArrowUpRight size={16} aria-hidden="true" />
                </>
              )}
            </button>
            {feedback && (
              <div
                role={feedback.error ? "alert" : "status"}
                className="form-feedback"
                data-error={feedback.error}
              >
                {feedback.text}
              </div>
            )}
            <div className="form-fallback">
              <button type="button" disabled={busy} onClick={openDraft}>
                Prepare an email draft instead
              </button>
              <span className="text-[10px] text-muted-foreground">
                You review and send the draft.
              </span>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
