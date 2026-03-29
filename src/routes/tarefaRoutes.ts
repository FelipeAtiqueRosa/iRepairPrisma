import { Router } from "express";
import { TarefaController } from "../controllers/tarefaController";

const tarefaRoutes = Router();
const controller = new TarefaController();

tarefaRoutes.post("/", controller.criarNovaTarefa);
tarefaRoutes.get("/", controller.listarTarefas);
tarefaRoutes.get("/:id", controller.buscarTarefa);
tarefaRoutes.put("/:id", controller.atualizarTarefa);
tarefaRoutes.delete("/:id", controller.apagarTarefa);

export default tarefaRoutes;