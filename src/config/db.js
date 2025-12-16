import dotenv from "dotenv";
import { Sequelize } from "sequelize";

dotenv.config();

const sequelize = new Sequelize(
	process.env.DB_NAME || "NOMBRE_BD",
	process.env.DB_USER || "USUARIO",
	process.env.DB_PASSWORD || "PASSWORD",
	{
		host: process.env.DB_HOST || "localhost",
		dialect: "mysql",
	}
);

export default sequelize;
