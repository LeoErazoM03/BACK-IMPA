import HistorialMedico from "../models/HistorialMedico.js";
import Animal from "../models/Animal.js";
import Usuario from "../models/Usuario.js";

// Crear un registro nuevo
export const crearHistorial = async (req, res) => {
try {
const nuevoHistorial = await HistorialMedico.create(req.body);
res.status(201).json({
ok: true,
mensaje: "Historial médico registrado correctamente",
data: nuevoHistorial,
});
} catch (error) {
console.error("Error al crear historial médico:", error);
res.status(500).json({
ok: false,
mensaje: "Error al registrar historial médico",
error,
});
}
};

// Obtener todos los historiales
export const obtenerHistoriales = async (req, res) => {
try {
const historiales = await HistorialMedico.findAll({
include: [
{ model: Animal, attributes: ["id_animal", "nombre"] },
{ model: Usuario, attributes: ["id_usuario", "nombre"] },
],
});


res.json({
  ok: true,
  data: historiales,
});


} catch (error) {
console.error("Error al obtener historiales:", error);
res.status(500).json({
ok: false,
mensaje: "Error al obtener historiales médicos",
error,
});
}
};

// Obtener historial por ID
export const obtenerHistorialPorId = async (req, res) => {
try {
const { id } = req.params;


const historial = await HistorialMedico.findOne({
  where: { id_historial: id },
  include: [
    { model: Animal, attributes: ["id_animal", "nombre"] },
    { model: Usuario, attributes: ["id_usuario", "nombre"] },
  ],
});

if (!historial) {
  return res.status(404).json({
    ok: false,
    mensaje: "No se encontró el historial buscado",
  });
}

res.json({ ok: true, data: historial });


} catch (error) {
console.error("Error al obtener historial:", error);
res.status(500).json({
ok: false,
mensaje: "Error al obtener historial médico",
error,
});
}
};

// Listar historiales por animal
export const obtenerHistorialPorAnimal = async (req, res) => {
try {
const { id_animal } = req.params;


const historiales = await HistorialMedico.findAll({
  where: { id_animal },
  include: [{ model: Usuario, attributes: ["id_usuario", "nombre"] }],
});

res.json({ ok: true, data: historiales });


} catch (error) {
console.error("Error al obtener historial por animal:", error);
res.status(500).json({
ok: false,
mensaje: "Error al obtener historiales médicos por animal",
error,
});
}
};

// Actualizar historial médico
export const actualizarHistorial = async (req, res) => {
try {
const { id } = req.params;


const filasActualizadas = await HistorialMedico.update(req.body, {
  where: { id_historial: id },
});

if (filasActualizadas[0] === 0) {
  return res.status(404).json({
    ok: false,
    mensaje: "No se encontró el historial a actualizar",
  });
}

res.json({
  ok: true,
  mensaje: "Historial médico actualizado correctamente",
});


} catch (error) {
console.error("Error al actualizar historial:", error);
res.status(500).json({
ok: false,
mensaje: "Error al actualizar historial médico",
error,
});
}
};

// Eliminar historial médico
export const eliminarHistorial = async (req, res) => {
try {
const { id } = req.params;


const eliminados = await HistorialMedico.destroy({
  where: { id_historial: id },
});

if (eliminados === 0) {
  return res.status(404).json({
    ok: false,
    mensaje: "No se encontró el historial a eliminar",
  });
}

res.json({
  ok: true,
  mensaje: "Historial médico eliminado correctamente",
});


} catch (error) {
console.error("Error al eliminar historial:", error);
res.status(500).json({
ok: false,
mensaje: "Error al eliminar historial médico",
error,
});
}
};

export default {
  getAll: obtenerHistoriales,
  getById: obtenerHistorialPorId,
  create: crearHistorial,
  update: actualizarHistorial,
  delete: eliminarHistorial,
};
