import { HTTP_SERVER } from "./client";

export default function EnvironmentVariables() {
  return (
    <div id="wd-environment-variables">
      <h3>Environment Variables</h3>
      <p>
        NEXT_PUBLIC_HTTP_SERVER = <code id="wd-http-server">{HTTP_SERVER ?? "(not set)"}</code>
      </p>
      {!HTTP_SERVER && (
        <p className="rounded bg-red-100 px-3 py-2 text-red-800">
          Set NEXT_PUBLIC_HTTP_SERVER in .env.development (local) or in the
          Vercel project settings, then rebuild.
        </p>
      )}
      <hr />
    </div>
  );
}
