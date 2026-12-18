# Apex Run
Original assisted sprint built by Anjan's fork with the LibreCorsa F1Physics2026 longitudinal simulation and flat test surface. Its steering assist follows a visual circuit with lateral player controls. Track, car geometry and synthesised audio are generated here. No official hosted assets. Powered by [LibreCorsa](https://librecorsa.org) by Alp Yalay. See the parent LICENSE, ADDITIONAL-TERMS.md, CREDITS.md and THIRD_PARTY_NOTICES.md. Same AGPL-3.0-or-later terms for this addition.

From this directory run npm ci, node check.mjs and npx vite build. Serve dist at the domain root. /demo/ redirects to /?demo=1 for instant testing. The standard drive checks the device clock on each driving frame and triggers once per page load at or after 18 December 2026, 18:00 IST. Reload to replay. The public deployment builds just the sprint.

The original single-player drive scene also loads the same gate from src/lib/birthday-gate.ts. With compatible local content, use /play?demo=1 to test there. That entry point is separate from the public sprint deployment.
