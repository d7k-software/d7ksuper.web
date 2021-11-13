importScripts("https://www.gstatic.com/firebasejs/8.2.5/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.2.5/firebase-messaging.js");

try {
  firebase.initializeApp({
    apiKey: "AIzaSyD9Y52PJbzf_k2m_ZXO4gKyW4hsr-R_T58",
    authDomain: "d7ksuper-panel-72a90.firebaseapp.com",
    projectId: "d7ksuper-panel-72a90",
    storageBucket: "d7ksuper-panel-72a90.appspot.com",
    messagingSenderId: "932344439468",
    appId: "1:932344439468:web:f933b3034a5de541aa3509",
    measurementId: "G-VTWBPXBJWS"
  });
  const messaging = firebase.messaging();

  messaging.setBackgroundMessageHandler(function(payload) {
    //console.log(payload);
    const title = payload.data.username;
    let iconPath = "";
    const options = {
      body: payload.data.message,
      icon: "logo.png",
      actions: [{ action: "open_url", title: "Panele Gir" }],
      onclick: new (function() {
        window.location = "https://google.com";
      })()
    };
    return self.registration.showNotification(title, options);
  });
} catch (error) {
  console.log(error);
}
