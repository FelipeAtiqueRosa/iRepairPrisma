import type { iTarefa } from "../domains/iTarefa";

const tarefas: iTarefa[] = [];

export class TarefaService {
    
    criarNovaTarefa(title: string) {
        const novaTarefa: iTarefa = {
            title: title,
            id: Math.random(),
            completed: false,
        }

        tarefas.push(novaTarefa);
        return novaTarefa;
    }

    listarTarefas(){
        return tarefas;
    }

    buscarTarefa(id: number) {
        for (let i = 0; i < tarefas.length; i++){
            if (tarefas[i].id === id){
                return tarefas[i];
            }
        }
        return null;
    }

    atualizarTarefaTitle(id: number, title: string) {
        for (let i = 0; i < tarefas.length; i++){
            if (tarefas[i].id === id){
                tarefas[i].title = title;
                return tarefas[i];
            }
        }
        return null;
    }

    atualizarTarefaCompleted(id: number, completed: boolean) {
        for (let i = 0; i < tarefas.length; i++){
            if (tarefas[i].id === id){
                tarefas[i].completed = completed;
                return tarefas[i];
            }
        }
        return null;
    }

    apagarTarefa(id: number) {
        for (let i = 0; i < tarefas.length; i++) {
            if (tarefas[i].id === id){
                tarefas.splice(i, 1);
                return true;
            }
        }
        return false;
    }
}