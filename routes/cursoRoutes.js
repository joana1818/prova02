import express from "express";
import {
  listCursos,
  getCursoById,
  createCurso,
  updateCurso,
  deleteCurso
} from "../controllers/cursoController.js";

const router = express.Router();

router.get("/", listCursos);
router.get("/:id", getCursoById);
router.post("/", createCurso);
router.put("/:id", updateCurso);
router.delete("/:id", deleteCurso);



export default router;
