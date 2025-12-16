import Usuario from "../models/Usuario.js";
import bcrypt from "bcrypt";

// Obtener todos los usuarios
export const getAllUsuarios = async (req, res, next) => {
  try {
    const usuarios = await Usuario.findAll({
      attributes: { exclude: ["password"] } // Nunca enviar passwords
    });
    res.json(usuarios);
  } catch (error) {
    next(error);
  }
};

// Obtener usuario por ID
export const getUsuarioById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({ error: "ID inválido" });
    }

    const usuario = await Usuario.findByPk(id, {
      attributes: { exclude: ["password"] }
    });

    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json(usuario);
  } catch (error) {
    next(error);
  }
};

// Crear usuario
export const createUsuario = async (req, res, next) => {
  try {
    const { nombre, email, cargo, password } = req.body;

    if (!nombre || !email || !cargo || !password) {
      return res.status(400).json({
        error: "Faltan campos obligatorios"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const nuevoUsuario = await Usuario.create({
      nombre,
      email,
      cargo,
      password: hashedPassword,
    });

    // No devolver password
    const { password: _, ...usuarioSinPassword } = nuevoUsuario.toJSON();

    res.status(201).json(usuarioSinPassword);
  } catch (error) {
    next(error);
  }
};

// Actualizar usuario
export const updateUsuario = async (req, res, next) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);

    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const { password, ...resto } = req.body;

    if (password) {
      resto.password = await bcrypt.hash(password, 10);
    }

    await usuario.update(resto);

    const { password: _, ...usuarioSinPassword } = usuario.toJSON();

    res.json(usuarioSinPassword);
  } catch (error) {
    next(error);
  }
};

// Eliminar usuario
export const deleteUsuario = async (req, res, next) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);

    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    await usuario.destroy();

    res.json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    next(error);
  }
};

export default {
  getAll: getAllUsuarios,
  getById: getUsuarioById,
  create: createUsuario,
  update: updateUsuario,
  delete: deleteUsuario,
};
