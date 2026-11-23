import EnvironmentVariables from "./EnvironmentVariables";
import PathParameters from "./PathParameters";
import QueryParameters from "./QueryParameters";
import WorkingWithObjects from "./WorkingWithObjects";
import WorkingWithArrays from "./WorkingWithArrays";
import HttpClient from "./HttpClient";
import WorkingWithRemoteObjectsAsync from "./WorkingWithRemoteObjectsAsync";
import WorkingWithRemoteArraysAsync from "./WorkingWithRemoteArraysAsync";
import HelloRoute from "./HelloRoute";
import CalculatorNextWebApiClient from "./Calculator";
import { HTTP_SERVER } from "./client";

export default function Lab5() {
  return (
    <div id="wd-lab5" className="flex max-w-3xl flex-col gap-4 p-2">
      <h2>Lab 5: RESTful Web APIs</h2>
      <p className="text-sm text-neutral-600">
        Links below go to the Node server at <code>{HTTP_SERVER}</code>.
        On the free Render plan the first request can take up to a minute while
        the server wakes up.
      </p>
      <div className="flex flex-wrap gap-2">
        <a id="wd-welcome-link" className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline" href={`${HTTP_SERVER}/lab5/welcome`}>
          Welcome
        </a>
        <a id="wd-server-root-link" className="rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white no-underline" href={`${HTTP_SERVER}/`}>
          Server root
        </a>
      </div>
      {/* §5.2 Express server */}
      <EnvironmentVariables />
      <PathParameters />
      <QueryParameters />
      <WorkingWithObjects />
      <WorkingWithArrays />
      {/* §5.2.5–§5.2.6 axios */}
      <HttpClient />
      <WorkingWithRemoteObjectsAsync />
      <WorkingWithRemoteArraysAsync />
      {/* §5.3 Next.js route handlers */}
      <HelloRoute />
      <CalculatorNextWebApiClient />
    </div>
  );
}
