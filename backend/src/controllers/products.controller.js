import db from "../../models/index.cjs";

const Producto =
  db?.Producto ||
  db?.producto ||
  db?.Productos ||
  db?.productos ||
  db?.sequelize?.models?.Producto ||
  db?.sequelize?.models?.producto;

if (!Producto) {
  throw new Error("No se encontró el modelo 'Producto' en /backend/models.");
}

const handle = (res, fn) =>
  fn().catch((e) => {
    console.error("[products.controller] error:", e);
    res.status(500).json({ message: "Error de servidor" });
  });

// GET /productos
export async function list(_req, res) {
  await handle(res, async () => {
    const items = await Producto.findAll({ order: [["id", "DESC"]] });
    res.json(items);
  });
}

// GET /productos/:id
export async function getById(req, res) {
  await handle(res, async () => {
    const { id } = req.params;
    const item = await Producto.findByPk(id);
    if (!item) return res.status(404).json({ message: "Producto no encontrado" });
    res.json(item);
  });
}

// POST /productos
export async function create(req, res) {
  await handle(res, async () => {
    const { nombre, precio, descripcion, imagen } = req.body;
    if (!nombre) return res.status(400).json({ message: "Nombre requerido" });

    const nuevo = await Producto.create({
      nombre,
      precio: Number.isFinite(Number(precio)) ? Number(precio) : 0,
      descripcion: descripcion || "",
      imagen: imagen || "",
    });

    res.status(201).json(nuevo);
  });
}

// PUT /productos/:id
export async function update(req, res) {
  await handle(res, async () => {
    const { id } = req.params;
    const { nombre, precio, descripcion, imagen } = req.body;

    const item = await Producto.findByPk(id);
    if (!item) return res.status(404).json({ message: "Producto no encontrado" });

    await item.update({
      nombre: nombre ?? item.nombre,
      precio:
        precio !== undefined && Number.isFinite(Number(precio))
          ? Number(precio)
          : item.precio,
      descripcion: descripcion ?? item.descripcion,
      imagen: imagen ?? item.imagen,
    });

    res.json(item);
  });
}

// DELETE /productos/:id
export async function remove(req, res) {
  await handle(res, async () => {
    const { id } = req.params;
    const item = await Producto.findByPk(id);
    if (!item) return res.status(404).json({ message: "Producto no encontrado" });
    await item.destroy();
    res.json({ ok: true });
  });
}
