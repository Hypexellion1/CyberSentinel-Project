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

- src/main.tsx defines the React Router shell, header, responsive sidebar, Home and footer. The route catalog drives navigation and shortcut cards. The pages map uses route names. Academy loads separately on demand.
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

## CyberSentinel Academy

Open #/academy for 20 free courses with 120 lessons. Search lesson text or filter by difficulty and completion. Each course has six lessons with fictional decisions, randomized choice order, feedback and unlimited retries. A correct answer marks that lesson complete. Review completed lessons at any time. Each lesson includes a reflection exercise with optional reasoning. Course references appear below the knowledge check. These are self-study checks, not professional credentials.

src/courses.ts contains the lesson text and answer pairs. src/Academy.tsx handles navigation, filters and progress. Course IDs and lesson positions identify saved progress, so keep them stable when editing content. The browser stores completed paths and the most recent course in cs.academy.v1. Clearing site data removes progress. There is no account or cross-device sync.

For a practice sequence, take Security Log Analysis, inspect Friday in the Log Analyzer and complete the school portal capstone. Distinguish what the records establish from what still requires verification.

## Community resources and research

All five divisions use hash routes under the existing Pages base. No new package, account service or analytics provider is required.

| Division | Where to start | Try this |
| --- | --- | --- |
| Academy | #/academy | Complete all six checks in one course. Open a lesson in that course to print a personal certificate. |
| Security | #/security | Review the fictional Friday timeline in the Investigation Lab and check it against #/logs. |
| Protect | #/protect | Select cues in MailGuard, then compare the advice with #/help and the action plan in #/safety. |
| Community | #/community | Select an audience and print a workshop. The suggested response is included even if collapsed. |
| Research | #/research | Change the threshold, try the private before/after activity and inspect the evidence checklist. |

### Privacy and interpretation

ScamGuard uses observations selected by the visitor. It does not accept message contents, fetch URLs, authenticate senders, contact banks or classify a message as safe. Advice is educational. The emergency guide links to US resources with geographic labels. Local emergency numbers, organizations and consumer protections vary.

The new checklists and learning evaluation use component state only. Audience selection appears in the shareable workshop URL. Printed or saved copies are managed by the visitor. The app does not send assessment results to a server. The hosting provider and any external sites operate under their own policies. The Academy certificate reflects existing local progress. Anyone with control of the browser profile can alter it. It is an unverified self-study record.

The detection experiment in src/Research.tsx uses twelve hand-labeled synthetic windows independent of the dashboard. Its predictions use an inclusive threshold. At 3 expect 5 true positives, 2 false positives and 1 false negative. At 5 expect 3, 1 and 3 respectively. At 9 precision is undefined. Do not use this fixture to set production alert policies. The practice evaluation is an individual exercise with different questions before and after the lesson. Neither activity estimates population outcomes. No participant data or impact statistics are included.

### Release checks

Build with the Pages base above. Check all message channels and the empty selection, verify an answer change clears stale guidance and confirm the new tools leave no responses in browser storage. Test keyboard navigation, both themes and narrow screens. Print a guide, the impact checklist and a completed course certificate. Verify each printout excludes navigation and unrelated content. Repeat the Academy progress and Career Explorer checks after changes to shared navigation.
