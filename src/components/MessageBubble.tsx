import type { Message } from "../types/message";

export default function MessageBubble({
  message,
}: {
  message: Message;
}) {
  const isUser = message.role === "user";
  const isError = message.role === "error";

  return (
    <div className={`flex mb-2 ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`px-4 py-2 rounded-2xl max-w-xs wrap-break-words
        ${
          isUser
            ? "bg-blue-500 text-white"
            : isError
            ? "bg-red-500 text-white"
            : "bg-gray-200 text-black"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}
