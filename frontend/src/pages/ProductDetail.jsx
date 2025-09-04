import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [item, setItem] = useState(null);
  const [err, setErr] = useState(null);
  const [modal, setModal] = useState(null); 

  useEffect(() => {
    const BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";
    (async () => {
      try {
        const r = await fetch(`${BASE}/productos/${id}`);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const data = await r.json();
        setItem(data);
      } catch (e) {
        console.error("[ProductDetail] error:", e);
        setErr(e.message || String(e));
      }
    })();
  }, [id]);

  if (err) {
    return (
      <div className="container-page">
        <div className="card border border-rose-200 bg-rose-50 text-rose-700">Error: {err}</div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="container-page">
        <div className="card">Cargando producto…</div>
      </div>
    );
  }

  return (
    <div className="container-page">
  
      <div className="mb-3 text-sm text-slate-500">
        <Link to="/" className="hover:underline">Productos</Link> / {item.nombre}
      </div>

      <div className="card">
        <div className="grid md:grid-cols-2 gap-6 items-start">
       
          <div className="w-full">
            <div className="aspect-[4/3] bg-slate-50 border border-slate-200 rounded-2xl grid place-items-center overflow-hidden">
              {item.imagen ? (
                <img
                  src={item.imagen}
                  alt={item.nombre}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="text-slate-400">Sin imagen</div>
              )}
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-semibold">{item.nombre}</h1>

            <div className="mt-2 text-indigo-700 text-xl font-bold">
              ${Number(item.precio || 0).toLocaleString("es-AR")}
            </div>

            <p className="mt-4 text-slate-600 leading-relaxed">
              {item.descripcion || "Sin descripción."}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <button
                className="btn btn-primary"
                onClick={() =>
                  setModal({
                    title: "Compra iniciada"
                  })
                }
              >
                Comprar ahora
              </button>

              <button
                className="btn"
                onClick={() =>
                  setModal({
                    title: "Agregado al carrito",
                    message: `Se agregó “${item.nombre}”.`,
                  })
                }
              >
                Agregar al carrito
              </button>

              <button className="btn" onClick={() => nav(-1)}>← Volver</button>
            </div>
          </div>
        </div>
      </div>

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
