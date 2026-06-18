import Header from "../components/Header";
import SideBar from "../components/Sidebar";
import StatsCard from "../components/StatsCard";
import "../styles/Dashboard.css";

export default function Dashboard() {
  return (
    <>
      <Header />

      <div className="container">
        <SideBar />

        <main className="dashboard-content">
          <h1>Bem-vindo ao Dashboard</h1>

          <div className="cards-container">
            <StatsCard titulo="Total de Tarefas" valor={10} />
            <StatsCard titulo="Concluídas" valor={3} />
            <StatsCard titulo="Pendentes" valor={2} />
          </div>
        </main>
      </div>
    </>
  );
}