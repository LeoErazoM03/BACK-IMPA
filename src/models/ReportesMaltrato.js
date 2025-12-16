import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const ReportesMaltrato = sequelize.define(
"ReportesMaltrato",
{
id_reporte: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
nombre_reportante: { type: DataTypes.STRING(255), allowNull: false },
asunto: { type: DataTypes.STRING(255), allowNull: false },
direccion: { type: DataTypes.STRING(255), allowNull: false },
colonia: { type: DataTypes.STRING(255), allowNull: false },
codigo_postal: { type: DataTypes.STRING(255), allowNull: false },
numero_telefono: { type: DataTypes.STRING(255), allowNull: false },
correo: { type: DataTypes.STRING(255), allowNull: false },
detalles: { type: DataTypes.TEXT, allowNull: false },
gravedad: { type: DataTypes.STRING(255), allowNull: false },
evidencia: { type: DataTypes.STRING(255), allowNull: false },
fecha_reporte: { type: DataTypes.DATE, allowNull: false },
id_usuario: { type: DataTypes.BIGINT, allowNull: false },
},
{
tableName: "ReportesMaltrato",
timestamps: false,
}
);

export default ReportesMaltrato;
