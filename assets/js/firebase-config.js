/* Paste your Firebase web app config here (see SETUP.md, step 4).
   This one file is used by the website forms and by the admin panel. */
window.FIREBASE_CONFIG = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};
window.FIREBASE_SDK = "https://www.gstatic.com/firebasejs/13.5.1/";
window.firebaseReady = () => !window.FIREBASE_CONFIG.apiKey.startsWith("PASTE_");
