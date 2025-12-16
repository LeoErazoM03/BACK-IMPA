import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Adopcion = sequelize.define(
"Adopcion",
{
id_adopcion: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
id_animal: { type: DataTypes.BIGINT, allowNull: false },
telefono: { type: DataTypes.STRING(255), allowNull: false },
email: { type: DataTypes.STRING(255), allowNull: false },
codigo_postal: { type: DataTypes.STRING(255), allowNull: false },
fecha_solicitud: { type: DataTypes.DATE, allowNull: false },
estado: { type: DataTypes.STRING(255), allowNull: false },
id_usuario: { type: DataTypes.BIGINT, allowNull: false },
id_persona: { type: DataTypes.BIGINT, allowNull: false },
},
{
tableName: "Adopciones",
timestamps: false,
}
);

export default Adopcion;
