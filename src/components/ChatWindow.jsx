import { useState, useRef, useEffect } from "react";
import MessageBubble from "./MessageBubble";
import { sendMessage } from "../gemini";

function ChatWindow({ chat, onUpdateChat, darkMode, systemPrompt }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const bottomRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat?.messages, loading]);

  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser doesn't support voice input! Use Chrome.");
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
      setListening(false);
    };

    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  };

  const handleSend = async (overrideMessages) => {
    const msgs = overrideMessages || [...(chat.messages || []), { role: "user", text: input }];
    if (!overrideMessages) {
      if (!input.trim() || loading) return;
      onUpdateChat({ ...chat, messages: msgs, title: input.slice(0, 30) });
      setInput("");
    }
    setLoading(true);

    try {
      const reply = await sendMessage(msgs, systemPrompt);
      const aiMessage = { role: "model", text: reply };
      onUpdateChat({ ...chat, messages: [...msgs, aiMessage], title: msgs[0]?.text.slice(0, 30) });
    } catch (error) {
      const errMessage = { role: "model", text: "Something went wrong. Please try again!" };
      onUpdateChat({ ...chat, messages: [...msgs, errMessage] });
    }
    setLoading(false);
  };

  const handleRegenerate = () => {
    const msgs = chat.messages.slice(0, -1);
    onUpdateChat({ ...chat, messages: msgs });
    handleSend(msgs);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={`flex-1 flex flex-col h-screen ${darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
      {/* Header */}
      <div className={`px-6 py-4 border-b ${darkMode ? "border-gray-700" : "border-gray-300"}`}>
        <h2 className={`font-semibold ${darkMode ? "text-white" : "text-gray-800"}`}>
          {chat?.title || "New Chat"}
        </h2>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {!chat?.messages?.length ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <span className="text-6xl mb-4">🤖</span>
            <h2 className={`text-2xl font-bold mb-2 ${darkMode ? "text-white" : "text-gray-800"}`}>
              Welcome to EchoAI
            </h2>
            <p className={darkMode ? "text-gray-400" : "text-gray-500"}>
              Ask me anything and I'll echo back the best answer!
            </p>
          </div>
        ) : (
          chat.messages.map((msg, index) => (
            <MessageBubble
              key={index}
              message={msg}
              isLast={index === chat.messages.length - 1}
              onRegenerate={handleRegenerate}
              darkMode={darkMode}
            />
          ))
        )}

        {/* Typing animation */}
        {loading && (
          <div className="flex justify-start mb-4">
            <div className="bg-gray-700 text-gray-100 px-4 py-3 rounded-2xl rounded-bl-none">
              <div className="flex gap-1 items-center h-4">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className={`px-6 py-4 border-t ${darkMode ? "border-gray-700" : "border-gray-300"}`}>
        <div className={`flex gap-3 items-center rounded-2xl px-4 py-2 ${darkMode ? "bg-gray-700" : "bg-white border border-gray-300"}`}>
          
          {/* Voice Button */}
          <button
            onClick={handleVoiceInput}
            className={`text-xl transition ${listening ? "text-red-400 animate-pulse" : darkMode ? "text-gray-400 hover:text-white" : "text-gray-400 hover:text-gray-800"}`}
            title={listening ? "Stop listening" : "Voice input"}
          >
            {listening ? "🔴" : "🎤"}
          </button>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={listening ? "Listening... speak now!" : "Message EchoAI..."}
            rows={1}
            className={`flex-1 bg-transparent text-sm resize-none outline-none ${darkMode ? "text-white placeholder-gray-400" : "text-gray-800 placeholder-gray-400"}`}
          />
          <button
            onClick={() => handleSend()}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl px-4 py-2 text-sm font-medium transition"
          >
            Send
          </button>
        </div>
        <p className={`text-xs text-center mt-2 ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
          Press Enter to send • 🎤 to speak
        </p>
      </div>
    </div>
  );
}

export default ChatWindow;