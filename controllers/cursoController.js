import Curso from ('../models/Curso');

module.exports = {
  async list(req, res, next) {
    try {
      const cursos = await Curso.findAll();
      return res.status(200).json(cursos);
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const curso = await Curso.findByPk(id);

      if (!curso) {
        return res.status(404).json({ error: 'Curso não encontrado' });
      }

      return res.status(200).json(curso);
    } catch (err) {
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      const { descricao, horas, status } = req.body;

      if (!descricao) {
        return res.status(400).json({ error: 'Campo "descricao" é obrigatório' });
      }

      const novo = await Curso.create({
        descricao,
        horas,
        status
      });

      return res.status(201).json(novo);

    } catch (err) {
      if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({ error: err.errors.map(e => e.message) });
      }
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const curso = await Curso.findByPk(id);

      if (!curso) {
        return res.status(404).json({ error: 'Curso não encontrado' });
      }

      const { descricao, horas, status } = req.body;

      await curso.update({
        descricao,
        horas,
        status
      });

      return res.status(200).json(curso);

    } catch (err) {
      if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({ error: err.errors.map(e => e.message) });
      }
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      const { id } = req.params;
      const curso = await Curso.findByPk(id);

      if (!curso) {
        return res.status(404).json({ error: 'Curso não encontrado' });
      }

      await curso.destroy();

      return res.status(200).json({ message: 'Curso removido com sucesso' });

    } catch (err) {
      next(err);
    }
  }
};
