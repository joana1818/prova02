import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Curso = sequelize.define(
  "Curso",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    descricao: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true },
    },
    horas: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: "ativo",
    },
  },
  {
    tableName: "cursos",
    timestamps: false,
  }
);

export default Curso;
