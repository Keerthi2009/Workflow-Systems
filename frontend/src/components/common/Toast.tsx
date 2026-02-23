import { useEffect } from "react";

interface ToastProps {
  message: string;
  onClose: () => void;
  duration?: number;
}

const Toast = ({ message, onClose, duration = 3000 }: ToastProps) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div
      style={{
        position: "fixed",
        top: 24,
        right: 24,
        background: "#646cff",
        color: "#fff",
        padding: "1em 2em",
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(100,108,255,0.18)",
        zIndex: 9999,
      }}
    >
      {message}
    </div>
  );
};

export default Toast;
