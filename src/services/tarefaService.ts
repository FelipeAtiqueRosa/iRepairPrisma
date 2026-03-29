import prisma from "../config/prismaClient";
import type { iTarefa } from "../domains/iTarefa";

export class TarefaService {
    
    async criarNovaTarefa(title: string) {
        const tarefa = await prisma.task.create({
            data: {
                title,
            }
        })
        return tarefa;
    }

    async listarTarefas(){
        return await prisma.task.findMany();
    }

    async buscarTarefa(id: number) {
        return await prisma.task.findUnique({ where: {id} });
    }

    async atualizarTarefaTitle(id: number, title: string) {
        return await prisma.task.update({ where: {id}, data: {
            title,
        }} )
    }

    async atualizarTarefaCompleted(id: number, completed: boolean) {
        return await prisma.task.update({ where: {id}, data: {
            completed,
        }})
    }

    async apagarTarefa(id: number) {
        return await prisma.task.delete({ where: {id}});
    }
}