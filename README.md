# CS5610 — Kambaz (A1 – A6 + Final Project)

Weijian Zhao

- **A1** (branch `master`): the Lab 1 HTML components, the Labs navigation, and a plain HTML + App Router prototype of the Kambaz screens (Chapter 1).
- **A2** (branch `a2`): Lab 2 CSS, React Icons, and Tailwind samples, plus the Kambaz screens restyled with Tailwind and flex layouts (Chapter 2).
- **A3** (branch `a3`): Lab 3 JavaScript and component samples, plus Kambaz driven by the JSON files in `app/(kambaz)/database` (Chapter 3).
- **A4** (branch `a4`): Lab 4 events, state, React Context, Zustand, and Redux samples, plus a stateful Kambaz (Zustand stores + account context) (Chapter 4).
- **A5** (branch `a5`): Lab 5 HTTP/REST samples against the Node server, Next.js route handlers, and Kambaz reading and writing through the server API (Chapter 5). Server repo: [webdev-server](https://github.com/zhaowj1107/webdev-server).
- **A6** (branch `ch6`): Lab 6 MongoDB demos and Kambaz data persisted in MongoDB through the server's Mongoose models (Chapter 6).

## Running

```bash
npm install
# .env.development (git-ignored): NEXT_PUBLIC_HTTP_SERVER=http://localhost:4000
# start ../webdev-server first: npm run dev (port 4000)
npm run dev      # http://localhost:3000
npm run build    # production build (make sure it passes before submitting)
```

## Routes

| URL | Content |
| --- | --- |
| `/` and `/account` | Redirect to `/account/signin` |
| `/labs` | Labs index: name, GitHub repo link (`wd-github`), links to Lab 1–5, Kambaz link |
| `/labs/lab1` | All Lab 1 HTML examples |
| `/labs/lab2` | Lab 2 CSS samples (`index.css`), media queries, React Icons |
| `/labs/lab2/tailwind` | Tailwind samples: spacing, typography, backgrounds, responsive, filters, grids |
| `/labs/lab3` | Lab 3 JavaScript samples, client/server components, path parameters, todo list |
| `/labs/lab3/add/[a]/[b]` | Shows `a + b` from the URL, e.g. `/labs/lab3/add/12/30` → 42 |
| `/labs/lab3/types` | TypeScript types: annotations, object types, interfaces, unions, enums, function types, props, narrowing, any vs unknown, utility types |
| `/labs/lab3/client-apis` | Client-only APIs: pathname, search params, window, geolocation, map iframe, public IP |
| `/labs/lab3/server-apis` | Server-only APIs: server time, os, env, request headers, weather fetch, visit counter, child_process |
| `/labs/lab4` | Lab 4: events, useState (boolean/string/date/object/array), profile form, parent/child state, prop drilling, URL encoding, React Context, Zustand, Redux, useEffect |
| `/labs/lab4/url-encoding/query-params?a=5&b=10` | Sum from query parameters |
| `/labs/lab4/url-encoding/path-params/[a]/[b]` | Sum from path parameters, e.g. `/labs/lab4/url-encoding/path-params/7/8` → 15 |
| `/labs/lab4/hooks` | Custom hooks: useWindowSize, useToggle, useLocalStorage, useProfileForm |
| `/labs/lab5` | Lab 5: environment variable, path/query parameters, remote objects and arrays (links to the Node server), axios on click/on load, async objects and todos CRUD, Next.js route handlers |
| `/labs/lab6` | Lab 6: MongoDB connection status, todos CRUD (Mongoose), users with role / name filters |
| `/api/lab5/hello` | Next.js route handler → `{ "message": "Hello from Lab 5 API!" }` |
| `/api/lab5/calculator?a=10&b=5&operation=add` | Next.js route handler → `{ a, b, operation, result }` (add/subtract/multiply/divide) |
| `/account/signin`, `/signup`, `/profile` | Account screens, with Account Navigation on the left |
| `/dashboard` | Course form (name, number, start date, description; Add / Update) above the course cards (Edit / Delete; Enroll / Unenroll when signed in) |
| `/courses/[cid]/home` | Modules + Course Status |
| `/courses/[cid]/modules` | Module list with + Module dialog and per-module edit (pencil) / delete (trash) |
| `/courses/[cid]/assignments` | Assignments list; + Assignment opens `/assignments/new`; trash icon deletes |
| `/courses/[cid]/assignments/[aid]` | Assignment Editor; Save adds or updates in the store |
| `/courses/[cid]/people/table` | Users enrolled in that course (`GET /api/courses/:cid/users`) |
| `/account/users` | ADMIN only: all users, filter by role / name, add, edit, delete |
| `/courses/[cid]/piazza`, `zoom`, `quizzes`, `grades` | Placeholder pages |
| `/calendar`, `/inbox`, and any other missing page | `app/not-found.tsx`, with a link back to the Dashboard |

## Styling notes (A2)

- Tailwind stays off globally (`globals.css` is still commented out in `app/layout.tsx`).
- `/labs/lab2/tailwind` loads full Tailwind, including the Preflight reset.
- Kambaz loads `app/(kambaz)/kambaz.css`: Tailwind theme + utilities **without** Preflight, a sans-serif base, the fixed-sidebar offset, and the list-group rules shared by Course and Account Navigation.
- Responsive layout: Course Status hides below `lg`; the Kambaz and Course/Account sidebars hide below `md`.
- `public/images/NEU.png` is a generated placeholder logo; replace it with a real one under the same name if you like.

## Data notes (A3)

- `app/(kambaz)/database/*.json` are the reference files from the book (courses RS101–RS103); `index.ts` re-exports them.
- Includes the chapter's On-your-own and With-AI extras: two extra courses (RS104, RS105), a `term` on every course, extra lessons (L104, L204), assignment A204, and enrollments 16 and 20.
- Course screens look up data by the `[cid]` / `[aid]` in the URL, so `/courses/RS101/...` and `/courses/RS102/...` show different modules, assignments, and people.
- `npm run lint` reports `prefer-const` / `no-var` in `app/labs/lab3`: the drills use `var` and `let` on purpose, as in the book. `npm run build` is unaffected.

## State notes (A4)

- Lab 4 uses `useState`, React Context, Zustand (`zustand`), and Redux Toolkit (`@reduxjs/toolkit`, `react-redux`). Redux is wrapped in its own `<Provider>` inside `ReduxExamples`.
- Kambaz stores live in `app/(kambaz)/store/`: `coursesStore`, `modulesStore`, `assignmentsStore`, `enrollmentsStore`. They start from the JSON files and live only in the browser, so a full page reload resets them (no server until A5).
- `app/(kambaz)/account/AccountContext.tsx` holds `currentUser`; `AccountProvider` wraps the Kambaz layout.
- Signed out: Account Navigation shows only Signin / Signup, `/account/profile` redirects to Sign in, and the Dashboard shows all courses. Signed in: Profile only, and the Dashboard shows enrolled courses (toggle **Enrollments** to see all and enroll/unenroll).
- Test account: `iron_man` / `stark123` (any user in `users.json` works).
- The course-navigation icon (☰) next to the breadcrumb toggles Course Navigation.

## Server notes (A5)

- Data now comes from the Node server ([webdev-server](https://github.com/zhaowj1107/webdev-server)) through axios clients: `app/(kambaz)/account/client.ts` (users/session) and `app/(kambaz)/courses/client.ts` (courses, enrollments, modules, assignments). The Zustand stores only cache what was fetched.
- `NEXT_PUBLIC_HTTP_SERVER` is the server origin. Locally it is in `.env.development`; on Vercel set it under Project → Settings → Environment Variables (no trailing slash) and redeploy. `next build` does not read `.env.development`.
- `Session.tsx` calls `GET /api/users/profile` on load, so a signed-in user survives a refresh (cookie `connect.sid`, sent with `withCredentials`).
- Signed out the Dashboard shows all courses (`GET /api/courses`); signed in it shows `GET /api/users/current/courses`, and **Enrollments** lists all courses with Enroll / Unenroll.
- A5 server kept data in memory; from A6 on it is stored in MongoDB.

## Database notes (A6)

- The `ch6` server stores courses, modules, assignments, users, and enrollments in MongoDB (local `mongodb://127.0.0.1:27017/kambaz`, Atlas when deployed). Data survives refreshes and server restarts.
- Lab 6 talks to `/lab6/status` and `/lab6/todos` on the server.
- Admin account: `nick_fury` / `fury123` (role ADMIN) shows **Users** in Account Navigation.
- On Vercel, give the `ch6` branch its own Preview value of `NEXT_PUBLIC_HTTP_SERVER` (the new Render server) so the `a5` deployment keeps pointing at the A5 server.

## Final project: Kambaz Quizzes (branch `project`)

Landing page `/` → **Team & repositories** (`/team`): team name DZ, member names and sections, links to this repo and to [webdev-server](https://github.com/zhaowj1107/webdev-server/tree/project).

| URL | Who | Content |
| --- | --- | --- |
| `/courses/[cid]/quizzes` | all | Quiz list: availability (Closed / Available / Not available until …), due date, points, number of questions, student's last score. Faculty: **+ Quiz**, publish toggle (🚫 / ✅), context menu (Edit, Delete, Publish/Unpublish, Sort, Copy to course). Students only see published quizzes. |
| `/courses/[cid]/quizzes/[qid]` | all | Faculty: summary of every quiz property, **Preview** and **Edit**. Students: info, last score, **Start the Quiz** (disabled when closed, not yet available, or out of attempts). |
| `…/[qid]/edit` | faculty | Tabs **Details** (title, WYSIWYG instructions, type, points = sum of questions, group, shuffle, time limit, attempts, show correct answers, access code, one question at a time, webcam, lock questions, due / available / until) and **Questions** (multiple choice, true/false, fill in the blank, each with WYSIWYG question text). Cancel / Save / Save & Publish. |
| `…/[qid]/preview` | faculty | Take the quiz as a student; graded by the server, not stored; **Keep Editing This Quiz**. |
| `…/[qid]/take` | student | Access code prompt, timer (auto-submit), one question at a time, lock after answering, shuffled choices. |
| `…/[qid]/results` | student | Last attempt: answers, score, green ✓ / red ✗ per question, correct answers per the quiz setting, attempt history, **Take Again** while attempts remain. |

Roles: sign up as Student or Faculty (dropdown). Faculty (also TA / ADMIN) edit courses, modules, assignments, and quizzes; students see read-only screens, enroll from **Enrollments** on the Dashboard, and take quizzes. The server enforces the same rules (403 for students, answers stripped from quizzes sent to students, attempts / dates / access code checked on submit).

Test accounts: faculty `bruce_banner` / `banner123`, students `iron_man` / `stark123`, `dark_knight` / `wayne123`.
