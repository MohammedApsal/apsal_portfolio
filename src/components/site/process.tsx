import { Reveal } from "./reveal";
import { Heading, Section } from "./section";
const steps = [
  ["Discover", "We walk through what a customer needs to do and where they get stuck today."],
  ["Plan and quote", "You get a plan with the tools, timeline and cost before I start building."],
  ["Build and test", "I build a working version and test the main steps on desktop and mobile."],
  ["Hand over", "I launch the project and walk your team through updates and common issues."],
];
export function Process() {
  return (
    <>
      <Section id="process" className="process-section">
        <Heading title="How I work" />
        <ol className="process-timeline">
          {steps.map(([title, desc], i) => (
            <Reveal as="li" key={title} delay={i * 125}>
              <span className="process-number" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </Reveal>
          ))}
        </ol>
      </Section>
      <Section id="values">
        <Heading title="What you can expect" />
        <dl className="value-list">
          {[
            ["Clear updates", "I share progress and flag decisions that need your input."],
            [
              "Transparent pricing",
              "You see the scope and quote before work begins. We agree on any changes together.",
            ],
            [
              "Support after launch",
              "We decide what maintenance and follow-up you’ll need at handover.",
            ],
            [
              "Fast pages",
              "I check loading speed, mobile layouts and how search engines read the page.",
            ],
            [
              "Careful testing",
              "I check real tasks, including what happens when someone makes a mistake.",
            ],
            [
              "Agreed milestones",
              "We set review dates and a launch target so you can plan around delivery.",
            ],
          ].map(([title, desc], index) => (
            <Reveal key={title} delay={(index % 3) * 70}>
              <dt>{title}</dt>
              <dd>{desc}</dd>
            </Reveal>
          ))}
        </dl>
      </Section>
    </>
  );
}
