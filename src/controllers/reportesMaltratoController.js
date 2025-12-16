import ReportesMaltrato from "../models/ReportesMaltrato.js";

// Obtener todos los reportes
export const getAllReportesMaltrato = async (req, res) => {
try {
const reportes = await ReportesMaltrato.findAll();
res.json(reportes);
} catch (error) {
console.error("Error obteniendo reportes de maltrato:", error);
res.status(500).json({ error: "Error al obtener reportes" });
}
};

// Obtener reporte por ID
export const getReporteMaltratoById = async (req, res) => {
try {
const { id } = req.params;
const reporte = await ReportesMaltrato.findByPk(id);


if (!reporte) {
  return res.status(404).json({ error: "Reporte no encontrado" });
}

res.json(reporte);


} catch (error) {
console.error("Error obteniendo reporte:", error);
res.status(500).json({ error: "Error al obtener el reporte" });
}
};

// Crear nuevo reporte
export const createReporteMaltrato = async (req, res) => {
try {
const nuevoReporte = await ReportesMaltrato.create(req.body);
res.status(201).json(nuevoReporte);
} catch (error) {
console.error("Error creando reporte:", error);
res.status(500).json({ error: "Error al crear el reporte" });
}
};

// Actualizar reporte
export const updateReporteMaltrato = async (req, res) => {
try {
const { id } = req.params;
const reporte = await ReportesMaltrato.findByPk(id);


if (!reporte) {
  return res.status(404).json({ error: "Reporte no encontrado" });
}

await reporte.update(req.body);
res.json({ message: "Reporte actualizado", reporte });


} catch (error) {
console.error("Error actualizando reporte:", error);
res.status(500).json({ error: "Error al actualizar el reporte" });
}
};

// Eliminar reporte
export const deleteReporteMaltrato = async (req, res) => {
try {
const { id } = req.params;
const reporte = await ReportesMaltrato.findByPk(id);


if (!reporte) {
  return res.status(404).json({ error: "Reporte no encontrado" });
}

await reporte.destroy();
res.json({ message: "Reporte eliminado" });


} catch (error) {
console.error("Error eliminando reporte:", error);
res.status(500).json({ error: "Error al eliminar el reporte" });
}
};

export default {
  getAll: getAllReportesMaltrato,
  getById: getReporteMaltratoById,
  create: createReporteMaltrato,
  update: updateReporteMaltrato,
  delete: deleteReporteMaltrato,
};
