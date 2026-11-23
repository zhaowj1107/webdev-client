"use client";
import { useState } from "react";
import { HTTP_SERVER } from "./client";

export default function WorkingWithArrays() {
  const API = `${HTTP_SERVER}/lab5/todos`;
  const [todo, setTodo] = useState({
    id: "1",
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    completed: false,
  });
  return (
    <div id="wd-working-with-arrays">
      <h3>Working with Arrays</h3>

      <h3>Retrieving Arrays</h3>
      <a id="wd-retrieve-todos" className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline" href={API}>
        Get Todos
      </a>

      <h3>Retrieving an Item from an Array by ID</h3>
      <div className="flex flex-wrap items-center gap-2">
        <input
          id="wd-todo-id"
          className="rounded border border-neutral-300 px-3 py-1.5 w-24"
          value={todo.id}
          onChange={(e) => setTodo({ ...todo, id: e.target.value })}
        />
        <a id="wd-retrieve-todo-by-id" className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline" href={`${API}/${todo.id}`}>
          Get Todo by ID
        </a>
      </div>

      <h3>Filtering Array Items</h3>
      <a id="wd-retrieve-completed-todos" className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline" href={`${API}?completed=true`}>
        Get Completed Todos
      </a>

      <h3>Creating New Items in an Array</h3>
      <a id="wd-create-todo-link" className="rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white no-underline" href={`${API}/create`}>
        Create Todo
      </a>

      <h3>Removing from an Array</h3>
      <a id="wd-remove-todo-link" className="rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white no-underline" href={`${API}/${todo.id}/delete`}>
        Remove Todo with ID = {todo.id}
      </a>

      <h3>Updating an Item in an Array</h3>
      <div className="flex flex-wrap items-center gap-2">
        <input
          id="wd-todo-title"
          className="rounded border border-neutral-300 px-3 py-1.5"
          value={todo.title}
          onChange={(e) => setTodo({ ...todo, title: e.target.value })}
        />
        <a
          id="wd-update-todo-title"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline"
          href={`${API}/${todo.id}/title/${encodeURIComponent(todo.title)}`}
        >
          Update Todo Title
        </a>
      </div>

      <h3>Completed and Description (On Your Own)</h3>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            id="wd-todo-completed"
            checked={todo.completed}
            onChange={(e) => setTodo({ ...todo, completed: e.target.checked })}
          />
          Completed
        </label>
        <a
          id="wd-update-todo-completed"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline"
          href={`${API}/${todo.id}/completed/${todo.completed}`}
        >
          Update Todo Completed
        </a>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          id="wd-todo-description"
          className="rounded border border-neutral-300 px-3 py-1.5"
          value={todo.description}
          onChange={(e) => setTodo({ ...todo, description: e.target.value })}
        />
        <a
          id="wd-update-todo-description"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline"
          href={`${API}/${todo.id}/description/${encodeURIComponent(todo.description)}`}
        >
          Update Todo Description
        </a>
      </div>
      <hr />
    </div>
  );
}
