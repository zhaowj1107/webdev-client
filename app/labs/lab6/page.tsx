import ConnectionStatus from "./Connection";
import Lab6Todos from "./Todos";
import Lab6Users from "./Users";
import { HTTP_SERVER } from "./client";

export default function Lab6() {
  return (
    <div id="wd-lab6" className="flex max-w-3xl flex-col gap-4 p-2">
      <h2>Lab 6: MongoDB with Mongoose</h2>
      <p className="text-sm text-neutral-600">
        These demos call the Node server at{" "}
        <a id="wd-lab6-server-link" className="text-blue-700 underline" href={HTTP_SERVER}>
          {HTTP_SERVER}
        </a>
        , which stores the data in MongoDB (Atlas when deployed).
      </p>
      <ConnectionStatus />
      <Lab6Todos />
      <Lab6Users />
    </div>
  );
}
