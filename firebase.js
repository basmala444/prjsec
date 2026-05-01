// ضع config الخاص بك هنا
const firebaseConfig = {
  apiKey: "AIzaSyBgLFRygxHepDBUKnbL-cpqVcm1RSI1jOM",
  authDomain: "project-4a3ba.firebaseapp.com",
  projectId: "project-4a3ba"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();