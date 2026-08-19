// Lightweight canned-response generator so the demo bot feels conversational
// without needing a real backend / LLM call.

const GREETINGS = ["hi", "hello", "hey", "yo", "sup"];
const THANKS = ["thanks", "thank you", "appreciate", "ty"];
const HELP = ["help", "support", "assist", "issue", "problem"];

const GENERIC_REPLIES = [
  "Got it! Tell me a bit more about what you're looking for.",
  "Interesting — can you elaborate on that?",
  "I hear you. Here's a quick thought: breaking it into smaller steps usually helps.",
  "Thanks for sharing that. Is there something specific I can help you do next?",
  "That makes sense. Let me know if you'd like an example.",
  "Noted! I've saved that in our conversation for context.",
  "Good question. The short answer is: it depends, but I can dig deeper if you'd like.",
  "I'm just a demo assistant, but I'll do my best to help with that!",
];

export function generateBotReply(userText) {
  const text = userText.toLowerCase();

  if (GREETINGS.some((g) => text.includes(g))) {
    return "Hey there! 👋 How can I help you today?";
  }
  if (THANKS.some((t) => text.includes(t))) {
    return "You're very welcome! Let me know if there's anything else.";
  }
  if (HELP.some((h) => text.includes(h))) {
    return "I'm here to help — could you describe the issue in a bit more detail?";
  }
  if (text.trim().endsWith("?")) {
    return "Great question! Based on what you've shared, I'd suggest exploring a couple of options before deciding.";
  }

  const index = Math.floor(Math.random() * GENERIC_REPLIES.length);
  return GENERIC_REPLIES[index];
}
