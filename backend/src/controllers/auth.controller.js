import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import models from "../../models/index.cjs";
const { Usuario } = models;

export async function register(req, res) {
  try {
    const { nombre, email, password } = req.body;
    if (!nombre || !email || !password) {
      return res.status(400).json({ message: "Faltan campos" });
    }
    const exists = await Usuario.findOne({ where: { email } });
    if (exists) return res.status(409).json({ message: "Email ya registrado" });
    const hash = await bcrypt.hash(password, 10);
    const user = await Usuario.create({ nombre, email, password: hash, rol: "cliente" });
    return res.status(201).json({ id: user.id, email: user.email });
  } catch (e) {
    return res.status(500).json({ message: "Error al registrar" });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await Usuario.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: "Credenciales inválidas" });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: "Credenciales inválidas" });
    const token = jwt.sign(
      { id: user.id, rol: user.rol, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );
    return res.json({
      token,
      user: { id: user.id, nombre: user.nombre, email: user.email, rol: user.rol },
    });
  } catch (e) {
    return res.status(500).json({ message: "Error al iniciar sesión" });
  }
}
