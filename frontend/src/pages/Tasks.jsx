import { useState, useEffect } from "react";
import SideBar from "../components/Sidebar";
import '../styles/Tasks.css'
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export default function TaskFlow() {
  /*
  useState cria uma variável que o React monitora.
  tarefa = valor atual
  setTarefa = função para alterar o valor
   */
   
  const { tarefas, setTarefas } = useContext(TaskContext);
  //aqui guardando todas as tarefas
  const [editandoId, setEditandoId] = useState(null) // serve para saber qual tarefa esta sendo editada
  const [tarefa, setTarefa] = useState(""); 
  const [descricao, setDescricao] = useState("")
  const [status, setStatus] = useState("Pendente");
const [prioridade, setPrioridade] = useState("Média");
 

 useEffect(() => {
  const tarefasSalvas = localStorage.getItem("tarefas");

  if (tarefasSalvas) {
    setTarefas(JSON.parse(tarefasSalvas));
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
    // Verifica se o título está vazio
  if (!tarefa.trim()) return;

  // Cria o objeto da nova tarefa
  const novaTarefa = {
    id: Date.now(),
    titulo: tarefa,
    descricao: descricao,
    status: status,
    prioridade: prioridade,
    dataCriacao: new Date().toLocaleDateString("pt-BR")
  };

  // Adiciona a nova tarefa ao array
  setTarefas([...tarefas, novaTarefa]);

  // Limpa os campos do formulário
  setTarefa("");
  setDescricao("");
  setStatus("Pendente");
  setPrioridade("Média");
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
 console.log(tarefas)
  return (
    
  <>
    <SideBar />

    <main className="tasks-page">
      <h1>Minha Lista de Tarefas</h1>

      <TaskForm
        tarefa={tarefa}
        setTarefa={setTarefa}
        descricao={descricao}
        setDescricao={setDescricao}
        prioridade={prioridade}
        setPrioridade={setPrioridade}
        status={status}
        setStatus={setStatus}
        editandoId={editandoId}
        adicionarTarefa={adicionarTarefa}
        salvarEdicao={salvarEdicao}
      />

      <ul>
        {tarefas.map((item) => (
          <TaskCard
            key={item.id}
            tarefa={item}
            onEditar={editarTarefa}
            onExcluir={apagarTarefa}
          />
        ))}
      </ul>
    </main>
  </>
);
    
  ;
}