import Link from "next/link";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <h2 id="wd-name">Weijian Zhao</h2>
      <a href="https://github.com/zhaowj1107/webdev-client" id="wd-github">
        GitHub repository: webdev-client
      </a>
      <br />
      <a href="https://github.com/zhaowj1107/webdev-server" id="wd-server-github">
        Node server repository: webdev-server
      </a>
      <br />
      <a href={HTTP_SERVER} id="wd-server-link">
        Deployed Node server: {HTTP_SERVER}
      </a>
      <ul>
        <li>
          <Link href="/labs/lab1" id="wd-lab1-link">
            Lab 1: HTML Examples
          </Link>
        </li>
        <li>
          <Link href="/labs/lab2" id="wd-lab2-link">
            Lab 2: CSS Basics
          </Link>
        </li>
        <li>
          <Link href="/labs/lab3" id="wd-lab3-link">
            Lab 3: JavaScript Fundamentals
          </Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">
            Lab 4: Events, State, and Stores
          </Link>
        </li>
        <li>
          <Link href="/labs/lab5" id="wd-lab5-link">
            Lab 5: RESTful Web APIs
          </Link>
        </li>
        <li>
          <Link href="/labs/lab6" id="wd-lab6-link">
            Lab 6: MongoDB
          </Link>
        </li>
        <li>
          <Link href="/" id="wd-kambaz-link">
            Kambaz
          </Link>
        </li>
      </ul>
    </div>
  );
}
