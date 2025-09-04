import { useEffect, useState } from "react";
import api from "../services/api";

const ROLES = ["admin","cliente","moderador"];

export default function Users() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/usuarios");
      setList(data);
    } finally { setLoading(false); }
  };

  useEffect(()=>{ load(); }, []);

  const changeRole = async (id, rol) => {
    await api.put(`/usuarios/${id}/rol`, { rol });
    await load();
  };

  return (
    <div>
      <h2>Usuarios (admin)</h2>
      {loading && <p>Cargando...</p>}
      <table border="1" cellPadding="6" style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead>
          <tr><th>ID</th><th>Nombre</th><th>Email</th><th>Rol</th><th>Creado</th><th>Cambiar rol</th></tr>
        </thead>
        <tbody>
          {list.map(u=>(
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
              <td>{u.rol}</td>
              <td>{new Date(u.createdAt).toLocaleString()}</td>
              <td>
                <select defaultValue={u.rol} onChange={e=>changeRole(u.id, e.target.value)}>
                  {ROLES.map(r=> <option key={r} value={r}>{r}</option>)}
                </select>
              </td>
            </tr>
          ))}
          {list.length===0 && <tr><td colSpan="6" style={{textAlign:"center"}}>Sin usuarios</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
