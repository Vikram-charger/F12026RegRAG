import { useState } from "react";

export default function InputBar({ onSend }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  return (
    <div className="flex gap-2 items-center">
      <input
        className="
          flex-1 p-3 rounded-xl
          bg-white/20 text-white placeholder-gray-300
          outline-none border border-white/20
          backdrop-blur-md
        "
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask about F1 regulations..."
      />

      <button
        onClick={handleSend}
        className="
          bg-red-600 hover:bg-red-700
          px-5 py-3 rounded-xl
          text-white font-semibold
          transition-all duration-200
        "
      >
        Send
      </button>
    </div>
  );
}