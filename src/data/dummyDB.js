const sendMessage = async () => {
  if (!input.trim()) return;

  const userMessage = {
    id: Date.now(),
    role: "user",
    content: input,
  };

  setSessions(prev =>
    prev.map(s =>
      s.id === activeSession
        ? { ...s, messages: [...s.messages, userMessage] }
        : s
    )
  );

  setInput("");

  try {
    const res = await fetch("http://localhost:3000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: activeSession,
        message: userMessage.content,
      }),
    });

    const data = await res.json();

    const aiMessage = {
      id: Date.now() + 1,
      role: "ai",
      content: data.reply,
    };

    setSessions(prev =>
      prev.map(s =>
        s.id === activeSession
          ? { ...s, messages: [...s.messages, aiMessage] }
          : s
      )
    );
  } catch (err) {
    console.error(err);
  }
};
