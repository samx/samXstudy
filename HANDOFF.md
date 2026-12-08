# SamX Study: handoff notes

## About the owner
- Does not know coding. Explain every step in simple Hinglish.
- App language is English by default, with a Hinglish option.

## What it is
A mobile-first study planner for students. One HTML file with inline CSS and JavaScript.
No build step, no framework, no server, no login, no paid API. Font: Nunito (Google Fonts).

## Files
- `samx-study.html`: the whole app. Double-click to run.
- `samx-app.zip`: the installable version for static hosting (Netlify Drop).
  It holds `index.html`, `manifest.json`, `sw.js` and three icons.
  `index.html` is `samx-study.html` plus the manifest/icon links in `<head>` and the
  service worker registration before `</body>`. Keep both in sync after any change.

## Screens (hash routes)
setup, home, syllabus, pyq, planner, timer, exams, prefs (Settings, opened from Home).

## Current features
- Setup: MDU Rohtak only, college SAITM only, courses B.Tech / BCA / BBA.
  B.Tech branches: CSE, ECE, IT, Mechanical, Civil. Admission year and semester.
- Home: today's tasks with Focus button, next exam, study progress, weekly chart, streak, dark mode button.
- Syllabus: topic checklist, add your own subjects and topics.
- PYQ Library (tabs): Papers, Question Explorer, Bookmarks with collections, Important, Insights, Manage.
  Paper View is a typeset exam paper; tap a question for bookmark / tags / repeats.
  Manage: paste a paper as plain text (format shown in the app), live preview, rule-based tag suggestions
  (not AI) that apply only when accepted, drafts, publish, import / export, syllabus paste.
  Students see published papers from `library.json` placed next to `index.html`.
  The "admin" switch is not security. Real roles, accounts and sync would need a backend.
  No answer writing, solutions or exam simulation (owner's spec).
- Planner: tasks with deadline and number of pomodoro sessions, exam dates.
- Timer: custom focus / break, alarm beep, full screen shows only the cat, time and slogan (tap to exit).
- Exam links: MDU datesheet, results, admit card, student portal, website.
- Settings: language, theme, font size, timer options, backup / restore by copy-paste, reset.

## Where things are in the code
- Colors: CSS comment `1. COLORS`.
- Universities, colleges, courses, links, sample subjects: `const UNIVERSITIES`.
- B.Tech 1st year NEP syllabus (admission 2025 onwards): `const NEP`.
- PYQ Library code: starts at the comment `PYQ LIBRARY`; sample paper is `const SAMPLE_PAPER`.
- Paper text parser: `parsePaper()`. Syllabus parser: `parseSyllabus()`.
- Screens: `const SCREENS`. Button actions: `const ACTIONS`.
- UI text: `L("English", "Hinglish")`. Add both for any new text.

## Saved data
Browser `localStorage`, key `mochi-study-v1`. Do not rename the key, or users lose their data.
Main fields: profile, tasks, exams, done (ticked topics), extra (own subjects/topics), lib (papers, syllabus), bm (bookmarks, collections), editing (open draft), stats, prefs, timer.
If you add a field, also add it to `DEFAULTS` and to `cleanBackup()`, or restore will drop it.
Escape any user text with `esc()` before putting it in HTML.

## Data honesty rules
- Syllabus, exam dates and the built-in paper are SAMPLE data. Keep them labelled.
- NEP 1st year topics are shortened from an MDU PDF by an AI tool and were not verified line by line.
  Source: https://mdu.ac.in/UpFiles/UpPdfFiles/2025/Oct/4_10-23-2025_18-37-55_B.Tech.%201st%20Year%20as%20per%20NEP%20(H-SCHEME)%20w.e.f.%20the%20session%202025-26.pdf
- Never present anything as official or verified. This is not an official MDU or SAITM app.
- The MDU links came from web search results and were not opened to check them.

## Decisions by the owner
- No login, payment, paid API or automatic website scraping for now.
- Attendance tracker was built, then removed on request.
- Sound effects and lofi music were built, then removed "for now". Only the timer alarm remains.

## Pending
- Add real syllabus, one course at a time, from PDFs the owner will provide
  (needs course, branch, admission year, semester).
- Add real PYQ papers.
- Optional later: backend (login, roles, shared contributions, bookmark counts).
- Built-in AI answers would need a server and an API key. Never put an API key in this HTML file.
- Not yet tested on a real phone.


## Update (Dec 2026)
- Setup ab ek hi dropdown: B.Tech CSE (Data Science), CSE (AI/ML), CSE (Core), CST, plus ECE, IT, Mechanical, Civil, BCA, BBA.
- Sample labels, sample exams and sample paper hata diye. Desktop me left sidebar + 2 column layout. Footer: Made by SamX.
- PYQ: naya tab "Drive". Papers `pyq-list.js` me add karo (Drive link, course, sem, subject, year). Ye file `index.html` ke saath rehni chahiye.
- Login (optional): `sync.js`. `FIREBASE_CONFIG` null hai, isliye abhi "coming soon". Config bharne par Google login + Save/Load cloud. Test nahi hua.
- Syllabus: 4 CSE branches ke liye owner ke diye units (shortened). Engineering Physics Unit 4 aur practicals baaki.
- Keep in sync: `index.html`, `samx-study.html` (bina manifest/sw), `sw.js` (cache samx-v2).


## Update (8 Dec 2026)
- App ab single file `index.html` hai (css, js, syllabus, PYQ list, login sab andar). Naksha README.md me.
- Branch choose karte hi 5 subject: DS/AI-ML: Maths-I, Chemistry, BEEE, WT, UHV. CSE Core/CST/IT: Maths-I, Physics, PPS, IoT, English. Sem 2 me abhi sirf Maths II.
- Syllabus me har topic alag tick hota hai, unit heading ke saath count. Edit syllabus se topics badal sakte hain.
- Drive PYQ tab: owner tool se lines banti hain, `PYQ LIST` me paste hoti hain.
- Physics Unit 3 ka last topic ("Electromagnetic waves") title se jodha hai, MDU PDF se milao.
