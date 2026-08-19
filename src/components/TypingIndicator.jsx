import { motion } from "framer-motion";
import { Bot } from "lucide-react";

const dotTransition = (delay) => ({
  duration: 0.9,
  repeat: Infinity,
  ease: "easeInOut",
  delay,
});

export default function TypingIndicator() {
  return (
    <li
      className="flex w-full items-end gap-2.5 px-1"
      aria-live="polite"
      aria-label="Nova is typing"
    >
      <motion.div
        className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full shadow-md"
        style={{ background: "linear-gradient(145deg, #4E0401, #7a1204)" }}
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      >
        <Bot className="h-4 w-4" style={{ color: "#E88C2B" }} aria-hidden="true" />
      </motion.div>
      <div
        className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm"
        style={{ backgroundColor: "#FFFFFF", border: "1px solid #E88C2B33" }}
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: "#E88C2B" }}
            animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
            transition={dotTransition(i * 0.15)}
          />
        ))}
      </div>
    </li>
  );
}
