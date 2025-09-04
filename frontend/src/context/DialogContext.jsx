import React, { createContext, useCallback, useContext, useState } from "react";

const DialogCtx = createContext(null);

export function DialogProvider({ children }) {
  const [dialog, setDialog] = useState(null);

  const close = useCallback(() => setDialog(null), []);

  const notice = useCallback(({ title = "Mensaje", message = "", okText = "Aceptar" } = {}) => {
    return new Promise((resolve) => {
      setDialog({
        type: "notice",
        title,
        message,
        okText,
        onResolve: () => {
          close();
          resolve(true);
        },
      });
    });
  }, [close]);

  const confirm = useCallback((
    { title = "Confirmar", message = "¿Continuar?", confirmText = "Confirmar", cancelText = "Cancelar" } = {}
  ) => {
    return new Promise((resolve) => {
      setDialog({
        type: "confirm",
        title,
        message,
        confirmText,
        cancelText,
        onResolve: (ok) => {
          close();
          resolve(!!ok);
        },
      });
    });
  }, [close]);

  return (
    <DialogCtx.Provider value={{ notice, confirm }}>
      {children}

      {dialog && (
        <div className="fixed inset-0 z-[9998]">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={() => dialog.onResolve(false)}
          />

          <div className="absolute inset-0 grid place-items-center p-4">
            <div className="w-[min(860px,96vw)] bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 p-6 md:p-8 z-[9999]">
              
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-slate-900">{dialog.title}</h3>
                <button
                  className="text-slate-400 hover:text-slate-600 text-xl leading-none"
                  onClick={() => dialog.onResolve(false)}
                  aria-label="Cerrar"
                >
                  ×
                </button>
              </div>

              <p className="text-slate-700 whitespace-pre-line">{dialog.message}</p>

              <div className="mt-6 flex flex-wrap gap-3 justify-end">
                {dialog.type === "confirm" && (
                  <button className="btn" onClick={() => dialog.onResolve(false)}>
                    {dialog.cancelText || "Cancelar"}
                  </button>
                )}
                <button
                  className={`rounded-xl px-5 py-2.5 font-medium text-white shadow-md ${
                    dialog.type === "confirm"
                      ? "bg-rose-600 hover:bg-rose-700"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                  onClick={() => dialog.onResolve(true)}
                >
                  {dialog.type === "confirm"
                    ? (dialog.confirmText || "Confirmar")
                    : (dialog.okText || "Aceptar")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DialogCtx.Provider>
  );
}

export function useDialog() {
  const ctx = useContext(DialogCtx);
  if (!ctx) throw new Error("useDialog debe usarse dentro de <DialogProvider>");
  return ctx;
}
