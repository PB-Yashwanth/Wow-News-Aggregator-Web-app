import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function useKeyboardShortcuts({ onSearchOpen, onSearchClose }) {
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return; // ignore combos
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return; // ignore typing

      switch (e.key.toLowerCase()) {
        case "/":
          e.preventDefault();
          onSearchOpen?.();
          break;
        case "escape":
          onSearchClose?.();
          break;
        case "b":
          navigate("/bookmarks");
          break;
        case "h":
          navigate("/");
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate, onSearchOpen, onSearchClose]);
}