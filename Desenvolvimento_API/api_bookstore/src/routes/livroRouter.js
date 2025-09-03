import { Router } from "express";
import { cadastrarLivro,
     listarTodosLivros,
      buscarLivro, 
      cadastrarCapaLivro, 
      AtualizarLivro, DeletarLivro } from "../controllers/livrosController.js";

//middlewares
import { imageUpload } from "../middleware/imageUpload.js";

const router = Router()
//hppt://localhost:3333/api/livros
router.post("/", cadastrarLivro)
router.get("/", listarTodosLivros)
router.get("/:id", buscarLivro)
router.put("/:id", AtualizarLivro)
router.delete("/:id", DeletarLivro)

//ROTAS DAS IMAGENS
router.post("/:id/imagem", imageUpload.single('imagem'),cadastrarCapaLivro);

export default router;