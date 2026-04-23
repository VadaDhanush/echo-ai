import { useState } from "react";

function MessageBubble({ message, onRegenerate, isLast }) {
  const [copied, setCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(message.text);
    utterance.onend = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4 group`}>
      <div className="flex flex-col gap-1 max-w-[70%]">
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
            isUser
              ? "bg-indigo-600 text-white rounded-br-none"
              : "bg-gray-700 text-gray-100 rounded-bl-none"
          }`}
        >
          {message.text}
        </div>

        {/* Action buttons */}
        <div className={`flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity ${isUser ? "justify-end" : "justify-start"}`}>
          <button
            onClick={handleCopy}
            className="text-xs text-gray-400 hover:text-white bg-gray-700 px-2 py-1 rounded-lg transition"
          >
            {copied ? "✅ Copied!" : "📋 Copy"}
          </button>

          {!isUser && (
            <button
              onClick={handleSpeak}
              className="text-xs text-gray-400 hover:text-white bg-gray-700 px-2 py-1 rounded-lg transition"
            >
              {speaking ? "🔇 Stop" : "🔊 Speak"}
            </button>
          )}

          {!isUser && isLast && (
            <button
              onClick={onRegenerate}
              className="text-xs text-gray-400 hover:text-white bg-gray-700 px-2 py-1 rounded-lg transition"
            >
              🔄 Regenerate
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default MessageBubble;