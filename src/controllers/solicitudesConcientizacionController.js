import SolicitudesConcientizacion from "../models/SolicitudesConcientizacion.js";

// Obtener todas las solicitudes
export const getAllSolicitudesConcientizacion = async (req, res) => {
try {
const solicitudes = await SolicitudesConcientizacion.findAll();
res.json(solicitudes);
} catch (error) {
console.error("Error obteniendo solicitudes de concientización:", error);
res.status(500).json({ error: "Error al obtener solicitudes" });
}
};

// Obtener solicitud por ID
export const getSolicitudConcientizacionById = async (req, res) => {
try {
const { id } = req.params;
const solicitud = await SolicitudesConcientizacion.findByPk(id);


if (!solicitud) {
  return res.status(404).json({ error: "Solicitud no encontrada" });
}

res.json(solicitud);


} catch (error) {
console.error("Error obteniendo solicitud de concientización:", error);
res.status(500).json({ error: "Error al obtener la solicitud" });
}
};

// Crear nueva solicitud
export const createSolicitudConcientizacion = async (req, res) => {
try {
const nuevaSolicitud = await SolicitudesConcientizacion.create(req.body);
res.status(201).json(nuevaSolicitud);
} catch (error) {
console.error("Error creando solicitud de concientización:", error);
res.status(500).json({ error: "Error al crear la solicitud" });
}
};

// Actualizar solicitud
export const updateSolicitudConcientizacion = async (req, res) => {
try {
const { id } = req.params;
const solicitud = await SolicitudesConcientizacion.findByPk(id);

if (!solicitud) {
  return res.status(404).json({ error: "Solicitud no encontrada" });
}

await solicitud.update(req.body);
res.json({ message: "Solicitud actualizada", solicitud });


} catch (error) {
console.error("Error actualizando solicitud de concientización:", error);
res.status(500).json({ error: "Error al actualizar la solicitud" });
}
};

// Eliminar solicitud
export const deleteSolicitudConcientizacion = async (req, res) => {
try {
const { id } = req.params;
const solicitud = await SolicitudesConcientizacion.findByPk(id);


if (!solicitud) {
  return res.status(404).json({ error: "Solicitud no encontrada" });
}

await solicitud.destroy();
res.json({ message: "Solicitud eliminada" });


} catch (error) {
console.error("Error eliminando solicitud de concientización:", error);
res.status(500).json({ error: "Error al eliminar la solicitud" });
}
};

export default {
  getAll: getAllSolicitudesConcientizacion,
  getById: getSolicitudConcientizacionById,
  create: createSolicitudConcientizacion,
  update: updateSolicitudConcientizacion,
  delete: deleteSolicitudConcientizacion,
};
