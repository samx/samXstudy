/* Shared discipline marks, consistent between profile, syllabus and notes. */
(()=>{'use strict';
const marks={
 'Workshop':['#096878','#6bd4db','<path d="M21 7a6 6 0 0 1-7.5 7.3L7 21a2.8 2.8 0 0 1-4-4l6.7-6.5A6 6 0 0 1 17 3l-4 4 4 4Z" fill="currentColor" fill-opacity=".16"/><circle cx="5.5" cy="18.5" r=".85" fill="currentColor" stroke="none"/><path d="M4.5 3v4m-2-2h4"/>'],
 'Circuits':['#ae384e','#ff9682','<path d="M13.5 2 6 13h5l-.6 9L18 11h-5z" fill="currentColor" fill-opacity=".3"/><path d="M3 8V5h3m12 14h3v-3"/><circle cx="3" cy="9" r="1.2"/><circle cx="21" cy="15" r="1.2"/>'],
 'Calculus':['#446822','#c3e088','<path d="M12 4H4l5.5 8L4 20h8" stroke-width="2.2"/><path d="m13.5 10 6 6m0-6-6 6M17 4q0-2 2-2t1 3l-3 2h4" stroke-width="1.5"/>'],
 'Algorithms':['#b23476','#fa9acd','<path d="M12 8v4H5v4m7-4h7v4"/><g fill="currentColor" fill-opacity=".25"><rect x="9" y="2" width="6" height="6" rx="2"/><rect x="2" y="16" width="6" height="6" rx="2"/><rect x="16" y="16" width="6" height="6" rx="2"/></g>'],
 'Lab':['#995407','#ffd477','<path d="M8 3h8m-6 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15q2-2 5 0t5 0"/><path d="M7 15q2-2 5 0t5 0l3 5H4z" stroke="none" fill="currentColor" opacity=".45"/><circle cx="18.5" cy="6.5" r="1.3"/><path d="M5 8v3M3.5 9.5h3"/>'],
 'Mathematics':['#446822','#d1ebb0','<path d="M4 7h6M7 4v6m7-3h6M5 15l4 4m0-4-4 4m9-4h6m-6 4h6"/>'],
 'Physics':['#376cb2','#d9ebff','<ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-60 12 12)"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>'],
 'Chemistry':['#995407','#ffe2ae','<path d="M9 3h6m-5 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15q2-2 5 0t5 0"/><path d="M8 16h8l3 4H5z" fill="currentColor" opacity=".35" stroke="none"/>'],
 'Computer Science':['#4657a9','#e0e5ff','<rect x="3" y="4" width="18" height="15" rx="3"/><path d="m9 9-3 3 3 3m6-6 3 3-3 3m-2-7-2 8"/>'],
 'Electrical':['#ae384e','#ffb4a8','<path d="M13 2 5 13h6l-1 9 9-12h-7z"/><path d="M17 4q4 2 4 5M3 15q1 4 4 5"/>'],
 'Engineering':['#395477','#eee3f8','<path d="M14 4a6 6 0 0 0-6 8l-5 5 4 4 5-5a6 6 0 0 0 8-7l-4 3-4-4 3-4Z"/><circle cx="7" cy="17" r=".7" fill="currentColor"/>'],
 'Values':['#c02664','#ffe1ef','<path d="M12 21 4 13C-2 6 6 0 12 7c6-7 14-1 8 6Z"/><path d="M5 13h4l2-3 2 5 2-2h4"/>'],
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
const mdu={maths1:'Calculus',maths2:'Mathematics',physics:'Physics',chem:'Lab',beee:'Circuits',wt:'Workshop',uhv:'Values',pps:'Computer Science',dsa:'Algorithms',iot:'IoT',english:'English'};
function icon(id){const title=window.SYLLABUS?.subjects?.[id]?.[0]||'';const group=id==='ku_vac'?'Environment':window.SYLLABUS?.universities?.kumaun?.papers?.[id]?.discipline||mdu[id]||(/math/i.test(title)?'Mathematics':/comput|program|data structure/i.test(title)?'Computer Science':'English');const [ink,bg,draw]=marks[group]||marks.English;return '<span class="sx-discipline-icon" data-mark="'+group+'" aria-hidden="true" style="--disc-ink:'+ink+';--disc-bg:'+bg+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+draw+'</svg></span>'}
window.SamXSubjectArt={icon};
})();
