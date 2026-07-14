export default function TaskForm({
  tarefa,
  setTarefa,
  descricao,
  setDescricao,
  prioridade,
  setPrioridade,
  status,
  setStatus,
  editandoId,
  adicionarTarefa,
  salvarEdicao,
}) {
  return (
    <div className="task-form">

      <input
        type="text"
        placeholder="Digite uma tarefa"
        value={tarefa}
        onChange={(e) => setTarefa(e.target.value)}
      />

      <textarea
        placeholder="Digite a descrição"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      ></textarea>

      <select
        value={prioridade}
        onChange={(e) => setPrioridade(e.target.value)}
      >
        <option value="Baixa">Baixa</option>
        <option value="Média">Média</option>
        <option value="Alta">Alta</option>
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="Pendente">Pendente</option>
        <option value="Em andamento">Em andamento</option>
        <option value="Concluída">Concluída</option>
      </select>

      <button
        onClick={
          editandoId !== null
            ? salvarEdicao
            : adicionarTarefa
        }
      >
        {editandoId !== null ? "Salvar" : "Adicionar"}
      </button>

    </div>
  );
}