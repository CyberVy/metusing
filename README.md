# Resona

A karaoke and pitch tracking app. Built with React 19, Vite and Tauri 2, it runs as a web app, a PWA, or a native desktop/mobile app from a single codebase.

## Features

- **Karaoke lyrics view**: lyrics parsing and display, with song search and playback controls.
- **Pitch tracking**: pitch extraction and real-time pitch visualization.
- **Cross-platform**: Web, PWA, and native shells via Tauri (macOS, iOS, Windows, Linux).
- **Offline ready**: Service Worker for static asset caching and installation.

## Tech Stack

- **Frontend**: [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Native shell**: [Tauri 2](https://tauri.app/) (Rust)
- **Service Worker**: bundled with [esbuild](https://esbuild.github.io/)
- **Tooling**: TypeScript, Oxlint, Oxfmt

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- Native builds only: [Rust](https://www.rust-lang.org/), [Tauri CLI](https://crates.io/crates/tauri-cli) (`cargo install tauri-cli`) and the [Tauri system dependencies](https://tauri.app/start/prerequisites/)

### Install and run

```bash
npm install
npm run dev
```

### Native app

```bash
npm run tauri dev
npm run tauri build

# Mobile
npm run tauri ios dev
npm run tauri ios build
```

## Scripts

| Command | Description |
| :-- | :-- |
| `npm run dev` | Start the Vite dev server (with Service Worker and debug bridge). |
| `npm run build` | Build the static bundle and the minified Service Worker. |
| `npm run lint` | Run Oxlint. |
| `npm run format` | Format sources with Oxfmt. |
| `npm run typecheck` | Type-check the core and frontend projects. |
| `npm run check` | Run lint and typecheck together. |
| `npm run tauri <cmd>` | Run Tauri CLI commands. |

## Project Structure

- `core/`: runtime-agnostic domain logic (lyrics parser, pitch extractor), exposed via `@core/*`.
- `frontend/`: browser/WebView workspace (`@/` maps here).
    - `app/`: HTML shell, entry point, root component, global styles.
    - `blocks/`: app-specific UI blocks (lyrics, pitch view, search and controls).
    - `components/`: reusable UI primitives.
    - `core/controllers/`: karaoke and pitch state controllers.
    - `infra/`: platform adapters, IPC clients, storage and utilities.
    - `inject/`: scripts injected into external WebViews.
    - `sw/`: Service Worker source.
- `src-tauri/`: Rust backend and native configuration.
- `public/`: static assets, icons, manifest and bundled songs.
- `cli/`: debug bridge and local tooling.
- `scripts/`: platform helper scripts (icons, iOS signing, Swift setup).

See [AGENTS.md](AGENTS.md) for architecture and coding conventions.

## License

MIT. See [LICENSE](LICENSE).
