// تسجيل
function register() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  // ❌ لا يوجد تحقق قوي
  auth.createUserWithEmailAndPassword(email, password)
    .then(userCredential => {
      let user = userCredential.user;

      // ❌ تخزين مباشر بدون حماية
      db.collection("users").doc(user.uid).set({
        name: name,
        email: email
      });

      console.log("User registered:", user); // ❌ كشف معلومات

      window.location.href = "login.html";
    })
    .catch(error => alert(error.message));
}

// تسجيل الدخول
function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      window.location.href = "dashboard.html";
    })
    .catch(error => alert(error.message));
}

// حفظ البيانات (فيه XSS)
function saveData() {
  let input = document.getElementById("userInput").value;

  db.collection("messages").add({
    text: input
  });

  // ❌ XSS vulnerability
  document.getElementById("output").innerHTML = input;
}