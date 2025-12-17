import { useState } from "react";
import { motion } from "framer-motion";
import bg from "../assets/bg.jpg";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!email || !password) return;
    onLogin({ email });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center relative flex items-center justify-center text-white"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md bg-white/10 p-8 rounded-2xl"
      >
        <h1 className="text-2xl font-bold mb-6">AI Platform Login</h1>

        <input
          className="w-full mb-3 px-4 py-2 rounded-xl bg-white/10"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="w-full mb-4 px-4 py-2 rounded-xl bg-white/10"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full py-2 rounded-xl bg-indigo-500">
          Login
        </button>
      </motion.form>
    </div>
  );
}
