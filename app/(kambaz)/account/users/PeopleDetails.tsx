"use client";
import { useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import type { User } from "../AccountContext";

const ROLES = ["STUDENT", "TA", "FACULTY", "ADMIN", "USER"];

export default function PeopleDetails({
  user,
  onClose,
  onSave,
  onDelete,
}: {
  user: User;
  onClose: () => void;
  onSave: (user: User) => void;
  onDelete: (userId: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<User>(user);
  return (
    <div
      id="wd-people-details"
      className="fixed top-0 right-0 bottom-0 z-30 w-full max-w-sm overflow-y-auto border-l border-neutral-300 bg-white p-4 shadow-lg"
    >
      <button
        type="button"
        id="wd-close-details"
        className="float-end text-2xl"
        onClick={onClose}
        aria-label="Close"
      >
        <IoCloseSharp />
      </button>
      <div className="text-center text-7xl text-neutral-500">
        <FaUserCircle className="mx-auto" />
      </div>
      <hr className="my-3" />
      {!editing ? (
        <h2 id="wd-name" className="mb-2 text-xl font-semibold text-red-600">
          {user.firstName} {user.lastName}
          <button
            type="button"
            id="wd-edit"
            className="ms-2 text-sm text-blue-700 underline"
            onClick={() => setEditing(true)}
          >
            Edit
          </button>
        </h2>
      ) : (
        <div id="wd-edit-name" className="mb-2 flex flex-col gap-2">
          <input
            className="rounded border border-neutral-300 px-3 py-1.5"
            placeholder="First name"
            value={draft.firstName ?? ""}
            onChange={(e) => setDraft({ ...draft, firstName: e.target.value })}
          />
          <input
            className="rounded border border-neutral-300 px-3 py-1.5"
            placeholder="Last name"
            value={draft.lastName ?? ""}
            onChange={(e) => setDraft({ ...draft, lastName: e.target.value })}
          />
          <input
            className="rounded border border-neutral-300 px-3 py-1.5"
            placeholder="Email"
            value={draft.email ?? ""}
            onChange={(e) => setDraft({ ...draft, email: e.target.value })}
          />
          <select
            id="wd-roles"
            className="rounded border border-neutral-300 px-3 py-1.5"
            value={draft.role}
            onChange={(e) => setDraft({ ...draft, role: e.target.value })}
          >
            {ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>
      )}
      <dl className="mb-4 text-sm">
        <dt className="font-semibold">Username</dt>
        <dd className="mb-1">{user.username}</dd>
        <dt className="font-semibold">Role</dt>
        <dd className="mb-1">{user.role}</dd>
        <dt className="font-semibold">Login ID</dt>
        <dd className="mb-1">{user.loginId}</dd>
        <dt className="font-semibold">Section</dt>
        <dd className="mb-1">{user.section}</dd>
        <dt className="font-semibold">Total Activity</dt>
        <dd className="mb-1">{user.totalActivity}</dd>
      </dl>
      <div className="flex justify-end gap-2">
        {editing && (
          <>
            <button
              type="button"
              id="wd-cancel"
              className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
              onClick={() => {
                setDraft(user);
                setEditing(false);
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              id="wd-save"
              className="rounded bg-green-600 px-3 py-1.5 text-sm text-white"
              onClick={() => {
                onSave(draft);
                setEditing(false);
              }}
            >
              Save
            </button>
          </>
        )}
        <button
          type="button"
          id="wd-delete"
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
          onClick={() => {
            if (window.confirm(`Delete ${user.username}?`)) onDelete(user._id);
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
