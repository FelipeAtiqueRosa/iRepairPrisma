import { Request, Response } from "express";
import { TarefaService } from "../services/tarefaService";

const service = new TarefaService();

export class TarefaController {

    async criarNovaTarefa(req: Request, res: Response) {
        try{
            const title = req.body.title;
            const tarefa = await service.criarNovaTarefa(title);
            return res.status(201).json(tarefa);
        } catch(error){
            return res.status(400).json({error: "Erro ao criar nova tarefa"});
        }
    }

    async listarTarefas(req: Request, res: Response){
        try{
            const tarefas = await service.listarTarefas();
            return res.status(200).json(tarefas);
        } catch(error) {
            return res.status(500).json({error: "Erro ao buscar tarefas"});
        }
    }

    async buscarTarefa(req: Request, res: Response){
        try{
            const id = Number(req.params.id);
            const tarefa = await service.buscarTarefa(id);
            if (tarefa === null){
                return res.status(404).json({error: "Tarefa não existe"});
            }
            return res.status(200).json(tarefa);
        } catch(error){
            return res.status(400).json({error: "Erro inesperado"});
        }
    }

    async atualizarTarefa(req: Request, res: Response) {
        try{
            const id = Number(req.params.id);
            const title = req.body.title;
            const completed = req.body.completed;
            let tarefa;
            if (title !== null && title !== undefined){
                //Não precisa de tratamento de erro aqui dentro
                //Se der erro na função o prisma o prisma lança erro automaticamente
                //Cai direto no catch
                tarefa = await service.atualizarTarefaTitle(id, title);
            }
            if(completed !== null && completed !== undefined){
                tarefa = await service.atualizarTarefaCompleted(id, completed);
            }
            //Se a tarefa não veio no body
            if (!tarefa){
                return res.status(400).json({error: "Nenhum campo para atualizar"});
            }
            return res.status(200).json(tarefa);
        } catch(error){
            return res.status(400).json({erro: "Erro inesperado"});
        }
    }

    async apagarTarefa(req: Request, res: Response) {
        try{
            const id = Number(req.params.id);
            const tarefaDeletada = await service.apagarTarefa(id);
            return res.status(204).send();
        } catch(error){
            return res.status(404).json({error: "Tarefa não encontrada"});
        }
    }
}