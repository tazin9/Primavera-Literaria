import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, set, increment, onValue } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyANZuec9E-6qOcnAqKYe9jaIZngn6ra7eY",
  authDomain: "primavera-literaria.firebaseapp.com",
  databaseURL: "https://primavera-literaria-default-rtdb.firebaseio.com",
  projectId: "primavera-literaria",
  storageBucket: "primavera-literaria.firebasestorage.app",
  messagingSenderId: "426569479980",
  appId: "1:426569479980:web:2a10b6239845b1cb8b5e89",
  measurementId: "G-1QJTPPSJNM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Função global para registrar o play (usada no main.js)
window.registerPlay = function(poemId) {
    // Agora soma +1 TODA VEZ que o áudio for tocado
    const playRef = ref(db, 'plays/' + poemId);
    set(playRef, increment(1));
};

// Escutar as mudanças em tempo real e atualizar a tela
const playsRef = ref(db, 'plays');
onValue(playsRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
        // data é um objeto como { "1": 15, "2": 3 }
        Object.keys(data).forEach(poemId => {
            const count = data[poemId];
            // Atualiza todos os elementos na tela que mostram o contador desse poema
            const countElements = document.querySelectorAll(`.play-count-${poemId}`);
            countElements.forEach(el => el.textContent = count);
        });
    }
});
