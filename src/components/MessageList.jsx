import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, History } from "lucide-react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import { useAutoScroll } from "../hooks/useAutoScroll";

const PAGE_SIZE = 40;

export default function MessageList({ messages, isBotTyping, onRetryUser, onRetryBot }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const topSentinelRef = useRef(null);

  const total = messages.length;
  const visibleMessages = useMemo(() => {
    if (total <= visibleCount) return messages;
    return messages.slice(total - visibleCount);
  }, [messages, total, visibleCount]);

  const hasMore = total > visibleCount;

  const { containerRef, bottomRef, hasNewMessages, scrollToBottom } = useAutoScroll(
    messages.length + (isBotTyping ? 1 : 0)
  );

  // Reveal older messages as the user scrolls near the top (simple, dependency-free
  // "virtualization by pagination" so huge histories stay fast to render).
  useEffect(() => {
    const sentinel = topSentinelRef.current;
    const container = containerRef.current;
    if (!sentinel || !container || !hasMore) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((c) => Math.min(c + PAGE_SIZE, total));
        }
      },
      { root: container, threshold: 0.1 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [containerRef, hasMore, total]);

  return (
    <div className="relative flex-1 min-h-0">
      <div
        ref={containerRef}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label="Conversation with Nova"
        className="h-full overflow-y-auto scroll-smooth px-3 py-4 sm:px-6"
        style={{ backgroundColor: "#FEFBF3", perspective: "1200px" }}
      >
        {hasMore && (
          <div ref={topSentinelRef} className="flex justify-center pb-3">
            <span
              className="flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
              style={{ backgroundColor: "#E88C2B22", color: "#4E0401" }}
            >
              <History className="h-3.5 w-3.5" aria-hidden="true" />
              Loading earlier messages…
            </span>
          </div>
        )}

        <ul className="flex flex-col gap-3">
          <AnimatePresence initial={false}>
            {visibleMessages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                onRetryUser={onRetryUser}
                onRetryBot={onRetryBot}
              />
            ))}
            {isBotTyping && <TypingIndicator key="typing-indicator" />}
          </AnimatePresence>
        </ul>
        <div ref={bottomRef} />
      </div>

      <AnimatePresence>
        {hasNewMessages && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => scrollToBottom()}
            className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{ backgroundColor: "#4E0401", color: "#FEFBF3" }}
            aria-label="Scroll to latest message"
          >
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            New messages
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
