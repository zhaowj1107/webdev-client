import Link from "next/link";
import "../site.css";

const TEAM_NAME = "DZ";
const TEAM = [
  { name: "Weijian Zhao", section: "CS5610 21441 Web Development SEC 09 Fall 2026" },
];
const CLIENT_REPO = "https://github.com/zhaowj1107/webdev-client/tree/project";
const SERVER_REPO = "https://github.com/zhaowj1107/webdev-server/tree/project";
const SERVER_URL = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function Team() {
  return (
    <main id="wd-team" className="wd-site mx-auto max-w-3xl px-4 py-12">
      <Link href="/" className="text-sm text-red-600">← Back</Link>
      <h1 className="mt-2 mb-1 text-3xl font-bold">Team</h1>
      <p id="wd-team-name" className="mb-6 text-lg">
        Team name: <b>{TEAM_NAME}</b>
      </p>
      <table className="mb-8 w-full border-collapse text-left">
        <thead>
          <tr className="border-0 border-b border-solid border-neutral-300">
            <th className="py-2">Full name</th>
            <th className="py-2">Section</th>
          </tr>
        </thead>
        <tbody>
          {TEAM.map((member) => (
            <tr key={member.name} className="wd-team-member border-0 border-b border-solid border-neutral-200">
              <td className="py-2">{member.name}</td>
              <td className="py-2">{member.section}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 className="mb-2 text-xl font-semibold">Repositories</h2>
      <ul className="mb-6 list-disc pl-6">
        <li>
          Front end (Next.js):{" "}
          <a id="wd-team-client-repo" href={CLIENT_REPO}>{CLIENT_REPO}</a>
        </li>
        <li>
          Server (Node.js / Express / MongoDB):{" "}
          <a id="wd-team-server-repo" href={SERVER_REPO}>{SERVER_REPO}</a>
        </li>
      </ul>
      {SERVER_URL && (
        <p>
          Deployed server: <a id="wd-team-server-url" href={SERVER_URL}>{SERVER_URL}</a>
        </p>
      )}
    </main>
  );
}
