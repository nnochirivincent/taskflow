import { createContext, useContext } from "react";
import useTaskFlowData from "../hooks/useTaskFlowData";

const TaskFlowContext = createContext(null);

export function TaskFlowProvider({ children }) {
  const taskFlowData = useTaskFlowData();

  return (
    <TaskFlowContext.Provider value={taskFlowData}>
      {children}
    </TaskFlowContext.Provider>
  );
}

export function useTaskFlowContext() {
  const context = useContext(TaskFlowContext);

  if (!context) {
    throw new Error(
      "useTaskFlowContext must be used inside TaskFlowProvider."
    );
  }

  return context;
}