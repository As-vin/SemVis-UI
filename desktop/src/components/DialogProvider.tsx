import { createContext, useCallback, useContext, useState } from "react";

export interface ConfirmOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
}

interface ConfirmDialogState extends ConfirmOptions {
  id: number;
  resolve: (value: boolean) => void;
}

interface ToastOptions {
  message: string;
  type?: "success" | "error" | "info";
}

interface DialogContextType {
  confirm: (options: ConfirmOptions) => Promise<boolean>;
  alert: (message: string, type?: "success" | "error" | "info") => Promise<void>;
}

const DialogContext = createContext<DialogContextType | null>(null);

let nextId = 0;

export function DialogProvider({ children }: { children: React.ReactNode }) {
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(null);
  const [toast, setToast] = useState<ToastOptions & { id: number } | null>(null);

  const confirm = useCallback((options: ConfirmOptions) => {
    return new Promise<boolean>((resolve) => {
      setConfirmDialog({ ...options, id: nextId++, resolve });
    });
  }, []);

  const alert = useCallback((message: string, type: "success" | "error" | "info" = "info") => {
    return new Promise<void>((resolve) => {
      setToast({ message, type, id: nextId++ });
      // Auto-close after 3s and resolve
      setTimeout(() => {
        setToast(null);
        resolve();
      }, 3000);
    });
  }, []);

  const handleConfirm = () => {
    if (confirmDialog) {
      confirmDialog.resolve(true);
      setConfirmDialog(null);
    }
  };

  const handleCancel = () => {
    if (confirmDialog) {
      confirmDialog.resolve(false);
      setConfirmDialog(null);
    }
  };

  const dismissToast = () => {
    setToast(null);
  };

  return (
    <DialogContext.Provider value={{ confirm, alert }}>
      {children}

      {/* Confirm Dialog */}
      {confirmDialog && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleCancel} />
          <div className="relative z-10 w-full max-w-sm rounded-2xl border border-bg-overlay bg-bg-card p-6 shadow-2xl">
            <h3 className="text-sm font-semibold text-text-primary">
              {confirmDialog.title}
            </h3>
            <p className="mt-3 text-[13px] leading-relaxed text-text-secondary whitespace-pre-line">
              {confirmDialog.message}
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={handleCancel}
                className="rounded-lg border border-bg-overlay px-3.5 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-bg-primary"
              >
                {confirmDialog.cancelText || "取消"}
              </button>
              <button
                onClick={handleConfirm}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium text-white transition-colors ${
                  confirmDialog.danger
                    ? "bg-danger-500 hover:bg-danger-400"
                    : "bg-brand-500 hover:bg-brand-400"
                }`}
              >
                {confirmDialog.confirmText || "确定"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2">
          <div
            onClick={dismissToast}
            className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 shadow-xl backdrop-blur-md cursor-pointer transition-all ${
              toast.type === "error"
                ? "border-error-500/30 bg-error-500/90 text-white"
                : toast.type === "success"
                ? "border-success-500/30 bg-success-500/90 text-white"
                : "border-bg-overlay/60 bg-bg-card/90 text-text-primary"
            }`}
          >
            <span className="text-[13px] font-medium">{toast.message}</span>
          </div>
        </div>
      )}
    </DialogContext.Provider>
  );
}

export function useDialog(): DialogContextType {
  const ctx = useContext(DialogContext);
  if (!ctx) throw new Error("useDialog must be used within DialogProvider");
  return ctx;
}
