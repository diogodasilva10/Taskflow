import { NavLink } from "react-router-dom";
import { FaHome, FaTasks, FaUser, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import "../styles/SideBar.css";

export default function SideBar() {
  const [aberto, setAberto] = useState(false);

  return (
    <>
      <button
        className="menu-btn"
        onClick={() => setAberto(!aberto)}
      >
        {aberto ? <FaTimes /> : <FaBars />}
      </button>

      <aside className={`sidebar ${aberto ? "active" : ""}`}>
        <h2 className="logo">⚡ TaskFlow</h2>

        <NavLink to="/" onClick={() => setAberto(false)}>
          <FaHome />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/tasks" onClick={() => setAberto(false)}>
          <FaTasks />
          <span>Tarefas</span>
        </NavLink>

        <NavLink to="/profile" onClick={() => setAberto(false)}>
          <FaUser />
          <span>Perfil</span>
        </NavLink>
      </aside>
    </>
  );
}