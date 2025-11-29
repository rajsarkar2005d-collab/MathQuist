// Brain Puzzle Game - Complete JavaScript Logic
class BrainPuzzleGame {
    constructor() {
        this.currentScreen = 'start';
        this.score = 0;
        this.currentQuestion = 0;
        this.totalQuestions = 20;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.skippedCount = 0;
        this.playerName = '';
        this.currentPuzzle = null;
        this.isAnswered = false;
        this.bestScore = localStorage.getItem('brainPuzzleBestScore') || 0;
        
        this.puzzleBank = this.initializePuzzleBank();
        this.usedPuzzles = [];
        
        this.initializeElements();
        this.bindEvents();
        this.showScreen('start');
    }

    // Fisher-Yates shuffle algorithm for true randomization
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    // Initialize all DOM elements
    initializeElements() {
        // Screens
        this.startScreen = document.getElementById('startScreen');
        this.gameScreen = document.getElementById('gameScreen');
        this.resultScreen = document.getElementById('resultScreen');
        
        // Start Screen Elements
        this.playerNameInput = document.getElementById('playerName');
        this.puzzleCountSelect = document.getElementById('puzzleCount');
        this.startBtn = document.getElementById('startBtn');
        
        // Game Screen Elements
        this.scoreElement = document.getElementById('score');
        this.questionNumberElement = document.getElementById('questionNumber');
        this.totalQuestionsElement = document.getElementById('totalQuestions');
        this.puzzleTypeElement = document.getElementById('puzzleType');
        this.puzzleQuestionElement = document.getElementById('puzzleQuestion');
        this.puzzleOptionsElement = document.getElementById('puzzleOptions');
        this.homeBtn = document.getElementById('homeBtn');
        this.skipBtn = document.getElementById('skipBtn');
        
        // Result Screen Elements
        this.finalScoreElement = document.getElementById('finalScore');
        this.correctCountElement = document.getElementById('correctCount');
        this.wrongCountElement = document.getElementById('wrongCount');
        this.skippedCountElement = document.getElementById('skippedCount');
        this.bestScoreElement = document.getElementById('bestScore');
        this.playAgainBtn = document.getElementById('playAgainBtn');
        this.homeFromResultBtn = document.getElementById('homeFromResultBtn');
    }

    // Bind event listeners
    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startGame());
        this.homeBtn.addEventListener('click', () => this.goHome());
        this.skipBtn.addEventListener('click', () => this.skipPuzzle());
        this.playAgainBtn.addEventListener('click', () => this.playAgain());
        this.homeFromResultBtn.addEventListener('click', () => this.goHome());
        
        // Enter key on start screen
        this.playerNameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.startGame();
        });
    }

    // Initialize comprehensive puzzle bank
    initializePuzzleBank() {
        return [
            // Number Patterns - Arithmetic
            {
                type: "Number Pattern",
                question: "2, 5, 8, 11, ?",
                answer: "14",
                options: ["14", "13", "15", "16"],
                explanation: "Add 3 each time"
            },
            {
                type: "Number Pattern",
                question: "1, 4, 9, 16, ?",
                answer: "25",
                options: ["25", "20", "24", "30"],
                explanation: "Perfect squares: 1², 2², 3², 4², 5²"
            },
            {
                type: "Number Pattern",
                question: "3, 6, 12, 24, ?",
                answer: "48",
                options: ["48", "36", "42", "54"],
                explanation: "Multiply by 2 each time"
            },
            {
                type: "Number Pattern",
                question: "10, 7, 4, 1, ?",
                answer: "-2",
                options: ["-2", "0", "2", "-1"],
                explanation: "Subtract 3 each time"
            },
            {
                type: "Number Pattern",
                question: "1, 1, 2, 3, 5, ?",
                answer: "8",
                options: ["8", "6", "7", "9"],
                explanation: "Fibonacci sequence: add previous two numbers"
            },
            
            // Geometric Patterns
            {
                type: "Geometric Pattern",
                question: "2, 4, 8, 16, ?",
                answer: "32",
                options: ["32", "24", "28", "36"],
                explanation: "Multiply by 2 each time"
            },
            {
                type: "Geometric Pattern",
                question: "81, 27, 9, 3, ?",
                answer: "1",
                options: ["1", "0", "2", "6"],
                explanation: "Divide by 3 each time"
            },
            {
                type: "Geometric Pattern",
                question: "1, 3, 9, 27, ?",
                answer: "81",
                options: ["81", "54", "63", "72"],
                explanation: "Multiply by 3 each time"
            },
            
            // Alternating Patterns
            {
                type: "Alternating Pattern",
                question: "2, 4, 3, 9, 4, 16, ?",
                answer: "5",
                options: ["5", "6", "7", "8"],
                explanation: "Alternating: +2, ×3, +1, ×3, +1..."
            },
            {
                type: "Alternating Pattern",
                question: "1, 8, 2, 7, 3, 6, ?",
                answer: "4",
                options: ["4", "5", "2", "8"],
                explanation: "Two sequences: 1,2,3,4 and 8,7,6"
            },
            {
                type: "Alternating Pattern",
                question: "5, 10, 3, 6, 1, 2, ?",
                answer: "-1",
                options: ["-1", "0", "1", "2"],
                explanation: "×2, -7, ×2, -5, ×2, -3"
            },
            
            // Missing Number Puzzles
            {
                type: "Missing Number",
                question: "2 + ? = 11 - 3",
                answer: "6",
                options: ["6", "5", "7", "8"],
                explanation: "2 + 6 = 8, 11 - 3 = 8"
            },
            {
                type: "Missing Number",
                question: "15 ÷ 3 + ? = 8",
                answer: "3",
                options: ["3", "2", "4", "5"],
                explanation: "15 ÷ 3 = 5, 5 + 3 = 8"
            },
            {
                type: "Missing Number",
                question: "? × 4 - 6 = 10",
                answer: "4",
                options: ["4", "3", "5", "6"],
                explanation: "4 × 4 = 16, 16 - 6 = 10"
            },
            
            // Grid Logic Puzzles (2x2)
            {
                type: "Grid Logic",
                question: "2×2 grid:\n[3] [6]\n[5] [?]\n(Columns: ×2, +1)",
                answer: "10",
                options: ["10", "8", "12", "7"],
                explanation: "First column ×2, second column +1"
            },
            {
                type: "Grid Logic",
                question: "2×2 grid:\n[8] [2]\n[12] [?]\n(Rows: ÷4, ×2)",
                answer: "4",
                options: ["4", "6", "3", "8"],
                explanation: "First row ÷4, second row ×2"
            },
            
            // Odd One Out Puzzles
            {
                type: "Odd One Out",
                question: "Which is the odd one out?\n2, 3, 4, 5, 6, 7",
                answer: "2",
                options: ["2", "3", "4", "5"],
                explanation: "2 is the only even number"
            },
            {
                type: "Odd One Out",
                question: "Which is the odd one out?\n9, 16, 25, 28, 36",
                answer: "28",
                options: ["28", "9", "16", "25"],
                explanation: "28 is not a perfect square"
            },
            {
                type: "Odd One Out",
                question: "Which is the odd one out?\n3, 5, 7, 9, 11, 14",
                answer: "14",
                options: ["14", "9", "11", "7"],
                explanation: "14 is the only even number"
            },
            {
                type: "Odd One Out",
                question: "Which is the odd one out?\n2, 3, 5, 7, 9, 11",
                answer: "9",
                options: ["9", "2", "3", "5"],
                explanation: "9 is not a prime number"
            },
            
            // Simple Logic Mapping
            {
                type: "Logic Mapping",
                question: "If A=1, B=2, C=3, what is D+E?",
                answer: "9",
                options: ["9", "8", "10", "7"],
                explanation: "D=4, E=5, so 4+5=9"
            },
            {
                type: "Logic Mapping",
                question: "If cat=3, dog=3, fish=4, what is bird=?",
                answer: "4",
                options: ["4", "3", "5", "6"],
                explanation: "Number of letters in the word"
            },
            {
                type: "Logic Mapping",
                question: "If 2+3=10, 3+4=21, 4+5=36, what is 5+6=?",
                answer: "55",
                options: ["55", "45", "65", "50"],
                explanation: "Square the sum: (2+3)²=25, reverse is 52, pattern shows squares"
            },
            
            // Easy Math Riddles
            {
                type: "Math Riddle",
                question: "I am an odd number. Take away one letter and I become even. What number am I?",
                answer: "7",
                options: ["7", "3", "5", "9"],
                explanation: "Seven - 's' = even"
            },
            {
                type: "Math Riddle",
                question: "What has hands but cannot clap?",
                answer: "clock",
                options: ["clock", "person", "tree", "robot"],
                explanation: "A clock has hands but cannot clap"
            },
            {
                type: "Math Riddle",
                question: "If you have 4 apples and you take away 3, how many do you have?",
                answer: "3",
                options: ["3", "1", "4", "0"],
                explanation: "You have 3 apples (the ones you took)"
            },
            {
                type: "Math Riddle",
                question: "What comes next in the sequence: 1, 4, 9, 16, 25, ?",
                answer: "36",
                options: ["36", "49", "30", "42"],
                explanation: "Perfect squares: 6² = 36"
            },
            
            // Power Patterns
            {
                type: "Power Pattern",
                question: "1, 8, 27, 64, ?",
                answer: "125",
                options: ["125", "100", "216", "144"],
                explanation: "Cubes: 1³, 2³, 3³, 4³, 5³"
            },
            {
                type: "Power Pattern",
                question: "2, 4, 16, 256, ?",
                answer: "65536",
                options: ["65536", "1024", "4096", "512"],
                explanation: "Each number is the square of the previous"
            },
            
            // Multiple Patterns
            {
                type: "Multiple Pattern",
                question: "3, 6, 9, 12, ?",
                answer: "15",
                options: ["15", "14", "16", "18"],
                explanation: "Multiples of 3"
            },
            {
                type: "Multiple Pattern",
                question: "5, 10, 15, 20, ?",
                answer: "25",
                options: ["25", "30", "35", "40"],
                explanation: "Multiples of 5"
            },
            
            // Additional Complex Patterns
            {
                type: "Complex Pattern",
                question: "1, 2, 4, 7, 11, ?",
                answer: "16",
                options: ["16", "15", "17", "18"],
                explanation: "Add 1, then 2, then 3, then 4, then 5"
            },
            {
                type: "Complex Pattern",
                question: "2, 3, 5, 8, 12, ?",
                answer: "17",
                options: ["17", "16", "18", "20"],
                explanation: "Add 1, then 2, then 3, then 4, then 5"
            },
            
            // Letter-Number Patterns
            {
                type: "Letter Pattern",
                question: "A1, B2, C3, D4, ?",
                answer: "E5",
                options: ["E5", "D5", "F4", "E4"],
                explanation: "Letter position in alphabet equals the number"
            },
            {
                type: "Letter Pattern",
                question: "Z1, Y2, X3, W4, ?",
                answer: "V5",
                options: ["V5", "U5", "V4", "W5"],
                explanation: "Going backwards in alphabet, numbers increase"
            }
        ];
    }

    // Screen management
    showScreen(screenName) {
        this.currentScreen = screenName;
        
        // Hide all screens
        this.startScreen.classList.remove('active');
        this.gameScreen.classList.remove('active');
        this.resultScreen.classList.remove('active');
        
        // Show selected screen
        switch(screenName) {
            case 'start':
                this.startScreen.classList.add('active');
                break;
            case 'game':
                this.gameScreen.classList.add('active');
                break;
            case 'result':
                this.resultScreen.classList.add('active');
                break;
        }
    }

    // Start new game
    startGame() {
        this.playerName = this.playerNameInput.value.trim();
        this.totalQuestions = parseInt(this.puzzleCountSelect.value);
        this.currentQuestion = 0;
        this.score = 0;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.skippedCount = 0;
        this.usedPuzzles = [];
        
        this.updateScore();
        this.showScreen('game');
        this.loadNextPuzzle();
    }

    // Load next puzzle
    loadNextPuzzle() {
        if (this.currentQuestion >= this.totalQuestions) {
            this.endGame();
            return;
        }

        this.currentQuestion++;
        this.isAnswered = false;
        
        // Get random unused puzzle
        let availablePuzzles = this.puzzleBank.filter(p => !this.usedPuzzles.includes(p));
        if (availablePuzzles.length === 0) {
            this.usedPuzzles = [];
            availablePuzzles = this.puzzleBank;
        }
        
        this.currentPuzzle = availablePuzzles[Math.floor(Math.random() * availablePuzzles.length)];
        this.usedPuzzles.push(this.currentPuzzle);
        
        this.renderPuzzle();
    }

    // Render puzzle on screen
    renderPuzzle() {
        // Update question counter
        this.questionNumberElement.textContent = this.currentQuestion;
        this.totalQuestionsElement.textContent = this.totalQuestions;
        
        // Update puzzle type
        this.puzzleTypeElement.textContent = this.currentPuzzle.type;
        
        // Update puzzle question
        this.puzzleQuestionElement.textContent = this.currentPuzzle.question;
        
        // Clear previous options
        this.puzzleOptionsElement.innerHTML = '';
        
        // Determine if MCQ or input
        if (this.currentPuzzle.options) {
            // MCQ mode - shuffle options for true randomization
            const shuffledOptions = this.shuffleArray(this.currentPuzzle.options);
            
            shuffledOptions.forEach((option, index) => {
                const button = document.createElement('button');
                button.className = 'option-btn';
                button.textContent = option;
                button.addEventListener('click', () => this.checkAnswer(option));
                this.puzzleOptionsElement.appendChild(button);
            });
        } else {
            // Input mode
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'answer-input';
            input.placeholder = 'Enter your answer';
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.checkAnswer(input.value.trim());
                }
            });
            this.puzzleOptionsElement.appendChild(input);
            input.focus();
        }
    }

    // Check answer
    checkAnswer(userAnswer) {
        if (this.isAnswered) return;
        
        this.isAnswered = true;
        const isCorrect = userAnswer.toLowerCase() === this.currentPuzzle.answer.toLowerCase();
        
        // Find the element that was clicked/used
        let targetElement;
        if (this.currentPuzzle.options) {
            // MCQ mode - find the button that was clicked
            const buttons = this.puzzleOptionsElement.querySelectorAll('.option-btn');
            buttons.forEach(btn => {
                if (btn.textContent === userAnswer) {
                    targetElement = btn;
                }
            });
        } else {
            // Input mode
            targetElement = this.puzzleOptionsElement.querySelector('.answer-input');
        }
        
        if (isCorrect) {
            this.correctCount++;
            this.score += 10;
            this.showScoreAnimation('+10', true);
            if (targetElement) {
                targetElement.classList.add('correct-glow');
            }
        } else {
            this.wrongCount++;
            this.score -= 5;
            this.showScoreAnimation('-5', false);
            if (targetElement) {
                targetElement.classList.add('wrong-glow');
            }
        }
        
        this.updateScore();
        
        // Auto-load next puzzle after delay
        setTimeout(() => {
            if (targetElement) {
                targetElement.classList.remove('correct-glow', 'wrong-glow');
            }
            this.loadNextPuzzle();
        }, 450);
    }

    // Skip current puzzle
    skipPuzzle() {
        if (this.isAnswered) return;
        
        this.isAnswered = true;
        this.skippedCount++;
        this.score -= 5;
        this.showScoreAnimation('-5', false);
        this.updateScore();
        
        // Auto-load next puzzle after delay
        setTimeout(() => {
            this.loadNextPuzzle();
        }, 450);
    }

    // Update score display
    updateScore() {
        this.scoreElement.textContent = this.score;
    }

    // Show score animation
    showScoreAnimation(text, isPositive) {
        const animation = document.createElement('div');
        animation.className = `score-animation ${isPositive ? 'positive' : 'negative'}`;
        animation.textContent = text;
        
        // Position near score element
        const scoreRect = this.scoreElement.getBoundingClientRect();
        animation.style.left = `${scoreRect.left + scoreRect.width / 2}px`;
        animation.style.top = `${scoreRect.top}px`;
        
        document.body.appendChild(animation);
        
        // Remove after animation
        setTimeout(() => {
            animation.remove();
        }, 1000);
    }

    // End game
    endGame() {
        // Update best score
        if (this.score > this.bestScore) {
            this.bestScore = this.score;
            localStorage.setItem('brainPuzzleBestScore', this.bestScore);
        }
        
        // Update result screen
        this.finalScoreElement.textContent = this.score;
        this.correctCountElement.textContent = this.correctCount;
        this.wrongCountElement.textContent = this.wrongCount;
        this.skippedCountElement.textContent = this.skippedCount;
        this.bestScoreElement.textContent = this.bestScore;
        
        this.showScreen('result');
    }

    // Go home
    goHome() {
        this.showScreen('start');
        this.playerNameInput.value = '';
        this.puzzleCountSelect.value = '20';
    }

    // Play again
    playAgain() {
        this.startGame();
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const game = new BrainPuzzleGame();
});
