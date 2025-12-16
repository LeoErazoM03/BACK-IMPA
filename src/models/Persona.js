import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Persona = sequelize.define(
"Persona",
{
id_persona: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
nombre: { type: DataTypes.STRING(255), allowNull: false },
correo: { type: DataTypes.STRING(255), allowNull: false },
telefono: { type: DataTypes.STRING(255), allowNull: false },
direccion: { type: DataTypes.STRING(255), allowNull: false },
fecha_nacimiento: { type: DataTypes.DATE, allowNull: false },
},
{
tableName: "personas",
timestamps: false,
}
);

export default Persona;
