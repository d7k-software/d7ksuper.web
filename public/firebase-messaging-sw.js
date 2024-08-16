importScripts("https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js");
importScripts(
  "https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyD9Y52PJbzf_k2m_ZXO4gKyW4hsr-R_T58",
  authDomain: "d7ksuper-panel-72a90.firebaseapp.com",
  projectId: "d7ksuper-panel-72a90",
  storageBucket: "d7ksuper-panel-72a90.appspot.com",
  messagingSenderId: "932344439468",
  appId: "1:932344439468:web:f933b3034a5de541aa3509",
  measurementId: "G-VTWBPXBJWS",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log(payload);
});
