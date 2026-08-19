import ChatWindow from "./components/ChatWindow";

export default function App() {
  return (
    <div
      className="flex min-h-screen w-full items-center justify-center sm:p-6"
      style={{
        background:
          "radial-gradient(circle at 20% 10%, #E88C2B33, transparent 45%), radial-gradient(circle at 85% 90%, #4E040133, transparent 45%), #FEFBF3",
      }}
    >
      <div className="h-screen w-full sm:h-[85vh] sm:max-w-2xl">
        <ChatWindow />
      </div>
    </div>
  );
}
