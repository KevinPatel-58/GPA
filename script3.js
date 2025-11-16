// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-auth.js";
import { getFirestore, doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-firestore.js";

// Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyAdEvOTnNRALEqQ_4eEcaWmc0pPaRaxbwc",
    authDomain: "login-form-64555.firebaseapp.com",
    projectId: "login-form-64555",
    storageBucket: "login-form-64555.appspot.com",
    messagingSenderId: "1012597516863",
    appId: "1:1012597516863:web:7f4ad65ff8f4a39580268a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth();
const db = getFirestore();

// Mode passed from new.html via window.graphicalPasswordMode
const mode = window.graphicalPasswordMode;

// Log mode info
console.log("Graphical password mode:", mode);

// UI Setup
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

const correctCells = []; // Will be filled after login
let selectedCells = [];

const gridOverlay = document.querySelector('.grid-overlay');
if (gridOverlay) {
    for (let i = 1; i <= 1000; i++) {
        const cell = document.createElement('div');
        cell.dataset.cellId = i;
        cell.style.backgroundColor = getRandomColor();
        gridOverlay.appendChild(cell);

        cell.addEventListener('click', () => {
            const cellId = parseInt(cell.dataset.cellId);
            if (selectedCells.includes(cellId)) {
                selectedCells = selectedCells.filter(id => id !== cellId);
                cell.classList.remove('selected');
            } else {
                selectedCells.push(cellId);
                cell.classList.add('selected');
            }
        });
    }
}

// Submit button logic
const submitButton = document.getElementById('submit-images');
submitButton.addEventListener('click', async () => {
    const selectedCellsNum = selectedCells.sort();

    onAuthStateChanged(auth, async (user) => {
        if (!user) {
            alert("User not logged in.");
            window.location.href = "index.html";
            return;
        }

        const docRef = doc(db, "users", user.uid);

        if (mode === 'register') {
            // Save graphical password to Firestore
            try {
                await updateDoc(docRef, {
                    graphicalPassword: selectedCellsNum
                });
                alert("Graphical password saved!");
                window.location.href = "index.html";
            } catch (err) {
                console.error("Error saving graphical password:", err);
                alert("Failed to save graphical password.");
            }
        } else {
            // Login mode — fetch and validate
            try {
                const snapshot = await getDoc(docRef);
                if (!snapshot.exists()) {
                    alert("User data not found.");
                    return;
                }

                const savedPassword = snapshot.data().graphicalPassword || [];
                const sortedSaved = savedPassword.slice().sort();

                if (arraysEqual(selectedCellsNum, sortedSaved)) {
                    
                    window.location.href = "next.html";
                } else {
                    alert("Incorrect graphical password.");
                    selectedCells = [];
                    gridOverlay.querySelectorAll('div').forEach(cell => cell.classList.remove('selected'));
                }
            } catch (error) {
                console.error("Error verifying graphical password:", error);
                alert("Error checking password.");
            }
        }
    });
});

// Helper function
function arraysEqual(arr1, arr2) {
    if (arr1.length !== arr2.length) return false;
    return arr1.every((val, index) => val === arr2[index]);
}

// Debug message
console.log('script3.js loaded successfully');
