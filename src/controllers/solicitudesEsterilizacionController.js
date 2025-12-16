import SolicitudesEsterilizacion from "../models/SolicitudesEsterilizacion.js";
import etag from "etag";

// Obtener todas las solicitudes
export const getAllSolicitudes = async (req, res) => {
try {
const solicitudes = await SolicitudesEsterilizacion.findAll();
const body = JSON.stringify(solicitudes);
const tag = etag(body, { weak: true });
res.setHeader("ETag", tag);
if (req.headers["if-none-match"] && req.headers["if-none-match"] === tag) {
  return res.status(304).end();
}
res.json(solicitudes);
} catch (error) {
console.error("Error obteniendo solicitudes:", error);
res.status(500).json({ error: "Error al obtener solicitudes" });
}
};

// Obtener solicitud por ID
export const getSolicitudById = async (req, res) => {
try {
const { id } = req.params;
const solicitud = await SolicitudesEsterilizacion.findByPk(id);

if (!solicitud) {
  return res.status(404).json({ error: "Solicitud no encontrada" });
}

const body = JSON.stringify(solicitud);
const tag = etag(body, { weak: true });
res.setHeader("ETag", tag);
if (req.headers["if-none-match"] && req.headers["if-none-match"] === tag) {
  return res.status(304).end();
}

res.json(solicitud);


} catch (error) {
console.error("Error obteniendo solicitud:", error);
res.status(500).json({ error: "Error al obtener la solicitud" });
}
};

// Crear nueva solicitud
export const createSolicitud = async (req, res) => {
try {
const nuevaSolicitud = await SolicitudesEsterilizacion.create(req.body);
res.status(201).json(nuevaSolicitud);
} catch (error) {
console.error("Error creando solicitud:", error);
res.status(500).json({ error: "Error al crear la solicitud" });
}
};

// Actualizar solicitud
export const updateSolicitud = async (req, res) => {
try {
const { id } = req.params;
const solicitud = await SolicitudesEsterilizacion.findByPk(id);


if (!solicitud) {
  return res.status(404).json({ error: "Solicitud no encontrada" });
}

await solicitud.update(req.body);
res.json({ message: "Solicitud actualizada", solicitud });


} catch (error) {
console.error("Error actualizando solicitud:", error);
res.status(500).json({ error: "Error al actualizar la solicitud" });
}
};

// Eliminar solicitud
export const deleteSolicitud = async (req, res) => {
try {
const { id } = req.params;
const solicitud = await SolicitudesEsterilizacion.findByPk(id);


if (!solicitud) {
  return res.status(404).json({ error: "Solicitud no encontrada" });
}

await solicitud.destroy();
res.json({ message: "Solicitud eliminada" });


} catch (error) {
console.error("Error eliminando solicitud:", error);
res.status(500).json({ error: "Error al eliminar la solicitud" });
}
};

export default {
  getAll: getAllSolicitudes,
  getById: getSolicitudById,
  create: createSolicitud,
  update: updateSolicitud,
  delete: deleteSolicitud,
};
