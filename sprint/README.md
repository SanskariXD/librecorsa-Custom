# Apex Run
Original assisted sprint built by Anjan's fork with the LibreCorsa F1Physics2026 longitudinal simulation and flat test surface. Its steering assist follows a visual circuit with lateral player controls. Audio is synthesised. The visual circuit and car models are from this fork's November snapshot. Powered by [LibreCorsa](https://librecorsa.org) by Alp Yalay. See the parent LICENSE, ADDITIONAL-TERMS.md, CREDITS.md and THIRD_PARTY_NOTICES.md. Same AGPL-3.0-or-later terms for this addition.

From this directory run npm ci, node check.mjs and npx vite build. Serve dist at the domain root. /demo/ redirects to /?demo=1 for instant testing. The standard drive checks the device clock on each driving frame and triggers once per page load at or after 18 December 2026, 18:00 IST. Reload to replay. The public deployment builds just the sprint.

The original single-player drive scene also loads the same gate from src/lib/birthday-gate.ts. With compatible local content, use /play?demo=1 to test there. That entry point is separate from the public sprint deployment.

## Credits for this noncommercial drive

[RISE Motordrome by Alp Yalay (LibreCorsa)](https://librecorsa.org), © 2026, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). The track model and data are unmodified from [the archived release](https://github.com/SanskariXD/librecorsa-Custom/tree/c7c23d92689ecdc06d5b7f5e5a0cde834e20d490/public/tracks/rwanda_official). See [licence](public/gp/old-LICENSE.md). The track presentation adds custom lighting and temporary gifts. This track adaptation carries the same CC BY-NC-SA 4.0 licence.

[F1 2026 concept (polygon model)](https://qvistdesigns.framer.website/) by Qvist Designs, [AM26 steering wheel](https://skfb.ly/pKNCK) by DeX and [F1 2025 McLaren MCL39](https://sketchfab.com/3d-models/f1-2025-mclaren-mcl39-c6194270002b401bb25be7e35ab56e34) by shunqi, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [LibreCorsa port and modification details](https://github.com/SanskariXD/librecorsa-Custom/blob/c7c23d92689ecdc06d5b7f5e5a0cde834e20d490/CREDITS.md). Model files unchanged, with runtime paint and wheel animation. Use ?car=25 for the alternate model.
