# SamX Study

MDU students ke liye study planner. Koi build step nahi: files seedhe GitHub Pages ya Netlify par chalti hain.

## Files ka naksha (kya kahan hai)

| File | Kaam |
|---|---|
| `index.html` | Sirf dhaancha. Isme kuch badalna nahi padta |
| `css/app.css` | Poora design. Desktop pehle, phir chhoti screen ke liye `@media (max-width:899px)` |
| `js/config.js` | Main settings: footer text ("Made by SamX"), Firebase config (login) |
| `js/data/syllabus.js` | **Syllabus**: subjects aur kis branch/semester me kaun se subject |
| `js/data/pyq-list.js` | **PYQ Drive papers** ki list |
| `js/app.js` | App ka poora code (screens, planner, timer, PYQ library, syllabus edit) |
| `js/sync.js` | Optional Google login + cloud sync |
| `library.json` | Owner ke PYQs/syllabus share karne ki file (Manage screen se banti hai) |
| `sw.js`, `manifest.json`, `icons/` | App install (PWA) aur offline. `sw.js` me `CACHE` ka number badhao jab bhi files badlo |
| `tools/check.js` | Galti dhundhne wala checker |

## Roz ke kaam

**Naya PYQ add karna:** app kholo > PYQs > Drive tab > "Add Drive paper (owner tool)". Link, branch, semester, subject bharo, "Add line", phir "Copy all". GitHub me `js/data/pyq-list.js` kholo, lines `[ ]` ke andar paste karo, commit karo. User ko sirf apni branch aur semester ke papers dikhte hain. Branch "All branches" chuno to sabko dikhega.

**Syllabus badalna:** `js/data/syllabus.js`. Subject = `["Naam", U("Unit 1|Unit 2|...")]`. Branch ka semester `branches` me jodo. User app me Syllabus > Edit syllabus se apne topics bhi badal sakta hai (wo sirf uske phone/browser me rehta hai).

**Naya course jodna:** `js/app.js` me `courses: {` dhundho aur ek line jodo, phir syllabus.js me uska mapping.

**Error dhundhna:** `node tools/check.js`. Browser me F12 > Console me bhi laal error dikhta hai, usme file ka naam aur line number hota hai.

**Naya tool/screen jodna:** `js/app.js` me `SCREENS` object me nayi screen, `ICONS` me menu entry. Chhota hissa alag chahiye to `js/tools/xyz.js` banao aur `index.html` me `<script src="js/tools/xyz.js"></script>` `app.js` se pehle jodo.

## Optional login (Firebase)
1. console.firebase.google.com par project banao. Authentication > Google ON. Firestore Database banao.
2. Firestore Rules: `match /users/{uid} { allow read, write: if request.auth.uid == uid; }`
3. Project settings > Web app ka config copy karke `js/config.js` me `firebase: { ... }` me paste karo.
4. Authorized domains me apni GitHub Pages / Netlify site add karo.
Login ke baad Settings me "Cloud me save" aur "Cloud se lao" aate hain. Login na karo to sab kuch pehle jaisa browser me hi rehta hai.

## Deploy
GitHub repo > Settings > Pages > branch `main`, folder `/ (root)`. Ya poora folder Netlify par drop karo.

## samX-Papers se PYQs (alag repo)
Main app ke PYQ section me papers ab dono jagah se aate hain: is repo ka `library.json` aur `samx/samX-Papers` repo ka `library.json` (raw.githubusercontent.com se). Papers repo ki dates bhi Home ke "Upcoming exams" me aa jati hain (same subject ki purani built-in date replace ho jati hai).
Naya paper: samX-Papers app ke Studio me banao > `library.json` download karo > samX-Papers repo me replace karke push karo. Main app apne aap utha leta hai (GitHub cache ke wajah se 5 minute lag sakte hain). URL badalna ho to `index.html` me `PAPERS_LIB_URL` dhundho.

## Christmas theme (samx-xmas.css + samx-xmas.js)
Sirf look aur chhote extras: home tiles, baraf (snow) aur snow caps, fonts (Fredoka, Nunito, Mountains of Christmas, JetBrains Mono), animations, "Made by SamX" logo, timer music (khud generate hota hai, koi copyright file nahi) aur dark mode me AMOLED timer. Theme hatana ho to `index.html` se in dono files ki line hata do. Animations "Settings > Animations off" se band hote hain.
Naye PYQs: samX-Papers repo ka `library.json`. Is repo ka `library.json` abhi khaali hai.
