import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import SideBar from "../components/Sidebar";
import "../styles/Profile.css";

export default function Profile() {
  const { tarefas } = useContext(TaskContext);

  const total = tarefas.length;

  const concluidas = tarefas.filter(
    (t) => t.status === "Concluída"
  ).length;

  const pendentes = tarefas.filter(
    (t) => t.status === "Pendente"
  ).length;

  return (
    <>
      <SideBar />

      <main className="profile-page">

        <div className="profile-card">

          <img
            src="https://i.pravatar.cc/150"
            alt="Perfil"
            className="profile-photo"
          />

          <h1>Diogo da Silva</h1>

          <p className="cargo">
            Front-End Developer
          </p>

          <div className="profile-info">

            <p><strong>📧 Email:</strong> diogo@email.com</p>

            <p><strong>🎓 Curso:</strong> ADS</p>

            <p><strong>💻 Stack:</strong> React • Node.js</p>

            <p><strong>📅 Membro desde:</strong> Julho 2026</p>

          </div>

          <div className="stats">

            <div>
              <h2>{total}</h2>
              <span>Total</span>
            </div>

            <div>
              <h2>{concluidas}</h2>
              <span>Concluídas</span>
            </div>

            <div>
              <h2>{pendentes}</h2>
              <span>Pendentes</span>
            </div>

          </div>

          <button>
            ✏️ Editar Perfil
          </button>

        </div>

      </main>
    </>
  );
}