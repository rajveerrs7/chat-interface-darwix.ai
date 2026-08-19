import { useCallback, useEffect, useRef, useState } from "react";

// Keeps the chat pinned to the bottom while new messages arrive, but backs off
// as soon as the user manually scrolls up so we don't yank them back down.
const BOTTOM_THRESHOLD = 80;

export function useAutoScroll(dependencyKey) {
  const containerRef = useRef(null);
  const bottomRef = useRef(null);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [hasNewMessages, setHasNewMessages] = useState(false);

  const checkPosition = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const distanceFromBottom =
      el.scrollHeight - el.scrollTop - el.clientHeight;
    const atBottom = distanceFromBottom < BOTTOM_THRESHOLD;
    setIsAtBottom(atBottom);
    if (atBottom) setHasNewMessages(false);
  }, []);

  const scrollToBottom = useCallback((behavior = "smooth") => {
    bottomRef.current?.scrollIntoView({ behavior, block: "end" });
    setHasNewMessages(false);
    setIsAtBottom(true);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    el.addEventListener("scroll", checkPosition, { passive: true });
    return () => el.removeEventListener("scroll", checkPosition);
  }, [checkPosition]);

  // Whenever the dependency (message list) changes, decide whether to
  // auto-scroll or surface a "new messages" affordance instead.
  useEffect(() => {
    if (isAtBottom) {
      scrollToBottom(dependencyKey <= 1 ? "auto" : "smooth");
    } else {
      setHasNewMessages(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dependencyKey]);

  return {
    containerRef,
    bottomRef,
    isAtBottom,
    hasNewMessages,
    scrollToBottom,
  };
}
