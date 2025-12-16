import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const SolicitudesEsterilizacion = sequelize.define(
"SolicitudesEsterilizacion",
{
id_solicitud: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
especie: { type: DataTypes.STRING(255), allowNull: false },
sexo: { type: DataTypes.STRING(255), allowNull: false },
raza: { type: DataTypes.STRING(255), allowNull: false },
edad_meses: { type: DataTypes.SMALLINT, allowNull: false },
gestante: { type: DataTypes.BOOLEAN, allowNull: false },
callejero: { type: DataTypes.BOOLEAN, allowNull: false },
en_celo: { type: DataTypes.BOOLEAN, allowNull: false },
estado: { type: DataTypes.STRING(255), allowNull: false },
fecha_solicitud: { type: DataTypes.DATE, allowNull: false },
id_usuario: { type: DataTypes.BIGINT, allowNull: false },
},
{
tableName: "SolicitudesEsterilizacion",
timestamps: false,
}
);

export default SolicitudesEsterilizacion;
