"use client";
import { useState } from "react";
import { HTTP_SERVER } from "./client";

export default function WorkingWithObjects() {
  const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
  const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;
  const [assignment, setAssignment] = useState({
    title: "NodeJS Assignment",
    score: 0,
    completed: false,
  });
  const [module, setModule] = useState({
    name: "Introduction to Node.js",
    description: "Learn Express HTTP routes",
  });
  return (
    <div id="wd-working-with-objects">
      <h3>Working With Objects</h3>

      <h3>Retrieving Objects</h3>
      <a id="wd-retrieve-assignments" className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline" href={ASSIGNMENT_API_URL}>
        Get Assignment
      </a>

      <h3>Retrieving Object Properties</h3>
      <a id="wd-retrieve-assignment-title" className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline" href={`${ASSIGNMENT_API_URL}/title`}>
        Get Title
      </a>

      <h3>Modifying Objects</h3>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <input
          className="rounded border border-neutral-300 px-3 py-1.5"
          id="wd-assignment-title"
          value={assignment.title}
          onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
        />
        <a
          id="wd-update-assignment-title"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline"
          href={`${ASSIGNMENT_API_URL}/title/${encodeURIComponent(assignment.title)}`}
        >
          Update Title
        </a>
      </div>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <input
          className="rounded border border-neutral-300 px-3 py-1.5"
          id="wd-assignment-score"
          type="number"
          value={assignment.score}
          onChange={(e) =>
            setAssignment({ ...assignment, score: parseInt(e.target.value) || 0 })
          }
        />
        <a
          id="wd-update-assignment-score"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline"
          href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}
        >
          Update Score
        </a>
      </div>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            id="wd-assignment-completed"
            checked={assignment.completed}
            onChange={(e) =>
              setAssignment({ ...assignment, completed: e.target.checked })
            }
          />
          Completed
        </label>
        <a
          id="wd-update-assignment-completed"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline"
          href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}
        >
          Update Completed
        </a>
      </div>

      <h3>Module Object (On Your Own)</h3>
      <div className="mb-2 flex flex-wrap gap-2">
        <a id="wd-retrieve-module" className="rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white no-underline" href={MODULE_API_URL}>
          Get Module
        </a>
        <a id="wd-retrieve-module-name" className="rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white no-underline" href={`${MODULE_API_URL}/name`}>
          Get Module Name
        </a>
      </div>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <input
          className="rounded border border-neutral-300 px-3 py-1.5"
          id="wd-module-name"
          value={module.name}
          onChange={(e) => setModule({ ...module, name: e.target.value })}
        />
        <a
          id="wd-update-module-name"
          className="rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white no-underline"
          href={`${MODULE_API_URL}/name/${encodeURIComponent(module.name)}`}
        >
          Update Module Name
        </a>
      </div>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <input
          className="rounded border border-neutral-300 px-3 py-1.5"
          id="wd-module-description"
          value={module.description}
          onChange={(e) => setModule({ ...module, description: e.target.value })}
        />
        <a
          id="wd-update-module-description"
          className="rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white no-underline"
          href={`${MODULE_API_URL}/description/${encodeURIComponent(module.description)}`}
        >
          Update Module Description
        </a>
      </div>
      <hr />
    </div>
  );
}
