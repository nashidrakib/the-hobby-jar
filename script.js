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

// Keys
const STORAGE_KEY_HOURLY_SLOT = 'hobby_jar_hourly_slot'; // e.g. "2023-04-14-14"
const STORAGE_KEY_HOBBY_VAL = 'hobby_jar_hourly_val';
const STORAGE_KEY_DAILY_COUNT = 'hobby_jar_daily_count';
const STORAGE_KEY_CURRENT_DAY = 'hobby_jar_current_day'; // e.g. "2023-04-14"

const MAX_HOBBIES_PER_DAY = 12;

function getHourString() {
    const now = new Date();
    return `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${now.getHours()}`;
}

function getDayString() {
    const now = new Date();
    return `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
}

function init() {
    // Check daily reset
    checkDailyReset();

    const savedSlot = localStorage.getItem(STORAGE_KEY_HOURLY_SLOT);
    const savedHobby = localStorage.getItem(STORAGE_KEY_HOBBY_VAL);
    const currentSlot = getHourString();

    const dailyCount = parseInt(localStorage.getItem(STORAGE_KEY_DAILY_COUNT) || '0');

    // State 1: Already generated for this hour
    if (savedSlot === currentSlot && savedHobby) {
        showHobby(savedHobby);
        startCountdown();
        return;
    }

    // State 2: Daily limit reached
    if (dailyCount >= MAX_HOBBIES_PER_DAY) {
        showDoneForDay();
        return;
    }

    // State 3: Ready to generate
    showStart();

    // Start countdown for visual flair (optional) or just wait for generation
    // We only need countdown if waiting for next hour.
    // If ready to generate, no countdown needed yet.
}

function checkDailyReset() {
    const storedDay = localStorage.getItem(STORAGE_KEY_CURRENT_DAY);
    const currentDay = getDayString();

    if (storedDay !== currentDay) {
        // New day! Reset count
        localStorage.setItem(STORAGE_KEY_CURRENT_DAY, currentDay);
        localStorage.setItem(STORAGE_KEY_DAILY_COUNT, '0');
    }
}

function showStart() {
    generateBtn.classList.remove('hidden');
    generateBtn.disabled = false;
    generateBtn.innerText = "Get My Hobby!";
    resultCard.classList.add('hidden');
    comeBackMsg.classList.add('hidden');
    countdownContainer.classList.add('hidden');
    mainIcon.innerText = '🎁';
}

function showHobby(hobby) {
    hobbyText.innerText = hobby;
    generateBtn.classList.add('hidden');
    resultCard.classList.remove('hidden');

    // Customize message based on limit
    comeBackMsg.innerText = "Come back next hour for a new surprise! ⏰";
    comeBackMsg.classList.remove('hidden');

    countdownContainer.classList.remove('hidden');
    mainIcon.innerText = '✨';
}

function showDoneForDay() {
    generateBtn.classList.remove('hidden');
    generateBtn.disabled = true;
    generateBtn.innerText = "All done for today! 🌙";

    resultCard.classList.add('hidden');
    comeBackMsg.innerText = "You've completed your 12 hobbies for today. Rest up!";
    comeBackMsg.classList.remove('hidden');

    countdownContainer.classList.add('hidden'); // No hourly countdown if done for day
    mainIcon.innerText = '😴';
}

function generateNewHobby() {
    checkDailyReset(); // Just in case

    // Check limit again
    let dailyCount = parseInt(localStorage.getItem(STORAGE_KEY_DAILY_COUNT) || '0');
    if (dailyCount >= MAX_HOBBIES_PER_DAY) {
        showDoneForDay();
        return;
    }

    // Generate
    const hobbies = window.hobbyJarActivities || ["Smile!"];
    const randomIndex = Math.floor(Math.random() * hobbies.length);
    const newHobby = hobbies[randomIndex];

    // Save
    localStorage.setItem(STORAGE_KEY_HOURLY_SLOT, getHourString());
    localStorage.setItem(STORAGE_KEY_HOBBY_VAL, newHobby);

    // Increment Count
    dailyCount++;
    localStorage.setItem(STORAGE_KEY_DAILY_COUNT, dailyCount.toString());

    // UI
    showHobby(newHobby);

    if (dailyCount >= MAX_HOBBIES_PER_DAY) {
        // If they just hit the limit, maybe show a special message?
        // for now, next refresh will show done screen.
        // We leave the hobby visible for this hour.
        comeBackMsg.innerText = "That was your last hobby for today! See you tomorrow! 🌙";
        countdownContainer.classList.add('hidden');
    } else {
        startCountdown();
    }

    createConfetti();
}

function startCountdown() {
    // Clear any existing interval if we were to make this robust, but simple simple
    function updateTimer() {
        const now = new Date();
        const nextHour = new Date(now);
        nextHour.setHours(now.getHours() + 1, 0, 0, 0);

        const diff = nextHour - now;

        // Safety
        if (diff < 0) return;

        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);

        if (elHours) {
            // Hours are hidden by default in HTML for hourly mode
            elHours.innerText = "00";
        }

        if (elMinutes) elMinutes.innerText = m.toString().padStart(2, '0');
        if (elSeconds) elSeconds.innerText = s.toString().padStart(2, '0');
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

function createConfetti() {
    console.log("Confetti!");
}

if (generateBtn) {
    generateBtn.addEventListener('click', generateNewHobby);
}

// Start
init();
