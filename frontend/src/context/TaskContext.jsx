import { createContext, useState } from "react";

export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tarefas, setTarefas] = useState([]);

  return (
    <TaskContext.Provider value={{ tarefas, setTarefas }}>
      {children}
    </TaskContext.Provider>
  );
}