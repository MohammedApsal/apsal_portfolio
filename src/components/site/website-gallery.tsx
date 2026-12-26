import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projectHref } from "@/lib/projects";
import { websites } from "@/lib/websites";
import { Reveal } from "./reveal";
import { Heading } from "./section";

export function WebsiteGallery() {
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => {
      const start = el.scrollLeft <= 2;
      const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
      setEdges((last) => (last.start === start && last.end === end ? last : { start, end }));
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);
  function move(direction: number) {
    const el = rail.current;
    const first = el?.firstElementChild;
    const second = first?.nextElementSibling;
    if (!el || !first || !second) return;
    const distance = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    el.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section id="portfolio" aria-label="Website projects">
      <div className="rail-heading">
        <Heading title="Websites I’ve built" />
        <div className="rail-controls">
          <button
            type="button"
            aria-label="Previous website"
            aria-controls="website-list"
            disabled={edges.start}
            onClick={() => move(-1)}
          >
            <ArrowLeft size={20} />
          </button>
          <button
            type="button"
            aria-label="Next website"
            aria-controls="website-list"
            disabled={edges.end}
            onClick={() => move(1)}
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
      <ul ref={rail} className="website-list" id="website-list">
        {websites.map((site, index) => (
          <Reveal as="li" key={site.id} delay={(index % 2) * 85}>
            <a
              className="web-thumb"
              style={{ viewTransitionName: `site-${site.id}` }}
              href={projectHref(site.id)}
              aria-label={`View case study: ${site.title}`}
            >
              <span className="open-project" aria-hidden="true">
                <ArrowUpRight />
              </span>
              <img
                src={site.image}
                alt={site.alt}
                loading={index < 2 ? "eager" : "lazy"}
                decoding="async"
              />
            </a>
            <div className="web-caption">
              <h3>
                <a href={projectHref(site.id)}>{site.title}</a>
              </h3>
              <a
                className="text-link"
                href={site.website}
                aria-label={`Visit ${site.title} website`}
                target="_blank"
                rel="noreferrer"
              >
                Visit site <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <p className="card-description">{site.summary}</p>
            <a className="text-link" href={projectHref(site.id)}>
              View case study <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
