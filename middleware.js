/**
 * Root-level middleware file (repository root).
 *
 * Your Next.js app is started from `frontend/` (see `frontend/package.json` and dev server cwd),
 * so the **active** middleware lives at `frontend/middleware.js`.
 *
 * This file exists to satisfy the "project-root/middleware.js" requirement without changing
 * application behavior. It re-exports the real middleware implementation.
 */
export { middleware, config } from './frontend/middleware';

