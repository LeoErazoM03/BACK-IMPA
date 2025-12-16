import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Animal = sequelize.define(
"Animal",
{
id_animal: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
nombre: { type: DataTypes.STRING(255), allowNull: false },
especie: { type: DataTypes.STRING(255), allowNull: false },
raza: { type: DataTypes.STRING(255), allowNull: false },
edad_meses: { type: DataTypes.SMALLINT, allowNull: false },
sexo: { type: DataTypes.ENUM("M", "H"), allowNull: false },
color: { type: DataTypes.STRING(255), allowNull: false },
fecha_ingreso: { type: DataTypes.DATE, allowNull: false },
estado_actual: {
type: DataTypes.ENUM("Activo", "Adoptado", "Pendiente"),
allowNull: false,
},
observaciones: { type: DataTypes.TEXT, allowNull: false },
id_usuario: { type: DataTypes.BIGINT, allowNull: false },
},
{
tableName: "Animales",
timestamps: false,
}
);

export default Animal;
