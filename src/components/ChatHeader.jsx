import { motion } from "framer-motion";
import { Bot, Trash2, Wifi } from "lucide-react";

export default function ChatHeader({ onClearChat, isOnline = true }) {
  return (
    <header
      className="relative z-20 flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 shadow-lg"
      style={{
        background: "linear-gradient(120deg, #4E0401 0%, #7a1204 55%, #E88C2B 130%)",
        perspective: "900px",
      }}
    >
      <div className="flex items-center gap-3">
        <motion.div
          className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl shadow-lg"
          style={{
            background: "linear-gradient(145deg, #E88C2B, #ffb266)",
            transformStyle: "preserve-3d",
          }}
          initial={{ rotateY: 0 }}
          animate={{ rotateY: [0, 15, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ rotateY: 180, scale: 1.08 }}
        >
          <Bot className="h-6 w-6 sm:h-7 sm:w-7" style={{ color: "#4E0401" }} aria-hidden="true" />
        </motion.div>

        <div>
          <h1 className="text-base sm:text-lg font-bold tracking-tight" style={{ color: "#FEFBF3" }}>
            Nova Assistant
          </h1>
          <p className="flex items-center gap-1.5 text-xs sm:text-sm" style={{ color: "#FEFBF3cc" }}>
            <motion.span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: isOnline ? "#7CFC7C" : "#f87171" }}
              animate={isOnline ? { scale: [1, 1.35, 1], opacity: [1, 0.6, 1] } : {}}
              transition={{ duration: 1.8, repeat: Infinity }}
              aria-hidden="true"
            />
            <span>{isOnline ? "Online" : "Offline"}</span>
            <Wifi className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
          </p>
        </div>
      </div>

      <motion.button
        type="button"
        onClick={onClearChat}
        whileHover={{ scale: 1.06, rotateX: 8 }}
        whileTap={{ scale: 0.94 }}
        className="flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs sm:text-sm font-medium backdrop-blur-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        style={{
          borderColor: "#FEFBF355",
          color: "#FEFBF3",
          backgroundColor: "#00000022",
          // @ts-ignore custom focus ring color
          "--tw-ring-color": "#E88C2B",
        }}
        aria-label="Clear chat history"
        title="Clear chat history"
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Clear</span>
      </motion.button>
    </header>
  );
}
