import React from "react";

export default function ProductFilters({
  search, setSearch,
  minPrice, setMinPrice,
  maxPrice, setMaxPrice,
  sort, setSort,
  onClear
}) {
  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="card sticky top-6 space-y-5">
        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-2">Buscar</h4>
          <input
            className="input"
            placeholder="Nombre o descripción…"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />
        </div>

        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-2">Precio</h4>
          <div className="grid grid-cols-2 gap-2">
            <input
              className="input"
              type="number"
              min="0"
              placeholder="Mín."
              value={minPrice}
              onChange={(e)=>setMinPrice(e.target.value)}
            />
            <input
              className="input"
              type="number"
              min="0"
              placeholder="Máx."
              value={maxPrice}
              onChange={(e)=>setMaxPrice(e.target.value)}
            />
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-2">Ordenar por</h4>
          <select
            className="input"
            value={sort}
            onChange={(e)=>setSort(e.target.value)}
          >
            <option value="recent">Más recientes</option>
            <option value="price_asc">Precio ↑</option>
            <option value="price_desc">Precio ↓</option>
            <option value="name_asc">Nombre A–Z</option>
            <option value="name_desc">Nombre Z–A</option>
          </select>
        </div>

        <button onClick={onClear} className="btn">Limpiar filtros</button>
      </div>
    </aside>
  );
}
