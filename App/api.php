<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

// Database configuration
define('DB_FILE', 'scores.json');
define('MAX_SCORES', 1000);

// Initialize database file if it doesn't exist
if (!file_exists(DB_FILE)) {
    $initialData = [
        'scores' => [],
        'stats' => [
            'totalGames' => 0,
            'totalPlayers' => 0,
            'averageScore' => 0
        ]
    ];
    file_put_contents(DB_FILE, json_encode($initialData, JSON_PRETTY_PRINT));
}

// Read scores from JSON file
function readScores() {
    $data = json_decode(file_get_contents(DB_FILE), true);
    return $data ?: ['scores' => [], 'stats' => ['totalGames' => 0, 'totalPlayers' => 0, 'averageScore' => 0]];
}

// Write scores to JSON file
function writeScores($data) {
    // Keep only the last MAX_SCORES entries
    if (count($data['scores']) > MAX_SCORES) {
        $data['scores'] = array_slice($data['scores'], -MAX_SCORES);
    }
    return file_put_contents(DB_FILE, json_encode($data, JSON_PRETTY_PRINT)) !== false;
}

// Get action from request
$action = $_GET['action'] ?? '';

switch ($action) {
    case 'health':
        echo json_encode([
            'status' => 'OK',
            'timestamp' => date('c'),
            'version' => '1.0.0',
            'php_version' => PHP_VERSION
        ]);
        break;

    case 'leaderboard':
        $mode = $_GET['mode'] ?? 'all';
        $limit = (int)($_GET['limit'] ?? 10);
        
        $data = readScores();
        $scores = $data['scores'];
        
        // Filter by mode if specified
        if ($mode !== 'all') {
            $scores = array_filter($scores, function($score) use ($mode) {
                return $score['mode'] === $mode;
            });
        }
        
        // Sort by score (descending)
        usort($scores, function($a, $b) {
            return $b['score'] - $a['score'];
        });
        
        // Limit results
        $scores = array_slice($scores, 0, $limit);
        
        echo json_encode($scores);
        break;

    case 'submit':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
            break;
        }
        
        // Get POST data
        $playerName = trim($_POST['playerName'] ?? '');
        $score = (int)($_POST['score'] ?? 0);
        $mode = $_POST['mode'] ?? '';
        $accuracy = (int)($_POST['accuracy'] ?? 0);
        $correct = (int)($_POST['correct'] ?? 0);
        
        // Validate input
        if (empty($playerName) || !is_numeric($score) || empty($mode)) {
            http_response_code(400);
            echo json_encode([
                'error' => 'Invalid score data',
                'required' => ['playerName', 'score', 'mode']
            ]);
            break;
        }
        
        // Sanitize input
        $playerName = substr($playerName, 0, 30);
        $score = max(0, min(100, $score));
        $accuracy = max(0, min(100, $accuracy));
        $correct = max(0, min(10, $correct));
        
        // Create new score entry
        $newScore = [
            'id' => uniqid(),
            'player_name' => $playerName,
            'score' => $score,
            'mode' => $mode,
            'accuracy' => $accuracy,
            'correct' => $correct,
            'timestamp' => date('c')
        ];
        
        // Read current data
        $data = readScores();
        
        // Add new score
        $data['scores'][] = $newScore;
        
        // Update stats
        $data['stats']['totalGames']++;
        $totalGames = $data['stats']['totalGames'];
        $currentAvg = $data['stats']['averageScore'];
        $data['stats']['averageScore'] = (($currentAvg * ($totalGames - 1)) + $score) / $totalGames;
        
        // Count unique players
        $uniquePlayers = array_unique(array_map(function($s) { return $s['player_name']; }, $data['scores']));
        $data['stats']['totalPlayers'] = count($uniquePlayers);
        
        // Save data
        if (writeScores($data)) {
            // Get updated leaderboard
            $leaderboard = $data['scores'];
            usort($leaderboard, function($a, $b) {
                return $b['score'] - $a['score'];
            });
            $leaderboard = array_slice($leaderboard, 0, 10);
            
            echo json_encode([
                'success' => true,
                'scoreId' => $newScore['id'],
                'leaderboard' => $leaderboard,
                'stats' => $data['stats']
            ]);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to save score']);
        }
        break;

    case 'player':
        $playerName = trim($_GET['name'] ?? '');
        
        if (empty($playerName)) {
            http_response_code(400);
            echo json_encode(['error' => 'Player name required']);
            break;
        }
        
        $data = readScores();
        $playerScores = array_filter($data['scores'], function($score) use ($playerName) {
            return strtolower($score['player_name']) === strtolower($playerName);
        });
        
        if (empty($playerScores)) {
            echo json_encode([
                'playerName' => $playerName,
                'gamesPlayed' => 0,
                'bestScore' => 0,
                'averageScore' => 0,
                'favoriteMode' => null
            ]);
            break;
        }
        
        $bestScore = max(array_column($playerScores, 'score'));
        $averageScore = array_sum(array_column($playerScores, 'score')) / count($playerScores);
        
        // Find favorite mode
        $modeCounts = [];
        foreach ($playerScores as $score) {
            $mode = $score['mode'];
            $modeCounts[$mode] = ($modeCounts[$mode] ?? 0) + 1;
        }
        $favoriteMode = array_keys($modeCounts, max($modeCounts))[0] ?? null;
        
        // Get recent games (last 5)
        usort($playerScores, function($a, $b) {
            return strtotime($b['timestamp']) - strtotime($a['timestamp']);
        });
        $recentGames = array_slice($playerScores, 0, 5);
        
        echo json_encode([
            'playerName' => $playerName,
            'gamesPlayed' => count($playerScores),
            'bestScore' => $bestScore,
            'averageScore' => round($averageScore, 2),
            'favoriteMode' => $favoriteMode,
            'recentGames' => $recentGames
        ]);
        break;

    case 'stats':
        $data = readScores();
        $scores = $data['scores'];
        
        $modeStats = [];
        $modes = ['mcq', 'truefalse', 'puzzle'];
        
        foreach ($modes as $mode) {
            $modeScores = array_filter($scores, function($score) use ($mode) {
                return $score['mode'] === $mode;
            });
            
            if (!empty($modeScores)) {
                $modeStats[$mode] = [
                    'gamesPlayed' => count($modeScores),
                    'averageScore' => round(array_sum(array_column($modeScores, 'score')) / count($modeScores), 2),
                    'bestScore' => max(array_column($modeScores, 'score'))
                ];
            } else {
                $modeStats[$mode] = [
                    'gamesPlayed' => 0,
                    'averageScore' => 0,
                    'bestScore' => 0
                ];
            }
        }
        
        echo json_encode([
            'totalGames' => $data['stats']['totalGames'],
            'totalPlayers' => $data['stats']['totalPlayers'],
            'averageScore' => round($data['stats']['averageScore'], 2),
            'modeStats' => $modeStats,
            'totalScores' => count($scores)
        ]);
        break;

    case 'cleanup':
        $daysOld = (int)($_GET['days'] ?? 30);
        $cutoffDate = new DateTime();
        $cutoffDate->sub(new DateInterval("P{$daysOld}D"));
        
        $data = readScores();
        $beforeCount = count($data['scores']);
        
        $data['scores'] = array_filter($data['scores'], function($score) use ($cutoffDate) {
            return new DateTime($score['timestamp']) >= $cutoffDate;
        });
        
        $deletedCount = $beforeCount - count($data['scores']);
        
        if (writeScores($data)) {
            echo json_encode([
                'deletedScores' => $deletedCount,
                'remainingScores' => count($data['scores']),
                'cutoffDate' => $cutoffDate->format('c')
            ]);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to cleanup scores']);
        }
        break;

    default:
        http_response_code(404);
        echo json_encode(['error' => 'Action not found']);
        break;
}
?>
