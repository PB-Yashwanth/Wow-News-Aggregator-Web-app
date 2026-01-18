import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertCircle, X } from "lucide-react";
import { useEffect } from "react";

const icons = {
  success: CheckCircle,
  error: AlertCircle,
};

export default function Toast({ message, type = "success", duration = 2000, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [duration, onClose]);

  const Icon = icons[type] || CheckCircle;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.25 }}
      className="glass-card rounded-xl p-4 shadow-xl flex items-center gap-3 min-w-[240px] max-w-[320px]"
    >
      <Icon className={`w-5 h-5 ${type === "success" ? "text-green-500" : "text-red-500"}`} />

      <span className="text-sm text-gray-900 dark:text-white">{message}</span>

      <button
        onClick={onClose}
        className="ml-auto text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}