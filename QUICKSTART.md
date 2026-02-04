# 🚀 QUICK START GUIDE - For Complete Beginners

## What You Need Before Starting

1. **Node.js** - A JavaScript runtime (like Python for JS)
   - Download from: https://nodejs.org/
   - Choose the LTS (Long Term Support) version
   - Install it like any other software

2. **A Text Editor** (Optional, for viewing/editing code)
   - VS Code (recommended): https://code.visualstudio.com/
   - Or use Notepad/TextEdit

3. **A Terminal/Command Prompt**
   - Windows: Search for "cmd" or "PowerShell"
   - Mac: Search for "Terminal"
   - Linux: You know what to do 😉

## Step-by-Step Setup (5 Minutes)

### Step 1: Check if Node.js is Installed
Open terminal and type:
```bash
node --version
```

If you see a version number (like v18.17.0), you're good! If not, install Node.js first.

### Step 2: Download the Project
You have two options:

**Option A: If you have the files**
1. Put all files in a folder called `api-playground`
2. Open terminal in that folder

**Option B: If this is on GitHub**
```bash
git clone https://github.com/saniagoyal/api-playground
cd api-playground
```

### Step 3: Install Everything
In the terminal, type:
```bash
npm install
```

Wait 30-60 seconds. This downloads all necessary libraries.

### Step 4: Start the Server
```bash
npm start
```

You should see:
```
🚀 Server is running on http://localhost:3000
Connected to SQLite database
Database seeded with sample data
```

### Step 5: Open the Website
1. Open your web browser
2. Go to: `http://localhost:3000`
3. You should see your profile page! 🎉

## What Just Happened?

1. Node.js started a web server on your computer
2. The server created a database file (`profile.db`)
3. It filled the database with sample data
4. Now you can view/search your profile in the browser!

## How to Test the API

### Method 1: Using the Website
Just use the search bar and buttons on the page!

### Method 2: Using Browser
Open new tabs and visit:
- `http://localhost:3000/health` - Check if API is working
- `http://localhost:3000/profile` - See your profile as JSON
- `http://localhost:3000/skills` - See all skills
- `http://localhost:3000/projects` - See all projects
- `http://localhost:3000/search?q=python` - Search for "python"

### Method 3: Using Postman (Recommended for Testing)
1. Download Postman: https://www.postman.com/downloads/
2. Import the `postman-collection.json` file
3. Click on any request and hit "Send"

## How to Add Your Real Data

### Easy Way (Recommended):
1. Stop the server (Press `Ctrl+C` in terminal)
2. Open `server.js` in a text editor
3. Find the `seedDatabase()` function (around line 58)
4. Replace the sample data with YOUR information:
   ```javascript
   // The data is already set to Sania Goyal's information:
   'Sania Goyal'
   'B23385@students.iitmandi.ac.in'
   'B.Tech in Materials Science and Engineering, IIT Mandi'
   
   // Skills are already added:
   const skills = ['Python', 'C++', 'HTML', 'CSS', 'SQL', 'TensorFlow', 'PyTorch', ...];
   
   // Projects are already added:
   const projects = [
     {
       title: 'AI/ML Image Classification',
       description: 'Designed and implemented a CNN...',
       links: 'https://github.com/saniagoyal/image-classification'
     },
     // ... more projects
   ];
   ```
5. Delete the `profile.db` file
6. Start the server again: `npm start`

### API Way:
Use Postman to send a POST request to `/profile` with your new data.

## Common Problems & Solutions

### Problem: "Port 3000 is already in use"
**Solution**: Either:
- Close other programs using port 3000
- OR use a different port: `PORT=3001 npm start`

### Problem: "npm: command not found"
**Solution**: Node.js isn't installed properly. Reinstall Node.js.

### Problem: "Cannot find module"
**Solution**: Run `npm install` again.

### Problem: Page doesn't load
**Solution**: 
1. Check if server is running (should see messages in terminal)
2. Make sure you're going to `http://localhost:3000` (not https)

### Problem: Database errors
**Solution**: Delete `profile.db` file and restart the server.

## How to Stop the Server

In the terminal where the server is running, press:
```
Ctrl + C
```

## Next Steps

1. ✅ Get it running (you're here!)
2. ✅ Test all endpoints
3. ✅ Add your real data
4. ✅ Deploy to internet (see README.md for deployment)
5. ✅ Add the URLs to your resume/application

## File Structure Explained

```
api-playground/
├── server.js              ← The brain (backend code)
├── package.json           ← List of dependencies
├── profile.db             ← Your data (auto-created)
├── public/
│   └── index.html         ← The face (frontend webpage)
├── README.md              ← Detailed documentation
├── QUICKSTART.md          ← You are here!
├── schema.md              ← Database structure
└── postman-collection.json ← API testing file
```

## Important URLs

When running locally:
- **Website**: http://localhost:3000
- **API Health**: http://localhost:3000/health
- **API Profile**: http://localhost:3000/profile

When deployed (after deployment):
- Replace `localhost:3000` with your actual URL
- Example: `https://your-app.onrender.com`

## Need Help?

1. Read the full README.md
2. Check if server is running
3. Look at error messages in terminal
4. Google the error message
5. Check the database exists: `ls profile.db` (Mac/Linux) or `dir profile.db` (Windows)

## Video Tutorial (If you're still confused)

Search YouTube for:
- "How to run a Node.js Express app"
- "Node.js for beginners"

## Testing Checklist

Before submitting, make sure:
- [ ] Server starts without errors
- [ ] Can visit http://localhost:3000
- [ ] Can see your profile on the page
- [ ] Search works
- [ ] All buttons work
- [ ] API endpoints return data (test in browser or Postman)
- [ ] Your real data is in the database (not sample data)

## Deployment Checklist

When ready to deploy:
- [ ] Your real data is in the code
- [ ] Code is on GitHub
- [ ] Choose a hosting service (Render, Railway, Heroku)
- [ ] Deploy following the service's instructions
- [ ] Test the live URL
- [ ] Add the live URL to your README
- [ ] Share the GitHub repo and live URL

---

**You've got this! 🚀**

If you followed all steps and it's working, congratulations! You've just built and deployed a full-stack application!
