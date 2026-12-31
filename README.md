# Everything

A dream journal for writing down what you remember and noticing what comes back.

Write or dictate an entry, revisit your journal, and follow recurring details over time. New entries are private by default. The community feed shows stories people choose to publish.

![The Everything landing page](docs/screenshots/home.jpg)

[Journal screenshot](docs/screenshots/journal.jpg) · [Mobile editor screenshot](docs/screenshots/mobile-entry.jpg)

## Run locally

Use Node.js 22, npm, and PostgreSQL. Create a local PostgreSQL database and set `DATABASE_URL` to its connection string.

```sh
git clone https://github.com/sajanpoudel/everything.git
cd everything
npm ci
cp .env.example .env
```

Set `NEXTAUTH_SECRET` to a random value generated with `openssl rand -hex 32`. Keep `NEXTAUTH_URL` and `NEXT_PUBLIC_BASE_URL` aligned with the address you use in the browser.

```sh
npm run db:push
npm run dev
```

Open [localhost:3000](http://localhost:3000), create an account, and write your first entry.

### Optional services

| Service | Setup |
| --- | --- |
| Google sign-in | Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`. Register `http://localhost:3000/api/auth/callback/google` as the local callback. |
| Dream analysis and story generation | Set the server-only `OPENAI_API_KEY`. These features send the selected entry to OpenAI when requested. |

The app stores local uploads in `public/uploads/`. Keep a persistent upload directory if you self-host.

## Development

- `src/app` contains pages and API routes.
- `src/components` contains the interface.
- `prisma` contains the PostgreSQL schema and migration history.

Run `npm run lint`, `npm run test:ui`, and `npm run build` before opening a pull request. Use fictional entries in screenshots and reports.
