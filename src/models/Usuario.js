import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Usuario = sequelize.define(
"Usuario",
{
id_usuario: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
nombre: { type: DataTypes.STRING(255), allowNull: false },
email: { type: DataTypes.STRING(255), allowNull: false },
cargo: { type: DataTypes.STRING(255), allowNull: false },
password: { type: DataTypes.STRING(255), allowNull: false },
},
{
tableName: "UsuariosIMPA",
timestamps: false,
}
);

export default Usuario;
