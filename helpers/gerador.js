import { database } from "../config/db.js";

async function gerarTabelas() {
  try {
    await database.run(`
      CREATE TABLE IF NOT EXISTS cursos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        descricao TEXT NOT NULL,
        horas INTEGER NOT NULL,
        status TEXT DEFAULT 'ativo'
      )
    `);

    await database.run(`
      CREATE TABLE IF NOT EXISTS alunos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        cpf TEXT NOT NULL UNIQUE,
        email TEXT,
        telefone TEXT,
        curso_id INTEGER NOT NULL,
        status TEXT DEFAULT 'ativo',
        FOREIGN KEY (curso_id) REFERENCES cursos(id)
      )
    `);

    console.log("Tabelas criadas com sucesso!");
  } catch (err) {
    console.error("Erro ao criar tabelas:", err);
  }
}

gerarTabelas();
