import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Process", href: "/#process" },
];

export function SiteNav({ activePage }: { activePage?: "projects" } = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
      className="site-nav fixed top-0 right-0 left-0 z-50"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-background focus:p-3 focus:text-foreground"
      >
        Skip to content
      </a>
      <div aria-hidden="true" className="reading-progress" />
      <nav aria-label="Main navigation" className="site-container">
        <a
          href="/#home"
          onClick={() => setOpen(false)}
          className="wordmark"
          aria-label="Apsal Automation home"
        >
          <svg viewBox="0 0 46 40" width="42" height="36" fill="currentColor" aria-hidden="true">
            <path d="M0 37 17 3H27L10 37Zm15 0L29.5 8 44 37H33l-4-9-4.5 9Z" />
          </svg>
          Apsal Automation
        </a>
        <div className="nav-links">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={
                activePage === "projects" && link.href === "/projects" ? "page" : undefined
              }
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a href="/#contact" onClick={() => setOpen(false)} className="nav-project-cta">
            Let’s talk <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <button
            ref={menuButton}
            aria-controls="mobile-navigation"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="menu-switch"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        inert={!open}
        aria-hidden={!open}
        className={cn("nav-drawer", open && "is-open")}
      >
        <div className="flex flex-col px-5 py-3">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={
                activePage === "projects" && link.href === "/projects" ? "page" : undefined
              }
              onClick={() => setOpen(false)}
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
