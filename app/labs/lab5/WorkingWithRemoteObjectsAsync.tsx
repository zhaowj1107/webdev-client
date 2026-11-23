"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsync() {
  const [assignment, setAssignment] = useState<client.Assignment>({});
  const onUpdateTitle = async () => {
    const updated = await client.updateTitle(assignment.title ?? "");
    setAssignment(updated);
  };
  useEffect(() => {
    client.fetchAssignment().then(setAssignment).catch(() => {});
  }, []);
  return (
    <div id="wd-asynchronous-objects">
      <h3>Working with Objects Asynchronously</h3>
      <h3>Assignment</h3>
      <input
        id="wd-async-assignment-title"
        className="rounded border border-neutral-300 px-3 py-1.5 mb-2 block w-full max-w-md"
        value={assignment.title ?? ""}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
      />
      <textarea
        id="wd-async-assignment-description"
        className="rounded border border-neutral-300 px-3 py-1.5 mb-2 block w-full max-w-md"
        value={assignment.description ?? ""}
        onChange={(e) => setAssignment({ ...assignment, description: e.target.value })}
      />
      <input
        id="wd-async-assignment-due"
        type="date"
        className="rounded border border-neutral-300 px-3 py-1.5 mb-2 block"
        value={assignment.due ?? ""}
        onChange={(e) => setAssignment({ ...assignment, due: e.target.value })}
      />
      <label className="mb-2 flex items-center gap-2">
        <input
          id="wd-async-assignment-completed"
          type="checkbox"
          checked={!!assignment.completed}
          onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })}
        />
        Completed
      </label>
      <button
        type="button"
        id="wd-async-update-title"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
        onClick={onUpdateTitle}
      >
        Update Title
      </button>
      <pre id="wd-async-assignment-json">{JSON.stringify(assignment, null, 2)}</pre>
      <hr />
    </div>
  );
}
