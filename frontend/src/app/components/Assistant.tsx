import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { answer, suggestions } from "../assistant";

type Message = { from: "user" | "assistant"; text: string };

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { from: "assistant", text: "Hello! I answer common questions using the details in Prashanth's resume. What would you like to know?" },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  const close = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, open]);

  const ask = (question: string) => {
    const text = question.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { from: "user", text }, { from: "assistant", text: answer(text) }]);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <div className="assistant" onKeyDown={(e) => e.key === "Escape" && open && close()}>
      {open && (
        <section id="assistant-panel" className="assistant-panel" role="dialog" aria-label="Ask about Prashanth">
          <header>
            <h2>Ask about Prashanth</h2>
            <button type="button" className="icon-button" onClick={close} aria-label="Close chat">
              <X size={20} />
            </button>
          </header>
          <div className="assistant-log" data-lenis-prevent ref={logRef} role="log" tabIndex={0} aria-label="Conversation">
            {messages.map((m, i) => (
              <p key={i} className={`message ${m.from}`}>{m.text}</p>
            ))}
            {messages.length === 1 && (
              <div className="suggestions">
                {suggestions.map((s) => (
                  <button type="button" key={s} onClick={() => ask(s)}>{s}</button>
                ))}
              </div>
            )}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); ask(input); }}>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a question"
              aria-label="Your question"
              maxLength={300}
            />
            <button type="submit" className="send" aria-label="Send question" disabled={!input.trim()}>
              <Send size={18} />
            </button>
          </form>
        </section>
      )}
      <button
        ref={toggleRef}
        type="button"
        className="assistant-toggle"
        aria-label={open ? "Close chat" : "Ask a question"}
        aria-expanded={open}
        aria-controls="assistant-panel"
        onClick={() => (open ? close() : setOpen(true))}
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
        <span>{open ? "Close" : "Ask a question"}</span>
      </button>
    </div>
  );
}
