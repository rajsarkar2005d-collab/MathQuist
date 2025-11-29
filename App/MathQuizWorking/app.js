// MathQuest - Complete Math Quiz Application - Fully Rebuilt
// Modern Neon Blue Theme with All Bug Fixes and Improvements

// ===== DOM ELEMENTS =====
const screens = {
    settings: document.getElementById('settings-screen'),
    quiz: document.getElementById('quiz-screen'),
    results: document.getElementById('results-screen')
};

// Settings screen elements
const playerNameInput = document.getElementById('player-name');
const modeButtons = document.querySelectorAll('#mode-buttons .option-btn');
const difficultyButtons = document.querySelectorAll('#difficulty-buttons .option-btn');
const timerToggle = document.getElementById('timer-toggle');
const questionCountButtons = document.querySelectorAll('#question-count-buttons .option-btn');
const highScoreDisplay = document.getElementById('high-score');
const resetHighScoreBtn = document.getElementById('reset-highscore');
const startQuizBtn = document.getElementById('start-quiz');

// Quiz screen elements
const quizProgress = document.querySelector('.progress-fill');
const progressText = document.querySelector('.progress-text');
const timerDisplay = document.getElementById('timer-display');
const puzzleTitle = document.getElementById('puzzle-title');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const quizFeedback = document.getElementById('quiz-feedback');
const skipBtn = document.getElementById('skip-btn');
const homeBtn = document.getElementById('home-btn');

// Results screen elements
const resultUsername = document.getElementById('result-username');
const finalScore = document.getElementById('final-score');
const accuracyDisplay = document.getElementById('accuracy');
const timeTakenDisplay = document.getElementById('time-taken');
const totalQuestionsDisplay = document.getElementById('total-questions');
const correctAnswersDisplay = document.getElementById('correct-answers');
const incorrectAnswersDisplay = document.getElementById('incorrect-answers');
const highScoreResult = document.getElementById('high-score-result');
const playAgainBtn = document.getElementById('play-again');
const backToMenuBtn = document.getElementById('back-to-menu');

// Header elements
const userAvatar = document.getElementById('user-avatar');
const username = document.getElementById('username');
const scoreDisplay = document.getElementById('score-display');

// ===== GAME STATE =====
let gameState = {
    playerName: 'Player',
    mode: 'multiple',
    difficulty: 'easy',
    timerEnabled: true,
    questionCount: 10,
    score: 0,
    currentQuestion: 0,
    correctAnswers: 0,
    timeLeft: 30,
    timer: null,
    questions: [],
    currentOptions: [],
    startTime: 0,
    endTime: 0,
    highScores: {
        multiple: { easy: 0, medium: 0, hard: 0 },
        boolean: { easy: 0, medium: 0, hard: 0 },
        puzzle: { easy: 0, medium: 0, hard: 0 }
    }
};

// ===== BRAIN PUZZLE BANK =====
const brainPuzzles = {
    easy: [
        {
            type: 'Number Pattern',
            question: '2, 4, 6, 8, ?',
            answer: '10',
            options: ['10', '12', '9', '11'],
            logic: 'Add 2 to each number'
        },
        {
            type: 'Missing Number',
            question: '5 + ? = 12',
            answer: '7',
            options: ['7', '6', '8', '5'],
            logic: '12 - 5 = 7'
        },
        {
            type: 'Simple Sequence',
            question: '1, 3, 5, 7, ?',
            answer: '9',
            options: ['9', '8', '10', '11'],
            logic: 'Add 2 to each number (odd numbers)'
        },
        {
            type: 'Counting Pattern',
            question: '10, 20, 30, ?',
            answer: '40',
            options: ['40', '35', '45', '50'],
            logic: 'Add 10 to each number'
        },
        {
            type: 'Double Pattern',
            question: '1, 2, 4, 8, ?',
            answer: '16',
            options: ['16', '12', '20', '14'],
            logic: 'Multiply by 2 each time'
        }
    ],
    medium: [
        {
            type: 'Number Pattern',
            question: '3, 6, 12, 24, ?',
            answer: '48',
            options: ['48', '36', '30', '42'],
            logic: 'Multiply by 2 each time'
        },
        {
            type: 'Alternating Pattern',
            question: '1, 4, 2, 8, 3, ?',
            answer: '16',
            options: ['16', '12', '24', '10'],
            logic: 'Pattern: ×4, ÷2, ×4, ÷2, ×4'
        },
        {
            type: 'Grid Logic',
            question: 'If 2 × 3 = 6, then 3 × 4 = ?',
            answer: '12',
            options: ['12', '10', '14', '8'],
            logic: 'Basic multiplication'
        },
        {
            type: 'Complex Sequence',
            question: '2, 5, 10, 17, ?',
            answer: '26',
            options: ['26', '22', '30', '24'],
            logic: 'Add 3, 5, 7, 9 (odd numbers)'
        },
        {
            type: 'Square Pattern',
            question: '1, 4, 9, 16, ?',
            answer: '25',
            options: ['25', '20', '36', '18'],
            logic: 'Square numbers (1², 2², 3², 4², 5²)'
        }
    ],
    hard: [
        {
            type: 'Fibonacci',
            question: '1, 1, 2, 3, 5, 8, ?',
            answer: '13',
            options: ['13', '12', '15', '21'],
            logic: 'Fibonacci sequence: sum of previous two numbers'
        },
        {
            type: 'Complex Pattern',
            question: '2, 6, 12, 20, 30, ?',
            answer: '42',
            options: ['42', '36', '48', '40'],
            logic: 'Pattern: +4, +6, +8, +10, +12'
        },
        {
            type: 'Triangular Numbers',
            question: '1, 3, 6, 10, 15, ?',
            answer: '21',
            options: ['21', '18', '24', '20'],
            logic: 'Triangular numbers: 1, 1+2, 1+2+3, 1+2+3+4, etc.'
        },
        {
            type: 'Power Pattern',
            question: '3, 9, 27, 81, ?',
            answer: '243',
            options: ['243', '162', '324', '108'],
            logic: 'Multiply by 3 each time (powers of 3)'
        },
        {
            type: 'Mixed Pattern',
            question: '1, 8, 27, 64, ?',
            answer: '125',
            options: ['125', '100', '216', '144'],
            logic: 'Cube numbers: 1³, 2³, 3³, 4³, 5³'
        }
    ]
};

// ===== INITIALIZATION =====
function init() {
    loadGameState();
    setupEventListeners();
    updateUI();
    showScreen('settings');
}

// Load saved game state from localStorage
function loadGameState() {
    const savedState = localStorage.getItem('mathGameState');
    if (savedState) {
        try {
            const state = JSON.parse(savedState);
            gameState.playerName = state.playerName || 'Player';
            gameState.mode = state.mode || 'multiple';
            gameState.difficulty = state.difficulty || 'easy';
            gameState.timerEnabled = state.timerEnabled ?? true;
            gameState.questionCount = state.questionCount || 10;
            
            // Update UI to reflect loaded state
            playerNameInput.value = gameState.playerName;
            timerToggle.checked = gameState.timerEnabled;
            
            // Set active states for buttons
            setActiveButton(modeButtons, `[data-mode="${gameState.mode}"]`);
            setActiveButton(difficultyButtons, `[data-difficulty="${gameState.difficulty}"]`);
            setActiveButton(questionCountButtons, `[data-count="${gameState.questionCount}"]`);
            
        } catch (e) {
            console.error('Error loading game state:', e);
        }
    }
    
    // Load high scores
    const savedHighScores = localStorage.getItem('mathGameHighScores');
    if (savedHighScores) {
        try {
            gameState.highScores = JSON.parse(savedHighScores);
        } catch (e) {
            console.error('Error loading high scores:', e);
        }
    }
    
    updateHighScoreDisplay();
}

// Save game state to localStorage
function saveGameState() {
    const state = {
        playerName: gameState.playerName,
        mode: gameState.mode,
        difficulty: gameState.difficulty,
        timerEnabled: gameState.timerEnabled,
        questionCount: gameState.questionCount
    };
    localStorage.setItem('mathGameState', JSON.stringify(state));
}

// Save high scores to localStorage
function saveHighScores() {
    localStorage.setItem('mathGameHighScores', JSON.stringify(gameState.highScores));
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Mode selection
    modeButtons.forEach(button => {
        button.addEventListener('click', () => {
            gameState.mode = button.dataset.mode;
            setActiveButton(modeButtons, button);
            saveGameState();
            updateHighScoreDisplay();
        });
    });
    
    // Difficulty selection
    difficultyButtons.forEach(button => {
        button.addEventListener('click', () => {
            gameState.difficulty = button.dataset.difficulty;
            setActiveButton(difficultyButtons, button);
            saveGameState();
            updateHighScoreDisplay();
        });
    });
    
    // Question count selection
    questionCountButtons.forEach(button => {
        button.addEventListener('click', () => {
            gameState.questionCount = parseInt(button.dataset.count);
            setActiveButton(questionCountButtons, button);
            saveGameState();
        });
    });
    
    // Timer toggle
    timerToggle.addEventListener('change', (e) => {
        gameState.timerEnabled = e.target.checked;
        saveGameState();
    });
    
    // Player name input
    playerNameInput.addEventListener('input', (e) => {
        gameState.playerName = e.target.value.trim() || 'Player';
        userAvatar.textContent = gameState.playerName.charAt(0).toUpperCase();
        username.textContent = gameState.playerName;
        saveGameState();
    });
    
    // Start quiz
    startQuizBtn.addEventListener('click', startQuiz);
    
    // Skip button
    skipBtn.addEventListener('click', skipQuestion);
    
    // Home button
    homeBtn.addEventListener('click', () => {
        if (gameState.timer) {
            clearInterval(gameState.timer);
            gameState.timer = null;
        }
        showScreen('settings');
    });
    
    // Play again
    playAgainBtn.addEventListener('click', startQuiz);
    
    // Back to menu
    backToMenuBtn.addEventListener('click', () => {
        showScreen('settings');
    });
    
    // Reset high score
    resetHighScoreBtn.addEventListener('click', resetHighScore);
    
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyPress);
}

// Handle keyboard navigation
function handleKeyPress(e) {
    if (screens.quiz.classList.contains('active')) {
        // Number keys 1-4 for answer selection
        if (e.key >= '1' && e.key <= '4') {
            const optionIndex = parseInt(e.key) - 1;
            const options = document.querySelectorAll('.option');
            if (options[optionIndex]) {
                selectAnswer(options[optionIndex], optionIndex);
            }
        }
        // Enter key for next question (when visible)
        else if (e.key === 'Enter' && quizFeedback.classList.contains('show')) {
            nextQuestion();
        }
        // Escape key to go home
        else if (e.key === 'Escape') {
            homeBtn.click();
        }
    }
}

// ===== UI FUNCTIONS =====
function showScreen(screenName) {
    // Hide all screens
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show the requested screen
    screens[screenName].classList.add('active');
}

function setActiveButton(buttons, selector) {
    const button = typeof selector === 'string' ? document.querySelector(selector) : selector;
    buttons.forEach(btn => btn.classList.remove('active'));
    if (button) button.classList.add('active');
}

function updateUI() {
    // Update player info
    userAvatar.textContent = gameState.playerName.charAt(0).toUpperCase();
    username.textContent = gameState.playerName;
    
    // Update score display
    scoreDisplay.textContent = gameState.score;
    
    // Set active states
    setActiveButton(modeButtons, `[data-mode="${gameState.mode}"]`);
    setActiveButton(difficultyButtons, `[data-difficulty="${gameState.difficulty}"]`);
    setActiveButton(questionCountButtons, `[data-count="${gameState.questionCount}"]`);
    
    // Set toggle
    timerToggle.checked = gameState.timerEnabled;
}

function updateHighScoreDisplay() {
    const highScore = gameState.highScores[gameState.mode][gameState.difficulty];
    highScoreDisplay.textContent = highScore;
}

function resetHighScore() {
    if (confirm('Are you sure you want to reset the high score for this mode and difficulty?')) {
        gameState.highScores[gameState.mode][gameState.difficulty] = 0;
        saveHighScores();
        updateHighScoreDisplay();
    }
}

// ===== QUIZ FUNCTIONS =====
function startQuiz() {
    // Reset game state
    gameState.score = 0;
    gameState.currentQuestion = 0;
    gameState.correctAnswers = 0;
    gameState.questions = [];
    gameState.currentOptions = [];
    
    // Update player name
    gameState.playerName = playerNameInput.value.trim() || 'Player';
    userAvatar.textContent = gameState.playerName.charAt(0).toUpperCase();
    username.textContent = gameState.playerName;
    
    // Generate questions
    generateQuestions();
    
    // Update UI
    scoreDisplay.textContent = '0';
    progressText.textContent = `1/${gameState.questionCount}`;
    
    // Show quiz screen
    showScreen('quiz');
    
    // Start with first question
    showQuestion(0);
    
    // Record start time
    gameState.startTime = Date.now();
}

function generateQuestions() {
    for (let i = 0; i < gameState.questionCount; i++) {
        let question;
        
        switch (gameState.mode) {
            case 'multiple':
                question = generateMultipleChoiceQuestion();
                break;
            case 'boolean':
                question = generateTrueFalseQuestion();
                break;
            case 'puzzle':
                question = generateBrainPuzzleQuestion();
                break;
            default:
                question = generateMultipleChoiceQuestion();
        }
        
        question.id = i + 1;
        gameState.questions.push(question);
    }
}

function showQuestion(index) {
    if (index >= gameState.questions.length) {
        endQuiz();
        return;
    }
    
    const question = gameState.questions[index];
    gameState.currentQuestion = index;
    
    // Update progress
    progressText.textContent = `${index + 1}/${gameState.questionCount}`;
    quizProgress.style.width = `${((index) / gameState.questionCount) * 100}%`;
    
    // Update puzzle title based on mode
    if (gameState.mode === 'puzzle') {
        puzzleTitle.textContent = question.type || 'Brain Puzzle';
    } else if (gameState.mode === 'boolean') {
        puzzleTitle.textContent = 'True or False?';
    } else {
        puzzleTitle.textContent = 'Math Problem';
    }
    
    // Fade out question text
    questionText.style.opacity = '0';
    
    // Small delay before showing new question
    setTimeout(() => {
        // Update question text
        questionText.textContent = question.text;
        
        // Fade in new question
        setTimeout(() => {
            questionText.style.opacity = '1';
        }, 50);
    }, 150);
    
    // Clear and populate options
    optionsContainer.innerHTML = '';
    optionsContainer.style.opacity = '0';
    
    setTimeout(() => {
        question.options.forEach((option, i) => {
            const button = document.createElement('button');
            button.className = 'option';
            button.textContent = option;
            button.dataset.index = i;
            button.addEventListener('click', () => selectAnswer(button, i));
            optionsContainer.appendChild(button);
        });
        
        // Fade in options
        optionsContainer.style.opacity = '1';
    }, 150);
    
    // Reset timer if enabled
    if (gameState.timerEnabled) {
        resetTimer();
    } else {
        timerDisplay.style.display = 'none';
    }
    
    // Clear feedback
    quizFeedback.classList.remove('show');
    quizFeedback.textContent = '';
}

function selectAnswer(button, index) {
    // Prevent multiple selections
    if (button.classList.contains('selected')) return;
    
    const question = gameState.questions[gameState.currentQuestion];
    const isCorrect = index === question.correctIndex;
    
    // Mark as selected
    button.classList.add('selected');
    
    // Disable all options
    document.querySelectorAll('.option').forEach(opt => {
        opt.style.pointerEvents = 'none';
    });
    
    // Update score
    if (isCorrect) {
        gameState.score += 10;
        gameState.correctAnswers++;
        showFeedback('Correct! +10', 'correct');
    } else {
        gameState.score = Math.max(0, gameState.score - 5);
        showFeedback('Wrong! -5', 'wrong');
        
        // Highlight correct answer
        const correctButton = document.querySelector(`.option[data-index="${question.correctIndex}"]`);
        if (correctButton) correctButton.classList.add('correct');
    }
    
    // Update score display
    scoreDisplay.textContent = gameState.score;
    
    // Add visual feedback to selected button
    button.classList.add(isCorrect ? 'correct' : 'wrong');
    
    // Stop timer
    if (gameState.timer) {
        clearInterval(gameState.timer);
        gameState.timer = null;
    }
    
    // Auto-advance after short delay (350ms for faster transitions)
    setTimeout(nextQuestion, 350);
}

function skipQuestion() {
    // Penalty for skipping
    gameState.score = Math.max(0, gameState.score - 5);
    scoreDisplay.textContent = gameState.score;
    
    // Stop timer
    if (gameState.timer) {
        clearInterval(gameState.timer);
        gameState.timer = null;
    }
    
    // Show feedback
    showFeedback('Skipped! -5', 'wrong');
    
    // Move to next question
    setTimeout(nextQuestion, 350);
}

function nextQuestion() {
    if (gameState.currentQuestion < gameState.questions.length - 1) {
        showQuestion(gameState.currentQuestion + 1);
    } else {
        endQuiz();
    }
}

function showFeedback(message, type) {
    quizFeedback.textContent = message;
    quizFeedback.className = 'quiz-feedback';
    quizFeedback.classList.add(type, 'show');
}

function resetTimer() {
    // Clear existing timer
    if (gameState.timer) {
        clearInterval(gameState.timer);
    }
    
    // Set initial time based on difficulty
    switch (gameState.difficulty) {
        case 'easy':
            gameState.timeLeft = 45;
            break;
        case 'hard':
            gameState.timeLeft = 20;
            break;
        case 'medium':
        default:
            gameState.timeLeft = 30;
    }
    
    // Show timer
    timerDisplay.style.display = 'flex';
    timerDisplay.querySelector('span').textContent = gameState.timeLeft;
    
    // Start countdown
    gameState.timer = setInterval(() => {
        gameState.timeLeft--;
        timerDisplay.querySelector('span').textContent = gameState.timeLeft;
        
        // Flash red when time is running out
        if (gameState.timeLeft <= 5) {
            timerDisplay.style.animation = 'pulse 0.3s infinite alternate';
            if (gameState.timeLeft <= 3) {
                timerDisplay.style.color = '#FF6B6B';
            }
        }
        
        // Time's up
        if (gameState.timeLeft <= 0) {
            clearInterval(gameState.timer);
            gameState.timer = null;
            timeUp();
        }
    }, 500); // Update timer twice per second for more responsive feel
}

function timeUp() {
    // Mark as incorrect
    gameState.score = Math.max(0, gameState.score - 5);
    scoreDisplay.textContent = gameState.score;
    
    // Disable all options
    document.querySelectorAll('.option').forEach(opt => {
        opt.style.pointerEvents = 'none';
    });
    
    // Highlight correct answer
    const question = gameState.questions[gameState.currentQuestion];
    const correctButton = document.querySelector(`.option[data-index="${question.correctIndex}"]`);
    if (correctButton) correctButton.classList.add('correct');
    
    // Show feedback
    showFeedback('Time\'s up! -5', 'wrong');
    
    // Auto-advance after short delay
    setTimeout(nextQuestion, 350);
}

function endQuiz() {
    // Record end time
    gameState.endTime = Date.now();
    const timeTaken = Math.floor((gameState.endTime - gameState.startTime) / 1000);
    
    // Calculate accuracy
    const accuracy = gameState.questions.length > 0 
        ? Math.round((gameState.correctAnswers / gameState.questions.length) * 100) 
        : 0;
    
    // Update high score
    const currentHighScore = gameState.highScores[gameState.mode][gameState.difficulty];
    if (gameState.score > currentHighScore) {
        gameState.highScores[gameState.mode][gameState.difficulty] = gameState.score;
        saveHighScores();
    }
    
    // Update results screen
    resultUsername.textContent = gameState.playerName;
    finalScore.textContent = gameState.score;
    accuracyDisplay.textContent = `${accuracy}%`;
    timeTakenDisplay.textContent = `${timeTaken}s`;
    totalQuestionsDisplay.textContent = gameState.questions.length;
    correctAnswersDisplay.textContent = gameState.correctAnswers;
    incorrectAnswersDisplay.textContent = gameState.questions.length - gameState.correctAnswers;
    highScoreResult.textContent = gameState.highScores[gameState.mode][gameState.difficulty];
    
    // Show results screen
    showScreen('results');
}

// ===== QUESTION GENERATORS =====
function generateMultipleChoiceQuestion() {
    let num1, num2, answer, options = [];
    let operator = ['+', '-', '*', '/'][Math.floor(Math.random() * 4)];
    
    // Adjust number ranges based on difficulty
    let maxNum = 10;
    let minNum = 1;
    
    switch (gameState.difficulty) {
        case 'easy':
            maxNum = 10;
            operator = ['+', '-'][Math.floor(Math.random() * 2)];
            break;
        case 'hard':
            maxNum = 20;
            minNum = -10;
            break;
        case 'medium':
        default:
            maxNum = 15;
            minNum = -5;
    }
    
    // Generate numbers and calculate answer
    num1 = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
    num2 = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
    
    // Ensure division problems have integer results
    if (operator === '/') {
        if (num2 === 0) num2 = 1;
        const product = num1 * num2;
        num1 = product;
        answer = num2;
    } else if (operator === '*') {
        answer = num1 * num2;
    } else if (operator === '+') {
        answer = num1 + num2;
    } else if (operator === '-') {
        // Ensure positive result for easier difficulty
        if (gameState.difficulty === 'easy' && num1 < num2) {
            [num1, num2] = [num2, num1];
        }
        answer = num1 - num2;
    }
    
    // Generate wrong answers
    while (options.length < 3) {
        let wrongAnswer;
        const variation = Math.floor(Math.random() * 3);
        
        if (variation === 0) {
            wrongAnswer = answer + (Math.floor(Math.random() * 5) + 1);
        } else if (variation === 1) {
            wrongAnswer = answer - (Math.floor(Math.random() * 5) + 1);
        } else {
            const range = Math.max(5, Math.abs(answer) * 2);
            wrongAnswer = Math.floor(Math.random() * (range * 2 + 1)) - range;
        }
        
        if (wrongAnswer !== answer && !options.includes(wrongAnswer)) {
            options.push(wrongAnswer);
        }
    }
    
    // Add correct answer and shuffle
    options.push(answer);
    options = shuffleArray(options);
    
    return {
        text: `What is ${num1} ${operator} ${num2}?`,
        options: options,
        correctIndex: options.indexOf(answer),
        answer: answer
    };
}

function generateTrueFalseQuestion() {
    const isTrue = Math.random() > 0.5;
    let num1, num2, operator, answer, text;
    
    // Adjust number ranges based on difficulty
    let maxNum = 10;
    
    switch (gameState.difficulty) {
        case 'easy':
            maxNum = 10;
            operator = ['+', '-'][Math.floor(Math.random() * 2)];
            break;
        case 'hard':
            maxNum = 20;
            operator = ['+', '-', '*', '/'][Math.floor(Math.random() * 4)];
            break;
        case 'medium':
        default:
            maxNum = 15;
            operator = ['+', '-', '*'][Math.floor(Math.random() * 3)];
    }
    
    // Generate numbers and calculate answer
    num1 = Math.floor(Math.random() * maxNum) + 1;
    num2 = Math.floor(Math.random() * maxNum) + 1;
    
    if (operator === '/') {
        const product = num1 * num2;
        num1 = product;
        answer = num2;
    } else if (operator === '*') {
        answer = num1 * num2;
    } else if (operator === '+') {
        answer = num1 + num2;
    } else if (operator === '-') {
        answer = num1 - num2;
    }
    
    // For false statements, modify the answer
    let wrongAnswer = answer;
    if (!isTrue) {
        wrongAnswer += (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
    }
    
    text = `Is this equation correct? ${num1} ${operator} ${num2} = ${isTrue ? answer : wrongAnswer}`;
    
    return {
        text: text,
        options: ['True', 'False'],
        correctIndex: isTrue ? 0 : 1,
        answer: isTrue ? 'True' : 'False'
    };
}

function generateBrainPuzzleQuestion() {
    const puzzles = brainPuzzles[gameState.difficulty];
    const puzzle = puzzles[Math.floor(Math.random() * puzzles.length)];
    
    return {
        text: puzzle.question,
        type: puzzle.type,
        options: shuffleArray([...puzzle.options]),
        correctIndex: puzzle.options.indexOf(puzzle.answer),
        answer: puzzle.answer,
        logic: puzzle.logic
    };
}

// ===== UTILITY FUNCTIONS =====
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// ===== INIT APP =====
document.addEventListener('DOMContentLoaded', init);
