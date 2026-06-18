import { useState, useEffect } from "react";
import SideBar from "../components/Sidebar";
import '../styles/Tasks.css'

export default function TaskFlow() {
  /*
  useState cria uma variável que o React monitora.
  tarefa = valor atual
  setTarefa = função para alterar o valor
   */
   
  const [tarefa, setTarefa] = useState("");
  const [tarefas, setTarefas] = useState([]); //aqui guardando todas as tarefas
  const [editandoId, setEditandoId] = useState(null) // serve para saber qual tarefa esta sendo editada

 useEffect(() => {
    const tarefasSalvas =
      localStorage.getItem("tarefas");

    if (tarefasSalvas) {
       (
        JSON.parse(tarefasSalvas)
      );
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "tarefas",
      JSON.stringify(tarefas)
    );
  }, [tarefas]);

   //Create
  function adicionarTarefa() {
    if (!tarefa.trim()) return; // trim: remove espaços

    const novaTarefa = {
      id: Date.now(),
      titulo: tarefa
    }

    setTarefas([...tarefas, novaTarefa]);
    setTarefa("");
  }
  // delete
  function apagarTarefa(id){
    const novasTarefas = tarefas.filter(
      (tarefa) => tarefa.id !== id
    )
    setTarefas(novasTarefas)
  }
  // editar
  function editarTarefa(id){
    const tarefaSelecionada = tarefas.find(
      (item) => item.id === id
    );
    setTarefa(tarefaSelecionada.titulo)
    setEditandoId(id)
  }
  //update
  function salvarEdicao(){
    const tarefasAtualizadas = tarefas.map((item) =>
    item.id === editandoId
    ? {...item, titulo: tarefa}
    : item
    )
    setTarefas(tarefasAtualizadas)
    setTarefa("")
    setEditandoId(null)
  }

  return (
    <div>
      <h1>Minha Lista de Tarefas</h1>

      <input
        type="text"
        placeholder="Digite uma tarefa"
        value={tarefa}
        onChange={(e) => setTarefa(e.target.value)}
      />

      <button
  onClick={
    editandoId !== null
      ? salvarEdicao
      : adicionarTarefa
  }
>
  {editandoId !== null ? "Salvar" : "Adicionar"}
</button>

      
      <ul>
    {tarefas.map((item) => (
       <li key={item.id}>
          {item.titulo}
 
          <button onClick={() => editarTarefa(item.id)}>
            Editar
          </button>
         

          <button onClick={() => apagarTarefa(item.id)}>
             Excluir
          </button>

          
        </li>
      ))}
</ul>
      <SideBar />
    </div>
  );
}