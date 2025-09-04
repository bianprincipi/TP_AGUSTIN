import models from "../../models/index.cjs";
const { Usuario } = models;

export async function listUsers(_req, res) {
  const rows = await Usuario.findAll({
    attributes: ["id", "nombre", "email", "rol", "createdAt"],
  });
  res.json(rows);
}

export async function updateRole(req, res) {
  const { id } = req.params;
  const { rol } = req.body;
  const valid = ["admin", "cliente", "moderador"];
  if (!valid.includes(rol)) return res.status(400).json({ message: "Rol inválido" });
  const [n] = await Usuario.update({ rol }, { where: { id } });
  if (!n) return res.status(404).json({ message: "No encontrado" });
  res.json({ updated: n, id, rol });
}
