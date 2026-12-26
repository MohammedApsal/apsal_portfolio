import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { SiteNav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Experience, Skills } from "@/components/site/background";
import { About } from "@/components/site/about";
import { SelectedWork } from "@/components/site/selected-work";
import { Services } from "@/components/site/services";
import { Process } from "@/components/site/process";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { ChatLauncher } from "@/components/site/chat-launcher";
const title = "Mohammed Apsal M | AI Automation Specialist & Full-Stack Developer";
const description =
  "Explore websites, mobile apps, e-commerce and AI workflows by Mohammed Apsal M, a full-stack developer and AI automation specialist in Chennai.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://apsalautomation.com/" },
      { property: "og:image", content: "https://apsalautomation.com/social-preview.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Mohammed Apsal M, AI Automation Specialist and Full-Stack Developer",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: "https://apsalautomation.com/social-preview.png" },
    ],
    links: [{ rel: "canonical", href: "https://apsalautomation.com/" }],
  }),
  component: Index,
});
function Index() {
  return (
    <div className="portfolio-site portfolio-home min-h-screen bg-background">
      <SiteNav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <SelectedWork />
        <Services />
        <About />
        <Experience />
        <Skills />
        <Process />
        <Contact />
      </main>
      <Footer />
      <Toaster />
      <ChatLauncher />
    </div>
  );
}
