import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import bg from "../assets/bg.jpg";

const newSession = (id) => ({
  id,
  title: `Chat ${id}`,
  messages: [
    { id: Date.now(), role: "ai", content: "Halo. Gue AI dummy." },
  ],
});

export default function ChatApp({ user, onLogout }) {
  const [sessions, setSessions] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const bottomRef = useRef(null);

  /* LOAD HISTORY */
  useEffect(() => {
    const saved = localStorage.getItem("sessions");
    if (saved) {
      const parsed = JSON.parse(saved);
      setSessions(parsed);
      setActiveId(parsed[0]?.id);
    } else {
      const first = newSession(1);
      setSessions([first]);
      setActiveId(1);
    }
  }, []);

  /* SAVE HISTORY */
  useEffect(() => {
    if (sessions.length)
      localStorage.setItem("sessions", JSON.stringify(sessions));
  }, [sessions]);

  const current = sessions.find((s) => s.id === activeId);
  const messages = current?.messages || [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const createChat = () => {
    const id = Date.now();
    const chat = newSession(id);
    setSessions((p) => [chat, ...p]);
    setActiveId(id);
  };

  const deleteChat = (id) => {
    const filtered = sessions.filter((s) => s.id !== id);
    setSessions(filtered);
    setActiveId(filtered[0]?.id || null);
  };

  const renameChat = (id) => {
    const name = prompt("Nama chat baru:");
    if (!name) return;
    setSessions((p) =>
      p.map((s) => (s.id === id ? { ...s, title: name } : s))
    );
  };

  const sendMessage = () => {
    if (!input.trim() || isLoading) return;

    const userMsg = { id: Date.now(), role: "user", content: input };
    setInput("");
    setIsLoading(true);

    setSessions((p) =>
      p.map((s) =>
        s.id === activeId
          ? { ...s, messages: [...s.messages, userMsg] }
          : s
      )
    );

    const aiId = Date.now() + 1;

    setSessions((p) =>
      p.map((s) =>
        s.id === activeId
          ? {
              ...s,
              messages: [...s.messages, { id: aiId, role: "ai", content: "..." }],
            }
          : s
      )
    );

    setTimeout(() => {
      const reply = "Backend belum ada, tapi frontend lu udah matang.";

      let i = 0;
      const timer = setInterval(() => {
        i++;
        setSessions((p) =>
          p.map((s) =>
            s.id === activeId
              ? {
                  ...s,
                  messages: s.messages.map((m) =>
                    m.id === aiId
                      ? { ...m, content: reply.slice(0, i) }
                      : m
                  ),
                }
              : s
          )
        );
        if (i >= reply.length) {
          clearInterval(timer);
          setIsLoading(false);
        }
      }, 20);
    }, 500);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center relative text-white"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <div className="relative flex h-screen">
        {/* SIDEBAR */}
        <aside className="w-72 p-4 bg-white/5 border-r border-white/10">
          <div className="mb-4">
            <div className="text-sm opacity-70">{user.email}</div>
            <button
              onClick={onLogout}
              className="text-xs text-red-400 mt-1"
            >
              Logout
            </button>
          </div>

          <button
            onClick={createChat}
            className="w-full mb-4 py-2 rounded-xl bg-indigo-500"
          >
            + New Chat
          </button>

          {sessions.map((s) => (
            <div
              key={s.id}
              className={`flex items-center gap-2 mb-2 px-3 py-2 rounded-lg ${
                s.id === activeId
                  ? "bg-indigo-500"
                  : "bg-white/10"
              }`}
            >
              <button
                className="flex-1 text-left"
                onClick={() => setActiveId(s.id)}
              >
                {s.title}
              </button>
              <button onClick={() => renameChat(s.id)}>✏️</button>
              <button onClick={() => deleteChat(s.id)}>🗑</button>
            </div>
          ))}
        </aside>

        {/* CHAT */}
        <main className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`max-w-xl px-4 py-3 rounded-2xl ${
                  m.role === "user"
                    ? "ml-auto bg-indigo-600"
                    : "mr-auto bg-white/10"
                }`}
              >
                {m.content}
              </motion.div>
            ))}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-4 flex gap-2 border-t border-white/10"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-white/10 px-4 py-2 rounded-xl"
              placeholder="Tulis pesan..."
            />
            <button className="px-5 py-2 bg-indigo-500 rounded-xl">
              Send
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
