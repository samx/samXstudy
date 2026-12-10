/* SamX Study: optional login + cloud sync (Firebase). Login zaruri nahi.
   Jab tak js/config.js me firebase null hai, Settings me login card "coming soon" dikhata hai.
   Setup README.md me likha hai. */
const FIREBASE_CONFIG = (window.SAMX_CONFIG || {}).firebase || null;
const api = window.SamxSync = { enabled:false, user:null };
const ping = () => window.dispatchEvent(new Event("samx-sync"));
if (FIREBASE_CONFIG) {
  const V = "https://www.gstatic.com/firebasejs/10.12.2/";
  try {
    const [{ initializeApp }, A, F] = await Promise.all([import(V+"firebase-app.js"), import(V+"firebase-auth.js"), import(V+"firebase-firestore.js")]);
    const app = initializeApp(FIREBASE_CONFIG), auth = A.getAuth(app), db = F.getFirestore(app);
    const ref = () => F.doc(db, "users", auth.currentUser.uid);
    Object.assign(api, {
      enabled:true,
      login:() => A.signInWithPopup(auth, new A.GoogleAuthProvider()).catch(()=>{}),
      logout:() => A.signOut(auth),
      push:text => F.setDoc(ref(), { data:text, at:Date.now() }).catch(()=>{}),
      pull:() => F.getDoc(ref()).then(d => d.exists() ? d.data().data : null).catch(()=>null)
    });
    A.onAuthStateChanged(auth, u => { api.user = u; ping(); });
  } catch (e) { api.enabled = false; }
}
ping();
