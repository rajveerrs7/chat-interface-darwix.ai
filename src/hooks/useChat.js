import { useCallback, useEffect, useRef, useState } from "react";
import { v4 as uuid } from "uuid";
import { loadHistory, saveHistory, clearHistory } from "../utils/storage";
import { generateBotReply } from "../utils/botResponses";

const WELCOME_MESSAGE = {
  id: "welcome-msg",
  role: "bot",
  text: "Hi! I'm Nova, your assistant. Ask me anything, or just say hello 👋",
  timestamp: Date.now(),
  status: "sent",
};

// Chance-based network simulation so the "error + retry" flows are testable.
const USER_SEND_FAILURE_RATE = 0.12;
const BOT_REPLY_FAILURE_RATE = 0.1;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function useChat() {
  const [messages, setMessages] = useState(() => {
    const saved = loadHistory();
    return saved && saved.length ? saved : [WELCOME_MESSAGE];
  });
  const [isBotTyping, setIsBotTyping] = useState(false);
  const pendingTimeouts = useRef(new Set());

  useEffect(() => {
    saveHistory(messages);
  }, [messages]);

  useEffect(() => {
    return () => {
      pendingTimeouts.current.forEach((t) => clearTimeout(t));
      pendingTimeouts.current.clear();
    };
  }, []);

  const updateMessage = useCallback((id, patch) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...patch } : m))
    );
  }, []);

  const triggerBotReply = useCallback(async (userText) => {
    setIsBotTyping(true);
    await delay(700 + Math.random() * 1200);

    const willFail = Math.random() < BOT_REPLY_FAILURE_RATE;
    setIsBotTyping(false);

    if (willFail) {
      const errorMsg = {
        id: uuid(),
        role: "bot",
        text: "",
        timestamp: Date.now(),
        status: "error",
        error: "Nova couldn't respond. Network hiccup on our end.",
        replyTo: userText,
      };
      setMessages((prev) => [...prev, errorMsg]);
      return;
    }

    const botMsg = {
      id: uuid(),
      role: "bot",
      text: generateBotReply(userText),
      timestamp: Date.now(),
      status: "sent",
    };
    setMessages((prev) => [...prev, botMsg]);
  }, []);

  const sendMessage = useCallback(
    async (text) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      const userMsg = {
        id: uuid(),
        role: "user",
        text: trimmed,
        timestamp: Date.now(),
        status: "sending",
      };
      setMessages((prev) => [...prev, userMsg]);

      await delay(300 + Math.random() * 500);

      const willFail = Math.random() < USER_SEND_FAILURE_RATE;
      if (willFail) {
        updateMessage(userMsg.id, {
          status: "error",
          error: "Message failed to send. Check your connection and retry.",
        });
        return;
      }

      updateMessage(userMsg.id, { status: "sent" });
      triggerBotReply(trimmed);
    },
    [triggerBotReply, updateMessage]
  );

  const retryUserMessage = useCallback(
    async (id) => {
      const target = messages.find((m) => m.id === id);
      if (!target) return;
      updateMessage(id, { status: "sending", error: undefined });

      await delay(300 + Math.random() * 500);
      const willFail = Math.random() < USER_SEND_FAILURE_RATE * 0.6;
      if (willFail) {
        updateMessage(id, {
          status: "error",
          error: "Still couldn't send. Please try again.",
        });
        return;
      }
      updateMessage(id, { status: "sent" });
      triggerBotReply(target.text);
    },
    [messages, triggerBotReply, updateMessage]
  );

  const retryBotMessage = useCallback(
    async (id) => {
      const target = messages.find((m) => m.id === id);
      if (!target) return;
      setMessages((prev) => prev.filter((m) => m.id !== id));
      triggerBotReply(target.replyTo || "");
    },
    [messages, triggerBotReply]
  );

  const clearChat = useCallback(() => {
    clearHistory();
    setMessages([WELCOME_MESSAGE]);
  }, []);

  return {
    messages,
    isBotTyping,
    sendMessage,
    retryUserMessage,
    retryBotMessage,
    clearChat,
  };
}
