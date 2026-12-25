# Silence Atlas

> Contemplative web app for sitting with scripture

Silence Atlas is a contemplative web app for sitting with a single scripture verse. It's quiet on purpose, offering one reading at a time and a live count of how many people are contemplating with you.

This repository is a Laravel Rust application (currently beta) with Inertia, React, TypeScript, Tailwind, and Vite Plus.

## What Is Here

- A verse-of-the-day contemplation view that can reveal surrounding context
- A Bible link in the main navigation, opening a reader for the whole Berean Standard Bible
- A theme setting that guides which readings appear
- Berean Standard Bible text stored in `database/data/bsb.json` and seeded into the `passages` table
- A breathing animation, on by default
- Anonymous real-time presence on a Reverb presence channel
- Saving the verse of the day with one click, or a Bible verse after highlighting it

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

### Reverb Locally

1. Enable the `reverb` Cargo feature (already set in `Cargo.toml`).
2. Keep `BROADCAST_CONNECTION=reverb` and the `REVERB_*` values from `.env.example`.
3. Run `laravel reverb:start` beside `laravel dev`.
4. The browser uses `VITE_REVERB_*`, which expose only the app key, host, port, and scheme.

The `.env.example` Reverb credentials are local development defaults. Use unique secrets in production. Laravel Cloud can host managed Reverb instead of `reverb:start`.

If Reverb is not running, the contemplation page still works. The footer shows the visitor's local date and time.

## Tests and Checks

```bash
cargo test
cargo clippy --all-targets
npm run types:check
npm run check
npm run build
```

Tests use SQLite and do not need a separate database server.

## License

MIT. See [LICENSE](LICENSE).
