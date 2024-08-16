// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyD9Y52PJbzf_k2m_ZXO4gKyW4hsr-R_T58",
  authDomain: "d7ksuper-panel-72a90.firebaseapp.com",
  projectId: "d7ksuper-panel-72a90",
  storageBucket: "d7ksuper-panel-72a90.appspot.com",
  messagingSenderId: "932344439468",
  appId: "1:932344439468:web:f933b3034a5de541aa3509",
  measurementId: "G-VTWBPXBJWS",
};
const firebaseApp = initializeApp(firebaseConfig);
const messaging = getMessaging();
onMessage(messaging, (payload) => {
  console.log("Message received. ", payload);
});

getToken(messaging, {
  vapidKey:
    "BGfTpP6yWFeQZx14-Qfz5NNV9s5_667547Xr9YNIjZcuO-MfQoii99nn7oLynb8fCXABQLEzA1s2JyF13G4l4c8",
})
  .then((currentToken) => {
    if (currentToken) {
      console.log(currentToken);
    } else {
      console.log(
        "No registration token available. Request permission to generate one."
      );
    }
  })
  .catch((err) => {
    console.log("An error occurred while retrieving token: ", err);
  });

export { firebaseApp };
