import { useContext } from "react";
import SideBar from "../components/Sidebar";
import StatsCard from "../components/StatsCard";
import { TaskContext } from "../context/TaskContext";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const { tarefas } = useContext(TaskContext);

  const total = tarefas.length;

  const concluidas = tarefas.filter(
    (t) => t.status === "Concluída"
  ).length;

  const pendentes = tarefas.filter(
    (t) => t.status === "Pendente"
  ).length;

  const progresso =
    total === 0 ? 0 : Math.round((concluidas / total) * 100);

  return (
    <>
      <SideBar />

      <main className="dashboard-page">
        <h1>👋 Bem-vindo ao TaskFlow</h1>

        <p className="subtitle">
          Organize suas tarefas e acompanhe seu progresso.
        </p>

        <div className="cards">
          <StatsCard titulo="📋 Total" valor={total} />

          <StatsCard titulo="🟢 Concluídas" valor={concluidas} />

          <StatsCard titulo="🔴 Pendentes" valor={pendentes} />
        </div>

        <div className="dashboard-grid">

          <section className="progress">
            <h2>📈 Progresso</h2>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progresso}%` }}
              ></div>
            </div>

            <p>{progresso}% concluído</p>
          </section>

          <section className="recent">
            <h2>📋 Últimas tarefas</h2>

            <ul>
              {tarefas.length === 0 ? (
                <li>Nenhuma tarefa cadastrada.</li>
              ) : (
                tarefas
                  .slice(-5)
                  .reverse()
                  .map((item) => (
                    <li key={item.id}>
                      {item.titulo}
                    </li>
                  ))
              )}
            </ul>
          </section>

        </div>
      </main>
    </>
  );
}