// Game State
const gameState = {
    currentScreen: 'start',
    score: 0,
    currentQuestion: 0,
    totalQuestions: 10,
    correctAnswers: 0,
    incorrectAnswers: 0,
    timeLeft: 30,
    timer: null,
    selectedDifficulty: 'easy',
    selectedMode: 'multiple',
    questions: [],
    gameStartTime: null,
    gameEndTime: null
};

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    game: document.getElementById('game-screen'),
    result: document.getElementById('result-screen')
};

const startButton = document.getElementById('start-button');
const playAgainButton = document.getElementById('play-again-button');
const menuButton = document.getElementById('menu-button');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const scoreElement = document.getElementById('score');
const currentQuestionElement = document.getElementById('current-question');
const totalQuestionsElement = document.getElementById('total-questions');
const timerDisplay = document.getElementById('timer-display');
const feedbackElement = document.getElementById('feedback');

// Result screen elements
const finalScoreElement = document.getElementById('final-score');
const accuracyElement = document.getElementById('accuracy');
const timeTakenElement = document.getElementById('time-taken');
const totalQuestionsResultElement = document.getElementById('total-questions-result');
const correctAnswersElement = document.getElementById('correct-answers');
const incorrectAnswersElement = document.getElementById('incorrect-answers');
const playerNameElement = document.getElementById('player-name');

// Difficulty and mode buttons
const difficultyButtons = document.querySelectorAll('[data-difficulty]');
const modeButtons = document.querySelectorAll('[data-mode]');

// Event Listeners
document.addEventListener('DOMContentLoaded', initApp);
startButton.addEventListener('click', startGame);
playAgainButton.addEventListener('click', startGame);
menuButton.addEventListener('click', goToMenu);

// Difficulty and mode selection
difficultyButtons.forEach(button => {
    button.addEventListener('click', () => {
        const difficulty = button.dataset.difficulty;
        setDifficulty(difficulty);
    });});

modeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const mode = button.dataset.mode;
        setMode(mode);
    });
});

// Initialize the app
function initApp() {
    // Set default values
    totalQuestionsElement.textContent = gameState.totalQuestions;
    updateScore(0);
    
    // Load saved settings if any
    loadSettings();
    
    // Show start screen
    showScreen('start');
}

// Game functions
function startGame() {
    // Reset game state
    resetGameState();
    
    // Generate questions
    gameState.questions = generateQuestions(
        gameState.totalQuestions, 
        gameState.selectedDifficulty, 
        gameState.selectedMode
    );
    
    // Update UI
    updateQuestionCounter();
    showQuestion();
    
    // Start timer
    startTimer();
    
    // Show game screen
    showScreen('game');
    
    // Record game start time
    gameState.gameStartTime = new Date();
}

function resetGameState() {
    gameState.score = 0;
    gameState.currentQuestion = 0;
    gameState.correctAnswers = 0;
    gameState.incorrectAnswers = 0;
    gameState.timeLeft = 30;
    gameState.questions = [];
    
    // Update UI
    updateScore(0);
    updateQuestionCounter();
    timerDisplay.textContent = gameState.timeLeft;
    
    // Clear any existing timer
    if (gameState.timer) {
        clearInterval(gameState.timer);
        gameState.timer = null;
    }
}

function showQuestion() {
    const question = gameState.questions[gameState.currentQuestion];
    questionText.textContent = question.question;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Create and append option buttons
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-button';
        button.textContent = option.text;
        button.dataset.index = index;
        
        button.addEventListener('click', () => {
            checkAnswer(option.isCorrect);
        });
        
        optionsContainer.appendChild(button);
    });
    
    // Update question counter
    currentQuestionElement.textContent = gameState.currentQuestion + 1;
}

function checkAnswer(isCorrect) {
    // Disable all option buttons
    const buttons = document.querySelectorAll('.option-button');
    buttons.forEach(button => {
        button.style.pointerEvents = 'none';
        
        // Highlight correct/wrong answers
        if (button.dataset.index == gameState.questions[gameState.currentQuestion].correctIndex) {
            button.classList.add('correct');
        } else if (button.classList.contains('option-button') && !isCorrect) {
            button.classList.add('wrong');
        }
    });
    
    // Update score and show feedback
    if (isCorrect) {
        gameState.score += 10;
        gameState.correctAnswers++;
        showFeedback('Correct!', 'success');
    } else {
        gameState.incorrectAnswers++;
        showFeedback('Incorrect!', 'error');
    }
    
    updateScore(gameState.score);
    
    // Move to next question or end game
    setTimeout(() => {
        gameState.currentQuestion++;
        
        if (gameState.currentQuestion < gameState.questions.length) {
            showQuestion();
            resetTimer();
        } else {
            endGame();
        }
    }, 1000);
}

function showFeedback(message, type) {
    feedbackElement.textContent = message;
    feedbackElement.className = 'feedback';
    feedbackElement.classList.add(type, 'show');
    
    setTimeout(() => {
        feedbackElement.classList.remove('show');
    }, 1000);
}

function updateScore(points) {
    gameState.score = points;
    scoreElement.textContent = points;
}

function updateQuestionCounter() {
    currentQuestionElement.textContent = gameState.currentQuestion + 1;
}

function startTimer() {
    // Clear any existing timer
    if (gameState.timer) {
        clearInterval(gameState.timer);
    }
    
    // Update timer display
    gameState.timeLeft = 30;
    timerDisplay.textContent = gameState.timeLeft;
    
    // Start new timer
    gameState.timer = setInterval(() => {
        gameState.timeLeft--;
        timerDisplay.textContent = gameState.timeLeft;
        
        // Change color when time is running low
        if (gameState.timeLeft <= 10) {
            timerDisplay.parentElement.style.color = '#EF4444';
            timerDisplay.parentElement.style.animation = 'pulse 1s infinite';
        }
        
        // Time's up!
        if (gameState.timeLeft <= 0) {
            clearInterval(gameState.timer);
            
            // Mark as incorrect and move to next question
            gameState.incorrectAnswers++;
            showFeedback('Time\'s up!', 'error');
            
            setTimeout(() => {
                gameState.currentQuestion++;
                
                if (gameState.currentQuestion < gameState.questions.length) {
                    showQuestion();
                    resetTimer();
                } else {
                    endGame();
                }
            }, 1000);
        }
    }, 1000);
}

function resetTimer() {
    // Clear existing timer
    if (gameState.timer) {
        clearInterval(gameState.timer);
    }
    
    // Reset timer display
    timerDisplay.parentElement.style.color = '';
    timerDisplay.parentElement.style.animation = '';
    
    // Start new timer
    startTimer();
}

function endGame() {
    // Record game end time
    gameState.gameEndTime = new Date();
    
    // Calculate time taken
    const timeTaken = Math.floor((gameState.gameEndTime - gameState.gameStartTime) / 1000);
    
    // Calculate accuracy
    const accuracy = Math.round((gameState.correctAnswers / gameState.totalQuestions) * 100);
    
    // Update result screen
    finalScoreElement.textContent = gameState.score;
    accuracyElement.textContent = `${accuracy}%`;
    timeTakenElement.textContent = `${timeTaken}s`;
    totalQuestionsResultElement.textContent = gameState.totalQuestions;
    correctAnswersElement.textContent = gameState.correctAnswers;
    incorrectAnswersElement.textContent = gameState.incorrectAnswers;
    
    // Save high score if applicable
    saveHighScore(gameState.score);
    
    // Show result screen
    showScreen('result');
}

function showScreen(screenName) {
    // Hide all screens
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show the requested screen
    screens[screenName].classList.add('active');
    gameState.currentScreen = screenName;
}

function goToMenu() {
    showScreen('start');
}

function setDifficulty(difficulty) {
    gameState.selectedDifficulty = difficulty;
    
    // Update UI
    difficultyButtons.forEach(button => {
        if (button.dataset.difficulty === difficulty) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
    
    // Save settings
    saveSettings();
}

function setMode(mode) {
    gameState.selectedMode = mode;
    
    // Update UI
    modeButtons.forEach(button => {
        if (button.dataset.mode === mode) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
    
    // Save settings
    saveSettings();
}

// Question generation
function generateQuestions(count, difficulty, mode) {
    const questions = [];
    
    // Determine range based on difficulty
    let min, max;
    switch (difficulty) {
        case 'easy':
            min = 1;
            max = 10;
            break;
        case 'medium':
            min = 5;
            max = 20;
            break;
        case 'hard':
            min = 10;
            max = 50;
            break;
        default:
            min = 1;
            max = 10;
    }
    
    // Generate questions
    for (let i = 0; i < count; i++) {
        let question, answer, options = [];
        
        // Generate two random numbers
        const num1 = getRandomInt(min, max);
        const num2 = getRandomInt(min, max);
        
        // Generate question based on mode
        if (mode === 'multiple') {
            // Multiple choice mode
            const operation = getRandomOperation();
            
            switch (operation) {
                case '+':
                    question = `${num1} + ${num2} = ?`;
                    answer = num1 + num2;
                    break;
                case '-':
                    // Ensure positive result for subtraction
                    const larger = Math.max(num1, num2);
                    const smaller = Math.min(num1, num2);
                    question = `${larger} - ${smaller} = ?`;
                    answer = larger - smaller;
                    break;
                case '×':
                    question = `${num1} × ${num2} = ?`;
                    answer = num1 * num2;
                    break;
                case '÷':
                    // Ensure whole number division
                    const product = num1 * num2;
                    question = `${product} ÷ ${num1} = ?`;
                    answer = num2;
                    break;
            }
            
            // Generate options
            options = generateOptions(answer, 4, min, max, operation);
        } else {
            // True/False mode
            const operation = getRandomOperation();
            let correctAnswer;
            
            // 50% chance to generate a true or false statement
            if (Math.random() > 0.5) {
                // True statement
                switch (operation) {
                    case '+':
                        answer = num1 + num2;
                        break;
                    case '-':
                        answer = Math.max(num1, num2) - Math.min(num1, num2);
                        break;
                    case '×':
                        answer = num1 * num2;
                        break;
                    case '÷':
                        answer = Math.max(num1, num2) / Math.min(num1, num2);
                        break;
                }
                question = `${num1} ${operation} ${num2} = ${answer}`;
                correctAnswer = true;
            } else {
                // False statement (add/subtract a small random number)
                let incorrectAnswer;
                const offset = getRandomInt(1, 5);
                
                switch (operation) {
                    case '+':
                        incorrectAnswer = num1 + num2 + (Math.random() > 0.5 ? offset : -offset);
                        break;
                    case '-':
                        incorrectAnswer = (Math.max(num1, num2) - Math.min(num1, num2)) + 
                                        (Math.random() > 0.5 ? offset : -offset);
                        break;
                    case '×':
                        incorrectAnswer = num1 * num2 + (Math.random() > 0.5 ? offset : -offset);
                        break;
                    case '÷':
                        incorrectAnswer = Math.round((Math.max(num1, num2) / Math.min(num1, num2)) * 10) / 10 + 
                                        (Math.random() > 0.5 ? 0.5 : -0.5);
                        break;
                }
                
                // Ensure the incorrect answer is different from the correct one
                if (incorrectAnswer === answer) {
                    incorrectAnswer++;
                }
                
                question = `${num1} ${operation} ${num2} = ${incorrectAnswer}`;
                correctAnswer = false;
            }
            
            options = [
                { text: 'True', isCorrect: correctAnswer },
                { text: 'False', isCorrect: !correctAnswer }
            ];
        }
        
        // Find the index of the correct answer
        let correctIndex = 0;
        if (mode === 'multiple') {
            correctIndex = options.findIndex(opt => opt.isCorrect);
        }
        
        questions.push({
            question,
            options,
            correctIndex,
            difficulty,
            mode
        });
    }
    
    return questions;
}

function generateOptions(correctAnswer, count, min, max, operation) {
    const options = [];
    const optionsSet = new Set([correctAnswer]);
    
    // Generate unique options
    while (optionsSet.size < count) {
        let option;
        
        // Generate options that are somewhat related to the correct answer
        if (operation === '×' || operation === '÷') {
            // For multiplication/division, generate options by adding/subtracting multiples
            const offset = getRandomInt(1, 5);
            option = correctAnswer + (Math.random() > 0.5 ? offset : -offset);
        } else {
            // For addition/subtraction, generate random numbers in a similar range
            const range = Math.max(5, Math.floor(correctAnswer * 0.5));
            option = getRandomInt(
                Math.max(0, correctAnswer - range), 
                correctAnswer + range
            );
        }
        
        // Ensure the option is positive and not already in the set
        if (option >= 0 && option !== correctAnswer) {
            optionsSet.add(option);
        }
    }
    
    // Convert set to array and shuffle
    const optionsArray = Array.from(optionsSet);
    shuffleArray(optionsArray);
    
    // Find the index of the correct answer after shuffling
    const correctIndex = optionsArray.indexOf(correctAnswer);
    
    // Create the options objects with isCorrect flag
    return optionsArray.map((value, index) => ({
        text: value.toString(),
        isCorrect: index === correctIndex
    }));
}

// Helper functions
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomOperation() {
    const operations = ['+', '-', '×', '÷'];
    return operations[Math.floor(Math.random() * operations.length)];
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Settings functions
function saveSettings() {
    const settings = {
        difficulty: gameState.selectedDifficulty,
        mode: gameState.selectedMode,
        highScore: Math.max(gameState.score, getHighScore())
    };
    
    localStorage.setItem('mathQuizSettings', JSON.stringify(settings));
}

function loadSettings() {
    const savedSettings = localStorage.getItem('mathQuizSettings');
    
    if (savedSettings) {
        try {
            const settings = JSON.parse(savedSettings);
            
            if (settings.difficulty) {
                setDifficulty(settings.difficulty);
            }
            
            if (settings.mode) {
                setMode(settings.mode);
            }
            
            // Load high score
            if (settings.highScore) {
                // Update high score display if needed
            }
        } catch (e) {
            console.error('Error loading settings:', e);
        }
    }
}

function saveHighScore(score) {
    const currentHighScore = getHighScore();
    
    if (score > currentHighScore) {
        const settings = JSON.parse(localStorage.getItem('mathQuizSettings') || '{}');
        settings.highScore = score;
        localStorage.setItem('mathQuizSettings', JSON.stringify(settings));
        return true;
    }
    
    return false;
}

function getHighScore() {
    const savedSettings = localStorage.getItem('mathQuizSettings');
    
    if (savedSettings) {
        try {
            const settings = JSON.parse(savedSettings);
            return settings.highScore || 0;
        } catch (e) {
            return 0;
        }
    }
    
    return 0;
}
