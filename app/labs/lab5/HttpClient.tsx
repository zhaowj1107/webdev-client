"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function HttpClient() {
  const [welcomeOnClick, setWelcomeOnClick] = useState("");
  const [welcomeOnLoad, setWelcomeOnLoad] = useState("");
  const fetchWelcomeOnClick = async () => {
    const message = await client.fetchWelcomeMessage();
    setWelcomeOnClick(message);
  };
  useEffect(() => {
    client
      .fetchWelcomeMessage()
      .then(setWelcomeOnLoad)
      .catch(() => setWelcomeOnLoad("(server unreachable)"));
  }, []);
  return (
    <div id="wd-http-client">
      <h3>HTTP Client</h3>
      <h3>Requesting on Click</h3>
      <button
        type="button"
        id="wd-fetch-welcome"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
        onClick={fetchWelcomeOnClick}
      >
        Fetch Welcome
      </button>
      <p id="wd-welcome-on-click">Response from server: <b>{welcomeOnClick}</b></p>
      <h3>Requesting on Load</h3>
      <p id="wd-welcome-on-load">Response from server: <b>{welcomeOnLoad}</b></p>
      <hr />
    </div>
  );
}
