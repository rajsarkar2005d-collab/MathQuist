<?php
session_start();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Math Wizards - PHP Online Math Game</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Poppins', sans-serif;
            background: #121212;
            color: #FFFFFF;
            min-height: 100vh;
            overflow-x: hidden;
        }

        .container {
            display: flex;
            flex-direction: column;
            min-height: 100vh;
            padding: 20px;
            max-width: 500px;
            margin: 0 auto;
        }

        /* Home Screen Styles */
        .home-screen {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            flex: 1;
            text-align: center;
        }

        .title {
            font-size: 48px;
            font-weight: 700;
            color: #FFFFFF;
            margin-bottom: 10px;
            text-shadow: 0 0 20px rgba(0, 229, 255, 0.7);
            animation: glow 2s ease-in-out infinite alternate;
        }

        @keyframes glow {
            from { text-shadow: 0 0 20px rgba(0, 229, 255, 0.7); }
            to { text-shadow: 0 0 30px rgba(0, 229, 255, 0.9), 0 0 40px rgba(0, 229, 255, 0.5); }
        }

        .subtitle {
            font-size: 18px;
            color: #A0A0A0;
            margin-bottom: 20px;
        }

        .player-info {
            background: rgba(30, 30, 46, 0.8);
            border-radius: 15px;
            padding: 15px;
            margin-bottom: 30px;
            border: 1px solid rgba(0, 229, 255, 0.3);
        }

        .player-name {
            font-size: 16px;
            color: #00E5FF;
            margin-bottom: 10px;
        }

        .name-input {
            background: rgba(46, 48, 71, 0.7);
            border: 1px solid rgba(0, 229, 255, 0.5);
            border-radius: 8px;
            padding: 8px 12px;
            color: #FFFFFF;
            font-size: 14px;
            width: 200px;
            text-align: center;
        }

        .name-input:focus {
            outline: none;
            border-color: #00E5FF;
            box-shadow: 0 0 10px rgba(0, 229, 255, 0.3);
        }

        .modes-container {
            width: 100%;
            max-width: 400px;
        }

        .mode-button {
            background: rgba(30, 30, 46, 0.8);
            border: 2px solid;
            border-radius: 25px;
            padding: 20px;
            margin: 10px 0;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 5px rgba(0, 0, 0, 0.3);
        }

        .mode-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.4);
        }

        .mode-button.mcq { border-color: #00E5FF; }
        .mode-button.truefalse { border-color: #2EFFA8; }
        .mode-button.puzzle { border-color: #A66BFF; }

        .mode-text {
            font-size: 22px;
            font-weight: 600;
            text-align: center;
        }

        .mode-button.mcq .mode-text { color: #00E5FF; }
        .mode-button.truefalse .mode-text { color: #2EFFA8; }
        .mode-button.puzzle .mode-text { color: #A66BFF; }

        .leaderboard-button {
            background: rgba(166, 107, 255, 0.2);
            border: 2px solid #A66BFF;
            border-radius: 20px;
            padding: 12px 24px;
            margin-top: 20px;
            cursor: pointer;
            transition: all 0.3s ease;
            color: #A66BFF;
            font-weight: 600;
            font-size: 16px;
        }

        .leaderboard-button:hover {
            background: rgba(166, 107, 255, 0.3);
            transform: translateY(-1px);
        }

        /* Leaderboard Screen */
        .leaderboard-screen {
            display: none;
            flex-direction: column;
            flex: 1;
        }

        .leaderboard-header {
            text-align: center;
            margin-bottom: 30px;
        }

        .leaderboard-title {
            font-size: 32px;
            font-weight: 700;
            color: #A66BFF;
            margin-bottom: 10px;
        }

        .leaderboard-list {
            background: rgba(31, 31, 51, 0.7);
            border-radius: 20px;
            padding: 20px;
            flex: 1;
            overflow-y: auto;
        }

        .leaderboard-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 15px;
            margin: 8px 0;
            background: rgba(46, 48, 71, 0.7);
            border-radius: 12px;
            border-left: 4px solid;
        }

        .leaderboard-item:nth-child(1) { border-left-color: #FFD700; }
        .leaderboard-item:nth-child(2) { border-left-color: #C0C0C0; }
        .leaderboard-item:nth-child(3) { border-left-color: #CD7F32; }
        .leaderboard-item:nth-child(n+4) { border-left-color: #A66BFF; }

        .rank {
            font-size: 18px;
            font-weight: 700;
            color: #FFFFFF;
            width: 30px;
        }

        .player-info-item {
            flex: 1;
            margin: 0 15px;
        }

        .player-name-item {
            font-size: 16px;
            font-weight: 600;
            color: #FFFFFF;
        }

        .player-mode {
            font-size: 12px;
            color: #A0A0A0;
            margin-top: 2px;
        }

        .score-item {
            font-size: 20px;
            font-weight: 700;
            color: #00E5FF;
        }

        /* Game Screen Styles */
        .game-screen {
            display: none;
            flex-direction: column;
            flex: 1;
        }

        .header {
            margin-top: 40px;
            margin-bottom: 30px;
            text-align: center;
        }

        .score {
            font-size: 48px;
            font-weight: 700;
            color: #00E5FF;
            text-shadow: 0 0 15px rgba(0, 229, 255, 0.5);
            animation: scorePopup 0.3s ease;
        }

        @keyframes scorePopup {
            0% { transform: scale(1); }
            50% { transform: scale(1.3); }
            100% { transform: scale(1); }
        }

        .timer-container {
            width: 100%;
            height: 10px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 5px;
            margin-top: 10px;
            overflow: hidden;
        }

        .timer {
            height: 100%;
            background: #2EFFA8;
            border-radius: 5px;
            transition: width 1s linear;
        }

        .content {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .question-container {
            background: rgba(31, 31, 51, 0.7);
            border-radius: 20px;
            padding: 25px;
            text-align: center;
            box-shadow: 0 4px 5px rgba(0, 0, 0, 0.3);
            width: 100%;
            max-width: 400px;
        }

        .question-text {
            font-size: 32px;
            font-weight: 600;
            color: #FFFFFF;
            margin-bottom: 30px;
        }

        .options-container {
            width: 100%;
        }

        .option-button {
            background: rgba(46, 48, 71, 0.7);
            border: 2px solid;
            border-radius: 15px;
            padding: 15px;
            margin: 8px 0;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 2px 3px rgba(0, 0, 0, 0.3);
        }

        .option-button:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
        }

        .option-button:nth-child(1) { border-color: #00E5FF; box-shadow: 0 2px 3px rgba(0, 229, 255, 0.3); }
        .option-button:nth-child(2) { border-color: #2EFFA8; box-shadow: 0 2px 3px rgba(46, 255, 168, 0.3); }
        .option-button:nth-child(3) { border-color: #A66BFF; box-shadow: 0 2px 3px rgba(166, 107, 255, 0.3); }
        .option-button:nth-child(4) { border-color: #FFE066; box-shadow: 0 2px 3px rgba(255, 224, 102, 0.3); }

        .option-text {
            font-size: 22px;
            font-weight: 500;
            color: #FFFFFF;
        }

        .footer {
            margin-top: 20px;
            text-align: center;
        }

        .question-counter {
            font-size: 16px;
            color: #A0A0A0;
        }

        /* Result Screen Styles */
        .result-screen {
            display: none;
            flex-direction: column;
            flex: 1;
            align-items: center;
            justify-content: center;
        }

        .result-content {
            width: 100%;
            max-width: 400px;
            background: rgba(31, 31, 51, 0.9);
            border-radius: 25px;
            padding: 30px;
            text-align: center;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
            animation: fadeInScale 0.8s ease;
        }

        @keyframes fadeInScale {
            from {
                opacity: 0;
                transform: scale(0.7);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        .result-title {
            font-size: 36px;
            font-weight: 700;
            color: #FFFFFF;
            margin-bottom: 20px;
        }

        .score-container {
            text-align: center;
            margin: 20px 0;
        }

        .score-label {
            font-size: 18px;
            color: #A0A0A0;
            margin-bottom: 5px;
        }

        .result-score {
            font-size: 72px;
            font-weight: 700;
            text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3);
            animation: countUp 1.5s ease;
        }

        @keyframes countUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .result-message {
            font-size: 24px;
            font-weight: 600;
            margin-top: 5px;
            text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.2);
        }

        .stats-container {
            display: flex;
            justify-content: space-around;
            width: 100%;
            margin: 30px 0;
            padding: 0 10px;
        }

        .stat-item {
            text-align: center;
            flex: 1;
        }

        .stat-value {
            font-size: 28px;
            font-weight: 700;
            color: #FFFFFF;
            margin-bottom: 5px;
        }

        .stat-label {
            font-size: 14px;
            color: #A0A0A0;
        }

        .button-container {
            width: 100%;
            margin-top: 10px;
        }

        .button {
            border-radius: 15px;
            padding: 16px;
            text-align: center;
            cursor: pointer;
            transition: all 0.3s ease;
            margin: 8px 0;
            font-weight: 600;
            font-size: 18px;
            box-shadow: 0 2px 3px rgba(0, 0, 0, 0.2);
        }

        .button:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
        }

        .primary-button {
            background: #00E5FF;
            color: #121212;
        }

        .secondary-button {
            background: transparent;
            border: 2px solid #2EFFA8;
            color: #FFFFFF;
        }

        .shake {
            animation: shake 0.3s ease;
        }

        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }

        .fade-out {
            animation: fadeOut 0.2s ease;
        }

        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }

        .fade-in {
            animation: fadeIn 0.2s ease;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .connection-status {
            position: fixed;
            top: 10px;
            right: 10px;
            padding: 5px 10px;
            border-radius: 5px;
            font-size: 12px;
            font-weight: 600;
        }

        .online {
            background: rgba(46, 255, 168, 0.2);
            color: #2EFFA8;
            border: 1px solid #2EFFA8;
        }

        .offline {
            background: rgba(255, 224, 102, 0.2);
            color: #FFE066;
            border: 1px solid #FFE066;
        }

        .php-info {
            position: fixed;
            bottom: 10px;
            left: 10px;
            font-size: 10px;
            color: #666;
            opacity: 0.7;
        }
    </style>
</head>
<body>
    <div class="connection-status" id="connectionStatus">PHP Server Online</div>
    
    <div class="container">
        <!-- Home Screen -->
        <div class="home-screen" id="homeScreen">
            <h1 class="title">Math Wizards</h1>
            <p class="subtitle">Choose your challenge!</p>
            
            <div class="player-info">
                <div class="player-name">Player Name</div>
                <input type="text" class="name-input" id="playerNameInput" placeholder="Enter your name" maxlength="20">
            </div>
            
            <div class="modes-container">
                <button class="mode-button mcq" onclick="startGame('mcq')">
                    <div class="mode-text">MCQ Challenge</div>
                </button>
                <button class="mode-button truefalse" onclick="startGame('truefalse')">
                    <div class="mode-text">True or False</div>
                </button>
                <button class="mode-button puzzle" onclick="startGame('puzzle')">
                    <div class="mode-text">Brain Puzzles</div>
                </button>
            </div>
            
            <button class="leaderboard-button" onclick="showLeaderboard()">View Leaderboard</button>
        </div>

        <!-- Leaderboard Screen -->
        <div class="leaderboard-screen" id="leaderboardScreen">
            <div class="leaderboard-header">
                <h2 class="leaderboard-title">🏆 Global Leaderboard</h2>
            </div>
            <div class="leaderboard-list" id="leaderboardList">
                <!-- Leaderboard items will be populated here -->
            </div>
            <div class="button-container">
                <button class="button primary-button" onclick="showHome()">Back to Home</button>
            </div>
        </div>

        <!-- Game Screen -->
        <div class="game-screen" id="gameScreen">
            <div class="header">
                <div class="score" id="score">0</div>
                <div class="timer-container">
                    <div class="timer" id="timer"></div>
                </div>
            </div>
            <div class="content">
                <div class="question-container" id="questionContainer">
                    <div class="question-text" id="questionText"></div>
                    <div class="options-container" id="optionsContainer"></div>
                </div>
            </div>
            <div class="footer">
                <div class="question-counter" id="questionCounter"></div>
            </div>
        </div>

        <!-- Result Screen -->
        <div class="result-screen" id="resultScreen">
            <div class="result-content">
                <h2 class="result-title">Game Over!</h2>
                <div class="score-container">
                    <div class="score-label">Your Score</div>
                    <div class="result-score" id="resultScore"></div>
                    <div class="result-message" id="resultMessage"></div>
                </div>
                <div class="stats-container">
                    <div class="stat-item">
                        <div class="stat-value" id="correctCount"></div>
                        <div class="stat-label">Correct</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value" id="incorrectCount"></div>
                        <div class="stat-label">Incorrect</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value" id="accuracy"></div>
                        <div class="stat-label">Accuracy</div>
                    </div>
                </div>
                <div class="button-container">
                    <button class="button primary-button" onclick="resetGame()">Play Again</button>
                    <button class="button secondary-button" onclick="shareScore()">Share Score</button>
                </div>
            </div>
        </div>
    </div>

    <div class="php-info">Powered by PHP</div>

    <script>
        let currentMode = null;
        let currentQuestion = 0;
        let score = 0;
        let timeLeft = 5;
        let questions = [];
        let timerInterval = null;
        let gameOver = false;
        let playerName = '';

        // Initialize player name
        function initializePlayer() {
            const savedName = localStorage.getItem('mathGamePlayerName');
            if (savedName) {
                playerName = savedName;
                document.getElementById('playerNameInput').value = savedName;
            }
            
            document.getElementById('playerNameInput').addEventListener('change', (e) => {
                playerName = e.target.value || 'Anonymous';
                localStorage.setItem('mathGamePlayerName', playerName);
            });
        }

        // PHP API functions
        async function submitScore(scoreData) {
            try {
                const formData = new FormData();
                formData.append('playerName', scoreData.playerName);
                formData.append('score', scoreData.score);
                formData.append('mode', scoreData.mode);
                formData.append('accuracy', scoreData.accuracy);
                formData.append('correct', scoreData.correct);

                const response = await fetch('api.php?action=submit', {
                    method: 'POST',
                    body: formData
                });
                
                const result = await response.json();
                return result;
            } catch (error) {
                console.log('PHP API error, using local storage');
                // Fallback to local storage
                let scores = JSON.parse(localStorage.getItem('mathGameScores') || '[]');
                scores.push(scoreData);
                scores.sort((a, b) => b.score - a.score);
                scores = scores.slice(0, 100);
                localStorage.setItem('mathGameScores', JSON.stringify(scores));
                return { success: true, scores: scores };
            }
        }

        async function getLeaderboard(mode = 'all') {
            try {
                const response = await fetch(`api.php?action=leaderboard&mode=${mode}&limit=10`);
                return await response.json();
            } catch (error) {
                console.log('PHP API error, using local storage');
                return JSON.parse(localStorage.getItem('mathGameScores') || '[]');
            }
        }

        function showScreen(screenId) {
            document.querySelectorAll('.home-screen, .game-screen, .result-screen, .leaderboard-screen').forEach(screen => {
                screen.style.display = 'none';
            });
            document.getElementById(screenId).style.display = 'flex';
        }

        function showHome() {
            showScreen('homeScreen');
        }

        async function showLeaderboard() {
            showScreen('leaderboardScreen');
            const leaderboard = await getLeaderboard();
            displayLeaderboard(leaderboard);
        }

        function displayLeaderboard(leaderboardData) {
            const leaderboardList = document.getElementById('leaderboardList');
            
            if (leaderboardData.length === 0) {
                leaderboardList.innerHTML = '<div style="text-align: center; color: #A0A0A0; padding: 40px;">No scores yet. Be the first to play!</div>';
                return;
            }

            leaderboardList.innerHTML = leaderboardData.map((entry, index) => `
                <div class="leaderboard-item">
                    <div class="rank">#${index + 1}</div>
                    <div class="player-info-item">
                        <div class="player-name-item">${entry.player_name}</div>
                        <div class="player-mode">${entry.mode}</div>
                    </div>
                    <div class="score-item">${entry.score}</div>
                </div>
            `).join('');
        }

        function startGame(mode) {
            playerName = document.getElementById('playerNameInput').value || 'Anonymous';
            localStorage.setItem('mathGamePlayerName', playerName);
            
            currentMode = mode;
            currentQuestion = 0;
            score = 0;
            timeLeft = 5;
            gameOver = false;
            questions = generateQuestions(mode);
            
            showScreen('gameScreen');
            updateScore();
            displayQuestion();
            startTimer();
        }

        function generateQuestions(mode) {
            const questions = [];
            const count = 10;
            
            for (let i = 0; i < count; i++) {
                let question, answer, options = [];
                
                switch(mode) {
                    case 'mcq':
                        const a = Math.floor(Math.random() * 20) + 10;
                        const b = Math.floor(Math.random() * 10) + 1;
                        const operators = ['+', '-', '*', '/'];
                        const op = operators[Math.floor(Math.random() * operators.length)];
                        
                        question = `${a} ${op} ${b}`;
                        answer = eval(question).toFixed(2);
                        
                        options = [answer];
                        while (options.length < 4) {
                            const randomOffset = (Math.random() * 10 + 1) * (Math.random() > 0.5 ? 1 : -1);
                            const option = (parseFloat(answer) + randomOffset).toFixed(2);
                            if (!options.includes(option)) {
                                options.push(option);
                            }
                        }
                        
                        options = options.sort(() => Math.random() - 0.5);
                        break;
                        
                    case 'truefalse':
                        const num1 = Math.floor(Math.random() * 20) + 1;
                        const num2 = Math.floor(Math.random() * 10) + 1;
                        const operator = ['+', '-', '*', '/'][Math.floor(Math.random() * 4)];
                        const correctAnswer = eval(`${num1}${operator}${num2}`);
                        const isTrue = Math.random() > 0.5;
                        
                        if (isTrue) {
                            question = `${num1} ${operator} ${num2} = ${correctAnswer.toFixed(2)}`;
                            answer = 'True';
                        } else {
                            const wrongAnswer = correctAnswer + (Math.random() * 10 + 1) * (Math.random() > 0.5 ? 1 : -1);
                            question = `${num1} ${operator} ${num2} = ${wrongAnswer.toFixed(2)}`;
                            answer = 'False';
                        }
                        
                        options = ['True', 'False'];
                        break;
                        
                    case 'puzzle':
                        const puzzleType = Math.floor(Math.random() * 3);
                        
                        if (puzzleType === 0) {
                            const start = Math.floor(Math.random() * 5) + 1;
                            const multiplier = Math.floor(Math.random() * 3) + 2;
                            const sequence = [start];
                            
                            for (let j = 1; j < 5; j++) {
                                sequence.push(sequence[j-1] * multiplier);
                            }
                            
                            const hiddenIndex = Math.floor(Math.random() * 5);
                            answer = sequence[hiddenIndex].toString();
                            sequence[hiddenIndex] = '?';
                            question = sequence.join(' → ');
                            
                            options = [answer];
                            while (options.length < 4) {
                                const option = Math.floor(Math.random() * 50) + 1;
                                if (!options.includes(option.toString())) {
                                    options.push(option.toString());
                                }
                            }
                            
                            options = options.sort(() => Math.random() - 0.5);
                        } else if (puzzleType === 1) {
                            const x = Math.floor(Math.random() * 10) + 1;
                            const a = Math.floor(Math.random() * 5) + 1;
                            const b = Math.floor(Math.random() * 10) + 1;
                            const result = a * x + b;
                            
                            question = `? × ${a} + ${b} = ${result}`;
                            answer = x.toString();
                            
                            options = [answer];
                            while (options.length < 4) {
                                const option = Math.floor(Math.random() * 10) + 1;
                                if (!options.includes(option.toString())) {
                                    options.push(option.toString());
                                }
                            }
                            
                            options = options.sort(() => Math.random() - 0.5);
                        } else {
                            const pattern = [1, 4, 9, 16, '?'];
                            answer = '25';
                            question = pattern.join(', ');
                            options = ['16', '20', '25', '30'];
                        }
                        break;
                }
                
                questions.push({
                    id: i,
                    question,
                    answer,
                    options,
                    mode
                });
            }
            
            return questions;
        }

        function displayQuestion() {
            if (questions.length === 0) return;
            
            const question = questions[currentQuestion];
            document.getElementById('questionText').textContent = question.question;
            
            const optionsContainer = document.getElementById('optionsContainer');
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const button = document.createElement('button');
                button.className = 'option-button';
                button.innerHTML = `<div class="option-text">${option}</div>`;
                button.onclick = () => handleAnswer(option);
                optionsContainer.appendChild(button);
            });
            
            document.getElementById('questionCounter').textContent = 
                `Question ${currentQuestion + 1} of ${questions.length}`;
        }

        function handleAnswer(selectedOption) {
            if (gameOver) return;
            
            clearInterval(timerInterval);
            
            const isCorrect = selectedOption === questions[currentQuestion].answer;
            
            if (isCorrect) {
                score += 10;
                updateScore();
                animateScore();
            } else if (selectedOption !== null) {
                score = Math.max(0, score - 5);
                updateScore();
                shakeQuestion();
            }
            
            const isLastQuestion = currentQuestion === questions.length - 1;
            
            if (isLastQuestion) {
                gameOver = true;
                showResult();
            } else {
                fadeOutQuestion(() => {
                    currentQuestion++;
                    timeLeft = 5;
                    displayQuestion();
                    startTimer();
                    fadeInQuestion();
                });
            }
        }

        function startTimer() {
            timeLeft = 5;
            updateTimer();
            
            timerInterval = setInterval(() => {
                timeLeft--;
                updateTimer();
                
                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    handleAnswer(null);
                }
            }, 1000);
        }

        function updateTimer() {
            const timerElement = document.getElementById('timer');
            timerElement.style.width = `${(timeLeft / 5) * 100}%`;
        }

        function updateScore() {
            document.getElementById('score').textContent = score;
        }

        function animateScore() {
            const scoreElement = document.getElementById('score');
            scoreElement.style.animation = 'none';
            setTimeout(() => {
                scoreElement.style.animation = 'scorePopup 0.3s ease';
            }, 10);
        }

        function shakeQuestion() {
            const container = document.getElementById('questionContainer');
            container.classList.add('shake');
            setTimeout(() => {
                container.classList.remove('shake');
            }, 300);
        }

        function fadeOutQuestion(callback) {
            const container = document.getElementById('questionContainer');
            container.classList.add('fade-out');
            setTimeout(() => {
                container.classList.remove('fade-out');
                callback();
            }, 200);
        }

        function fadeInQuestion() {
            const container = document.getElementById('questionContainer');
            container.classList.add('fade-in');
            setTimeout(() => {
                container.classList.remove('fade-in');
            }, 200);
        }

        async function showResult() {
            clearInterval(timerInterval);
            showScreen('resultScreen');
            
            document.getElementById('resultScore').textContent = score;
            
            const message = getResultMessage();
            const color = getResultColor();
            document.getElementById('resultMessage').textContent = message;
            document.getElementById('resultMessage').style.color = color;
            document.getElementById('resultScore').style.color = color;
            
            const correct = Math.ceil(score / 10);
            const incorrect = 10 - correct;
            const accuracy = Math.round((correct / 10) * 100);
            
            document.getElementById('correctCount').textContent = correct;
            document.getElementById('incorrectCount').textContent = incorrect;
            document.getElementById('accuracy').textContent = accuracy + '%';

            // Submit score to PHP server
            const scoreData = {
                playerName: playerName,
                score: score,
                mode: currentMode,
                accuracy: accuracy,
                correct: correct,
                timestamp: new Date().toISOString()
            };

            await submitScore(scoreData);
        }

        function getResultMessage() {
            if (score >= 90) return 'Math Genius! 🎯';
            if (score >= 70) return 'Excellent Work! 👏';
            if (score >= 50) return 'Good Job! 😊';
            if (score >= 30) return 'Keep Practicing! 💪';
            return 'Try Again! 🤓';
        }

        function getResultColor() {
            if (score >= 90) return '#2EFFA8';
            if (score >= 70) return '#00E5FF';
            if (score >= 50) return '#A66BFF';
            return '#FFE066';
        }

        function resetGame() {
            showScreen('homeScreen');
        }

        function shareScore() {
            const text = `I scored ${score} points in Math Wizards PHP! Can you beat my score? 🚀 #MathWizardsPHP`;
            
            if (navigator.share) {
                navigator.share({
                    title: 'Math Wizards PHP Score',
                    text: text
                }).catch(err => console.log('Error sharing:', err));
            } else {
                // Fallback: copy to clipboard
                navigator.clipboard.writeText(text).then(() => {
                    alert('Score copied to clipboard!');
                }).catch(err => console.log('Error copying:', err));
            }
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            initializePlayer();
            showScreen('homeScreen');
        });
    </script>
</body>
</html>
