"use client";
import { useEffect, useState } from "react";
import { FaPencilAlt, FaPlusCircle, FaTrash } from "react-icons/fa";
import { TiDelete } from "react-icons/ti";
import axios from "axios";
import * as client from "./client";

export default function WorkingWithRemoteArraysAsync() {
  const [todos, setTodos] = useState<client.Todo[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    client.fetchTodos().then(setTodos).catch(() => {});
  }, []);

  const removeTodo = async (todo: client.Todo) => {
    setTodos(await client.removeTodo(todo));
  };
  const createNewTodo = async () => {
    setTodos(await client.createNewTodo());
  };
  const postNewTodo = async () => {
    const newTodo = await client.postNewTodo({
      title: "New Posted Todo",
      completed: false,
    });
    setTodos([...todos, newTodo]);
  };
  const deleteTodo = async (todo: client.Todo) => {
    try {
      await client.deleteTodo(todo);
      setTodos(todos.filter((t) => t.id !== todo.id));
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage(
        axios.isAxiosError(error)
          ? (error.response?.data?.message ?? error.message)
          : String(error),
      );
    }
  };
  const editTodo = (todo: client.Todo) => {
    setTodos(todos.map((t) => (t.id === todo.id ? { ...todo, editing: true } : t)));
  };
  const updateTodo = async (todo: client.Todo) => {
    try {
      await client.updateTodo(todo);
      setTodos(todos.map((t) => (t.id === todo.id ? todo : t)));
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage(
        axios.isAxiosError(error)
          ? (error.response?.data?.message ?? error.message)
          : String(error),
      );
    }
  };

  return (
    <div id="wd-asynchronous-arrays">
      <h3 className="flex items-center gap-3">
        Working with Arrays Asynchronously
        <FaPlusCircle
          id="wd-create-todo"
          className="cursor-pointer text-2xl text-green-600"
          title="Create todo (GET /lab5/todos/create)"
          onClick={createNewTodo}
        />
        <FaPlusCircle
          id="wd-post-todo"
          className="cursor-pointer text-2xl text-blue-600"
          title="Post todo (POST /lab5/todos)"
          onClick={postNewTodo}
        />
      </h3>
      {errorMessage && (
        <p id="wd-todo-error-message" className="mb-2 bg-red-100 px-3 py-2 text-red-800">
          {errorMessage}
        </p>
      )}
      <h3>Todos</h3>
      <ul id="wd-todos" className="m-0 max-w-xl list-none p-0">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="mb-1 flex items-center gap-2 rounded border border-neutral-200 px-3 py-1"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={(e) => updateTodo({ ...todo, completed: e.target.checked })}
            />
            {!todo.editing ? (
              <span className={`flex-1 ${todo.completed ? "line-through" : ""}`}>
                {todo.title}
              </span>
            ) : (
              <input
                className="rounded border border-neutral-300 px-3 py-1.5 flex-1"
                value={todo.title}
                onChange={(e) =>
                  setTodos(
                    todos.map((t) =>
                      t.id === todo.id ? { ...todo, title: e.target.value } : t,
                    ),
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") updateTodo({ ...todo, editing: false });
                }}
              />
            )}
            <FaPencilAlt
              className="cursor-pointer text-blue-600"
              title="Edit"
              onClick={() => editTodo(todo)}
            />
            <FaTrash
              id="wd-remove-todo"
              className="cursor-pointer text-red-600"
              title="Remove (GET /:id/delete)"
              onClick={() => removeTodo(todo)}
            />
            <TiDelete
              id="wd-delete-todo"
              className="cursor-pointer text-2xl text-red-600"
              title="Delete (DELETE /:id)"
              onClick={() => deleteTodo(todo)}
            />
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
