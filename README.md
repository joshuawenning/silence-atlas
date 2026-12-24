# Global Silence Atlas

A contemplative web app for sitting with a single Scripture verse. The Global Silence Atlas is quiet on purpose: charcoal, white, and a spare crimson accent; one reading at a time; an optional breath; and a live count of how many people are contemplating with you.

This repository is a Laravel Rust application (currently beta) with Inertia, React, TypeScript, Tailwind, and Vite Plus.

## What is here

- A verse-of-the-day contemplation view that can expand to the full passage
- A theme setting that guides which readings appear
- King James Version text stored in `database/data/kjv.json` and seeded into the `passages` table
- An optional breathing animation, off by default, that stays still when `prefers-reduced-motion` is set
- Anonymous real-time presence on a Reverb presence channel
- A foundation for a personal atlas: `atlas_moments` records and a placeholder `/atlas` view

Accounts are not required. Presence uses a random visitor id stored in the session.

## Requirements

- Rust 1.99 or later
- Node.js 22.18 or later
- The Laravel CLI (`laravel`)
- SQLite (included on most systems)

## Setup

```bash
cp .env.example .env
```

Generate an application key if `.env` does not already have one:

```bash
# after the first compile, or with the Laravel CLI once the app exists
laravel -- key:generate
```

If you created the project with `laravel new`, the CLI already wrote `APP_KEY`. Keep `.env` out of source control.

Install frontend packages and compile:

```bash
npm install
cargo build
```

Create the SQLite file, run migrations, and seed the passages:

```bash
laravel migrate --seed
```

SQLite is the local default so the app runs without PostgreSQL, Redis, or another database service. Sessions, cache, and queues use the same SQLite database. The choice is recorded in `.env.example` as `DB_CONNECTION=sqlite`.

## Run

In one terminal, start the application, queue worker, and Vite:

```bash
laravel dev
```

In a second terminal, start Reverb so presence can connect:

```bash
laravel reverb:start
```

Visit [http://127.0.0.1:8000](http://127.0.0.1:8000).

`laravel dev` starts the HTTP server, a queue worker, and Vite. Broadcasting uses the queue, so the worker needs to be running for server-sent events. Presence membership itself is tracked by Reverb once the browser has authorized the `presence-contemplation` channel.

### Reverb locally

1. Enable the `reverb` Cargo feature (already set in `Cargo.toml`).
2. Keep `BROADCAST_CONNECTION=reverb` and the `REVERB_*` values from `.env.example`.
3. Run `laravel reverb:start` beside `laravel dev`.
4. The browser uses `VITE_REVERB_*`, which expose only the app key, host, port, and scheme.

The `.env.example` Reverb credentials are local development defaults. Use unique secrets in production. Laravel Cloud can host managed Reverb instead of `reverb:start`.

If Reverb is not running, the contemplation page still works. The presence line stays quiet until a connection succeeds.

## Tests and checks

```bash
cargo test
cargo clippy --all-targets
npm run types:check
npm run check
npm run build
```

Tests use SQLite and do not need a separate database server.

## Structure

| Path | Role |
| --- | --- |
| `src/routes/web.rs` | `/` contemplation and `/atlas` placeholder |
| `src/routes/channels.rs` | Guest authorization for `presence-contemplation` |
| `src/http/handlers/` | Inertia handlers |
| `src/passages.rs` | Loads the KJV catalog from the data file |
| `src/models/passage.rs` | Seeded Scripture passages |
| `src/models/atlas_moment.rs` | Saved verses or moments for the future constellation |
| `database/data/kjv.json` | Public-domain KJV source text |
| `database/migrations/` | Users, sessions, cache, jobs, passages, atlas moments |
| `database/seeders/` | Passage seeder |
| `resources/js/pages/Contemplate.tsx` | Single-verse view, expand, breath, presence |
| `resources/js/pages/Atlas.tsx` | Constellation placeholder |
| `resources/js/components/` | Breathing toggle and presence count |

## Routes

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/` | Contemplate the verse of the day |
| `GET` | `/atlas` | Personal atlas placeholder |
| `GET` | `/settings` | Choose a theme for the verse of the day |
| `POST` | `/settings` | Save the selected theme |
| `POST` | `/broadcasting/auth` | Authorize Echo subscriptions, including guest presence |
| `GET` | `/up` | Health check |
| `GET` | `/api/version` | Framework version |

## Data model

**passages** — slug, reference, book, chapter, verse range, translation, featured verse text, full passage text, sort order.

**atlas_moments** — visitor key, optional user, passage, optional verse number and note, optional constellation coordinates, saved-at timestamp. This is the store the constellation view will read later.

## Scripture

The included readings are from the King James Version, which is in the public domain. The text lives in `database/data/kjv.json`, not in React components.

## License

MIT. See [LICENSE](LICENSE).
