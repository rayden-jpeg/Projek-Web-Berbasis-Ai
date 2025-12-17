import { useState } from "react";

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState("");

  const submit = () => {
    if (!value.trim()) return;
    onSend(value);
    setValue("");
  };

  return (
    <footer className="border-t border-zinc-800 px-6 py-4">
      <div className="flex gap-3">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          disabled={disabled}
          placeholder="Tanya ke AI"
          className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-600 disabled:opacity-50"
        />
        <button
          onClick={submit}
          disabled={disabled}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 transition px-5 rounded-xl text-sm font-medium"
        >
          Kirim
        </button>
      </div>
    </footer>
  );
}
