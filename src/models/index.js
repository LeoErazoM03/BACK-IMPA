import sequelize from "../config/db.js";

// Importar todos los modelos
import Usuario from "./Usuario.js";
import Persona from "./Persona.js";
import Animal from "./Animal.js";
import Adopcion from "./Adopcion.js";
import HistorialMedico from "./HistorialMedico.js";
import ReportesMaltrato from "./ReportesMaltrato.js";
import SolicitudesEsterilizacion from "./SolicitudesEsterilizacion.js";
import SolicitudesConcientizacion from "./SolicitudesConcientizacion.js";

// Relaciones
Adopcion.belongsTo(Animal, { foreignKey: "id_animal" });
Adopcion.belongsTo(Persona, { foreignKey: "id_persona" });
// Adopcion also references the Usuario who processed the request
Adopcion.belongsTo(Usuario, { foreignKey: "id_usuario" });
Animal.belongsTo(Usuario, { foreignKey: "id_usuario" });
HistorialMedico.belongsTo(Animal, { foreignKey: "id_animal" });
HistorialMedico.belongsTo(Usuario, { foreignKey: "id_usuario" });
ReportesMaltrato.belongsTo(Usuario, { foreignKey: "id_usuario" });
SolicitudesEsterilizacion.belongsTo(Usuario, { foreignKey: "id_usuario" });
SolicitudesConcientizacion.belongsTo(Usuario, { foreignKey: "id_usuario" });

// Exportar modelos
export {
sequelize,
Usuario,
Persona,
Animal,
Adopcion,
HistorialMedico,
ReportesMaltrato,
SolicitudesEsterilizacion,
SolicitudesConcientizacion,
};
