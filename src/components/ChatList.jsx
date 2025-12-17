export default function ChatList({ messages, loading, bottomRef }) {
  if (messages.length === 0 && !loading) {
    return (
      <main className="flex-1 flex items-center justify-center text-zinc-500 text-sm">
        Belum ada percakapan
      </main>
    );
  }

  return (
    <main className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
      {messages.map((msg, i) => (
        <div
          key={i}
          className={`max-w-xl rounded-2xl px-4 py-3 text-sm shadow
            ${
              msg.role === "user"
                ? "ml-auto bg-indigo-600 text-white"
                : "mr-auto bg-zinc-900 border border-zinc-800"
            }`}
        >
          {msg.content}
        </div>
      ))}

      {loading && (
        <div className="mr-auto bg-zinc-900 border border-zinc-800 px-4 py-3 rounded-2xl text-sm text-zinc-400">
          AI lagi mikir...
        </div>
      )}

      <div ref={bottomRef} />
    </main>
  );
}
