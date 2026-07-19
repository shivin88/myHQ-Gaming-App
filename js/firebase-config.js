import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCMbj4phQ2zHr56IjBDdy4ZPeEwgcQ1B-Q",
  authDomain: "myhq-gaming-app.firebaseapp.com",
  databaseURL: "https://myhq-gaming-app-default-rtdb.firebaseio.com",
  projectId: "myhq-gaming-app",
  storageBucket: "myhq-gaming-app.firebasestorage.app",
  messagingSenderId: "509681054543",
  appId: "1:509681054543:web:e5199e499a2b2e95abcb3a",
  measurementId: "G-4091LR2DEB"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);

export const auth = getAuth(app);

export const GAMES = [
    { id: 'bingo', name: 'Bingo', url: 'https://bingo-final.vercel.app/' },
    { id: 'word-trial', name: 'Word Trial', url: 'https://myhq-word-trial-game.vercel.app/' },
    { id: 'clue-cascade', name: 'Clue Cascade', url: 'https://clue-cascade-game.vercel.app/' },
    { id: 'feud', name: 'Family Feud', url: 'https://family-feud-game-ashen.vercel.app/' },
    { id: 'anagram', name: 'Anagram', url: 'https://anagram-game-xi.vercel.app/' }
];