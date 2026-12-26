import { lazy, Suspense, useState } from "react";
import { LoaderCircle, MessageSquareText } from "lucide-react";
const ChatWidget = lazy(() =>
  import("./chat-widget").then((module) => ({ default: module.ChatWidget })),
);
export function ChatLauncher() {
  const [loaded, setLoaded] = useState(false);
  if (loaded)
    return (
      <Suspense
        fallback={
          <button
            type="button"
            disabled
            className="portfolio-chat-toggle"
            aria-label="Loading AI assistant"
          >
            <LoaderCircle size={22} className="animate-spin" aria-hidden="true" />
          </button>
        }
      >
        <ChatWidget initiallyOpen />
      </Suspense>
    );
  return (
    <button
      type="button"
      className="portfolio-chat-toggle"
      onClick={() => setLoaded(true)}
      aria-label="Open AI assistant"
    >
      <MessageSquareText size={23} aria-hidden="true" />
    </button>
  );
}
