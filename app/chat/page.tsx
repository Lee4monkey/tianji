"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ChatInterface from "../components/ChatInterface";

const quickQuestions = [
  "我的事业前景如何？",
  "今年运势如何？",
  "适合什么工作？",
  "如何提升财运？",
];

export default function ChatPage() {
  return (
    <div className="min-h-dvh bg-black flex flex-col">
      {/* 导航栏 */}
      <nav className="nav-bar">
        <div className="nav-bar-inner">
          <Link
            href="/"
            className="text-gold/70 hover:text-gold transition-colors font-serif text-sm"
          >
            ← 返回
          </Link>
          <h1 className="text-gold font-serif text-sm tracking-wider">问道天机</h1>
          <div className="w-10" />
        </div>
      </nav>

      <div className="flex-1 max-w-3xl mx-auto w-full px-4 flex flex-col">
        {/* 页面标题 */}
        <motion.div
          className="page-header pb-4"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="page-header-icon">☲</div>
          <h1>问道天机</h1>
          <p>老道指点，答疑解惑</p>
          <div className="divider-ornament w-48 mx-auto mt-4" />
        </motion.div>

        {/* 快捷问题 */}
        <motion.div
          className="mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex flex-wrap justify-center gap-1.5">
            {quickQuestions.map((q, index) => (
              <button
                key={index}
                onClick={() => {
                  const input = document.querySelector('input[type="text"]') as HTMLInputElement;
                  if (input) {
                    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
                      window.HTMLInputElement.prototype, 'value'
                    )?.set;
                    if (nativeInputValueSetter) {
                      nativeInputValueSetter.call(input, q);
                      input.dispatchEvent(new Event('input', { bubbles: true }));
                    }
                  }
                }}
                className="px-3 py-1.5 text-[10px] sm:text-xs border border-ink-border text-gray-500 hover:border-gold/40 hover:text-gold/70 transition-all"
              >
                {q}
              </button>
            ))}
          </div>
        </motion.div>

        {/* 聊天界面 */}
        <motion.div
          className="flex-1 pb-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <ChatInterface
            initialMessage="善哉，善哉。贫道天机子，云游四方，略通周易八卦、八字命理之术。施主有何困惑，尽管道来，贫道当为施主解惑。"
          />
        </motion.div>
      </div>
    </div>
  );
}
