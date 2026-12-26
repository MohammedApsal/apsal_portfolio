import { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import {
  Bot,
  MessageSquareText,
  SendHorizontal,
  X,
  AlertCircle,
  RotateCcw,
  Square,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PORTFOLIO_CONTACT } from "@/lib/ai/portfolio-faq";

function portfolioUrl(url: string) {
  const prefix = "https://apsalautomation.com";
  if (url.startsWith(prefix + "/")) {
    const path = url.slice(prefix.length);
    // Keep internal links on this version of the portfolio, including previews.
    if (/^\/(?:projects(?:\/|$)|#|resume\.pdf$|$)/.test(path)) return defaultUrlTransform(path);
  }
  return /^tel:\+?[\d ()-]+$/.test(url) ? url : defaultUrlTransform(url);
}

const GREETING = "Ask me about Apsal’s websites, AI automations, services or how to get in touch.";

const SUGGESTIONS = [
  "Who is Apsal?",
  "What websites has he built?",
  "What services does he offer?",
  "What AI projects has he built?",
  "What are his skills?",
  "How can I contact him?",
  "Can he build n8n automations?",
];

const transport = new DefaultChatTransport({
  api: "/api/chat",
  prepareSendMessagesRequest: ({ messages }) => ({
    body: {
      messages: messages.slice(-20).map((message) => ({
        id: message.id,
        role: message.role,
        parts: message.parts
          .filter((part) => part.type === "text")
          .map((part) => ({
            type: "text",
            text: part.text.slice(0, message.role === "assistant" ? 6000 : 1500),
          })),
      })),
    },
  }),
  fetch: (url, options) =>
    fetch(url, {
      ...options,
      signal: AbortSignal.any([
        ...(options?.signal ? [options.signal] : []),
        AbortSignal.timeout(30000),
      ]),
    }),
});

export function ChatWidget({ initiallyOpen = false }: { initiallyOpen?: boolean }) {
  const [open, setOpen] = useState(initiallyOpen);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const closeChat = () => {
    setOpen(false);
    launcherRef.current?.focus();
  };

  const { messages, sendMessage, status, error, clearError, regenerate, stop, setMessages } =
    useChat({ transport });
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [messages, status, error]);

  useEffect(() => {
    if (open && !busy) inputRef.current?.focus();
  }, [open, busy]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || t.length > 1500 || busy) return;
    if (error) clearError();
    setInput("");
    void sendMessage({ text: t }).catch(() => {
      /* useChat exposes failures through error. */
    });
  };

  const lastMessage = messages.at(-1);
  const hasAnswerText =
    lastMessage?.role === "assistant" &&
    lastMessage.parts.some((part) => part.type === "text" && part.text.trim());
  const showTyping = busy && !hasAnswerText;

  return (
    <>
      <div
        id="portfolio-assistant"
        role="dialog"
        aria-label="Apsal AI Assistant"
        aria-hidden={!open}
        inert={!open}
        onKeyDown={(event) => {
          if (event.key === "Escape") closeChat();
        }}
        className={cn(
          "portfolio-chat-dialog fixed z-[60] flex origin-bottom-right flex-col overflow-hidden motion-safe:transition-[opacity,translate,scale] motion-safe:duration-200",
          open
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-4 scale-95 opacity-0",
        )}
      >
        <header className="portfolio-chat-header flex shrink-0 items-center gap-2.5 px-3 py-2.5">
          <span className="portfolio-chat-emblem grid size-9 shrink-0 place-items-center">
            <Bot size={20} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-base font-semibold leading-tight">Apsal AI Assistant</p>
            <p className="mt-0.5 text-xs">Portfolio questions &amp; contact details</p>
          </div>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                stop();
                setMessages([]);
                clearError();
                setInput("");
              }}
              aria-label="Start a new chat"
              title="Start a new chat"
              className="portfolio-chat-header-action grid size-11 shrink-0 place-items-center"
            >
              <RotateCcw size={18} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={closeChat}
            aria-label="Close chat"
            className="portfolio-chat-header-action grid size-11 shrink-0 place-items-center"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div
          ref={scrollRef}
          className="min-h-0 flex-1 space-y-3 overflow-y-auto px-3.5 py-3 text-sm wrap-anywhere"
        >
          <p className="leading-relaxed">{GREETING}</p>
          {messages.length === 0 && (
            <div className="grid grid-cols-2 gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="portfolio-chat-suggestion min-h-11 px-2.5 py-1.5 text-left text-xs font-medium"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {messages.map((m) => {
            const text = m.parts
              .filter((p) => p.type === "text")
              .map((p) => (p as { text: string }).text)
              .join("");
            if (m.role === "user")
              return (
                <div key={m.id} className="flex justify-end">
                  <p className="max-w-[85%] bg-primary px-3 py-1.5 leading-relaxed text-primary-foreground">
                    {text}
                  </p>
                </div>
              );
            if (!text) return null;
            return (
              <div
                key={m.id}
                className="leading-relaxed [&_a]:text-primary [&_a]:underline [&_li]:ml-4 [&_ol]:list-decimal [&_p+p]:mt-1.5 [&_ul]:mt-1 [&_ul]:list-disc"
              >
                <ReactMarkdown
                  urlTransform={portfolioUrl}
                  components={{
                    a: (props) => (
                      <a
                        {...props}
                        target={/^https?:/.test(props.href || "") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                      />
                    ),
                  }}
                >
                  {text}
                </ReactMarkdown>
              </div>
            );
          })}

          {showTyping && (
            <div className="flex items-center gap-1.5 py-1" aria-label="Assistant is typing">
              {[0, 150, 300].map((d) => (
                <span
                  key={d}
                  className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-primary/70"
                  style={{ animationDelay: `${d}ms` }}
                />
              ))}
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 border border-destructive/40 bg-destructive/10 px-2.5 py-2 text-xs"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
              <div>
                <p>
                  The connection was interrupted. Retry your question or contact Apsal directly.
                </p>
                <div className="mt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="underline"
                    onClick={() => {
                      clearError();
                      void regenerate().catch(() => {});
                    }}
                  >
                    Retry question
                  </button>
                  <a href={`mailto:${PORTFOLIO_CONTACT.email}`} className="underline">
                    Email Apsal
                  </a>
                  <a
                    href={PORTFOLIO_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex shrink-0 items-end gap-2 border-t border-border p-3"
        >
          <textarea
            ref={inputRef}
            value={input}
            rows={1}
            maxLength={1500}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            placeholder="Ask about Apsal's work…"
            aria-label="Message"
            className="portfolio-chat-input max-h-24 min-h-11 min-w-0 flex-1 resize-none px-2.5 py-2.5 text-base leading-snug placeholder:text-muted-foreground"
          />
          {busy ? (
            <button
              type="button"
              onClick={() => stop()}
              aria-label="Stop response"
              className="portfolio-chat-send grid size-11 shrink-0 place-items-center"
            >
              <Square size={18} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send message"
              className="portfolio-chat-send grid size-11 shrink-0 place-items-center"
            >
              <SendHorizontal size={20} aria-hidden="true" />
            </button>
          )}
        </form>
      </div>

      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        aria-expanded={open}
        aria-controls="portfolio-assistant"
        className="portfolio-chat-toggle"
      >
        {open ? (
          <X size={23} aria-hidden="true" />
        ) : (
          <MessageSquareText size={23} aria-hidden="true" />
        )}
      </button>
    </>
  );
}
