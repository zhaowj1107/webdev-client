import axios from "axios";

export const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export const LAB6_API = `${HTTP_SERVER}/lab6`;
export const USERS_API = `${HTTP_SERVER}/api/users`;

export type ConnectionStatus = {
  status: string;
  mongo: boolean;
  connected: boolean;
  readyState: number;
  state: string;
  database: string | null;
  DATABASE_CONNECTION_STRING: "set" | "not set";
  note?: string;
};

export type Todo = {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
};

export type LabUser = {
  _id: string;
  username: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: string;
};

export const fetchStatus = async () =>
  (await axios.get(`${LAB6_API}/status`)).data as ConnectionStatus;

export const findAllTodos = async () =>
  (await axios.get(`${LAB6_API}/todos`)).data as Todo[];
export const findCompletedTodos = async () =>
  (await axios.get(`${LAB6_API}/todos?completed=true`)).data as Todo[];
export const createTodo = async (todo: { title: string; completed?: boolean }) =>
  (await axios.post(`${LAB6_API}/todos`, todo)).data as Todo;
export const updateTodo = async (todo: Todo) =>
  (await axios.put(`${LAB6_API}/todos/${todo._id}`, todo)).data as Todo;
export const deleteTodo = async (todoId: string) =>
  (await axios.delete(`${LAB6_API}/todos/${todoId}`)).data;

export const findUsers = async (role: string, name: string) => {
  const params = new URLSearchParams();
  if (role) params.set("role", role);
  if (name) params.set("name", name);
  const query = params.toString();
  return (await axios.get(query ? `${USERS_API}?${query}` : USERS_API)).data as LabUser[];
};
