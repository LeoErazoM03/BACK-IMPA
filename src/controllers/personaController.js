import Persona from "../models/Persona.js";

// Obtener todas las personas
export const getAllPersonas = async (req, res) => {
  try {
    const personas = await Persona.findAll();
    res.json({ ok: true, data: personas });
  } catch (error) {
    console.error("Error obteniendo personas:", error);
    res.status(500).json({ error: "Error al obtener personas" });
  }
};

// Obtener persona por ID
export const getPersonaById = async (req, res) => {
  try {
    const { id } = req.params;
    const persona = await Persona.findByPk(id);

    if (!persona) return res.status(404).json({ error: "Persona no encontrada" });

    res.json({ ok: true, data: persona });
  } catch (error) {
    console.error("Error obteniendo persona:", error);
    res.status(500).json({ error: "Error al obtener la persona" });
  }
};

// Crear nueva persona
export const createPersona = async (req, res) => {
  try {
    const nuevaPersona = await Persona.create(req.body);
    res.status(201).json(nuevaPersona);
  } catch (error) {
    console.error("Error creando persona:", error);
    res.status(500).json({ error: "Error al crear la persona" });
  }
};

// Actualizar persona
export const updatePersona = async (req, res) => {
  try {
    const { id } = req.params;
    const persona = await Persona.findByPk(id);

    if (!persona) return res.status(404).json({ error: "Persona no encontrada" });

    await persona.update(req.body);
    res.json({ message: "Persona actualizada", persona });
  } catch (error) {
    console.error("Error actualizando persona:", error);
    res.status(500).json({ error: "Error al actualizar la persona" });
  }
};

// Eliminar persona
export const deletePersona = async (req, res) => {
  try {
    const { id } = req.params;
    const persona = await Persona.findByPk(id);

    if (!persona) return res.status(404).json({ error: "Persona no encontrada" });

    await persona.destroy();
    res.json({ message: "Persona eliminada" });
  } catch (error) {
    console.error("Error eliminando persona:", error);
    res.status(500).json({ error: "Error al eliminar la persona" });
  }
};

export default {
  getAll: getAllPersonas,
  getById: getPersonaById,
  create: createPersona,
  update: updatePersona,
  delete: deletePersona,
};
