"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

// §6.2.6: GET /api/users with ?role= and ?name= filters
export default function Lab6Users() {
  const [users, setUsers] = useState<client.LabUser[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    client
      .findUsers(role, name)
      .then((found) => {
        setUsers(found);
        setError("");
      })
      .catch(() => setError("Unable to load users from the server."));
  }, [role, name]);
  const query = new URLSearchParams({ ...(role && { role }), ...(name && { name }) }).toString();
  return (
    <div id="wd-lab6-users">
      <h3>Users</h3>
      <p>
        Route:{" "}
        <a id="wd-lab6-users-link" className="text-blue-700 underline" href={`${client.USERS_API}${query ? `?${query}` : ""}`}>
          {client.USERS_API}
          {query ? `?${query}` : ""}
        </a>
      </p>
      <div className="mb-2 flex flex-wrap gap-2">
        <select
          id="wd-lab6-select-role"
          className="rounded border border-neutral-300 px-3 py-1.5"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
        <input
          id="wd-lab6-filter-by-name"
          className="rounded border border-neutral-300 px-3 py-1.5"
          placeholder="Search by name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      {error && <p className="rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}
      <table className="w-full max-w-xl border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Role</th>
            <th className="p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="p-2">
                {user.firstName} {user.lastName}
              </td>
              <td className="p-2">{user.role}</td>
              <td className="p-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <hr />
    </div>
  );
}
