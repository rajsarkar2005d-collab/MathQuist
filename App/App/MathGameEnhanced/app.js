// Game State
const gameState = {
    currentScreen: 'start',
    gameMode: 'multiple',
    difficulty: 'medium',
    timerEnabled: true,
    questionCount: 10,
    currentQuestion: 0,
    score: 0,
    correctAnswers: 0,
    incorrectAnswers: 0,
    timeLeft: 30,
    timer: null,
    questions: [],
    selectedAnswer: null,
    gameStartTime: 0,
    gameEndTime: 0,
    playerName: 'Player'
};

// DOM Elements
const elements = {
    // Screens
    startScreen: document.getElementById('start-screen'),
    gameScreen: document.getElementById('game-screen'),
    resultsScreen: document.getElementById('results-screen'),
    
    // Start Screen
    playerNameInput: document.getElementById('player-name'),
    modeButtons: document.querySelectorAll('.mode-btn'),
    difficultyButtons: document.querySelectorAll('[data-difficulty]'),
    questionCountButtons: document.querySelectorAll('[data-count]'),
    timerToggle: document.getElementById('timer-toggle'),
    startButton: document.getElementById('start-game'),
    
    // Game Screen
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    puzzleContainer: document.getElementById('puzzle-container'),
    currentQuestionEl: document.getElementById('current-question'),
    totalQuestionsEl: document.getElementById('total-questions'),
    timerEl: document.getElementById('timer'),
    timerContainer: document.getElementById('timer-container'),
    progressFill: document.getElementById('progress-fill'),
    feedback: document.getElementById('feedback'),
    nextButton: document.getElementById('next-question'),
    
    // Results Screen
    playerNameDisplay: document.getElementById('player-name-display'),
    finalScore: document.getElementById('final-score'),
    accuracy: document.getElementById('accuracy'),
    timeTaken: document.getElementById('time-taken'),
    totalQuestionsResult: document.getElementById('total-questions-result'),
    correctAnswers: document.getElementById('correct-answers'),
    incorrectAnswers: document.getElementById('incorrect-answers'),
    highScoreDisplay: document.getElementById('high-score-display'),
    playAgainButton: document.getElementById('play-again'),
    backToMenuButton: document.getElementById('back-to-menu'),
    
    // Header
    userAvatar: document.getElementById('user-avatar'),
    username: document.getElementById('username'),
    scoreDisplay: document.getElementById('score-display')
};

// Initialize the game
function init() {
    loadGameState();
    setupEventListeners();
    updateUI();
}

// Load saved game state from localStorage
function loadGameState() {
    const savedState = localStorage.getItem('mathGameState');
    if (savedState) {
        try {
            const state = JSON.parse(savedState);
            gameState.playerName = state.playerName || 'Player';
            gameState.difficulty = state.difficulty || 'medium';
            gameState.timerEnabled = state.timerEnabled ?? true;
            gameState.questionCount = state.questionCount || 10;
            
            // Update UI to reflect loaded state
            elements.playerNameInput.value = gameState.playerName;
            elements.timerToggle.checked = gameState.timerEnabled;
            
            // Set active states for buttons
            setActiveButton(elements.difficultyButtons, `[data-difficulty="${gameState.difficulty}"]`);
            setActiveButton(elements.questionCountButtons, `[data-count="${gameState.questionCount}"]`);
            
        } catch (e) {
            console.error('Error loading game state:', e);
        }
    }
}

// Save game state to localStorage
function saveGameState() {
    const state = {
        playerName: gameState.playerName,
        difficulty: gameState.difficulty,
        timerEnabled: gameState.timerEnabled,
        questionCount: gameState.questionCount,
        highScores: gameState.highScores || {}
    };
    localStorage.setItem('mathGameState', JSON.stringify(state));
}

// Set up event listeners
function setupEventListeners() {
    // Mode selection
    elements.modeButtons.forEach(button => {
        button.addEventListener('click', () => {
            gameState.gameMode = button.dataset.mode;
            setActiveButton(elements.modeButtons, button);
        });
    });
    
    // Difficulty selection
    elements.difficultyButtons.forEach(button => {
        button.addEventListener('click', () => {
            gameState.difficulty = button.dataset.difficulty;
            setActiveButton(elements.difficultyButtons, button);
            saveGameState();
        });
    });
    
    // Question count selection
    elements.questionCountButtons.forEach(button => {
        button.addEventListener('click', () => {
            gameState.questionCount = parseInt(button.dataset.count);
            setActiveButton(elements.questionCountButtons, button);
            saveGameState();
        });
    });
    
    // Timer toggle
    elements.timerToggle.addEventListener('change', (e) => {
        gameState.timerEnabled = e.target.checked;
        saveGameState();
    });
    
    // Player name input
    elements.playerNameInput.addEventListener('input', (e) => {
        gameState.playerName = e.target.value.trim() || 'Player';
        elements.userAvatar.textContent = gameState.playerName.charAt(0).toUpperCase();
        saveGameState();
    });
    
    // Start game
    elements.startButton.addEventListener('click', startGame);
    
    // Next question
    elements.nextButton.addEventListener('click', nextQuestion);
    
    // Play again
    elements.playAgainButton.addEventListener('click', startGame);
    
    // Back to menu
    elements.backToMenuButton.addEventListener('click', showStartScreen);
    
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyDown);
}

// Handle keyboard navigation
function handleKeyDown(e) {
    if (gameState.currentScreen === 'game') {
        // Number keys 1-4 for answer selection
        if (e.key >= '1' && e.key <= '4') {
            const optionIndex = parseInt(e.key) - 1;
            const options = document.querySelectorAll('.option');
            if (options[optionIndex]) {
                selectAnswer(options[optionIndex], optionIndex);
            }
        }
        // Enter key to go to next question
        else if (e.key === 'Enter' && elements.nextButton.classList.contains('show')) {
            nextQuestion();
        }
    }
}

// Set active button in a button group
function setActiveButton(buttons, selector) {
    const button = typeof selector === 'string' ? document.querySelector(selector) : selector;
    buttons.forEach(btn => btn.classList.remove('active'));
    if (button) button.classList.add('active');
}

// Start a new game
function startGame() {
    // Reset game state
    gameState.currentQuestion = 0;
    gameState.score = 0;
    gameState.correctAnswers = 0;
    gameState.incorrectAnswers = 0;
    gameState.questions = [];
    
    // Set player name
    gameState.playerName = elements.playerNameInput.value.trim() || 'Player';
    elements.userAvatar.textContent = gameState.playerName.charAt(0).toUpperCase();
    
    // Generate questions
    generateQuestions();
    
    // Update UI
    elements.scoreDisplay.textContent = '0';
    elements.totalQuestionsEl.textContent = gameState.questionCount;
    
    // Show game screen
    showScreen('game');
    
    // Start with first question
    showQuestion(0);
    
    // Record game start time
    gameState.gameStartTime = Date.now();
}

// Generate questions based on game mode and difficulty
function generateQuestions() {
    const questionCount = gameState.questionCount;
    const mode = gameState.gameMode;
    const difficulty = gameState.difficulty;
    
    for (let i = 0; i < questionCount; i++) {
        let question;
        
        switch (mode) {
            case 'multiple':
                question = generateMultipleChoiceQuestion(difficulty);
                break;
            case 'boolean':
                question = generateTrueFalseQuestion(difficulty);
                break;
            case 'speed':
                question = generateSpeedQuestion(difficulty);
                break;
            case 'puzzle':
                question = generatePuzzleQuestion(difficulty);
                break;
            default:
                question = generateMultipleChoiceQuestion(difficulty);
        }
        
        question.id = i + 1;
        gameState.questions.push(question);
    }
}

// Show a specific question
function showQuestion(index) {
    if (index >= gameState.questions.length) {
        endGame();
        return;
    }
    
    const question = gameState.questions[index];
    gameState.currentQuestion = index;
    
    // Update UI
    elements.currentQuestionEl.textContent = index + 1;
    elements.questionText.textContent = question.text;
    
    // Clear previous options
    elements.optionsContainer.innerHTML = '';
    elements.puzzleContainer.style.display = 'none';
    elements.puzzleContainer.innerHTML = '';
    
    // Show options based on question type
    if (question.type === 'multiple' || question.type === 'boolean') {
        showMultipleChoiceOptions(question);
    } else if (question.type === 'puzzle') {
        showPuzzle(question);
    }
    
    // Update progress bar
    updateProgressBar();
    
    // Reset timer if enabled
    if (gameState.timerEnabled) {
        resetTimer();
    } else {
        elements.timerContainer.style.display = 'none';
    }
    
    // Hide next button
    elements.nextButton.classList.remove('show');
    
    // Hide feedback
    elements.feedback.className = 'feedback';
    elements.feedback.textContent = '';
    
    // Reset selected answer
    gameState.selectedAnswer = null;
}

// Show multiple choice options
function showMultipleChoiceOptions(question) {
    elements.optionsContainer.style.display = 'grid';
    elements.puzzleContainer.style.display = 'none';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option';
        button.textContent = option;
        button.dataset.index = index;
        button.addEventListener('click', () => selectAnswer(button, index));
        elements.optionsContainer.appendChild(button);
    });
}

// Show puzzle interface
function showPuzzle(question) {
    elements.optionsContainer.style.display = 'none';
    elements.puzzleContainer.style.display = 'block';
    
    // Create puzzle grid or interface based on question type
    if (question.puzzleType === 'sequence') {
        showSequencePuzzle(question);
    } else if (question.puzzleType === 'grid') {
        showGridPuzzle(question);
    } else if (question.puzzleType === 'missing') {
        showMissingNumberPuzzle(question);
    }
}

// Handle answer selection
function selectAnswer(button, index) {
    if (gameState.selectedAnswer !== null) return; // Prevent multiple selections
    
    const question = gameState.questions[gameState.currentQuestion];
    const isCorrect = index === question.correctIndex;
    
    // Update UI
    button.classList.add(isCorrect ? 'correct' : 'wrong');
    button.classList.add('selected');
    
    // Disable all options
    document.querySelectorAll('.option, .puzzle-option').forEach(opt => {
        opt.style.pointerEvents = 'none';
    });
    
    // Update score
    if (isCorrect) {
        gameState.score += 10;
        gameState.correctAnswers++;
        showFeedback('Correct! +10', 'correct');
    } else {
        gameState.score = Math.max(0, gameState.score - 5);
        gameState.incorrectAnswers++;
        showFeedback(`Wrong! -5 (Correct: ${question.options[question.correctIndex]})`, 'wrong');
        
        // Highlight correct answer
        if (question.type === 'multiple' || question.type === 'boolean') {
            const correctButton = document.querySelector(`.option[data-index="${question.correctIndex}"]`);
            if (correctButton) correctButton.classList.add('correct');
        }
    }
    
    // Update score display
    elements.scoreDisplay.textContent = gameState.score;
    
    // Show next button or auto-advance
    if (gameState.gameMode === 'speed') {
        // Auto-advance after a short delay
        setTimeout(nextQuestion, 1000);
    } else {
        elements.nextButton.classList.add('show');
    }
    
    // Stop the timer
    if (gameState.timer) {
        clearInterval(gameState.timer);
        gameState.timer = null;
    }
    
    gameState.selectedAnswer = index;
}

// Show feedback message
function showFeedback(message, type) {
    elements.feedback.textContent = message;
    elements.feedback.className = 'feedback';
    elements.feedback.classList.add(type, 'show');
}

// Move to the next question
function nextQuestion() {
    if (gameState.currentQuestion < gameState.questions.length - 1) {
        showQuestion(gameState.currentQuestion + 1);
    } else {
        endGame();
    }
}

// End the game and show results
function endGame() {
    // Record game end time
    gameState.gameEndTime = Date.now();
    const timeTaken = Math.floor((gameState.gameEndTime - gameState.gameStartTime) / 1000);
    
    // Calculate accuracy
    const accuracy = gameState.correctAnswers + gameState.incorrectAnswers > 0 
        ? Math.round((gameState.correctAnswers / (gameState.correctAnswers + gameState.incorrectAnswers)) * 100) 
        : 0;
    
    // Update results screen
    elements.playerNameDisplay.textContent = gameState.playerName;
    elements.finalScore.textContent = gameState.score;
    elements.accuracy.textContent = `${accuracy}%`;
    elements.timeTaken.textContent = `${timeTaken}s`;
    elements.totalQuestionsResult.textContent = gameState.questions.length;
    elements.correctAnswers.textContent = gameState.correctAnswers;
    elements.incorrectAnswers.textContent = gameState.incorrectAnswers;
    
    // Update high score
    updateHighScore(gameState.score);
    
    // Show results screen
    showScreen('results');
}

// Update high score
function updateHighScore(score) {
    const highScores = JSON.parse(localStorage.getItem('mathGameHighScores') || '{}');
    const mode = gameState.gameMode;
    const difficulty = gameState.difficulty;
    
    const key = `${mode}_${difficulty}`;
    
    if (!highScores[key] || score > highScores[key].score) {
        highScores[key] = {
            score: score,
            playerName: gameState.playerName,
            date: new Date().toISOString()
        };
        localStorage.setItem('mathGameHighScores', JSON.stringify(highScores));
        elements.highScoreDisplay.textContent = score;
        elements.highScoreDisplay.classList.add('new-high-score');
    } else {
        elements.highScoreDisplay.textContent = highScores[key].score;
        elements.highScoreDisplay.classList.remove('new-high-score');
    }
}

// Show a specific screen
function showScreen(screenName) {
    gameState.currentScreen = screenName;
    
    // Hide all screens
    elements.startScreen.classList.remove('active');
    elements.gameScreen.classList.remove('active');
    elements.resultsScreen.classList.remove('active');
    
    // Show the requested screen
    switch (screenName) {
        case 'start':
            elements.startScreen.classList.add('active');
            break;
        case 'game':
            elements.gameScreen.classList.add('active');
            break;
        case 'results':
            elements.resultsScreen.classList.add('active');
            break;
    }
}

// Show the start screen
function showStartScreen() {
    showScreen('start');
}

// Update the progress bar
function updateProgressBar() {
    const progress = ((gameState.currentQuestion) / gameState.questions.length) * 100;
    elements.progressFill.style.width = `${progress}%`;
}

// Timer functions
function resetTimer() {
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
    
    elements.timer.textContent = gameState.timeLeft;
    elements.timerContainer.style.display = 'flex';
    
    // Start the countdown
    gameState.timer = setInterval(() => {
        gameState.timeLeft--;
        elements.timer.textContent = gameState.timeLeft;
        
        // Flash red when time is running out
        if (gameState.timeLeft <= 5) {
            elements.timerContainer.style.animation = 'pulse 0.5s infinite alternate';
            if (gameState.timeLeft <= 3) {
                elements.timerContainer.style.color = '#FF6B6B';
            }
        }
        
        // Time's up!
        if (gameState.timeLeft <= 0) {
            clearInterval(gameState.timer);
            timeUp();
        }
    }, 1000);
}

// Handle time up
function timeUp() {
    // Mark as incorrect
    const question = gameState.questions[gameState.currentQuestion];
    const options = document.querySelectorAll('.option, .puzzle-option');
    
    // Disable all options
    options.forEach(opt => {
        opt.style.pointerEvents = 'none';
    });
    
    // Highlight correct answer
    if (question.type === 'multiple' || question.type === 'boolean') {
        const correctButton = document.querySelector(`.option[data-index="${question.correctIndex}"]`);
        if (correctButton) correctButton.classList.add('correct');
    }
    
    // Show feedback
    showFeedback('Time\'s up!', 'wrong');
    
    // Update score
    gameState.score = Math.max(0, gameState.score - 5);
    gameState.incorrectAnswers++;
    elements.scoreDisplay.textContent = gameState.score;
    
    // Show next button or auto-advance
    if (gameState.gameMode === 'speed') {
        setTimeout(nextQuestion, 1000);
    } else {
        elements.nextButton.classList.add('show');
    }
}

// Update UI based on game state
function updateUI() {
    // Update player name in header
    elements.userAvatar.textContent = gameState.playerName.charAt(0).toUpperCase();
    
    // Update score display
    elements.scoreDisplay.textContent = gameState.score;
    
    // Set active mode button
    setActiveButton(elements.modeButtons, `[data-mode="${gameState.gameMode}"]`);
    
    // Set active difficulty button
    setActiveButton(elements.difficultyButtons, `[data-difficulty="${gameState.difficulty}"]`);
    
    // Set active question count button
    setActiveButton(elements.questionCountButtons, `[data-count="${gameState.questionCount}"]`);
    
    // Set timer toggle
    elements.timerToggle.checked = gameState.timerEnabled;
}

// Question Generation Functions

// Generate a multiple choice question
function generateMultipleChoiceQuestion(difficulty) {
    let num1, num2, answer, options = [];
    let operator = ['+', '-', '*', '/'][Math.floor(Math.random() * 4)];
    
    // Adjust number ranges based on difficulty
    let maxNum = 10;
    let minNum = 1;
    
    switch (difficulty) {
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
        if (num2 === 0) num2 = 1; // Avoid division by zero
        const product = num1 * num2;
        num1 = product;
        answer = num2;
    } else if (operator === '*') {
        answer = num1 * num2;
    } else if (operator === '+') {
        answer = num1 + num2;
    } else if (operator === '-') {
        // Ensure positive result for easier difficulty
        if (difficulty === 'easy' && num1 < num2) {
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
            // Sometimes use a completely random number
            const range = Math.max(5, Math.abs(answer) * 2);
            wrongAnswer = Math.floor(Math.random() * (range * 2 + 1)) - range;
        }
        
        // Ensure no duplicate wrong answers and not equal to correct answer
        if (wrongAnswer !== answer && !options.includes(wrongAnswer)) {
            options.push(wrongAnswer);
        }
    }
    
    // Add correct answer and shuffle
    options.push(answer);
    options = shuffleArray(options);
    
    // Find the index of the correct answer after shuffling
    const correctIndex = options.indexOf(answer);
    
    return {
        type: 'multiple',
        text: `What is ${num1} ${operator} ${num2}?`,
        options: options,
        correctIndex: correctIndex,
        answer: answer
    };
}

// Generate a true/false question
function generateTrueFalseQuestion(difficulty) {
    const isTrue = Math.random() > 0.5;
    let num1, num2, operator, answer, text;
    
    // Adjust number ranges based on difficulty
    let maxNum = 10;
    
    switch (difficulty) {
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
        // Add or subtract a small random number to get a wrong answer
        wrongAnswer += (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
    }
    
    text = `Is this equation correct? ${num1} ${operator} ${num2} = ${isTrue ? answer : wrongAnswer}`;
    
    return {
        type: 'boolean',
        text: text,
        options: ['True', 'False'],
        correctIndex: isTrue ? 0 : 1,
        answer: isTrue ? 'True' : 'False'
    };
}

// Generate a speed challenge question
function generateSpeedQuestion(difficulty) {
    // For speed challenge, we'll use multiple choice with a time bonus
    const question = generateMultipleChoiceQuestion(difficulty);
    question.timeBonus = 5; // Seconds bonus for quick answers
    return question;
}

// Generate a brain puzzle question
function generatePuzzleQuestion(difficulty) {
    const puzzleTypes = ['sequence', 'grid', 'missing'];
    const puzzleType = puzzleTypes[Math.floor(Math.random() * puzzleTypes.length)];
    
    switch (puzzleType) {
        case 'sequence':
            return generateSequencePuzzle(difficulty);
        case 'grid':
            return generateGridPuzzle(difficulty);
        case 'missing':
            return generateMissingNumberPuzzle(difficulty);
        default:
            return generateSequencePuzzle(difficulty);
    }
}

// Generate a number sequence puzzle
function generateSequencePuzzle(difficulty) {
    let sequence = [];
    let rule = '';
    let nextNumber = 0;
    let options = [];
    
    // Adjust sequence complexity based on difficulty
    let sequenceLength, maxStep, maxNumber;
    
    switch (difficulty) {
        case 'easy':
            sequenceLength = 4;
            maxStep = 5;
            maxNumber = 20;
            break;
        case 'hard':
            sequenceLength = 6;
            maxStep = 15;
            maxNumber = 100;
            break;
        case 'medium':
        default:
            sequenceLength = 5;
            maxStep = 10;
            maxNumber = 50;
    }
    
    // Generate a simple arithmetic sequence
    const start = Math.floor(Math.random() * 10) + 1;
    const step = (Math.floor(Math.random() * maxStep) + 1) * (Math.random() > 0.5 ? 1 : -1);
    
    for (let i = 0; i < sequenceLength; i++) {
        sequence.push(start + i * step);
    }
    
    // The next number in the sequence
    nextNumber = start + sequenceLength * step;
    
    // Generate wrong answers
    while (options.length < 3) {
        let wrongAnswer;
        const variation = Math.floor(Math.random() * 3);
        
        if (variation === 0) {
            // Add or subtract a small random number
            wrongAnswer = nextNumber + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 5) + 1);
        } else if (variation === 1) {
            // Use a different step
            wrongAnswer = start + (sequenceLength + 1) * (step + (Math.random() > 0.5 ? 1 : -1));
        } else {
            // Completely random number in range
            const range = Math.max(10, Math.abs(nextNumber) * 2);
            wrongAnswer = Math.floor(Math.random() * (range * 2 + 1)) - range;
        }
        
        // Ensure no duplicates and not equal to correct answer
        if (wrongAnswer !== nextNumber && !options.includes(wrongAnswer)) {
            options.push(wrongAnswer);
        }
    }
    
    // Add correct answer and shuffle
    options.push(nextNumber);
    options = shuffleArray(options);
    
    // Create the question text
    const sequenceText = sequence.join(', ') + ', ?';
    
    return {
        type: 'puzzle',
        puzzleType: 'sequence',
        text: `What number comes next in this sequence?\n${sequenceText}`,
        options: options,
        correctIndex: options.indexOf(nextNumber),
        answer: nextNumber,
        sequence: sequence
    };
}

// Generate a grid puzzle (e.g., magic square)
function generateGridPuzzle(difficulty) {
    // For simplicity, we'll use a 3x3 grid with one missing number
    let grid = [];
    let size = 3; // 3x3 grid
    let missingRow, missingCol;
    
    // Determine grid size and complexity based on difficulty
    if (difficulty === 'hard') {
        size = 4; // 4x4 grid for hard difficulty
    }
    
    // Generate a magic square
    if (size === 3) {
        // 3x3 magic square (sum = 15)
        grid = [
            [8, 1, 6],
            [3, 5, 7],
            [4, 9, 2]
        ];
    } else {
        // 4x4 magic square (sum = 34)
        grid = [
            [16, 3, 2, 13],
            [5, 10, 11, 8],
            [9, 6, 7, 12],
            [4, 15, 14, 1]
        ];
    }
    
    // Randomly select a cell to be the missing one
    missingRow = Math.floor(Math.random() * size);
    missingCol = Math.floor(Math.random() * size);
    
    // Get the correct answer
    const answer = grid[missingRow][missingCol];
    
    // Generate options
    let options = [];
    
    // Generate wrong answers
    while (options.length < 3) {
        let wrongAnswer;
        const variation = Math.floor(Math.random() * 3);
        
        if (variation === 0) {
            // Close to correct answer
            wrongAnswer = answer + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 5) + 1);
        } else if (variation === 1) {
            // Another number from the grid
            const row = Math.floor(Math.random() * size);
            const col = Math.floor(Math.random() * size);
            wrongAnswer = grid[row][col];
        } else {
            // Random number in range
            const maxNum = size === 3 ? 20 : 30;
            wrongAnswer = Math.floor(Math.random() * maxNum) + 1;
        }
        
        // Ensure no duplicates and not equal to correct answer
        if (wrongAnswer !== answer && !options.includes(wrongAnswer)) {
            options.push(wrongAnswer);
        }
    }
    
    // Add correct answer and shuffle
    options.push(answer);
    options = shuffleArray(options);
    
    // Create grid display
    let gridDisplay = '';
    for (let i = 0; i < size; i++) {
        let row = [];
        for (let j = 0; j < size; j++) {
            if (i === missingRow && j === missingCol) {
                row.push('?');
            } else {
                row.push(grid[i][j]);
            }
        }
        gridDisplay += row.join('\t') + '\n';
    }
    
    return {
        type: 'puzzle',
        puzzleType: 'grid',
        text: `What number is missing in this ${size}x${size} grid?\n\n${gridDisplay}`,
        options: options,
        correctIndex: options.indexOf(answer),
        answer: answer,
        grid: grid,
        missing: { row: missingRow, col: missingCol }
    };
}

// Generate a missing number puzzle
function generateMissingNumberPuzzle(difficulty) {
    let sequence = [];
    let missingIndex;
    let options = [];
    
    // Adjust sequence length and range based on difficulty
    let sequenceLength, maxNumber;
    
    switch (difficulty) {
        case 'easy':
            sequenceLength = 5;
            maxNumber = 20;
            break;
        case 'hard':
            sequenceLength = 9;
            maxNumber = 100;
            break;
        case 'medium':
        default:
            sequenceLength = 7;
            maxNumber = 50;
    }
    
    // Generate a simple arithmetic sequence
    const start = Math.floor(Math.random() * 10) + 1;
    const step = Math.floor(Math.random() * 5) + 1; // Step between 1 and 5
    
    for (let i = 0; i < sequenceLength; i++) {
        sequence.push(start + i * step);
    }
    
    // Select a random position to be missing (not first or last)
    missingIndex = Math.floor(Math.random() * (sequenceLength - 2)) + 1;
    const missingNumber = sequence[missingIndex];
    
    // Replace the missing number with a question mark
    sequence[missingIndex] = '?';
    
    // Generate wrong answers
    while (options.length < 3) {
        let wrongAnswer;
        const variation = Math.floor(Math.random() * 3);
        
        if (variation === 0) {
            // Close to correct answer
            wrongAnswer = missingNumber + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
        } else if (variation === 1) {
            // Another number from the sequence
            let index;
            do {
                index = Math.floor(Math.random() * sequenceLength);
            } while (index === missingIndex || sequence[index] === '?');
            wrongAnswer = sequence[index];
        } else {
            // Random number in range
            wrongAnswer = Math.floor(Math.random() * maxNumber) + 1;
        }
        
        // Ensure no duplicates and not equal to correct answer
        if (wrongAnswer !== missingNumber && !options.includes(wrongAnswer)) {
            options.push(wrongAnswer);
        }
    }
    
    // Add correct answer and shuffle
    options.push(missingNumber);
    options = shuffleArray(options);
    
    // Create the question text
    const sequenceText = sequence.join(', ');
    
    return {
        type: 'puzzle',
        puzzleType: 'missing',
        text: `What is the missing number in this sequence?\n${sequenceText}`,
        options: options,
        correctIndex: options.indexOf(missingNumber),
        answer: missingNumber,
        sequence: sequence,
        missingIndex: missingIndex
    };
}

// Show sequence puzzle interface
function showSequencePuzzle(question) {
    const container = document.createElement('div');
    container.className = 'puzzle-sequence';
    
    // Display the sequence with the missing number
    const sequenceText = document.createElement('div');
    sequenceText.className = 'sequence-text';
    sequenceText.textContent = question.text;
    container.appendChild(sequenceText);
    
    // Add options
    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'puzzle-options';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'puzzle-option';
        button.textContent = option;
        button.dataset.index = index;
        button.addEventListener('click', () => selectAnswer(button, index));
        optionsContainer.appendChild(button);
    });
    
    container.appendChild(optionsContainer);
    elements.puzzleContainer.appendChild(container);
}

// Show grid puzzle interface
function showGridPuzzle(question) {
    const container = document.createElement('div');
    container.className = 'puzzle-grid-container';
    
    // Display the grid
    const grid = document.createElement('div');
    grid.className = 'puzzle-grid';
    
    const size = question.grid.length; // 3 for 3x3, 4 for 4x4
    
    // Create grid cells
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            const cell = document.createElement('div');
            cell.className = 'puzzle-cell';
            
            if (i === question.missing.row && j === question.missing.col) {
                cell.textContent = '?';
                cell.classList.add('empty');
                cell.dataset.row = i;
                cell.dataset.col = j;
                cell.addEventListener('click', () => showGridOptions(question, i, j));
            } else {
                cell.textContent = question.grid[i][j];
            }
            
            grid.appendChild(cell);
        }
    }
    
    container.appendChild(grid);
    
    // Add options below the grid
    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'puzzle-options';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'puzzle-option';
        button.textContent = option;
        button.dataset.index = index;
        button.addEventListener('click', () => selectGridAnswer(question, button, index));
        optionsContainer.appendChild(button);
    });
    
    container.appendChild(optionsContainer);
    elements.puzzleContainer.appendChild(container);
}

// Show options for grid puzzle
function showGridOptions(question, row, col) {
    // Remove any existing option popups
    const existingPopup = document.querySelector('.grid-options-popup');
    if (existingPopup) {
        existingPopup.remove();
    }
    
    // Create popup container
    const popup = document.createElement('div');
    popup.className = 'grid-options-popup';
    
    // Position near the clicked cell
    const cell = document.querySelector(`.puzzle-cell[data-row="${row}"][data-col="${col}"]`);
    const rect = cell.getBoundingClientRect();
    popup.style.left = `${rect.left}px`;
    popup.style.top = `${rect.bottom + 5}px`;
    
    // Add options
    question.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'grid-option';
        optionEl.textContent = option;
        optionEl.addEventListener('click', () => {
            selectGridAnswer(question, optionEl, index);
            popup.remove();
        });
        popup.appendChild(optionEl);
    });
    
    document.body.appendChild(popup);
    
    // Close popup when clicking outside
    const closePopup = (e) => {
        if (!popup.contains(e.target) && e.target !== cell) {
            popup.remove();
            document.removeEventListener('click', closePopup);
        }
    };
    
    setTimeout(() => {
        document.addEventListener('click', closePopup);
    }, 0);
}

// Select answer for grid puzzle
function selectGridAnswer(question, button, index) {
    if (gameState.selectedAnswer !== null) return;
    
    const isCorrect = index === question.correctIndex;
    
    // Update UI
    button.classList.add(isCorrect ? 'correct' : 'wrong');
    button.classList.add('selected');
    
    // Disable all options
    document.querySelectorAll('.puzzle-option, .grid-option').forEach(opt => {
        opt.style.pointerEvents = 'none';
    });
    
    // Update score
    if (isCorrect) {
        gameState.score += 10;
        gameState.correctAnswers++;
        showFeedback('Correct! +10', 'correct');
    } else {
        gameState.score = Math.max(0, gameState.score - 5);
        gameState.incorrectAnswers++;
        showFeedback(`Wrong! -5 (Correct: ${question.answer})`, 'wrong');
        
        // Highlight correct answer
        const correctButton = document.querySelector(`.puzzle-option[data-index="${question.correctIndex}"]`);
        if (correctButton) correctButton.classList.add('correct');
    }
    
    // Update score display
    elements.scoreDisplay.textContent = gameState.score;
    
    // Show next button
    elements.nextButton.classList.add('show');
    
    // Stop the timer
    if (gameState.timer) {
        clearInterval(gameState.timer);
        gameState.timer = null;
    }
    
    gameState.selectedAnswer = index;
}

// Show missing number puzzle interface
function showMissingNumberPuzzle(question) {
    const container = document.createElement('div');
    container.className = 'puzzle-missing';
    
    // Display the sequence with the missing number
    const sequenceText = document.createElement('div');
    sequenceText.className = 'sequence-text';
    
    // Format the sequence with the missing number highlighted
    let sequenceHTML = '';
    question.sequence.forEach((num, index) => {
        if (index > 0) sequenceHTML += ', ';
        if (num === '?') {
            sequenceHTML += '<span class="missing-number">?</span>';
        } else {
            sequenceHTML += num;
        }
    });
    
    sequenceText.innerHTML = `What is the missing number?<br><br>${sequenceHTML}`;
    container.appendChild(sequenceText);
    
    // Add options
    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'puzzle-options';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'puzzle-option';
        button.textContent = option;
        button.dataset.index = index;
        button.addEventListener('click', () => selectAnswer(button, index));
        optionsContainer.appendChild(button);
    });
    
    container.appendChild(optionsContainer);
    elements.puzzleContainer.appendChild(container);
}

// Utility Functions

// Shuffle an array (Fisher-Yates algorithm)
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Initialize the game when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);
