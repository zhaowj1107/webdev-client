"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

type Hello = { message?: string };

export default function HelloRoute() {
  const [hello1, setHello1] = useState<Hello>({});
  const [hello2, setHello2] = useState<Hello>({});
  const [hello3, setHello3] = useState<Hello>({});
  const [hello4, setHello4] = useState<Hello>({});

  useEffect(() => {
    // 1. fetch().then().then() inline
    fetch("/api/lab5/hello")
      .then((response) => response.json())
      .then((data) => setHello1(data));

    // 2. named function with .then
    const fetchHelloThen = () =>
      fetch("/api/lab5/hello")
        .then((response) => response.json())
        .then((data) => setHello2(data));
    fetchHelloThen();

    // 3. named function with async/await
    const fetchHelloAsync = async () => {
      const response = await fetch("/api/lab5/hello");
      setHello3(await response.json());
    };
    fetchHelloAsync();

    // 4. client module (best practice)
    client.fetchHello().then(setHello4).catch(() => {});
  }, []);

  return (
    <div id="wd-hello-route">
      <h3>GET /api/lab5/hello (Next.js Route Handler)</h3>
      <a id="wd-hello-route-link" href="/api/lab5/hello" className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline">
        Open /api/lab5/hello
      </a>
      <ol className="mt-2 list-decimal pl-6">
        <li>then().then(): {hello1.message}</li>
        <li>named function + then: {hello2.message}</li>
        <li>async / await: {hello3.message}</li>
        <li id="wd-hello-route-client">client.fetchHello(): {hello4.message}</li>
      </ol>
      <hr />
    </div>
  );
}
