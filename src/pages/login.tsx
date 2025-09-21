// pages/login.tsx
'use client';

import React, { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hover, setHover] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Logging in with:", { email, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-50 p-4">
      {/* Card container */}
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div style={{ backgroundColor: '#0c1816ff' }} className="p-6 text-center">
          <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
          <p className="text-emerald-200 mt-1 text-sm">Login to your account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="p-6 flex flex-col gap-3">
          {/* Email */}
          <div className="flex flex-col">
            <label className="text-gray-700 mb-1 text-sm font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="border border-emerald-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col">
            <label className="text-gray-700 mb-1 text-sm font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="border border-emerald-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            style={{ backgroundColor: hover ? '#162722ff' : '#0d1d1aff' }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            className="w-full text-white font-semibold py-2 rounded-xl hover:bg-emerald-950 transition"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <div className="p-4 text-center text-gray-600 text-sm border-t border-emerald-100">
          <p>
            Don&apos;t have an account?{" "}
            <a href="#" className="text-emerald-700 font-medium hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
