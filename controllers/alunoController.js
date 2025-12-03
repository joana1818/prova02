import { database } from "../config/db.js";

export default {
  // LISTAR
  async index(req, res) {
    try {
      const alunos = await database.all("SELECT * FROM alunos");
      return res.status(200).json(alunos);
    } catch (error) {
      return res.status(500).json({ error: "Erro ao listar alunos" });
    }
  },

  async show(req, res) {
    const { id } = req.params;

    try {
      const aluno = await database.get(
        "SELECT * FROM alunos WHERE id = ?",
        [id]
      );

      if (!aluno)
        return res.status(404).json({ error: "Aluno não encontrado" });

      return res.status(200).json(aluno);
    } catch (error) {
      return res.status(500).json({ error: "Erro ao buscar aluno" });
    }
  },

  // CRIAR
  async store(req, res) {
    const { nome, email, telefone, curso_id, status } = req.body;

    try {
      const result = await database.run(
        `INSERT INTO alunos (nome, email, telefone, curso_id, status)
         VALUES (?, ?, ?, ?, ?)`,
        [nome, email, telefone, curso_id, status ?? 1]
      );

      return res.status(201).json({
        id: result.id,
        nome,
        email,
        telefone,
        curso_id,
        status: status ?? 1,
      });
    } catch (error) {
      return res.status(500).json({ error: "Erro ao criar aluno" });
    }
  },

  async update(req, res) {
    const { id } = req.params;
    const { nome, email, telefone, curso_id, status } = req.body;

    try {
      const result = await database.run(
        `UPDATE alunos
         SET nome = ?, email = ?, telefone = ?, curso_id = ?, status = ?
         WHERE id = ?`,
        [nome, email, telefone, curso_id, status, id]
      );

      if (result.changes === 0)
        return res.status(404).json({ error: "Aluno não encontrado" });

      return res.status(200).json({
        id,
        nome,
        email,
        telefone,
        curso_id,
        status,
      });
    } catch (error) {
      return res.status(500).json({ error: "Erro ao atualizar aluno" });
    }
  },

  async delete(req, res) {
    const { id } = req.params;

    try {
      const result = await database.run(
        "DELETE FROM alunos WHERE id = ?",
        [id]
      );

      if (result.changes === 0)
        return res.status(404).json({ error: "Aluno não encontrado" });

      return res.status(200).json({ message: "Aluno removido com sucesso" });
    } catch (error) {
      return res.status(500).json({ error: "Erro ao deletar aluno" });
    }
  },
};
