import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const SolicitudesConcientizacion = sequelize.define(
"SolicitudesConcientizacion",
{
id_solicitud: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
nombre_solicitante: { type: DataTypes.STRING(255), allowNull: false },
telefono: { type: DataTypes.STRING(255), allowNull: false },
tipo_lugar: { type: DataTypes.STRING(255), allowNull: false },
personas_aprox: { type: DataTypes.SMALLINT, allowNull: false },
edad_promedio: { type: DataTypes.SMALLINT, allowNull: false },
escolaridad_promedio: { type: DataTypes.STRING(255), allowNull: false },
lugar: { type: DataTypes.STRING(255), allowNull: false },
servicios: { type: DataTypes.TEXT, allowNull: false },
fecha_tentativa: { type: DataTypes.DATE, allowNull: false },
id_usuario: { type: DataTypes.BIGINT, allowNull: false },
},
{
tableName: "SolicitudesConcientizacion",
timestamps: false,
}
);

export default SolicitudesConcientizacion;
