"use client";
import { useState } from "react";

export const useToast = () => {
  const [message, setMessage] = useState<string | null>(null);

  const show = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(null), 2000);
  };

  const Toast = () =>
    message ? (
      <div
        className="fixed top-6 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-neutral-900 px-5 py-3 text-sm text-white shadow-lg transition-all animate-fade-in"
      >
        {message}
      </div>
    ) : null;

  return { show, Toast };
};