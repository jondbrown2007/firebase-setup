  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { 
    getDatabase,
    ref,
    child,
    get,
    push,
    set,
    onValue,
    serverTimestamp

   } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyCHamesqd4_yKovVUA_bFxcsWem9XwKnAY",
    authDomain: "humberdemo-ec08f.firebaseapp.com",
    projectId: "humberdemo-ec08f",
    storageBucket: "humberdemo-ec08f.firebasestorage.app",
    messagingSenderId: "181046260523",
    appId: "1:181046260523:web:4114be7ac03e2bb3514b6e",
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  const db = getDatabase();

  const comments = ref(db, '/comments');

  console.log(comments);

  onValue(
    comments,
    (snapshot) => {

        let chat = document.getElementById("chat");

        chat.replaceChildren();

        snapshot.forEach((childSnapshot) => {

            const childKey = childSnapshot.key;
            const childData = childSnapshot.val();

            console.log(childData.name);

            chat.innerHTML += `<li>
                    ${childData.name} - ${childData.comment}
                </li>`;

        });
    }
);

const add=document.getElementById("add");

add.addEventListener("click", function() {

  const name = document.getElementById("name");
  const comment = document.getElementById("comment");

  console.log(name.value);

  const newComment = push(comments);

  set(newComment, {
    name: name.value,
    comment: comment.value,
    timestamp: serverTimestamp()
  });


});