import { motion, AnimatePresence } from "framer-motion";
import { useLoading } from "../context/LoadingContext";

export default function TopLoadingBar() {
  const { visible, progress } = useLoading();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed top-0 left-0 right-0 z-[90] h-[3px] bg-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-primary-600 via-accent-500 to-primary-600 shadow-[0_0_18px_rgba(99,102,241,0.35)]"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeOut", duration: 0.2 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}