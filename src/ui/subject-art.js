/* Shared discipline marks, consistent between profile, syllabus and notes. */
(()=>{'use strict';
const marks={
 'Mathematics':['#6754bf','#e8ddff','<path d="M18 5H7l7 7-7 7h11M18 5v3M18 16v3"/>'],
 'Physics':['#376cb2','#d9ebff','<ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-60 12 12)"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>'],
 'Chemistry':['#167f76','#c9f3eb','<path d="M9 3h6m-5 0v7L4 20q-.5 1 1 1h14q1.5 0 1-1l-6-10V3M8 15h8"/><circle cx="13" cy="17" r="1" fill="currentColor" stroke="none"/>'],
 'Computer Science':['#4657a9','#e0e5ff','<rect x="3" y="4" width="18" height="15" rx="3"/><path d="m9 9-3 3 3 3m6-6 3 3-3 3m-2-7-2 8"/>'],
 'Electrical':['#976214','#ffebbd','<path d="m14 2-9 12h7l-2 8 9-12h-7z" fill="currentColor" stroke="none"/>'],
 'Engineering':['#6c5a83','#eee3f8','<path d="M15 4a5 5 0 0 0-6 7L3 17l4 4 6-6a5 5 0 0 0 7-6l-4 2-3-3z"/>'],
 'Values':['#ad4977','#ffe1ef','<path d="M12 20 3.5 11.5C-1 6.5 7 1.5 12 8c5-6.5 13-1.5 8.5 3.5z"/>'],
 'IoT':['#226f8e','#d6f2ff','<path d="M3 7a14 14 0 0 1 18 0M6 11a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0"/><circle cx="12" cy="19" r="1.5" fill="currentColor" stroke="none"/>'],
 'Botany':['#367d44','#ddf6d9','<path d="M4 20c-1-10 5-16 16-16 0 11-6 17-16 16Zm0 0L15 9m-5 5V9m0 5h5"/>'],
 'Zoology':['#a46a38','#f9e5d5','<path d="M6 15c2-1 3-4 6-4s4 3 6 4c3 3 0 6-3 5-2-1-4-1-6 0-3 1-6-2-3-5Z"/><circle cx="4" cy="10" r="2"/><circle cx="9" cy="5" r="2"/><circle cx="15" cy="5" r="2"/><circle cx="20" cy="10" r="2"/>'],
 'Geography':['#327d93','#d9f1ef','<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7h14M5 17h14"/>'],
 'Economics':['#9b7032','#fff0cd','<path d="M4 4v16h16M7 16l4-5 4 2 5-7m-4 0h4v4"/>'],
 'Commerce':['#8a6b27','#fff1c8','<circle cx="12" cy="12" r="9"/><path d="M9 7h6m-6 3h6m-5-3c6 0 6 7-1 7l5 4"/>'],
 'English':['#7766ab','#eae0ff','<path d="M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2zM12 7v14m-6-11 3 1m6 0 3-1"/>'],
 'Hindi':['#b06351','#ffe5db','<text x="12" y="17" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor" stroke="none">अ</text>'],
 'Sanskrit':['#ac7433','#fff0ce','<text x="12" y="17" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor" stroke="none">सं</text>'],
 'Education':['#5373b5','#dfe9ff','<path d="m2 9 10-5 10 5-10 5zM6 11v6q6 4 12 0v-6m4-2v7"/>'],
 'History':['#a16a53','#f6e3d7','<path d="m3 8 9-5 9 5H3Zm2 2v8m5-8v8m4-8v8m5-8v8M3 21h18"/>'],
 'Home Science':['#a6588b','#fce0f4','<path d="m3 11 9-8 9 8M5 10v11h14V10M10 21v-7h4v7"/>'],
 'Music':['#8661b9','#eee0ff','<path d="M9 18V5l11-3v13M9 9l11-3"/><ellipse cx="6" cy="18" rx="3" ry="2.5" fill="currentColor" stroke="none"/><ellipse cx="17" cy="15" rx="3" ry="2.5" fill="currentColor" stroke="none"/>'],
 'Political Science':['#46618b','#e0ebf9','<path d="M12 3v17M5 7h14M5 7l-3 7h6zM19 7l-3 7h6zM7 21h10"/>'],
 'Psychology':['#a6639f','#f8e0f7','<path d="M12 20V4c-4-3-8 1-7 4-4 1-4 7 0 8-1 4 4 6 7 3 3 3 8 1 7-3 4-1 4-7 0-8 1-3-3-7-7-4M5 8l3 2m11-2-3 2m-11 6 3-2m11 2-3-2"/>'],
 'Sociology':['#5874ad','#e4ebff','<circle cx="12" cy="5" r="3"/><circle cx="4" cy="17" r="3"/><circle cx="20" cy="17" r="3"/><path d="m10 8-4 6m8-6 4 6M7 17h10"/>'],
 'Environment':['#34826b','#d9f4e6','<circle cx="12" cy="12" r="9"/><path d="M5 15c5-1 7-8 13-8-1 8-6 11-13 8Zm1 2 9-7"/>']
};
const mdu={maths1:'Mathematics',maths2:'Mathematics',physics:'Physics',chem:'Chemistry',beee:'Electrical',wt:'Engineering',uhv:'Values',pps:'Computer Science',dsa:'Computer Science',iot:'IoT',english:'English'};
function icon(id){const title=window.SYLLABUS?.subjects?.[id]?.[0]||'';const group=id==='ku_vac'?'Environment':window.SYLLABUS?.universities?.kumaun?.papers?.[id]?.discipline||mdu[id]||(/math/i.test(title)?'Mathematics':/comput|program|data structure/i.test(title)?'Computer Science':'English');const [ink,bg,draw]=marks[group]||marks.English;return '<span class="sx-discipline-icon" aria-hidden="true" style="--disc-ink:'+ink+';--disc-bg:'+bg+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+draw+'</svg></span>'}
window.SamXSubjectArt={icon};
})();
