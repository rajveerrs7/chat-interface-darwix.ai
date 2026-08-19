import { memo, useState } from "react";
import { motion } from "framer-motion";
import { Bot, AlertTriangle, Check, CheckCheck, Clock3, RotateCcw } from "lucide-react";

function formatTime(ts) {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatFull(ts) {
  return new Date(ts).toLocaleString([], {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function StatusIcon({ status }) {
  if (status === "sending") {
    return <Clock3 className="h-3 w-3 animate-pulse" aria-hidden="true" />;
  }
  if (status === "error") {
    return <AlertTriangle className="h-3 w-3" style={{ color: "#dc2626" }} aria-hidden="true" />;
  }
  return <CheckCheck className="h-3 w-3" aria-hidden="true" />;
}

function Timestamp({ timestamp, align }) {
  const [show, setShow] = useState(false);
  return (
    <span
      className="relative inline-flex cursor-default"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
      tabIndex={0}
    >
      <time dateTime={new Date(timestamp).toISOString()} title={formatFull(timestamp)}>
        {formatTime(timestamp)}
      </time>
      {show && (
        <span
          role="tooltip"
          className={`pointer-events-none absolute bottom-full z-30 mb-1.5 whitespace-nowrap rounded-md px-2 py-1 text-[11px] shadow-lg ${
            align === "right" ? "right-0" : "left-0"
          }`}
          style={{ backgroundColor: "#4E0401", color: "#FEFBF3" }}
        >
          {formatFull(timestamp)}
        </span>
      )}
    </span>
  );
}

function MessageBubble({ message, onRetryUser, onRetryBot }) {
  const isUser = message.role === "user";
  const isError = message.status === "error";

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 16, rotateX: -35 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, y: -10, rotateX: 20 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      style={{ transformStyle: "preserve-3d", perspective: "800px" }}
      className={`flex w-full gap-2.5 px-1 ${isUser ? "flex-row-reverse" : "flex-row"}`}
      aria-label={`${isUser ? "You" : "Nova"} said: ${message.text || message.error || ""}`}
    >
      {!isUser && (
        <motion.div
          className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full shadow-md"
          style={{ background: "linear-gradient(145deg, #4E0401, #7a1204)" }}
          whileHover={{ rotateY: 180 }}
          transition={{ duration: 0.6 }}
        >
          <Bot className="h-4 w-4" style={{ color: "#E88C2B" }} aria-hidden="true" />
        </motion.div>
      )}

      <div className={`flex max-w-[78%] sm:max-w-[65%] flex-col ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
            isUser ? "rounded-tr-sm" : "rounded-tl-sm"
          } ${isError ? "border-2 border-red-400" : ""}`}
          style={{
            backgroundColor: isError ? "#fff1f0" : isUser ? "#E88C2B" : "#FFFFFF",
            color: isError ? "#7f1d1d" : isUser ? "#FEFBF3" : "#4E0401",
            border: !isUser && !isError ? "1px solid #E88C2B33" : undefined,
          }}
        >
          {isError ? (
            <div className="flex flex-col gap-1.5">
              <span className="flex items-center gap-1.5 font-medium">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                {message.error || "Something went wrong."}
              </span>
              <button
                type="button"
                onClick={() => (isUser ? onRetryUser(message.id) : onRetryBot(message.id))}
                className="mt-1 inline-flex w-fit items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
                style={{ backgroundColor: "#4E0401", color: "#FEFBF3" }}
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Retry
              </button>
            </div>
          ) : (
            <p className="whitespace-pre-wrap break-words">{message.text}</p>
          )}
        </div>

        <div
          className={`mt-1 flex items-center gap-1 px-1 text-[11px] ${
            isUser ? "flex-row-reverse" : "flex-row"
          }`}
          style={{ color: "#4E040199" }}
        >
          <Timestamp timestamp={message.timestamp} align={isUser ? "right" : "left"} />
          {isUser && !isError && <StatusIcon status={message.status} />}
          {isUser && message.status === "sent" && (
            <Check className="h-3 w-3 -ml-0.5" aria-hidden="true" />
          )}
        </div>
      </div>
    </motion.li>
  );
}

export default memo(MessageBubble);
