import ChatBox from "../components/ChatBox";
import { useChat } from "../hooks/useChat";
import bg from "../assets/f1-bg.jpg";

export default function ChatPage() {
  const { messages, sendMessage, loading } = useChat();

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url(${bg})` }}
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Centered Chat */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <ChatBox
          messages={messages}
          sendMessage={sendMessage}
          loading={loading}
        />
      </div>
    </div>
  );
}