import { createContext, ReactNode, useContext, useState } from "react";

interface TodoAppContextTypes {
  todos: TodoItems[];
  setTodos: React.Dispatch<React.SetStateAction<TodoItems[]>>;
}

interface TodoItems {
  id: number | null;
  title: string;
}

const TodoAppContext = createContext<TodoAppContextTypes | null>(null);

export const TodoAppContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [todos, setTodos] = useState<TodoItems[]>([]);
  return (
    <TodoAppContext.Provider value={{ todos, setTodos }}>
      {children}
    </TodoAppContext.Provider>
  );
};

export const useTodoContext = () => {
  const context = useContext(TodoAppContext);
  if (!context) {
    throw new Error("Context data is not setted");
  }
  return context;
};
