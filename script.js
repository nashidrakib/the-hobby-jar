// DOM Elements
const generateBtn = document.getElementById('generate-btn');
const resultCard = document.getElementById('result-card');
const hobbyText = document.getElementById('hobby-display');
const comeBackMsg = document.getElementById('come-back-msg');
const mainIcon = document.getElementById('main-icon');
const countdownContainer = document.getElementById('countdown-container');
const elHours = document.getElementById('hours');
const elMinutes = document.getElementById('minutes');
const elSeconds = document.getElementById('seconds');

const STORAGE_KEY_DATE = 'hobby_jar_daily_date';
const STORAGE_KEY_HOBBY = 'hobby_jar_daily_val';

function getTodayString() {
    const today = new Date();
    return today.toDateString(); // Returns format like "Fri Apr 14 2023" - good enough for daily check
}

function init() {
    const savedDate = localStorage.getItem(STORAGE_KEY_DATE);
    const savedHobby = localStorage.getItem(STORAGE_KEY_HOBBY);
    const today = getTodayString();

    if (savedDate === today && savedHobby) {
        // User already generated today
        showHobby(savedHobby);
    } else {
        // New day or first visit
        showStart();
    }

    // Start countdown anyways
    startCountdown();
}

function showStart() {
    generateBtn.classList.remove('hidden');
    resultCard.classList.add('hidden');
    comeBackMsg.classList.add('hidden');
    countdownContainer.classList.add('hidden');
    mainIcon.innerText = '🎁';
}

function showHobby(hobby) {
    hobbyText.innerText = hobby;
    generateBtn.classList.add('hidden');
    resultCard.classList.remove('hidden');
    comeBackMsg.classList.remove('hidden');
    countdownContainer.classList.remove('hidden');
    mainIcon.innerText = '✨';
}

function generateNewHobby() {
    const hobbies = window.hobbyJarActivities || ["Smile!"]; // Fallback
    const randomIndex = Math.floor(Math.random() * hobbies.length);
    const newHobby = hobbies[randomIndex];

    // Save to storage
    localStorage.setItem(STORAGE_KEY_DATE, getTodayString());
    localStorage.setItem(STORAGE_KEY_HOBBY, newHobby);

    // Update UI
    showHobby(newHobby);

    // Simple confetti effect (optional visual feedback)
    createConfetti();
}

function startCountdown() {
    function updateTimer() {
        const now = new Date();
        const tomorrow = new Date(now);
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);

        const diff = tomorrow - now;

        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);

        if (elHours) elHours.innerText = h.toString().padStart(2, '0');
        if (elMinutes) elMinutes.innerText = m.toString().padStart(2, '0');
        if (elSeconds) elSeconds.innerText = s.toString().padStart(2, '0');
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

function createConfetti() {
    // A simple console log for now, or could implement a canvas effect.
    // Given the constraints and desire for simplicity, we rely on the CSS transitions.
    console.log("Confetti!");
}

// Event Listeners
if (generateBtn) {
    generateBtn.addEventListener('click', generateNewHobby);
}

// Start
init();
