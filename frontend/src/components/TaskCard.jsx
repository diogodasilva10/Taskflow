export default function TaskCard({ tarefa, onEditar, onExcluir }) {
  return (
    <li className="task-card">
      <h3>{tarefa.titulo}</h3>

      <p>
        <strong>Descrição:</strong> {tarefa.descricao}
      </p>

     <p>
      ⏳ <strong>Status:</strong> {tarefa.status}
     </p>

    <p>
     🚩 <strong>Prioridade:</strong> {tarefa.prioridade}
    </p>

     <p>
      📅 <strong>Criada em:</strong> {tarefa.dataCriacao}
     </p> 

      <div className="task-buttons">
        <button onClick={() => onEditar(tarefa.id)}>
          ✏️ Editar
        </button>

        <button onClick={() => onExcluir(tarefa.id)}>
          🗑 Excluir
        </button>
      </div>
    </li>
  );
}