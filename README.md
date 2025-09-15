# Thursday - Spooky Task Destroyer 🎃

A fun, interactive Halloween-themed game where you destroy your weekly stress by shooting fireballs at personalized spooky tasks!

## 🎮 How to Play

1. Enter what's stressing you out this week
2. Generate personalized spooky tasks using AI
3. Use the slingshot launcher to aim and shoot fireballs
4. Destroy 10 tasks to reach the weekend!
5. Don't let 5 tasks reach the bottom or face the Sunday Scaries!

## 🚀 Deployment Instructions

### Option 1: Netlify (Recommended for API functionality)

1. **Fork/Clone this repository**
2. **Connect to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository
3. **Add Environment Variable:**
   - In Netlify dashboard → Site settings → Environment variables
   - Add: `OPENAI_API_KEY` = `your-openai-api-key-here`
4. **Deploy!**
   - Netlify will automatically deploy with serverless functions
   - Your game will be live at `https://your-site-name.netlify.app`

### Option 2: GitHub Pages (Fallback mode only)

1. **Upload files to GitHub repository**
2. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Source: Deploy from a branch → main
3. **Note:** API calls won't work, but themed fallback tasks will be used

## 🔧 Files Structure

```
├── index.html                          # Main game file
├── netlify-functions/
│   └── generate-tasks.js              # Secure API endpoint
├── netlify.toml                       # Netlify configuration
└── README.md                          # This file
```

## 🔒 Security Features

- API key is stored securely in environment variables
- Serverless function handles OpenAI API calls
- No sensitive data exposed in frontend code
- CORS headers properly configured

## 🎯 Game Features

- **Slingshot Mechanics**: Pull back to aim, release to fire
- **Physics-Based Gameplay**: Realistic trajectory with gravity
- **Screen Shake**: Dramatic feedback when losing lives
- **Floating Ghosts**: Spooky atmospheric animations
- **Personalized Tasks**: AI-generated tasks based on your stress
- **Progressive Difficulty**: Tasks fall faster as game progresses

## 🛠️ Technical Details

- **Frontend**: Pure HTML, CSS, JavaScript (no frameworks)
- **Backend**: Netlify Functions (Node.js)
- **API**: OpenAI GPT-3.5-turbo for task generation
- **Hosting**: Netlify with serverless functions
- **Security**: Environment variables for API keys

## 🎨 Game Mechanics

- **Win Condition**: Destroy 10 tasks
- **Lose Condition**: Let 5 tasks reach the bottom
- **Controls**: Click and drag launcher to aim, release to fire
- **Physics**: Realistic fireball arcs with gravity
- **Feedback**: Screen shake, explosions, particle effects

Enjoy destroying your weekly stress in style! 🔥👻
