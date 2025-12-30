// Game State
const gameState = {
    currentLevel: 1,
    correctCount: 0,
    wrongCount: 0,
    currentWord: '',
    currentWordIndex: 0,
    totalWords: 10,
    currentCharIndex: 0,
    unlockedLevels: [1],
    timeoutTimer: null,
    timeoutDuration: 1000, // 1 second in milliseconds
    isTransitioning: false // Track if we're between words
};

// Level Configuration with word lists
const levels = {
    1: {
        name: 'Home Row',
        words: ['sad', 'dad', 'lad', 'had', 'has', 'ash', 'add', 'all', 'fall', 'hall', 'half', 'salad', 'glass', 'flag', 'glad', 'flash', 'shall', 'dash', 'gash', 'hash', 'lass', 'lash', 'sash', 'falls', 'halls', 'flags', 'lass', 'shall', 'glass', 'flash'],
        description: 'Master the home row keys'
    },
    2: {
        name: 'Top Row',
        words: ['type', 'write', 'quite', 'quote', 'water', 'power', 'tower', 'lower', 'error', 'paper', 'super', 'upper', 'outer', 'report', 'update', 'pretty', 'poetry', 'proper', 'period', 'potato', 'yellow', 'people', 'purple', 'player', 'prayer', 'square', 'poetry', 'treaty', 'equity', 'qwerty'],
        description: 'Add the top row'
    },
    3: {
        name: 'Bottom Row',
        words: ['man', 'can', 'van', 'come', 'home', 'name', 'make', 'face', 'place', 'voice', 'choice', 'chance', 'dance', 'change', 'balance', 'service', 'notice', 'music', 'basic', 'common', 'women', 'never', 'oven', 'oven', 'carbon', 'cabin', 'machine', 'examine', 'combine', 'vacation'],
        description: 'Complete all letters'
    },
    4: {
        name: 'Numbers',
        words: ['room12', 'page1', 'unit5', 'step3', 'day30', 'year2024', 'top10', 'level99', 'round2', 'phone123', 'code456', 'gate7', 'floor8', 'door9', 'box20', 'item50', 'set100', 'group4', 'test6', 'zone11', 'line15', 'file22', 'part33', 'team44', 'week52', 'hour24', 'min60', 'sec30', 'age25', 'id789'],
        description: 'Master numbers too'
    },
    5: {
        name: 'Special Keys',
        words: ['hi!', 'yes?', 'no!', 'ok...', 'wow!', 'name@mail.com', 'user@site.org', 'cost$5', 'pay$10', 'save-now', 'go-home', 'user_id', 'file_name', 'hi@you', 'me&you', 'one+two', '50%off', '$100', '(yes)', '[no]', 'item#1', 'tag#new', 'hot!', 'cool?', 'fast!', 'slow...', 'good!', 'bad?', 'fun!', 'safe?'],
        description: 'Master everything!'
    }
};

// Finger mapping for hints
const fingerHints = {
    'a': { finger: 'Left Pinky', hand: '👈 Left Hand' },
    's': { finger: 'Left Ring', hand: '👈 Left Hand' },
    'd': { finger: 'Left Middle', hand: '👈 Left Hand' },
    'f': { finger: 'Left Index', hand: '👈 Left Hand' },
    'g': { finger: 'Left Index', hand: '👈 Left Hand' },
    'h': { finger: 'Right Index', hand: 'Right Hand 👉' },
    'j': { finger: 'Right Index', hand: 'Right Hand 👉' },
    'k': { finger: 'Right Middle', hand: 'Right Hand 👉' },
    'l': { finger: 'Right Ring', hand: 'Right Hand 👉' },
    ';': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    'q': { finger: 'Left Pinky', hand: '👈 Left Hand' },
    'w': { finger: 'Left Ring', hand: '👈 Left Hand' },
    'e': { finger: 'Left Middle', hand: '👈 Left Hand' },
    'r': { finger: 'Left Index', hand: '👈 Left Hand' },
    't': { finger: 'Left Index', hand: '👈 Left Hand' },
    'y': { finger: 'Right Index', hand: 'Right Hand 👉' },
    'u': { finger: 'Right Index', hand: 'Right Hand 👉' },
    'i': { finger: 'Right Middle', hand: 'Right Hand 👉' },
    'o': { finger: 'Right Ring', hand: 'Right Hand 👉' },
    'p': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    'z': { finger: 'Left Pinky', hand: '👈 Left Hand' },
    'x': { finger: 'Left Ring', hand: '👈 Left Hand' },
    'c': { finger: 'Left Middle', hand: '👈 Left Hand' },
    'v': { finger: 'Left Index', hand: '👈 Left Hand' },
    'b': { finger: 'Left Index', hand: '👈 Left Hand' },
    'n': { finger: 'Right Index', hand: 'Right Hand 👉' },
    'm': { finger: 'Right Index', hand: 'Right Hand 👉' },
    ',': { finger: 'Right Middle', hand: 'Right Hand 👉' },
    '.': { finger: 'Right Ring', hand: 'Right Hand 👉' },
    '/': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    // Numbers
    '1': { finger: 'Left Pinky', hand: '👈 Left Hand' },
    '2': { finger: 'Left Ring', hand: '👈 Left Hand' },
    '3': { finger: 'Left Middle', hand: '👈 Left Hand' },
    '4': { finger: 'Left Index', hand: '👈 Left Hand' },
    '5': { finger: 'Left Index', hand: '👈 Left Hand' },
    '6': { finger: 'Right Index', hand: 'Right Hand 👉' },
    '7': { finger: 'Right Index', hand: 'Right Hand 👉' },
    '8': { finger: 'Right Middle', hand: 'Right Hand 👉' },
    '9': { finger: 'Right Ring', hand: 'Right Hand 👉' },
    '0': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    // Special characters
    '!': { finger: 'Left Pinky', hand: '👈 Left Hand' },
    '@': { finger: 'Left Ring', hand: '👈 Left Hand' },
    '#': { finger: 'Left Middle', hand: '👈 Left Hand' },
    '$': { finger: 'Left Index', hand: '👈 Left Hand' },
    '%': { finger: 'Left Index', hand: '👈 Left Hand' },
    '^': { finger: 'Right Index', hand: 'Right Hand 👉' },
    '&': { finger: 'Right Index', hand: 'Right Hand 👉' },
    '*': { finger: 'Right Middle', hand: 'Right Hand 👉' },
    '(': { finger: 'Right Ring', hand: 'Right Hand 👉' },
    ')': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    '-': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    '_': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    '=': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    '+': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    '[': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    ']': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    '{': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    '}': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    '\\': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    '|': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    '\'': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    '"': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    ':': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    '?': { finger: 'Right Pinky', hand: 'Right Hand 👉' },
    '~': { finger: 'Left Pinky', hand: '👈 Left Hand' },
    '`': { finger: 'Left Pinky', hand: '👈 Left Hand' },
    '<': { finger: 'Right Middle', hand: 'Right Hand 👉' },
    '>': { finger: 'Right Ring', hand: 'Right Hand 👉' },
    ' ': { finger: 'Thumb', hand: '👍 Both Thumbs' }
};

// Audio Setup
let audioContext;
let backgroundMusic;
let gameoverMusic;

// Initialize audio
function initAudio() {
    // Create audio context for sound effects
    audioContext = new (window.AudioContext || window.webkitAudioContext)();

    // Get background music element
    backgroundMusic = document.getElementById('background-music');
    if (backgroundMusic) {
        backgroundMusic.volume = 0.15; // Quiet background music
        backgroundMusic.loop = true;
    }

    // Get game over music element
    gameoverMusic = document.getElementById('gameover-music');
    if (gameoverMusic) {
        gameoverMusic.volume = 0.3; // Medium volume for funny effect
        gameoverMusic.loop = false;
    }
}

// Play correct sound
function playCorrectSound() {
    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // Pleasant ascending tone
    oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.1);

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.15);
}

// Play wrong sound
function playWrongSound() {
    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // Warning descending tone
    oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.2);

    gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}

// Start background music
function startBackgroundMusic() {
    if (backgroundMusic && backgroundMusic.paused) {
        backgroundMusic.play().catch(e => {
            console.log('Background music autoplay prevented:', e);
        });
    }
}

// Stop background music
function stopBackgroundMusic() {
    if (backgroundMusic && !backgroundMusic.paused) {
        backgroundMusic.pause();
        backgroundMusic.currentTime = 0;
    }
}

// Play game over music
function playGameOverMusic() {
    // Stop background music first
    stopBackgroundMusic();

    if (gameoverMusic) {
        gameoverMusic.currentTime = 0; // Reset to start
        gameoverMusic.play().catch(e => {
            console.log('Game over music play prevented:', e);
        });
    }
}

// Stop game over music
function stopGameOverMusic() {
    if (gameoverMusic && !gameoverMusic.paused) {
        gameoverMusic.pause();
        gameoverMusic.currentTime = 0;
    }
}

// DOM Elements
const levelSelection = document.getElementById('level-selection');
const gameScreen = document.getElementById('game-screen');
const completeScreen = document.getElementById('complete-screen');
const levelCards = document.querySelectorAll('.level-card');
const currentLevelDisplay = document.getElementById('current-level');
const scoreDisplay = document.getElementById('score');
const wordsCompletedDisplay = document.getElementById('words-completed');
const progressBar = document.getElementById('progress-bar');
const typedPartDisplay = document.getElementById('typed-part');
const currentCharDisplay = document.getElementById('current-char');
const remainingPartDisplay = document.getElementById('remaining-part');
const hintFinger = document.getElementById('hint-finger');
const hintHand = document.getElementById('hint-hand');
const feedback = document.getElementById('feedback');
const backBtn = document.getElementById('back-btn');
const restartBtn = document.getElementById('restart-btn');
const nextLevelBtn = document.getElementById('next-level-btn');
const retryBtn = document.getElementById('retry-btn');
const menuBtn = document.getElementById('menu-btn');
const finalScore = document.getElementById('final-score');
const finalAccuracy = document.getElementById('final-accuracy');
const finalCorrect = document.getElementById('final-correct');
const finalWrong = document.getElementById('final-wrong');
const scoreBarFill = document.getElementById('score-bar-fill');
const scoreBarText = document.getElementById('score-bar-text');

// Initialize
loadProgress();
renderLevelSelection();
initAudio();

// Event Listeners
levelCards.forEach(card => {
    card.addEventListener('click', () => {
        const level = parseInt(card.dataset.level);
        if (gameState.unlockedLevels.includes(level)) {
            startLevel(level);
        }
    });
});

backBtn.addEventListener('click', returnToMenu);
restartBtn.addEventListener('click', () => startLevel(gameState.currentLevel));
nextLevelBtn.addEventListener('click', goToNextLevel);
retryBtn.addEventListener('click', () => startLevel(gameState.currentLevel));
menuBtn.addEventListener('click', returnToMenu);

document.addEventListener('keydown', handleKeyPress);

// Load progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('typing_game_progress');
    if (saved) {
        const progress = JSON.parse(saved);
        gameState.unlockedLevels = progress.unlockedLevels || [1];
    }
}

// Save progress to localStorage
function saveProgress() {
    localStorage.setItem('typing_game_progress', JSON.stringify({
        unlockedLevels: gameState.unlockedLevels
    }));
}

// Render level selection
function renderLevelSelection() {
    levelCards.forEach(card => {
        const level = parseInt(card.dataset.level);
        const statusEl = card.querySelector('.level-status');

        if (gameState.unlockedLevels.includes(level)) {
            statusEl.textContent = '✓ Unlocked';
            statusEl.className = 'level-status unlocked';
            card.classList.remove('locked');
        } else {
            statusEl.textContent = '🔒 Locked';
            statusEl.className = 'level-status locked';
            card.classList.add('locked');
        }
    });
}

// Start a level
function startLevel(level) {
    gameState.currentLevel = level;
    gameState.correctCount = 0;
    gameState.wrongCount = 0;
    gameState.currentWordIndex = 0;
    gameState.totalWords = 10;
    gameState.currentCharIndex = 0;
    gameState.isTransitioning = false;

    // Update UI
    levelSelection.classList.add('hidden');
    completeScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');

    currentLevelDisplay.textContent = level;
    updateScore();
    updateWordsCompleted();
    updateProgress();

    // Stop game over music if playing
    stopGameOverMusic();

    // Start background music
    startBackgroundMusic();

    // Generate first word
    generateWord();
}

// Generate a new word
function generateWord() {
    const levelWords = levels[gameState.currentLevel].words;
    const randomIndex = Math.floor(Math.random() * levelWords.length);
    gameState.currentWord = levelWords[randomIndex];
    gameState.currentCharIndex = 0;

    // Display word
    updateWordDisplay();
}

// Start timeout timer
function startTimeoutTimer() {
    // Clear any existing timer
    clearTimeoutTimer();

    // Start new timer
    gameState.timeoutTimer = setTimeout(() => {
        // Don't apply penalty if we're transitioning between words
        if (gameState.isTransitioning) {
            return;
        }

        // Don't apply penalty before first key is typed
        const hasTypedAnyKey = gameState.correctCount + gameState.wrongCount > 0;
        if (!hasTypedAnyKey) {
            // Just restart the timer without penalty
            startTimeoutTimer();
            return;
        }

        // Timeout expired - penalize score
        gameState.wrongCount += 1;
        updateScore();

        // Show brief warning feedback
        feedback.textContent = '⏱ Too slow!';
        feedback.className = 'feedback wrong';
        setTimeout(() => {
            feedback.textContent = '';
        }, 500);

        // Check if game over (score <= 0)
        const total = gameState.correctCount + gameState.wrongCount;
        if (total > 0) {
            const currentScore = Math.round(((gameState.correctCount - gameState.wrongCount) / total) * 100);
            if (currentScore <= 0) {
                gameOver();
                return;
            }
        }

        // Restart timer for next attempt (only if not transitioning)
        if (!gameState.isTransitioning) {
            startTimeoutTimer();
        }
    }, gameState.timeoutDuration);
}

// Clear timeout timer
function clearTimeoutTimer() {
    if (gameState.timeoutTimer) {
        clearTimeout(gameState.timeoutTimer);
        gameState.timeoutTimer = null;
    }
}

// Update word display with color coding
function updateWordDisplay() {
    const word = gameState.currentWord;
    const currentIndex = gameState.currentCharIndex;

    if (currentIndex >= word.length) {
        // Word completed - clear timer and set transitioning flag
        clearTimeoutTimer();
        gameState.isTransitioning = true;

        gameState.currentWordIndex++;
        updateWordsCompleted();
        updateProgress();

        if (gameState.currentWordIndex >= gameState.totalWords) {
            // Level complete
            setTimeout(() => completeLevel(), 500);
        } else {
            // Next word
            feedback.textContent = '✓ Word Complete!';
            feedback.className = 'feedback correct';
            setTimeout(() => {
                feedback.textContent = '';
                gameState.isTransitioning = false; // Clear transitioning flag before new word
                generateWord();
            }, 800);
        }
        return;
    }

    // Split word into parts
    const typedPart = word.substring(0, currentIndex);
    const currentChar = word[currentIndex];
    const remainingPart = word.substring(currentIndex + 1);

    typedPartDisplay.textContent = typedPart;
    currentCharDisplay.textContent = currentChar;
    currentCharDisplay.classList.remove('wrong-flash'); // Clear any error state
    remainingPartDisplay.textContent = remainingPart;

    // Show hints for current character
    const hints = fingerHints[currentChar.toLowerCase()];
    if (hints) {
        hintFinger.textContent = hints.finger;
        hintHand.textContent = hints.hand;
    } else {
        hintFinger.textContent = '';
        hintHand.textContent = '';
    }

    // Highlight key on keyboard
    highlightKey(currentChar);

    // Start timeout timer for this character
    startTimeoutTimer();
}

// Highlight key on virtual keyboard
function highlightKey(char) {
    // Remove previous highlights
    document.querySelectorAll('.key').forEach(key => {
        key.classList.remove('highlight');
    });

    // Highlight current key
    const keyElement = document.querySelector(`.key[data-key="${char.toLowerCase()}"]`);
    if (keyElement) {
        keyElement.classList.add('highlight');
    }
}

// Handle key press
function handleKeyPress(event) {
    // Only handle if game is active
    if (gameScreen.classList.contains('hidden')) return;

    // List of assistant/modifier keys to ignore
    const assistantKeys = [
        'Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Tab', 'Escape',
        'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
        'Home', 'End', 'PageUp', 'PageDown', 'Insert', 'Delete',
        'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12',
        'ContextMenu', 'OS', 'Command'
    ];

    // Ignore assistant keys - don't count them as wrong
    if (assistantKeys.includes(event.key)) {
        return;
    }

    // Prevent default for some keys
    if (event.key === 'Backspace' || event.key === 'Enter') {
        event.preventDefault();
    }

    const pressedKey = event.key;
    const expectedChar = gameState.currentWord[gameState.currentCharIndex];

    // Find the key element
    const keyElement = document.querySelector(`.key[data-key="${pressedKey.toLowerCase()}"]`);

    if (pressedKey === expectedChar) {
        // Correct character pressed
        gameState.correctCount += 1;

        // Clear timeout timer on correct key press
        clearTimeoutTimer();

        // Play correct sound
        playCorrectSound();

        // Visual feedback
        if (keyElement) {
            keyElement.classList.add('correct');
            setTimeout(() => keyElement.classList.remove('correct'), 300);
        }

        // Move to next character
        gameState.currentCharIndex++;
        updateWordDisplay();
        updateScore();
    } else {
        // Wrong character pressed
        gameState.wrongCount += 1;

        // Play wrong sound
        playWrongSound();

        // Flash the expected character in red
        currentCharDisplay.classList.add('wrong-flash');

        // Remove the flash class after animation completes
        setTimeout(() => {
            currentCharDisplay.classList.remove('wrong-flash');
        }, 600);

        // Visual feedback on keyboard
        if (keyElement) {
            keyElement.classList.add('wrong');
            setTimeout(() => keyElement.classList.remove('wrong'), 300);
        }

        feedback.textContent = '✗ Wrong key!';
        feedback.className = 'feedback wrong';

        setTimeout(() => {
            feedback.textContent = '';
        }, 800);

        updateScore();

        // Check if game over (score <= 0)
        const total = gameState.correctCount + gameState.wrongCount;
        if (total > 0) {
            const currentScore = Math.round(((gameState.correctCount - gameState.wrongCount) / total) * 100);
            if (currentScore <= 0) {
                gameOver();
                return;
            }
        }
    }
}

// Update score display (normalized percentage)
function updateScore() {
    const total = gameState.correctCount + gameState.wrongCount;
    let scorePercentage = 100;

    if (total > 0) {
        // Score = (correct - wrong) / total * 100
        const rawScore = gameState.correctCount - gameState.wrongCount;
        scorePercentage = Math.round((rawScore / total) * 100);
        scorePercentage = Math.max(0, Math.min(100, scorePercentage)); // Clamp between 0-100
    }

    // Ensure valid number
    if (isNaN(scorePercentage) || scorePercentage === null || scorePercentage === undefined) {
        scorePercentage = 0;
    }

    if (scoreDisplay) {
        scoreDisplay.textContent = scorePercentage + '%';

        // Color code the score
        if (scorePercentage >= 90) {
            scoreDisplay.style.color = '#4CAF50';
        } else if (scorePercentage >= 70) {
            scoreDisplay.style.color = '#FFC107';
        } else {
            scoreDisplay.style.color = '#f44336';
        }
    }

    // Update score bar
    updateScoreBar(scorePercentage);
}

// Update score bar visual
function updateScoreBar(scorePercentage) {
    if (scoreBarFill) {
        scoreBarFill.style.width = scorePercentage + '%';
    }
    if (scoreBarText) {
        scoreBarText.textContent = scorePercentage + '%';
    }
}

// Update words completed
function updateWordsCompleted() {
    wordsCompletedDisplay.textContent = `${gameState.currentWordIndex}/${gameState.totalWords}`;
}

// Update progress bar
function updateProgress() {
    const progress = (gameState.currentWordIndex / gameState.totalWords) * 100;
    progressBar.style.width = progress + '%';
}

// Game Over
function gameOver() {
    // Clear timeout timer
    clearTimeoutTimer();

    // Play hilarious game over music
    playGameOverMusic();

    // Calculate final stats
    const total = gameState.correctCount + gameState.wrongCount;
    let finalScorePercent = 0;

    if (total > 0) {
        const rawScore = gameState.correctCount - gameState.wrongCount;
        finalScorePercent = Math.round((rawScore / total) * 100);
        finalScorePercent = Math.max(0, Math.min(100, finalScorePercent));
    }

    console.log('Game Over - Correct:', gameState.correctCount, 'Wrong:', gameState.wrongCount, 'Score:', finalScorePercent);

    // Update complete screen for game over
    if (finalScore) {
        finalScore.textContent = finalScorePercent + '%';
    }
    if (finalAccuracy) {
        finalAccuracy.textContent = total > 0 ? Math.round((gameState.correctCount / total) * 100) + '%' : '0%';
    }
    if (finalCorrect) {
        finalCorrect.textContent = gameState.correctCount;
    }
    if (finalWrong) {
        finalWrong.textContent = gameState.wrongCount;
    }

    // Update heading for game over
    const heading = completeScreen.querySelector('h2');
    if (heading) {
        heading.textContent = '💀 Game Over!';
        heading.style.color = '#f44336';
    }

    // Hide next level button
    if (nextLevelBtn) {
        nextLevelBtn.style.display = 'none';
    }

    // Add game over message
    let message = completeScreen.querySelector('.pass-message');
    if (!message) {
        message = document.createElement('p');
        message.className = 'pass-message';
        message.style.color = '#f44336';
        message.style.fontSize = '1.2em';
        message.style.marginTop = '10px';
        const statsDiv = completeScreen.querySelector('.complete-stats');
        if (statsDiv) {
            completeScreen.querySelector('.complete-content').insertBefore(message, statsDiv);
        }
    }
    message.textContent = `Your score dropped to 0%! Try again and type faster!`;

    // Show complete screen
    gameScreen.classList.add('hidden');
    completeScreen.classList.remove('hidden');
}

// Complete level
function completeLevel() {
    // Calculate final stats
    const total = gameState.correctCount + gameState.wrongCount;
    let finalScorePercent = 100;

    console.log('Complete Level - Correct:', gameState.correctCount, 'Wrong:', gameState.wrongCount, 'Total:', total);

    if (total > 0) {
        const rawScore = gameState.correctCount - gameState.wrongCount;
        finalScorePercent = Math.round((rawScore / total) * 100);
        finalScorePercent = Math.max(0, Math.min(100, finalScorePercent));
    }

    // Ensure we have valid numbers
    if (isNaN(finalScorePercent) || finalScorePercent === null || finalScorePercent === undefined) {
        console.error('Invalid finalScorePercent:', finalScorePercent);
        finalScorePercent = 0;
    }

    console.log('Final Score Percent:', finalScorePercent);

    // Check if passed (need >= 90%)
    const passed = finalScorePercent >= 90;

    // Update complete screen with safe checks
    if (finalScore) {
        finalScore.textContent = finalScorePercent + '%';
    }
    if (finalAccuracy) {
        finalAccuracy.textContent = total > 0 ? Math.round((gameState.correctCount / total) * 100) + '%' : '100%';
    }
    if (finalCorrect) {
        finalCorrect.textContent = gameState.correctCount;
    }
    if (finalWrong) {
        finalWrong.textContent = gameState.wrongCount;
    }

    // Update heading based on pass/fail
    const heading = completeScreen.querySelector('h2');
    if (passed) {
        heading.textContent = '🎉 Level Complete!';
        heading.style.color = '#4CAF50';

        // Remove any old failure message
        const oldMessage = completeScreen.querySelector('.pass-message');
        if (oldMessage) oldMessage.remove();

        // Unlock next level
        const nextLevel = gameState.currentLevel + 1;
        if (nextLevel <= 5 && !gameState.unlockedLevels.includes(nextLevel)) {
            gameState.unlockedLevels.push(nextLevel);
            saveProgress();
        }

        // Show/hide next level button
        if (nextLevel <= 5) {
            nextLevelBtn.style.display = 'inline-block';
        } else {
            nextLevelBtn.style.display = 'none';
        }
    } else {
        heading.textContent = '😔 Not Passed';
        heading.style.color = '#f44336';
        nextLevelBtn.style.display = 'none';

        // Add message
        const message = document.createElement('p');
        message.textContent = `You need at least 90% to pass. You got ${finalScorePercent}%. Try again!`;
        message.style.color = '#f44336';
        message.style.fontSize = '1.2em';
        message.style.marginTop = '10px';

        // Remove old message if exists
        const oldMessage = completeScreen.querySelector('.pass-message');
        if (oldMessage) oldMessage.remove();

        message.className = 'pass-message';
        completeScreen.querySelector('.complete-content').insertBefore(
            message,
            completeScreen.querySelector('.complete-stats')
        );
    }

    // Show complete screen
    gameScreen.classList.add('hidden');
    completeScreen.classList.remove('hidden');
}

// Go to next level
function goToNextLevel() {
    const nextLevel = gameState.currentLevel + 1;
    if (nextLevel <= 5) {
        startLevel(nextLevel);
    }
}

// Return to menu
function returnToMenu() {
    gameScreen.classList.add('hidden');
    completeScreen.classList.add('hidden');
    levelSelection.classList.remove('hidden');
    renderLevelSelection();

    // Clear timeout timer and reset transitioning flag
    clearTimeoutTimer();
    gameState.isTransitioning = false;

    // Stop all music when returning to menu
    stopBackgroundMusic();
    stopGameOverMusic();
}
