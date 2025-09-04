import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const [items, setItems] = useState(null); 
  const [err, setErr] = useState(null);
  const [modal, setModal] = useState(null); 

  const nav = useNavigate();

  useEffect(() => {
    const BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";
    (async () => {
      try {
        const r = await fetch(`${BASE}/productos`);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const data = await r.json();
        setItems(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("[Products] error:", e);
        setErr(e.message || String(e));
        setItems([]);
      }
    })();
  }, []);

  const agregar = (p) => {
    setModal({
      title: "Agregado al carrito",
      message: `Se agregó “${p.nombre}”. (Demostración)`,
    });
  };

  return (
    <div className="container-page">
      <h2 className="text-2xl font-semibold mb-4">Productos {items && `(${items.length})`}</h2>

      {items === null && <div className="card">Cargando productos…</div>}
      {err && (
        <div className="card border border-rose-200 bg-rose-50 text-rose-700">Error: {err}</div>
      )}

      {Array.isArray(items) && items.length > 0 && (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
          {items.map((p) => (
            <article key={p.id} className="bg-white border border-slate-200 rounded-2xl p-3">
              <div className="aspect-[4/3] bg-slate-50 border border-slate-200 rounded-xl mb-3 grid place-items-center overflow-hidden">
                {p.imagen ? (
                  <img
                    src={p.imagen}
                    alt={p.nombre}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                ) : (
                  <div className="text-slate-400 text-sm">Sin imagen</div>
                )}
              </div>

              <h3 className="text-sm font-medium line-clamp-2">{p.nombre}</h3>
              <p className="text-xs text-slate-500 line-clamp-2 mt-1">{p.descripcion}</p>

              <div className="mt-3 mb-2 font-semibold text-indigo-700">
                ${Number(p.precio || 0).toLocaleString("es-AR")}
              </div>

              <div className="flex gap-2">
                <button className="btn text-sm" onClick={() => nav(`/productos/${p.id}`)}>
                  Ver
                </button>
                <button className="btn btn-primary text-sm" onClick={() => agregar(p)}>
                  Agregar
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-xl w-[min(560px,92vw)] p-6">
            <h4 className="text-lg font-semibold mb-2">{modal.title}</h4>
            <p className="text-slate-600">{modal.message}</p>
            <div className="mt-5 text-right">
              <button className="btn btn-primary" onClick={() => setModal(null)}>
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
