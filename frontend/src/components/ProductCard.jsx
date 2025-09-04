import React from "react";

export default function ProductCard({ product, isAdmin, onView, onAdd, onDelete }) {
  const { id, nombre, precio, descripcion, imagen } = product || {};

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
      <div className="aspect-[4/3] bg-slate-100">
        {imagen ? (
          <img src={imagen} alt={nombre} className="w-full h-full object-contain p-3" />
        ) : (
          <div className="w-full h-full grid place-items-center text-slate-400">Sin imagen</div>
        )}
      </div>

      <div className="p-3 flex-1 flex flex-col">
        <h4 className="font-semibold line-clamp-2">{nombre}</h4>
        <p className="text-slate-600 text-sm line-clamp-2">{descripcion}</p>

        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="font-semibold">${Number(precio || 0).toLocaleString("es-AR")}</span>
          <div className="flex gap-2">
            <button className="btn" onClick={onView}>Ver</button>
            <button className="btn" onClick={()=>onAdd?.(product)}>Agregar</button>
            {isAdmin && (
              <button className="btn" onClick={()=>onDelete?.(id)}>Borrar</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
