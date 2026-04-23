import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

function App() {
  const [chats, setChats] = useState([{ id: 1, title: "New Chat", messages: [] }]);
  const [activeChatId, setActiveChatId] = useState(1);
  const [darkMode, setDarkMode] = useState(true);
  const [systemPrompt, setSystemPrompt] = useState("You are EchoAI, a helpful, friendly and smart AI assistant.");

  const activeChat = chats.find((c) => c.id === activeChatId);

  const handleNewChat = () => {
    const newChat = { id: Date.now(), title: "New Chat", messages: [] };
    setChats([newChat, ...chats]);
    setActiveChatId(newChat.id);
  };

  const handleSelectChat = (id) => setActiveChatId(id);

  const handleUpdateChat = (updatedChat) => {
    setChats((prev) => prev.map((c) => (c.id === updatedChat.id ? updatedChat : c)));
  };

  return (
    <div className={`flex h-screen overflow-hidden ${darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode(!darkMode)}
        systemPrompt={systemPrompt}
        onSystemPromptChange={setSystemPrompt}
      />
      <ChatWindow
        chat={activeChat}
        onUpdateChat={handleUpdateChat}
        darkMode={darkMode}
        systemPrompt={systemPrompt}
      />
    </div>
  );
}

export default App;