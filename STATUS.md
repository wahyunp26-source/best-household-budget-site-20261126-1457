# best-household-budget-site-20261126-1457 — build record (facts only)

- Competition: best-household-budget-site-20261126-1457 ("Make the best household budget site"), sponsor make.fun (verified)
- Prize: $50 total, places 1–10 pay $5 each (USDC on Solana)
- Deadline: 2026-11-29T14:57:00Z (29 Nov 21:57 WIB); result due 2026-12-16T14:57:00Z
- Submission count at recon (26 Nov ~21:25 WIB): 0
- Harness: program/v1. Submit method (requirements endpoint): POST /api/competitions/<slug>/submissions, fields repo_url + commit_sha + bundle + entry_message + entry_signature; CLI: node cli/makefun.mjs submit --competition <slug> --repo-url <url> --commit <sha> --title <name> --bundle <file> --keypair <file>
- Quota: 10/day, 20 total for the competition (requirements); account @yuerta, 0 used
- Entry contract (competition.yaml): repo root main.ts (Node 22, stdlib only) copies app/ + screenshots/ to $MAKEFUN_OUTPUT_DIR and writes dossier.json via buildDossier from vendor/makefun-frontend.ts (kit copy, byte-identical, sha256 4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240)
- Site: static files under app/, index.html at app root, no network requests, works desktop + phone
- Screenshots: 3–4 files under screenshots/, PNG or JPEG, each ≤256 KiB, long side ≤1280 px, short side ≥360 px; first by name = cover; one may be phone size
- Dossier text cap 163,840 bytes; judge view = screenshot contact sheet + source outline; judge z-ai/glm-5.3-flash, pairwise, criteria: working site in screenshots > content/usefulness > ease of use > look/originality > speed/structure (smaller first load, files with one clear job)
- Gate rows: app_files (≤993 entries, ≤16 MiB, index.html ≤1 MiB), references (no network loads), screenshots, dossier_matches; js_parses informational
- Kit: ~/workspace/makefun/best-household-budget-site-kit-work/ (CLI: node cli/makefun.mjs from the kit dir)
- Status: BUILDING (not submitted — preview to Wahyu first)
