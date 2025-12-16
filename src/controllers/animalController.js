import Animal from "../models/Animal.js";
import Usuario from "../models/Usuario.js";

// Crear un nuevo animal
export const crearAnimal = async (req, res) => {
  try {
    const nuevoAnimal = await Animal.create(req.body);

    res.status(201).json({
      ok: true,
      mensaje: "Animal registrado correctamente",
      data: nuevoAnimal,
    });
  } catch (error) {
    console.error("Error al crear animal:", error);
    res.status(500).json({ ok: false, mensaje: "Error al registrar animal", error });
  }
};

// Obtener todos los animales
export const obtenerAnimales = async (req, res) => {
  try {
    const animales = await Animal.findAll({ include: [{ model: Usuario, attributes: ["id_usuario", "nombre"] }] });
    res.json({ ok: true, data: animales });
  } catch (error) {
    console.error("Error al obtener animales:", error);
    res.status(500).json({ ok: false, mensaje: "Error al obtener animales", error });
  }
};

// Obtener un animal por ID
export const obtenerAnimalPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const animal = await Animal.findOne({ where: { id_animal: id }, include: [{ model: Usuario, attributes: ["id_usuario", "nombre"] }] });

    if (!animal) return res.status(404).json({ ok: false, mensaje: "No se encontró el animal" });

    res.json({ ok: true, data: animal });
  } catch (error) {
    console.error("Error al obtener animal:", error);
    res.status(500).json({ ok: false, mensaje: "Error al obtener animal", error });
  }
};

// Actualizar animal
export const actualizarAnimal = async (req, res) => {
  try {
    const { id } = req.params;

    const filasActualizadas = await Animal.update(req.body, { where: { id_animal: id } });

    if (filasActualizadas[0] === 0) return res.status(404).json({ ok: false, mensaje: "No se encontró el animal a actualizar" });

    res.json({ ok: true, mensaje: "Animal actualizado correctamente" });
  } catch (error) {
    console.error("Error al actualizar animal:", error);
    res.status(500).json({ ok: false, mensaje: "Error al actualizar animal", error });
  }
};

// Eliminar animal
export const eliminarAnimal = async (req, res) => {
  try {
    const { id } = req.params;

    const eliminados = await Animal.destroy({ where: { id_animal: id } });

    if (eliminados === 0) return res.status(404).json({ ok: false, mensaje: "No se encontró el animal a eliminar" });

    res.json({ ok: true, mensaje: "Animal eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar animal:", error);
    res.status(500).json({ ok: false, mensaje: "Error al eliminar animal", error });
  }
};

// Default export for route compatibility
export default {
  getAll: obtenerAnimales,
  getById: obtenerAnimalPorId,
  create: crearAnimal,
  update: actualizarAnimal,
  delete: eliminarAnimal,
};
