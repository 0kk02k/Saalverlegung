import { useEffect, useState } from "react";

interface ToastProps {
  message: string;
  type?: "info" | "success" | "warning";
  duration?: number;
  onClose: () => void;
}

const TYPE_STYLES = {
  info: "border-blue-200 bg-blue-50 text-blue-800",
  success: "border-green-200 bg-green-50 text-green-800",
  warning: "border-yellow-200 bg-yellow-50 text-yellow-800",
};

export default function Toast({ message, type = "info", duration = 4000, onClose }: ToastProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border px-4 py-3 shadow-lg transition-all duration-300 ${TYPE_STYLES[type]} ${visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
    >
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium">{message}</span>
        <button onClick={() => { setVisible(false); setTimeout(onClose, 300); }} className="ml-2 opacity-50 hover:opacity-100">
          ×
        </button>
      </div>
    </div>
  );
}

export function useToasts() {
  const [toasts, setToasts] = useState<Array<{ id: number; message: string; type: "info" | "success" | "warning" }>>([]);
  let nextId = 0;

  function addToast(message: string, type: "info" | "success" | "warning" = "info") {
    const id = ++nextId;
    setToasts((prev) => [...prev, { id, message, type }]);
  }

  function removeToast(id: number) {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }

  return { toasts, addToast, removeToast };
}
