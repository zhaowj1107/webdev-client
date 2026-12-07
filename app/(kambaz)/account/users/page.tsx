"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaPlus } from "react-icons/fa";
import PeopleTable from "../../courses/[cid]/people/PeopleTable";
import PeopleDetails from "./PeopleDetails";
import * as client from "../client";
import { useAccountContext, type User } from "../AccountContext";

// §6.2.6: user CRUD screen, ADMIN only
export default function Users() {
  const { currentUser } = useAccountContext();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [selected, setSelected] = useState<User | null>(null);

  useEffect(() => {
    if (!currentUser || currentUser.role !== "ADMIN") {
      router.push("/account/profile");
      return;
    }
    client
      .findUsers(role, name)
      .then(setUsers)
      .catch(() => setUsers([]));
  }, [currentUser, router, role, name]);

  const createUser = async () => {
    const stamp = Date.now();
    const created = await client.createUser({
      username: `user${stamp}`,
      password: "password123",
      firstName: "New",
      lastName: `User${stamp % 1000}`,
      role: "STUDENT",
      section: "S101",
    });
    setUsers([...users, created]);
    setSelected(created);
  };
  const saveUser = async (user: User) => {
    const saved = await client.updateUser(user);
    setUsers(users.map((u) => (u._id === saved._id ? saved : u)));
    setSelected(saved);
  };
  const deleteUser = async (userId: string) => {
    await client.deleteUser(userId);
    setUsers(users.filter((u) => u._id !== userId));
    setSelected(null);
  };

  if (!currentUser || currentUser.role !== "ADMIN") return null;
  return (
    <div id="wd-users-screen">
      <h1 className="mb-3 flex items-center justify-between text-2xl font-semibold">
        Users
        <button
          type="button"
          id="wd-add-people"
          className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
          onClick={createUser}
        >
          <FaPlus /> Users
        </button>
      </h1>
      <div className="mb-3 flex flex-wrap gap-2">
        <input
          id="wd-filter-by-name"
          className="rounded border border-neutral-300 px-3 py-1.5"
          placeholder="Search people"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select
          id="wd-select-role"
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
      </div>
      <PeopleTable users={users} onSelect={setSelected} />
      {selected && (
        <PeopleDetails
          key={selected._id}
          user={selected}
          onClose={() => setSelected(null)}
          onSave={saveUser}
          onDelete={deleteUser}
        />
      )}
    </div>
  );
}
