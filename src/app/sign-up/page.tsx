"use client";
import { useState } from "react";

export default function SignUpPage() {
  const [msg, setMsg] = useState<{ ok?: boolean; error?: string }>({});
  return (
    <div className="mx-auto max-w-md p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Create account</h1>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const f = e.currentTarget as HTMLFormElement;
          const body = {
            name: (f.elements.namedItem("name") as HTMLInputElement).value,
            email: (f.elements.namedItem("email") as HTMLInputElement).value,
            password: (f.elements.namedItem("password") as HTMLInputElement).value,
          };
          const res = await fetch("/api/sign-up", { method: "POST", body: JSON.stringify(body) });
          const data = await res.json();
          setMsg(data.ok ? { ok: true } : { error: data.error || "Something went wrong" });
        }}
        className="space-y-3"
      >
        <input className="w-full border rounded p-2" name="name" placeholder="Full name" />
        <input className="w-full border rounded p-2" name="email" type="email" placeholder="you@example.com" required />
        <input className="w-full border rounded p-2" name="password" type="password" placeholder="Min 8 characters" required />
        <button className="w-full border rounded p-2 hover:bg-gray-50" type="submit">Sign up</button>
      </form>
      {msg.ok && <p className="text-green-600">Account created. You can sign in now.</p>}
      {msg.error && <p className="text-red-600">{msg.error}</p>}
    </div>
  );
}
