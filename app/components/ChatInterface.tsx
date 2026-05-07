"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatInterfaceProps {
  initialMessage?: string;
}

export default function ChatInterface({ initialMessage }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialMessage) {
      setMessages([{ role: "assistant", content: initialMessage }]);
    }
  }, [initialMessage]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "chat",
          messages: [...messages, { role: "user", content: userMessage }],
        }),
      });

      const result = await response.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: result.interpretation },
      ]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "抱歉，天机暂时无法回应，请稍后再试。",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100svh-260px)] sm:h-[calc(100svh-300px)] md:h-[560px] border-classical">
      {/* 聊天头部 */}
      <div className="px-4 py-3 border-b border-ink-border flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold text-sm">
          ☰
        </div>
        <div>
          <div className="text-gold/90 text-sm font-serif">天机子</div>
          <div className="text-gray-600 text-[10px]">云游老道 · 在线解惑</div>
        </div>
      </div>

      {/* 消息区域 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <motion.div
            className="text-center text-gold/60 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-3xl mb-3">☲</div>
            <p className="text-lg font-serif mb-1">天机在此</p>
            <p className="text-gray-600 text-xs">请说出您的困惑</p>
          </motion.div>
        )}

        {messages.map((message, index) => (
          <motion.div
            key={index}
            className={`flex ${
              message.role === "user" ? "justify-end" : "justify-start"
            }`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {message.role === "assistant" && (
              <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold/80 text-[10px] mr-2 flex-shrink-0 mt-1">
                ☰
              </div>
            )}
            <div
              className={`max-w-[80%] sm:max-w-[75%] px-3 py-2.5 text-xs sm:text-sm leading-relaxed ${
                message.role === "user"
                  ? "btn-gold rounded-lg rounded-br-sm"
                  : "border border-ink-border bg-ink-light rounded-lg rounded-bl-sm text-gray-300"
              }`}
            >
              <p className="whitespace-pre-wrap">{message.content}</p>
            </div>
          </motion.div>
        ))}

        {loading && (
          <motion.div
            className="flex justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold/80 text-[10px] mr-2 flex-shrink-0">
              ☰
            </div>
            <div className="border border-ink-border bg-ink-light px-3 py-2.5 rounded-lg rounded-bl-sm">
              <div className="flex space-x-1.5">
                <div className="w-1.5 h-1.5 bg-gold/60 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-gold/60 rounded-full animate-bounce" style={{ animationDelay: "0.15s" }} />
                <div className="w-1.5 h-1.5 bg-gold/60 rounded-full animate-bounce" style={{ animationDelay: "0.3s" }} />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 输入区域 */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-ink-border p-3"
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="请输入您的问题..."
            className="flex-1 px-3 py-2.5 bg-ink border border-ink-border text-white text-sm focus:border-gold"
            disabled={loading}
          />
          <motion.button
            type="submit"
            className="px-4 py-2.5 btn-gold font-serif text-sm disabled:opacity-50"
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            disabled={loading}
          >
            发送
          </motion.button>
        </div>
      </form>
    </div>
  );
}
