
# Contraktor – Artisan Marketplace

## Run Locally

Clone the project

```bash
  git clone https://github.com/nnodim/distrolink-assessment
```

Go to the project directory

```bash
  cd distrolink-assessment
```

Install dependencies

```bash
  npm install
```

Start the server

```bash
  npm run dev
```

Start Json-server

```bash
  npx json-server db.json
```

## key decisions

- Custom hooks over external state library: Simpler for this scope, easy to migrate to Zustand/Redux if needed
- Json-server for mock api/data

## Future improvements

- URL State: Syncing search and filters with URL search parameters.

- Auth Integration: Adding a real authentication flow for the Admin Dashboard.

- Accessibility: ensuring 100% ARIA compliance.

## Live demo

[Demo](https://distrolink-assessment.vercel.app/)

