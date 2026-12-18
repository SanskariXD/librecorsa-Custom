# Apex Run
The Vercel build now uses the fork’s original Next.js single-player simulator, including vehicle physics, track collisions, HUD, cameras, settings, AI and bundled fallback audio. Powered by [LibreCorsa](https://librecorsa.org) by Alp Yalay. See the parent LICENSE, ADDITIONAL-TERMS.md, CREDITS.md and THIRD_PARTY_NOTICES.md. New code uses the same AGPL-3.0-or-later terms. No official online services or restricted engine banks are hosted here.

Run npm ci at the repository root, then node sprint/check.mjs, node --import tsx sprint/check-drive.mts and node sprint/build-full.mjs. Serve apex-dist with clean URLs and the headers in vercel.json. The earlier assisted Vite sprint is retained only as a separate prototype.

Open /play for the timed drive and /play?demo=1 for testing. Select Drive and accelerate. The device clock arms the gate on the first active single-player driving frame at or after 14:30 and 18:00 IST on 18 December 2026, once per tab per window. The second window replaces the first and ends at midnight IST. The demo bypasses the clock. Use ?car=lc25 for the alternate model.
Scenery credits are in [credits.json](../public/tracks/rwanda_official/scenery/credits.json). Both archived layouts are included.

## Credits for this noncommercial drive

[RISE Motordrome by Alp Yalay (LibreCorsa)](https://librecorsa.org), © 2026, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). The track model and data are unmodified from [the archived release](https://github.com/SanskariXD/librecorsa-Custom/tree/c7c23d92689ecdc06d5b7f5e5a0cde834e20d490/public/tracks/rwanda_official). See [licence](public/gp/old-LICENSE.md). The track presentation adds custom lighting and temporary gifts. This track adaptation carries the same CC BY-NC-SA 4.0 licence.

[F1 2026 concept (polygon model)](https://qvistdesigns.framer.website/) by Qvist Designs, [AM26 steering wheel](https://skfb.ly/pKNCK) by DeX and [F1 2025 McLaren MCL39](https://sketchfab.com/3d-models/f1-2025-mclaren-mcl39-c6194270002b401bb25be7e35ab56e34) by shunqi, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [LibreCorsa port and modification details](https://github.com/SanskariXD/librecorsa-Custom/blob/c7c23d92689ecdc06d5b7f5e5a0cde834e20d490/CREDITS.md). Model files unchanged, with runtime paint and wheel animation. Use ?car=lc25 for the alternate model.
