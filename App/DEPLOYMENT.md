# Math Wizards - Online Server Deployment Guide

## 🚀 Free Hosting Options

Your Math Wizards game is now ready for online deployment! Here are the best free hosting options:

### 1. **Render.com** (Recommended)
- **Free tier**: 750 hours/month
- **Auto-deploy from GitHub**
- **Custom domains supported**
- **Easy setup**

**Steps:**
1. Push your server files to GitHub
2. Go to [render.com](https://render.com)
3. Click "New" → "Web Service"
4. Connect your GitHub repository
5. Set:
   - **Name**: math-wizards-server
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Instance Type**: Free

### 2. **Heroku** (Classic Free Tier)
- **Free tier**: Limited hours/month
- **Add-ons available**
- **Easy deployment**

**Steps:**
1. Install Heroku CLI
2. Run: `heroku create math-wizards-server`
3. Run: `git push heroku main`
4. Your app will be live at `https://math-wizards-server.herokuapp.com`

### 3. **Glitch** (Easiest Setup)
- **Always free**
- **Live editing**
- **No credit card required**

**Steps:**
1. Go to [glitch.com](https://glitch.com)
2. Click "New Project" → "Import from GitHub"
3. Enter your repository URL
4. Your app will be live instantly

### 4. **Vercel** (Modern & Fast)
- **Free tier for serverless**
- **Great performance**
- **Automatic HTTPS**

**Steps:**
1. Install Vercel CLI
2. Run: `vercel`
3. Follow the prompts
4. Deploy with: `vercel --prod`

## 📁 Project Structure

```
App/
├── math-game-online.html    # Your game (client)
├── server/
│   ├── package.json         # Server dependencies
│   └── server.js           # Server code
└── DEPLOYMENT.md           # This file
```

## 🔧 Server Configuration

Your server includes:
- **REST API** for scores and leaderboards
- **In-memory storage** (no database needed for free hosting)
- **Auto-cleanup** to prevent memory issues
- **CORS support** for cross-origin requests
- **Health checks** for monitoring

## 🌐 API Endpoints

### GET `/api/health`
Health check endpoint
```json
{
  "status": "OK",
  "timestamp": "2025-11-25T10:33:00.000Z"
}
```

### GET `/api/leaderboard?mode=all&limit=10`
Get top scores
```json
[
  {
    "id": "uuid",
    "playerName": "Player",
    "score": 100,
    "mode": "mcq",
    "accuracy": 100,
    "correct": 10,
    "timestamp": "2025-11-25T10:33:00.000Z"
  }
]
```

### POST `/api/scores`
Submit new score
```json
{
  "playerName": "Player",
  "score": 85,
  "mode": "mcq",
  "accuracy": 85,
  "correct": 8
}
```

### GET `/api/player/:name`
Get player statistics
### GET `/api/stats`
Get game statistics

## 🎮 Game Features

Your online game includes:
- **Player profiles** with name customization
- **Global leaderboard** with real-time updates
- **Offline mode** with local storage fallback
- **Connection status** indicator
- **Score sharing** functionality
- **Multiple game modes** (MCQ, True/False, Puzzles)

## 🔗 Update Your Game URL

After deploying your server, update the `SERVER_URLS` array in `math-game-online.html`:

```javascript
const SERVER_URLS = [
    'https://your-server-url.onrender.com',  // Your deployed URL
    'https://math-wizards-server.herokuapp.com',
    'https://math-wizards.glitch.me'
];
```

## 🛠️ Local Development

To test locally:
1. Install Node.js from [nodejs.org](https://nodejs.org)
2. Run: `cd server && npm install`
3. Run: `node server.js`
4. Open `math-game-online.html` in your browser

## 📊 Monitoring

Your server includes:
- **Health check endpoint** for uptime monitoring
- **Statistics tracking** for game analytics
- **Automatic cleanup** to prevent memory issues
- **Error handling** for robust operation

## 🚀 Production Tips

1. **Use HTTPS** - All recommended hosts provide automatic SSL
2. **Monitor uptime** - Use the health endpoint for monitoring
3. **Backup data** - Consider exporting scores periodically
4. **Rate limiting** - Add rate limiting if needed (not included in free version)

## 🎯 Next Steps

1. Deploy your server using one of the options above
2. Update the game URL in the HTML file
3. Test the online functionality
4. Share your game with friends!

## 🆘 Troubleshooting

**Server not responding?**
- Check if the server is deployed correctly
- Verify the URL in the game matches your deployed server
- Check browser console for errors

**Scores not saving?**
- Verify the server is running
- Check network requests in browser dev tools
- Ensure CORS is properly configured

**Game stuck on "Offline"?**
- Check internet connection
- Verify server URL is correct
- Try refreshing the page

---

**Your Math Wizards game is now ready for global multiplayer competition! 🎮🏆**
