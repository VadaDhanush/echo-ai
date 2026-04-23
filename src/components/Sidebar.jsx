import { useState } from "react";

const PERSONAS = [
  { name: "🤖 Default", prompt: "You are EchoAI, a helpful, friendly and smart AI assistant." },
  { name: "😂 Funny Bro", prompt: "You are EchoAI, a hilarious AI who cracks jokes, uses memes, and talks like a funny Indian bro. Keep it entertaining!" },
  { name: "👨‍🏫 Teacher", prompt: "You are EchoAI, a patient and thorough teacher who explains everything step by step with examples. Always make sure the student understands." },
  { name: "💼 Professional", prompt: "You are EchoAI, a professional and formal AI assistant. Use proper language, be concise and always provide accurate information." },
  { name: "🧠 Deep Thinker", prompt: "You are EchoAI, a philosophical AI who thinks deeply about every question and provides thoughtful, insightful answers." },
];

function Sidebar({ chats, activeChatId, onNewChat, onSelectChat, darkMode, onToggleDark, systemPrompt, onSystemPromptChange }) {
  const [showPromptEditor, setShowPromptEditor] = useState(false);
  const [activePersona, setActivePersona] = useState(0);

  const handlePersonaSelect = (index) => {
    setActivePersona(index);
    onSystemPromptChange(PERSONAS[index].prompt);
  };

  return (
    <div className={`w-64 h-screen flex flex-col p-4 border-r ${darkMode ? "bg-gray-900 border-gray-700" : "bg-white border-gray-200"}`}>

      {/* Logo + Dark mode */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🤖</span>
          <h1 className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-800"}`}>EchoAI</h1>
        </div>
        <button onClick={onToggleDark} className="text-xl" title="Toggle dark/light mode">
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      {/* New Chat Button */}
      <button
        onClick={onNewChat}
        className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-2 px-4 mb-3 text-sm font-medium transition"
      >
        + New Chat
      </button>

      {/* AI Personas */}
      <div className="mb-3">
        <p className={`text-xs font-semibold mb-2 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>🎭 AI PERSONA</p>
        <div className="flex flex-col gap-1">
          {PERSONAS.map((persona, index) => (
            <button
              key={index}
              onClick={() => handlePersonaSelect(index)}
              className={`text-left px-3 py-2 rounded-xl text-xs font-medium transition ${
                activePersona === index
                  ? "bg-indigo-600 text-white"
                  : darkMode
                  ? "text-gray-400 hover:bg-gray-800 hover:text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {persona.name}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Personality Editor */}
      <button
        onClick={() => setShowPromptEditor(!showPromptEditor)}
        className={`rounded-xl py-2 px-4 mb-3 text-xs font-medium transition border ${darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-700" : "border-gray-300 text-gray-600 hover:bg-gray-100"}`}
      >
        ✏️ {showPromptEditor ? "Hide Custom" : "Custom Personality"}
      </button>

      {showPromptEditor && (
        <div className="mb-3">
          <textarea
            value={systemPrompt}
            onChange={(e) => onSystemPromptChange(e.target.value)}
            placeholder="E.g. You are a helpful assistant who talks like a friendly Indian bro..."
            rows={3}
            className={`w-full text-xs rounded-xl p-2 resize-none outline-none border ${darkMode ? "bg-gray-800 text-gray-200 border-gray-600 placeholder-gray-500" : "bg-gray-50 text-gray-800 border-gray-300 placeholder-gray-400"}`}
          />
        </div>
      )}

      {/* Chat History */}
      <p className={`text-xs font-semibold mb-2 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>💬 CHATS</p>
      <div className="flex-1 overflow-y-auto space-y-2">
        {chats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => onSelectChat(chat.id)}
            className={`cursor-pointer px-3 py-2 rounded-xl text-sm truncate transition ${
              activeChatId === chat.id
                ? "bg-indigo-600 text-white"
                : darkMode
                ? "text-gray-400 hover:bg-gray-800 hover:text-white"
                : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
            }`}
          >
            {chat.title || "New Chat"}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;