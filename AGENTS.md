<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Context & File Reading Rules
- **Locate before reading:** Use targeted symbol/text searches or file-path filtering first to identify the 1-3 most relevant files before opening code. Do not scan unrelated directories or bulk-read whole modules unless needed to trace a broken call or type.
- **Read targeted line ranges:** When inspecting large files, read targeted line slices around relevant symbols/matches rather than reading entire files end-to-end.
