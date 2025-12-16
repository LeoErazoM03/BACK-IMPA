import Adopcion from "../models/Adopcion.js";
import Animal from "../models/Animal.js";
import Persona from "../models/Persona.js";
import Usuario from "../models/Usuario.js";

// Crear una solicitud de adopción
export const crearAdopcion = async (req, res) => {
try {
const nueva = await Adopcion.create(req.body);


res.status(201).json({
  ok: true,
  mensaje: "Solicitud de adopción registrada",
  data: nueva,
});


} catch (error) {
console.error("Error al crear adopción:", error);
res.status(500).json({
ok: false,
mensaje: "Ocurrió un error al registrar la solicitud",
error,
});
}
};

// Obtener todas las solicitudes
export const obtenerAdopciones = async (req, res) => {
try {
const adopciones = await Adopcion.findAll({
include: [
{ model: Animal, attributes: ["id_animal", "nombre"] },
{ model: Persona, attributes: ["id_persona", "nombre", "telefono"] },
{ model: Usuario, attributes: ["id_usuario", "nombre"] },
],
});


res.json({
  ok: true,
  data: adopciones,
});


} catch (error) {
console.error("Error al obtener adopciones:", error);
res.status(500).json({
ok: false,
mensaje: "No se pudieron obtener las solicitudes",
error,
});
}
};

// Obtener solicitud por ID
export const obtenerAdopcionPorId = async (req, res) => {
try {
const { id } = req.params;


const adopcion = await Adopcion.findOne({
  where: { id_adopcion: id },
  include: [
    { model: Animal, attributes: ["id_animal", "nombre"] },
    { model: Persona, attributes: ["id_persona", "nombre", "telefono"] },
    { model: Usuario, attributes: ["id_usuario", "nombre"] },
  ],
});

if (!adopcion) {
  return res.status(404).json({
    ok: false,
    mensaje: "La solicitud no existe",
  });
}

res.json({
  ok: true,
  data: adopcion,
});


} catch (error) {
console.error("Error al obtener solicitud:", error);
res.status(500).json({
ok: false,
mensaje: "Error al obtener la solicitud",
error,
});
}
};

// Actualizar solicitud
export const actualizarAdopcion = async (req, res) => {
try {
const { id } = req.params;


const resultado = await Adopcion.update(req.body, {
  where: { id_adopcion: id },
});

if (resultado[0] === 0) {
  return res.status(404).json({
    ok: false,
    mensaje: "No se encontró la solicitud a actualizar",
  });
}

res.json({
  ok: true,
  mensaje: "Solicitud actualizada correctamente",
});


} catch (error) {
console.error("Error al actualizar solicitud:", error);
res.status(500).json({
ok: false,
mensaje: "Error al actualizar la solicitud",
error,
});
}
};

// Eliminar solicitud
export const eliminarAdopcion = async (req, res) => {
try {
const { id } = req.params;


const eliminados = await Adopcion.destroy({
  where: { id_adopcion: id },
});

if (eliminados === 0) {
  return res.status(404).json({
    ok: false,
    mensaje: "No se encontró la solicitud a eliminar",
  });
}

res.json({
  ok: true,
  mensaje: "Solicitud eliminada correctamente",
});


} catch (error) {
console.error("Error al eliminar solicitud:", error);
res.status(500).json({
ok: false,
mensaje: "Error al eliminar la solicitud",
error,
});
}
};

const notImplemented = (req, res) => res.status(501).json({ ok: false, mensaje: "Not implemented" });

export default {
  getAll: obtenerAdopciones,
  getById: obtenerAdopcionPorId,
  create: crearAdopcion,
  update: actualizarAdopcion,
  delete: eliminarAdopcion,
};
