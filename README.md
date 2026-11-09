# CS5610 — Kambaz (A1 – A4)

Weijian Zhao

- **A1** (branch `master`): the Lab 1 HTML components, the Labs navigation, and a plain HTML + App Router prototype of the Kambaz screens (Chapter 1).
- **A2** (branch `a2`): Lab 2 CSS, React Icons, and Tailwind samples, plus the Kambaz screens restyled with Tailwind and flex layouts (Chapter 2).
- **A3** (branch `a3`): Lab 3 JavaScript and component samples, plus Kambaz driven by the JSON files in `app/(kambaz)/database` (Chapter 3).
- **A4** (branch `a4`): Lab 4 events, state, React Context, Zustand, and Redux samples, plus a stateful Kambaz (Zustand stores + account context) (Chapter 4).

## Running

```bash
npm install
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
| `/labs/lab5` | Placeholder page |
| `/account/signin`, `/signup`, `/profile` | Account screens, with Account Navigation on the left |
| `/dashboard` | Course form (name, number, start date, description; Add / Update) above the course cards (Edit / Delete; Enroll / Unenroll when signed in) |
| `/courses/[cid]/home` | Modules + Course Status |
| `/courses/[cid]/modules` | Module list with + Module dialog and per-module edit (pencil) / delete (trash) |
| `/courses/[cid]/assignments` | Assignments list; + Assignment opens `/assignments/new`; trash icon deletes |
| `/courses/[cid]/assignments/[aid]` | Assignment Editor; Save adds or updates in the store |
| `/courses/[cid]/people/table` | Users enrolled in that course (`users.json` + `enrollments.json`) |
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
