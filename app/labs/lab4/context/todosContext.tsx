import { createContext, useContext, useState, type ReactNode } from "react";

export type ContextTodo = { id: string; title: string };

type TodosContextValue = {
  todos: ContextTodo[];
  todo: ContextTodo;
  setTodo: (todo: ContextTodo) => void;
  addTodo: (todo: ContextTodo) => void;
  deleteTodo: (id: string) => void;
  updateTodo: (todo: ContextTodo) => void;
};

const emptyTodo: ContextTodo = { id: "-1", title: "Learn Context" };

const TodosContext = createContext<TodosContextValue | null>(null);

export function TodosProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<ContextTodo[]>([
    { id: "1", title: "Learn React" },
    { id: "2", title: "Learn Node" },
    { id: "3", title: "Learn MongoDB" },
  ]);
  const [todo, setTodo] = useState<ContextTodo>(emptyTodo);
  const addTodo = (t: ContextTodo) => {
    setTodos([...todos, { ...t, id: crypto.randomUUID() }]);
    setTodo(emptyTodo);
  };
  const deleteTodo = (id: string) => setTodos(todos.filter((t) => t.id !== id));
  const updateTodo = (t: ContextTodo) => {
    setTodos(todos.map((item) => (item.id === t.id ? t : item)));
    setTodo(emptyTodo);
  };
  return (
    <TodosContext.Provider
      value={{ todos, todo, setTodo, addTodo, deleteTodo, updateTodo }}
    >
      {children}
    </TodosContext.Provider>
  );
}

export function useTodosContext() {
  const value = useContext(TodosContext);
  if (!value) {
    throw new Error("useTodosContext must be used inside TodosProvider");
  }
  return value;
}
