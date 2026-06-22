export default function MessageBubble({ msg }) {
  const isUser = msg.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`
          px-4 py-3 rounded-2xl max-w-[75%] text-sm
          ${
            isUser
              ? "bg-red-600 text-white rounded-br-none"
              : "bg-white/20 text-white backdrop-blur-md rounded-bl-none"
          }
        `}
      >
        {msg.text}
      </div>
    </div>
  );
}