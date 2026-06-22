import { useEffect, useRef } from "react";
import InputBar from "./InputBar";
import MessageBubble from "./MessageBubble";
import Loader from "./Loader";
export default function ChatBox({ messages, sendMessage, loading }) {
    const bottomRef = useRef(null);
    useEffect(() => {
  bottomRef.current?.scrollIntoView({ behavior: "smooth" });
}, [messages]);
  return (
    <div className="
      w-full max-w-3xl h-[75vh] 
      flex flex-col
      rounded-3xl
      border border-white/20
      bg-white/10
      backdrop-blur-xl
      shadow-2xl
      p-6
    ">
      
      <h1 className="text-3xl font-bold text-center text-white mb-4 tracking-wide">
        🏎️ F1 2026 Regulation RAG
      </h1>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {messages.map((msg, i) => (
          <MessageBubble key={i} msg={msg} />
        ))}
        {loading && <Loader />}
         <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="mt-4">
        <InputBar onSend={sendMessage} />
      </div>
    </div>
  );
}