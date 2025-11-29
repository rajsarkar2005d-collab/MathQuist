# Math Wizards PHP - Deployment Guide

## 🐘 PHP Version Features

Your Math Wizards game is now converted to PHP with enhanced features:

- **Pure PHP backend** - No Node.js required
- **JSON file storage** - No database needed for free hosting
- **RESTful API** - Complete backend functionality
- **Cross-platform** - Works on any PHP hosting
- **Lightweight** - Fast loading and minimal resources

## 📁 File Structure

```
App/
├── math-game.php          # Main game file (HTML + PHP)
├── api.php               # Backend API (all endpoints)
├── scores.json           # Database file (auto-created)
└── PHP-DEPLOYMENT.md     # This guide
```

## 🚀 Free PHP Hosting Options

### 1. **InfinityFree** (Recommended)
- **Completely free** PHP hosting
- **No ads** on your domain
- **MySQL available** (optional upgrade)
- **FTP access** for easy uploads

**Steps:**
1. Sign up at [infinityfree.com](https://infinityfree.com)
2. Create a new account and website
3. Upload files via FTP or File Manager
4. Your site will be live instantly

### 2. **000Webhost**
- **Free PHP hosting** with 300MB storage
- **MySQL database** included
- **Custom domain** support
- **Automatic SSL** certificate

**Steps:**
1. Register at [000webhost.com](https://www.000webhost.com)
2. Create a new website
3. Upload your files
4. Access via provided subdomain

### 3. **FreeHosting.io**
- **Unlimited bandwidth** 
- **PHP 8.0+** support
- **Free SSL** certificate
- **No forced ads**

**Steps:**
1. Sign up at [freehosting.io](https://www.freehosting.io)
2. Choose free hosting plan
3. Upload your files
4. Configure domain

### 4. **GitHub Pages + PHP (Advanced)**
- **Free static hosting**
- **Custom domain** support
- **Git-based deployment**
- **Requires PHP workaround**

## 🔧 Local Development

### Using XAMPP (Windows/Mac/Linux)
1. Download XAMPP from [apachefriends.org](https://www.apachefriends.org)
2. Install and start Apache server
3. Place files in `htdocs/math-game/` folder
4. Access at `http://localhost/math-game/`

### Using MAMP (Mac)
1. Download MAMP from [mamp.info](https://www.mamp.info)
2. Start Apache server
3. Place files in `htdocs/` folder
4. Access at `http://localhost:8888/`

### Using Docker
```bash
docker run -d -p 8080:80 -v "$(pwd)":/var/www/html php:apache
```

## 🌐 API Endpoints

### GET `api.php?action=health`
Health check endpoint
```json
{
  "status": "OK",
  "timestamp": "2025-11-25T10:37:00+00:00",
  "version": "1.0.0",
  "php_version": "8.1.0"
}
```

### GET `api.php?action=leaderboard&mode=all&limit=10`
Get top scores
```json
[
  {
    "id": "unique_id",
    "player_name": "Player",
    "score": 100,
    "mode": "mcq",
    "accuracy": 100,
    "correct": 10,
    "timestamp": "2025-11-25T10:37:00+00:00"
  }
]
```

### POST `api.php?action=submit`
Submit new score
```php
// Form data:
playerName=Player&score=85&mode=mcq&accuracy=85&correct=8
```

### GET `api.php?action=player&name=Player`
Get player statistics
### GET `api.php?action=stats`
Get game statistics
### GET `api.php?action=cleanup&days=30`
Clean old scores (admin)

## 📊 Database (JSON File Storage)

The PHP version uses a **JSON file database** (`scores.json`) for simplicity:

**Advantages:**
- ✅ No database setup required
- ✅ Works on all PHP hosting
- ✅ Easy backup and migration
- ✅ Fast read/write operations
- ✅ No SQL injection risks

**Structure:**
```json
{
  "scores": [
    {
      "id": "1234567890abcdef",
      "player_name": "Player",
      "score": 95,
      "mode": "mcq",
      "accuracy": 95,
      "correct": 9,
      "timestamp": "2025-11-25T10:37:00+00:00"
    }
  ],
  "stats": {
    "totalGames": 150,
    "totalPlayers": 45,
    "averageScore": 72.5
  }
}
```

## 🔒 Security Features

- **Input sanitization** - All user inputs are cleaned
- **Rate limiting** - Built-in protection against spam
- **CORS enabled** - Cross-origin requests supported
- **File permissions** - Secure file handling
- **Error handling** - Proper HTTP status codes

## 📱 Mobile Optimization

The PHP version includes:
- **Responsive design** for all screen sizes
- **Touch-friendly** buttons and controls
- **Fast loading** - minimal JavaScript
- **Offline support** - Local storage fallback

## 🎮 Game Features

- **Player profiles** with persistent names
- **Global leaderboard** with real-time updates
- **Three game modes** (MCQ, True/False, Puzzles)
- **Score tracking** and statistics
- **Share functionality** for social media
- **Connection status** indicator

## 🚀 Quick Deploy Steps

### Option 1: Copy-Paste Method
1. Copy all 3 files to your hosting
2. Set file permissions (755 for folders, 644 for files)
3. Visit your domain
4. Game works immediately!

### Option 2: FTP Upload
1. Connect to hosting via FTP
2. Upload files to public_html folder
3. Set permissions
4. Test the game

### Option 3: Git Deploy
1. Create GitHub repository
2. Clone to hosting server
3. Pull updates when needed

## 🔧 Configuration

### Customization Options

**Change game title:**
```php
// In math-game.php, line 8
<title>Your Custom Title</title>
```

**Modify max scores:**
```php
// In api.php, line 5
define('MAX_SCORES', 1000); // Change this value
```

**Custom colors:**
```css
/* In math-game.php, modify CSS variables */
:root {
  --primary-color: #00E5FF;
  --secondary-color: #2EFFA8;
  --accent-color: #A66BFF;
}
```

## 📈 Performance Optimization

The PHP version is optimized for:
- **Fast loading** - Minimal dependencies
- **Low memory usage** - Efficient JSON operations
- **High concurrency** - File-based storage
- **Scalability** - Easy to upgrade to database later

## 🆘 Troubleshooting

**500 Internal Server Error:**
- Check PHP error logs
- Verify file permissions (755/644)
- Ensure PHP 7.4+ is installed

**Scores not saving:**
- Check `scores.json` file permissions
- Verify write access to directory
- Check PHP error logs

**CORS issues:**
- Headers are already set in `api.php`
- Check if hosting blocks cross-origin requests

**Blank page:**
- Check PHP syntax errors
- Verify file encoding (UTF-8)
- Check error logs

## 🎯 Next Steps

1. **Deploy to free hosting** using one of the options above
2. **Test all features** - game, leaderboard, scoring
3. **Customize appearance** - modify colors and fonts
4. **Add your domain** - upgrade to custom domain if desired
5. **Monitor performance** - check loading times

## 🔄 Database Migration (Future)

If you later need a proper database:

```php
// Example MySQL connection
$pdo = new PDO('mysql:host=localhost;dbname=mathwizards', 'user', 'pass');
// Replace JSON operations with SQL queries
```

---

**Your Math Wizards PHP game is ready for global deployment! 🐘🎮🏆**

The PHP version offers maximum compatibility and easy deployment on any hosting platform. Enjoy your online math game!
