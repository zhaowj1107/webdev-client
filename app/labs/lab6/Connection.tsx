"use client";
import { useState } from "react";
import * as client from "./client";

// §6.2.2: is the Node server connected to MongoDB?
export default function ConnectionStatus() {
  const [status, setStatus] = useState<client.ConnectionStatus | null>(null);
  const [error, setError] = useState("");
  const read = async () => {
    try {
      setStatus(await client.fetchStatus());
      setError("");
    } catch {
      setError("Server unreachable (a sleeping Render server can take a minute).");
    }
  };
  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        Route:{" "}
        <a id="wd-lab6-status-link" className="text-blue-700 underline" href={`${client.LAB6_API}/status`}>
          {client.LAB6_API}/status
        </a>
      </p>
      <button type="button" id="wd-lab6-read-status" className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white" onClick={read}>
        Read connection status
      </button>
      {error && <p className="mt-2 rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}
      {status && (
        <p
          id="wd-lab6-status"
          className={`mt-2 rounded px-3 py-2 ${status.mongo ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}
        >
          Mongo {status.mongo ? "connected" : "not connected"} ({status.state})
          {status.database ? `, database "${status.database}"` : ""}.
          DATABASE_CONNECTION_STRING is {status.DATABASE_CONNECTION_STRING}.
          {status.note ? ` ${status.note}` : ""}
        </p>
      )}
      <hr />
    </div>
  );
}
