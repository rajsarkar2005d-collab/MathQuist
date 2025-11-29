// MathQuest - Complete Math Quiz Application - Fully Fixed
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
const playAgainBtn = document.getElementById('play-again');
const backToMenuBtn = document.getElementById('back-to-menu');
const highScoreResult = document.getElementById('high-score-result');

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
    },
    lastPuzzleType: null // Track last puzzle type to avoid repetition
};

// ===== BRAIN PUZZLE BANK =====
const brainPuzzles = {
    easy: [
        {
            type: 'Number Sequence',
            question: '2, 4, 8, 16, ?',
            answer: '32',
            options: ['32', '24', '28', '20'],
            logic: 'Each number doubles the previous'
        },
        {
            type: 'Analogy',
            question: 'Cat is to Kitten as Dog is to ?',
            answer: 'Puppy',
            options: ['Puppy', 'Calf', 'Cub', 'Kid'],
            logic: 'Baby animal relationship'
        },
        {
            type: 'Odd One Out',
            question: 'Which is the odd one out: Apple, Carrot, Banana, Orange?',
            answer: 'Carrot',
            options: ['Carrot', 'Apple', 'Banana', 'Orange'],
            logic: 'Carrot is a vegetable, others are fruits'
        },
        {
            type: 'Pattern Recognition',
            question: '●○●○●○?',
            answer: '●',
            options: ['●', '○', '△', '□'],
            logic: 'Alternating circle pattern'
        },
        {
            type: 'Simple Logic',
            question: 'If all roses are flowers and some flowers fade quickly, then:',
            answer: 'Some roses fade quickly',
            options: ['Some roses fade quickly', 'All roses fade quickly', 'No roses fade quickly', 'All flowers are roses'],
            logic: 'Logical deduction from premises'
        },
        {
            type: 'Number Pattern',
            question: '1, 4, 9, 16, ?',
            answer: '25',
            options: ['25', '20', '36', '18'],
            logic: 'Perfect squares (1², 2², 3², 4², 5²)'
        },
        {
            type: 'Word Pattern',
            question: 'CAT, DOG, PIG, ?',
            answer: 'COW',
            options: ['COW', 'BIRD', 'FISH', 'LION'],
            logic: 'Three-letter animal names'
        },
        {
            type: 'Simple Riddle',
            question: 'What has keys but no locks?',
            answer: 'Piano',
            options: ['Piano', 'Keyboard', 'Map', 'Book'],
            logic: 'Piano has keys but no locks'
        }
    ],
    medium: [
        {
            type: 'Complex Sequence',
            question: '3, 8, 15, 24, 35, ?',
            answer: '48',
            options: ['48', '42', '50', '56'],
            logic: 'Pattern: +5, +7, +9, +11, +13'
        },
        {
            type: 'Matrix Logic',
            question: 'If 2+3=10, 3+4=21, 4+5=36, then 5+6=?',
            answer: '55',
            options: ['55', '45', '65', '50'],
            logic: 'Formula: a+b = a×b + a + b'
        },
        {
            type: 'Symbol Logic',
            question: '▲ = 3, ■ = 5, ● = 2, then ▲■● = ?',
            answer: '352',
            options: ['352', '325', '235', '532'],
            logic: 'Concatenate symbol values'
        },
        {
            type: 'Grid Pattern',
            question: '2×2 grid: [1,2;3,4] rotated 90° clockwise becomes:',
            answer: '[3,1;4,2]',
            options: ['[3,1;4,2]', '[4,3;2,1]', '[2,4;1,3]', '[1,3;2,4]'],
            logic: 'Matrix rotation logic'
        },
        {
            type: 'Number Analogy',
            question: '8:64 as 9:?',
            answer: '81',
            options: ['81', '72', '90', '99'],
            logic: 'Square relationship (8²=64, 9²=81)'
        },
        {
            type: 'Reasoning Problem',
            question: 'All A are B, some B are C, no C are D. Which must be true?',
            answer: 'Some A might be D',
            options: ['Some A might be D', 'All A are D', 'No A are D', 'Some A are C'],
            logic: 'Logical possibility analysis'
        },
        {
            type: 'Pattern Completion',
            question: 'Series: AB, CD, EF, ?',
            answer: 'GH',
            options: ['GH', 'IJ', 'KL', 'MN'],
            logic: 'Sequential alphabet pairs'
        },
        {
            type: 'Mathematical Riddle',
            question: 'I am an odd number. Take away one letter and I become even. What number am I?',
            answer: 'Seven',
            options: ['Seven', 'Nine', 'Three', 'Five'],
            logic: 'Seven minus "S" = "even"'
        }
    ],
    hard: [
        {
            type: 'Fibonacci Variant',
            question: '2, 3, 5, 8, 13, 21, ?',
            answer: '34',
            options: ['34', '31', '38', '29'],
            logic: 'Fibonacci sequence starting with 2,3'
        },
        {
            type: 'Complex Analogy',
            question: 'Book:Chapter as Symphony:?',
            answer: 'Movement',
            options: ['Movement', 'Note', 'Composer', 'Rhythm'],
            logic: 'Structural relationship (book has chapters, symphony has movements)'
        },
        {
            type: 'Advanced Logic',
            question: 'If ∀x (P(x) → Q(x)) and ∃x P(x), then:',
            answer: '∃x Q(x)',
            options: ['∃x Q(x)', '∀x Q(x)', '¬∃x Q(x)', '∃x ¬Q(x)'],
            logic: 'Universal instantiation and existential generalization'
        },
        {
            type: '3D Pattern',
            question: 'Dice: 1 opposite 6, 2 opposite 5, 3 opposite 4. If 1+2+3=6, then 4+5+6=?',
            answer: '15',
            options: ['15', '12', '18', '21'],
            logic: 'Sum of opposite faces (4+5+6 = 15)'
        },
        {
            type: 'Cryptarithm',
            question: 'SEND + MORE = MONEY. If S=9, what is O?',
            answer: '0',
            options: ['0', '1', '2', '3'],
            logic: 'Classic cryptarithm solution'
        },
        {
            type: 'Recursive Pattern',
            question: 'f(n) = f(n-1) + f(n-2), f(1)=1, f(2)=1, f(6)=?',
            answer: '8',
            options: ['8', '5', '13', '21'],
            logic: 'Fibonacci recurrence relation'
        },
        {
            type: 'Logical Deduction',
            question: 'Four prisoners: A says "B is guilty", B says "C is innocent", C says "D is guilty", D says "A is innocent". Exactly one is lying. Who is guilty?',
            answer: 'B',
            options: ['B', 'A', 'C', 'D'],
            logic: 'Complex logical deduction'
        },
        {
            type: 'Abstract Reasoning',
            question: 'Pattern: ▲△▲, △▲△, ▲△▲, ?',
            answer: '△▲△',
            options: ['△▲△', '▲△▲', '▲▲△', '△△▲'],
            logic: 'Alternating triangle pattern with rotation'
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
    gameState.lastPuzzleType = null; // Reset puzzle type tracking
    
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
    
    // Filter out puzzles of the same type as the last one (if possible)
    let availablePuzzles = puzzles;
    if (gameState.lastPuzzleType && puzzles.length > 1) {
        availablePuzzles = puzzles.filter(puzzle => puzzle.type !== gameState.lastPuzzleType);
        
        // If filtering leaves no puzzles, use all puzzles (edge case)
        if (availablePuzzles.length === 0) {
            availablePuzzles = puzzles;
        }
    }
    
    const puzzle = availablePuzzles[Math.floor(Math.random() * availablePuzzles.length)];
    
    // Update last puzzle type
    gameState.lastPuzzleType = puzzle.type;
    
    // Create a copy of options and shuffle them
    const shuffledOptions = shuffleArray([...puzzle.options]);
    
    // Find the new index of the correct answer after shuffling
    const correctIndex = shuffledOptions.indexOf(puzzle.answer);
    
    return {
        text: puzzle.question,
        type: puzzle.type,
        options: shuffledOptions,
        correctIndex: correctIndex,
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
