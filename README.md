# SamX Study

MDU students ke liye study planner. Poora app **ek hi file** me hai: `index.html`. Koi build step nahi.

## index.html me kya kahan hai (Ctrl+F se dhundho)
| Dhundho | Kya milega |
|---|---|
| `SamX Study: SETTINGS` | Footer text ("Made by SamX"), Firebase login config |
| `SYLLABUS DATA` | Subjects, units aur topics, aur kaunsi branch me kaun se subject |
| `PYQ LIST` | Google Drive PYQ papers ki list |
| `APP KA CODE` | Baaki poora app (screens, planner, timer, PYQ library) |
| `DESKTOP` / `MOBILE` | Design ke desktop aur chhoti screen ke rules |

Baaki files: `manifest.json`, `sw.js`, `icon-*.png` (phone par install aur offline), `library.json` (shared PYQ library).

## Roz ke kaam
- **PYQ add:** app > PYQs > Drive tab > "Add Drive paper". Line copy karke `PYQ LIST` ke `[ ]` me paste karo.
- **Syllabus:** `SYLLABUS DATA` me. `# ` se shuru line unit ka heading hai, baaki har line ek topic (tick hota hai).
- **Zaruri:** file badalne ke baad `sw.js` me `CACHE` ka number badhao (`samx-v5`...), warna purane users ko purana version dikhega.
- **Error dhundhna:** browser me F12 > Console.

## Optional login (Firebase)
Firebase project banao (Google login + Firestore ON), rules: `match /users/{uid} { allow read, write: if request.auth.uid == uid; }`, config `SamX Study: SETTINGS` ke `firebase: null` ki jagah paste karo, aur apni site ka domain Authorized domains me jodo.
