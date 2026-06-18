import { Link } from "react-router-dom";
import '../styles/SideBar.css'

export default function SideBar(){
    return(
        <aside className="sidebar">
            <h2 className="logo">TaskFlow</h2>
           <Link to="/">Dashboard</Link>
      <Link to="/tasks">Tarefas</Link>
      <Link to="/profile">Perfil</Link>
        </aside>
    )
        
     
}