# CyberSentinel

**Monitor. Detect. Protect.**

A student-developed defensive security learning project. All 28 events are synthetic. Nothing scans networks, observes devices, bypasses controls or collects real logs. The globe is decorative. Research links open third-party sites.

## Run locally

Install Node.js 24 with npm. From the extracted project directory run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. For a production check run

```sh
npm run build
npm run preview
```

The build type-checks the source and bundles static assets in dist/. Hash routing keeps refreshes on the static Pages entry point. Use #/learning for the quiz. Reproduce the existing Pages build with `npm run build -- --base=/CyberSentinel-Project/`.

## Code tour

- src/main.tsx defines the React Router shell, header, responsive sidebar, Home and footer. The route catalog drives navigation and shortcut cards. Keep the order of pages in src/pages.tsx aligned with the non-home entries.
- src/style.css combines Tailwind utilities with responsive layout, focus and reduced motion rules. Lucide supplies icons. Inter is bundled locally.
- src/data.ts turns a fixed week of event IDs into timestamped records. Each ID refers to a typed event description, priority and review suggestion.
- src/pages.tsx uses the same Records component for /logs and /threats. A priority filter excludes routine activity from threats. Search, quizzes at /learning and the checklist at /toolkit use temporary React state. Leaving the page resets them. /research contains reading prompts and /about explains the exercise.
- src/Chart.tsx loads on demand at /dashboard. Recharts renders counts calculated from the records. No backend, credentials, database or live feed is required.

## Practice and verification

Find Friday's seven events on the chart. Search Fri in the Log Analyzer, then compare with Friday's four alerts in the Threat Center. Expand the role change and explain why priority alone cannot prove misuse. Search High across the week to verify two matches.

Add one routine event ID to Monday in src/data.ts. Predict which totals change before refreshing. This illustrates how deriving views from one source prevents inconsistent counts. Try the menu with a keyboard and check that Escape closes it.

## Artwork

The globe illustration uses public-domain Natural Earth land outlines distributed by world-atlas. Its arcs and points are fictional.

## Practice features

src/Practice.tsx contains the theme toggle, a simulated dashboard feed and a three-level quiz. The feed loops over the original week every four seconds per record. Pause it to inspect rows. The weekly chart and logs stay fixed. Four practice modules offer feedback without affecting quiz scores.

The theme and best completed score at each level use browser local storage when available. Changing levels resets the current attempt. No account is required.

To check the interface, answer all three questions at each difficulty, retry and reload to confirm the best score remains. Toggle light mode, refresh and check the preference. Pause the feed for five seconds and confirm its counter stays fixed until resumed.
