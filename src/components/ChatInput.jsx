import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SendHorizonal } from "lucide-react";

const MAX_LENGTH = 2000;

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState("");
  const textareaRef = useRef(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [value]);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue("");
    requestAnimationFrame(() => textareaRef.current?.focus());
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className="flex-shrink-0 border-t px-3 py-3 sm:px-6 sm:py-4"
      style={{ backgroundColor: "#FEFBF3", borderColor: "#E88C2B44" }}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-end gap-2 sm:gap-3"
      >
        <label htmlFor="chat-message-input" className="sr-only">
          Type your message
        </label>
        <div
          className="flex-1 rounded-2xl px-3.5 py-2 shadow-sm transition-shadow focus-within:shadow-md"
          style={{ backgroundColor: "#FFFFFF", border: "1.5px solid #E88C2B55" }}
        >
          <textarea
            id="chat-message-input"
            ref={textareaRef}
            value={value}
            maxLength={MAX_LENGTH}
            rows={1}
            placeholder="Type a message… (Enter to send, Shift+Enter for a new line)"
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="max-h-40 w-full resize-none bg-transparent text-sm leading-relaxed outline-none placeholder:text-stone-400"
            style={{ color: "#4E0401" }}
            aria-describedby="chat-input-hint"
          />
          <span id="chat-input-hint" className="sr-only">
            Press Enter to send your message, or Shift plus Enter to add a new line.
          </span>
        </div>

        <motion.button
          type="submit"
          disabled={!value.trim() || disabled}
          whileHover={value.trim() ? { scale: 1.08, rotateZ: 3 } : {}}
          whileTap={value.trim() ? { scale: 0.9, rotateX: 20 } : {}}
          className="flex h-11 w-11 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-2xl shadow-md transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
          style={{
            background: "linear-gradient(145deg, #E88C2B, #d9791a)",
            color: "#FEFBF3",
          }}
          aria-label="Send message"
        >
          <SendHorizonal className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      </form>
    </div>
  );
}
