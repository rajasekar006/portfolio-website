"use client";

import { motion, AnimatePresence } from "framer-motion";

interface Props {
  message: string;
  visible: boolean;
  onClose: () => void;
}

export default function Toast({ message, visible, onClose }: Props) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2"
        >
          <div className="flex items-center gap-3 rounded-xl border border-cyan-400/30 bg-[#0a0a0a]/90 px-5 py-3 shadow-lg shadow-cyan-500/10 backdrop-blur-xl">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400">
              ✓
            </span>
            <p className="text-sm text-white">{message}</p>
            <button
              onClick={onClose}
              className="ml-2 text-white/40 transition hover:text-white"
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
