import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import { useChat } from "../hooks/useChat";

export default function ChatWindow() {
  const {
    messages,
    isBotTyping,
    sendMessage,
    retryUserMessage,
    retryBotMessage,
    clearChat,
  } = useChat();

  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden sm:rounded-3xl sm:shadow-2xl"
      style={{ backgroundColor: "#FEFBF3" }}
    >
      <ChatHeader onClearChat={clearChat} isOnline />
      <MessageList
        messages={messages}
        isBotTyping={isBotTyping}
        onRetryUser={retryUserMessage}
        onRetryBot={retryBotMessage}
      />
      <ChatInput onSend={sendMessage} disabled={false} />
    </div>
  );
}
