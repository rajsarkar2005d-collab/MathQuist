const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory storage (for free hosting without database)
let scores = [];
let gameStats = {
    totalGames: 0,
    totalPlayers: 0,
    averageScore: 0
};

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Get leaderboard
app.get('/api/leaderboard', (req, res) => {
    const { mode = 'all', limit = 10 } = req.query;
    
    let filteredScores = scores;
    if (mode !== 'all') {
        filteredScores = scores.filter(score => score.mode === mode);
    }
    
    // Sort by score (descending) and limit results
    const leaderboard = filteredScores
        .sort((a, b) => b.score - a.score)
        .slice(0, parseInt(limit));
    
    res.json(leaderboard);
});

// Submit score
app.post('/api/scores', (req, res) => {
    try {
        const { playerName, score, mode, accuracy, correct } = req.body;
        
        // Validate input
        if (!playerName || typeof score !== 'number' || !mode) {
            return res.status(400).json({ 
                error: 'Invalid score data',
                required: ['playerName', 'score', 'mode']
            });
        }
        
        // Create new score entry
        const newScore = {
            id: uuidv4(),
            playerName: playerName.substring(0, 30), // Limit name length
            score: Math.max(0, Math.min(100, score)), // Clamp score between 0-100
            mode: mode,
            accuracy: Math.max(0, Math.min(100, accuracy || 0)),
            correct: Math.max(0, Math.min(10, correct || 0)),
            timestamp: new Date().toISOString()
        };
        
        // Add to scores array
        scores.push(newScore);
        
        // Keep only last 1000 scores to prevent memory issues
        if (scores.length > 1000) {
            scores = scores.slice(-1000);
        }
        
        // Update game stats
        gameStats.totalGames++;
        gameStats.averageScore = (gameStats.averageScore * (gameStats.totalGames - 1) + score) / gameStats.totalGames;
        
        // Return success with updated leaderboard
        const leaderboard = scores
            .sort((a, b) => b.score - a.score)
            .slice(0, 10);
        
        res.json({ 
            success: true, 
            scoreId: newScore.id,
            leaderboard: leaderboard,
            stats: gameStats
        });
        
    } catch (error) {
        console.error('Error submitting score:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get player statistics
app.get('/api/player/:name', (req, res) => {
    const { name } = req.params;
    const playerScores = scores.filter(score => 
        score.playerName.toLowerCase() === name.toLowerCase()
    );
    
    if (playerScores.length === 0) {
        return res.json({ 
            playerName: name,
            gamesPlayed: 0,
            bestScore: 0,
            averageScore: 0,
            favoriteMode: null
        });
    }
    
    const bestScore = Math.max(...playerScores.map(s => s.score));
    const averageScore = playerScores.reduce((sum, s) => sum + s.score, 0) / playerScores.length;
    
    // Find favorite mode
    const modeCounts = {};
    playerScores.forEach(score => {
        modeCounts[score.mode] = (modeCounts[score.mode] || 0) + 1;
    });
    const favoriteMode = Object.keys(modeCounts).reduce((a, b) => 
        modeCounts[a] > modeCounts[b] ? a : b
    );
    
    res.json({
        playerName: name,
        gamesPlayed: playerScores.length,
        bestScore,
        averageScore: Math.round(averageScore * 100) / 100,
        favoriteMode,
        recentGames: playerScores.slice(-5).reverse()
    });
});

// Get game statistics
app.get('/api/stats', (req, res) => {
    const modeStats = {};
    ['mcq', 'truefalse', 'puzzle'].forEach(mode => {
        const modeScores = scores.filter(score => score.mode === mode);
        modeStats[mode] = {
            gamesPlayed: modeScores.length,
            averageScore: modeScores.length > 0 
                ? Math.round((modeScores.reduce((sum, s) => sum + s.score, 0) / modeScores.length) * 100) / 100
                : 0,
            bestScore: modeScores.length > 0 ? Math.max(...modeScores.map(s => s.score)) : 0
        };
    });
    
    res.json({
        ...gameStats,
        modeStats,
        totalScores: scores.length
    });
});

// Delete old scores (cleanup endpoint for maintenance)
app.delete('/api/cleanup', (req, res) => {
    const daysOld = parseInt(req.query.days) || 30;
    const cutoffDate = new Date(Date.now() - daysOld * 24 * 60 * 60 * 1000);
    
    const beforeCount = scores.length;
    scores = scores.filter(score => new Date(score.timestamp) > cutoffDate);
    const deletedCount = beforeCount - scores.length;
    
    res.json({
        deletedScores: deletedCount,
        remainingScores: scores.length,
        cutoffDate: cutoffDate.toISOString()
    });
});

// Serve static files (for serving the game itself)
app.use(express.static('public'));

// Catch-all handler for SPA routing
app.get('*', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Start server
app.listen(PORT, () => {
    console.log(`Math Wizards Server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
    console.log(`Leaderboard: http://localhost:${PORT}/api/leaderboard`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received, shutting down gracefully');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('SIGINT received, shutting down gracefully');
    process.exit(0);
});
