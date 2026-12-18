# FreelanceFlow

FreelanceFlow is a lightweight freelance-work tracker built with Node.js, vanilla JavaScript, HTML and CSS. It helps independent freelancers manage clients, projects, tasks, tracked time and invoices in one workspace.

## Features

- Email/password registration and sign-in
- Client and project management
- Task tracking with status updates and due dates
- Billable time entries based on each client's hourly rate
- Invoice generation from uninvoiced project time, with a print-friendly view
- Analytics dashboard showing six-month billable revenue, lifetime tracked value, invoiced/uninvoiced totals, task completion and project performance
- Per-user ownership checks on API resources

## Requirements

- Node.js 20 or newer
- No third-party runtime dependencies

## Run locally

```bash
npm start
```

Open http://localhost:3000.

## Tests

```bash
npm test
```

## Data and deployment notes

The app stores its data in `data/freelanceflow.json` (ignored by Git). Back up this file regularly. The current implementation is intended for learning, demos and local evaluation—not as a hardened multi-user production service. Before public deployment, move persistence to a transactional database, use durable shared session storage, add CSRF protection and robust rate limiting, configure HTTPS and secure cookies, and add API/integration tests.

## Project structure

- `server.cjs` — built-in Node HTTP server and JSON API
- `core.cjs` — invoice arithmetic
- `public/index.html` — app shell
- `public/app.js` — frontend views and interactions
- `public/app.css` — responsive styling
- `test.cjs` — Node test suite
