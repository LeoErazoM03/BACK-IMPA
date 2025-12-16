import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const HistorialMedico = sequelize.define(
  "HistorialMedico",
  {
    id_historial: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    id_animal: { type: DataTypes.BIGINT, allowNull: false },
    fecha: { type: DataTypes.DATE, allowNull: false },
    diagnostico: { type: DataTypes.TEXT, allowNull: false },
    tratamiento: { type: DataTypes.TEXT, allowNull: false },
    estado_salud: { type: DataTypes.STRING(255), allowNull: false },
    id_usuario: { type: DataTypes.BIGINT, allowNull: false },
  },
  {
    tableName: "HistorialMedico",
    timestamps: false,
  }
);

export default HistorialMedico;
