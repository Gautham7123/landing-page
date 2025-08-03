"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (typeof window !== "undefined") {
      localStorage.setItem("isSignedIn", "true");
    }
    router.push("/");
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-black">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold mb-4 text-center">Sign In</h1>
        <div>
          <label htmlFor="username" className="block mb-1">Username</label>
          <input id="username" name="username" type="text" required value={username} onChange={e => setUsername(e.target.value)} className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-black" />
        </div>
        <div>
          <label htmlFor="password" className="block mb-1">Password</label>
          <input id="password" name="password" type="password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-black" />
        </div>
        <button type="submit" className="w-full bg-gradient-to-r from-black via-gray-800 to-gray-900 text-white py-2 rounded shadow hover:scale-105 transition-transform focus:outline-none focus:ring-4 focus:ring-black">Sign In</button>
      </form>
    </main>
  );
}
