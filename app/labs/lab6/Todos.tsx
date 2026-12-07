"use client";
import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import * as client from "./client";

// §6.2.5: Mongoose CRUD on the todos collection
export default function Lab6Todos() {
  const [todos, setTodos] = useState<client.Todo[]>([]);
  const [title, setTitle] = useState("Weijian Zhao's todo");
  const [error, setError] = useState("");
  const run = async (action: () => Promise<void>) => {
    try {
      await action();
      setError("");
    } catch {
      setError("Request failed. Is the server running and connected to MongoDB?");
    }
  };
  const findAll = () => run(async () => setTodos(await client.findAllTodos()));
  const findCompleted = () => run(async () => setTodos(await client.findCompletedTodos()));
  const create = () =>
    run(async () => {
      const created = await client.createTodo({ title });
      setTodos([...todos, created]);
    });
  const toggle = (todo: client.Todo) =>
    run(async () => {
      const saved = await client.updateTodo({ ...todo, completed: !todo.completed });
      setTodos(todos.map((t) => (t._id === saved._id ? saved : t)));
    });
  const remove = (todo: client.Todo) =>
    run(async () => {
      await client.deleteTodo(todo._id);
      setTodos(todos.filter((t) => t._id !== todo._id));
    });
  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <p>
        Route:{" "}
        <a id="wd-lab6-todos-link" className="text-blue-700 underline" href={`${client.LAB6_API}/todos`}>
          {client.LAB6_API}/todos
        </a>{" "}
        ·{" "}
        <a id="wd-lab6-completed-link" className="text-blue-700 underline" href={`${client.LAB6_API}/todos?completed=true`}>
          ?completed=true
        </a>
      </p>
      <div className="mb-2 flex flex-wrap gap-2">
        <button type="button" id="wd-lab6-find-all" className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm" onClick={findAll}>
          Find all
        </button>
        <button type="button" id="wd-lab6-find-completed" className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm" onClick={findCompleted}>
          Find completed
        </button>
        <input
          id="wd-lab6-todo-title"
          className="rounded border border-neutral-300 px-3 py-1.5"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="button" id="wd-lab6-create" className="rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white" onClick={create}>
          Create
        </button>
      </div>
      {error && <p className="rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}
      <ul id="wd-lab6-todo-list" className="m-0 max-w-xl list-none p-0">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="mb-1 flex items-center gap-2 rounded border border-neutral-200 px-3 py-1"
          >
            <input type="checkbox" checked={todo.completed} onChange={() => toggle(todo)} />
            <span className={`flex-1 ${todo.completed ? "line-through" : ""}`}>{todo.title}</span>
            <FaTrash
              className="wd-lab6-delete-todo cursor-pointer text-red-600"
              title="Delete"
              onClick={() => remove(todo)}
            />
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
