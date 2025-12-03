import { DataTypes } from 'sequelize';
import sequelize from '../db.js';
import Curso from '../Curso'

const Aluno = sequelize.define(
  'Aluno',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    nome: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true },
    },

    cpf: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { notEmpty: true },
    },

    email: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: { isEmail: true },
    },

    telefone: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    status: {
      type: DataTypes.STRING,
      defaultValue: 'ativo',
    },

    cursoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'cursos', key: 'id' },
    },
  },
  {
    tableName: 'alunos',
    timestamps: false,
  }
);

// RELACIONAMENTOS
Curso.hasMany(Aluno, { foreignKey: 'cursoId', as: 'alunos' });
Aluno.belongsTo(Curso, { foreignKey: 'cursoId', as: 'curso' });

export default Aluno;
