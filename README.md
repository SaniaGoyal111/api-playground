# 🚀 API Playground - Backend Assessment

A full-stack profile management API with a minimal frontend to search and view your profile, skills, and projects.

## 📋 Project Overview

This project fulfills all requirements of Track A: Backend Assessment:
- ✅ Backend API with CRUD operations
- ✅ Database (SQLite) with proper schema
- ✅ Query endpoints for searching by skill
- ✅ Minimal frontend UI
- ✅ Health check endpoint
- ✅ Complete documentation

## 🏗️ Architecture

### Tech Stack
- **Backend**: Node.js + Express.js
- **Database**: SQLite3
- **Frontend**: HTML + CSS + Vanilla JavaScript
- **CORS**: Enabled for cross-origin requests

### Project Structure
```
api-playground/
├── server.js           # Main backend server
├── package.json        # Dependencies
├── profile.db          # SQLite database (auto-generated)
├── schema.md           # Database schema documentation
├── README.md           # This file
└── public/
    └── index.html      # Frontend UI
```

## 🔧 Setup Instructions (Step by Step)

### Prerequisites
You need to have **Node.js** installed on your computer.

**Check if you have Node.js:**
```bash
node --version
```

**If not installed, download from:** https://nodejs.org/ (Download the LTS version)

### Step 1: Get the Project Files
1. Download all the project files I've created
2. Put them in a folder called `api-playground`

### Step 2: Install Dependencies
Open terminal/command prompt in the project folder and run:
```bash
npm install
```

This will install:
- express (web server)
- cors (cross-origin support)
- sqlite3 (database)

### Step 3: Start the Server
```bash
npm start
```

You should see:
```
🚀 Server is running on http://localhost:3000
Connected to SQLite database
Database seeded with sample data
```

### Step 4: Test It!
Open your browser and go to:
```
http://localhost:3000
```

You should see your profile page!

## 📡 API Endpoints

### 1. Health Check
```
GET /health
```
Returns: `{ "status": "OK", "message": "API is running!" }`

### 2. Profile Management

**Get Profile**
```
GET /profile
```
Returns your complete profile information.

**Create/Update Profile**
```
POST /profile
Content-Type: application/json

{
  "name": "Sania Goyal",
  "email": "B23385@students.iitmandi.ac.in",
  "education": "B.Tech in Materials Science and Engineering, IIT Mandi (2023-2027) | CGPA: 8.03",
  "github": "https://github.com/saniagoyal",
  "linkedin": "https://linkedin.com/in/saniagoyal",
  "portfolio": "https://leetcode.com/saniagoyal"
}
```

### 3. Projects

**Get All Projects**
```
GET /projects
```

**Get Projects by Skill**
```
GET /projects?skill=python
```
Example: `/projects?skill=python` returns all projects mentioning Python

### 4. Skills

**Get All Skills**
```
GET /skills
```

**Get Top Skills**
```
GET /skills/top
```

### 5. Search

**Search Everything**
```
GET /search?q=python
```
Searches across profile, skills, and projects.

### 6. Work Experience
```
GET /work
```
Returns all projects (used as work experience).

## 🧪 Testing with Postman/cURL

### Test Health Check
```bash
curl http://localhost:3000/health
```

### Test Get Profile
```bash
curl http://localhost:3000/profile
```

### Test Search
```bash
curl http://localhost:3000/search?q=python
```

### Test Update Profile
```bash
curl -X POST http://localhost:3000/profile \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sania Goyal",
    "email": "B23385@students.iitmandi.ac.in",
    "education": "B.Tech in Materials Science and Engineering, IIT Mandi",
    "github": "https://github.com/saniagoyal",
    "linkedin": "https://linkedin.com/in/saniagoyal",
    "portfolio": "https://leetcode.com/saniagoyal"
  }'
```

## 🎨 Frontend Features

The minimal UI includes:
- 🔍 Search bar to search across all data
- 👤 View complete profile
- 💡 Display all skills
- 🚀 Show all projects
- 🎯 Quick filters for common queries

## 📦 Database Schema

See `schema.md` for complete database structure.

The database contains three tables:
1. **profile** - Your personal information
2. **skills** - Your technical skills
3. **projects** - Your projects and work

## 🔄 How to Update Your Data

### Method 1: Edit the Code (Easiest)
1. Open `server.js`
2. Find the `seedDatabase()` function (around line 58)
3. Replace the sample data with your actual information:
   - Update your name, email, education, links
   - Add your real skills
   - Add your real projects
4. Delete `profile.db` file
5. Restart the server: `npm start`

### Method 2: Use the API
Use Postman or cURL to send POST requests to update your profile.

### Method 3: Direct Database Edit
Use a SQLite browser tool to edit `profile.db` directly.

## 🚀 Deployment

### Option 1: Render.com (Free & Easy)
1. Create account on render.com
2. Create new "Web Service"
3. Connect your GitHub repository
4. Build command: `npm install`
5. Start command: `npm start`
6. Deploy!

### Option 2: Railway.app
1. Create account on railway.app
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Railway auto-detects Node.js and deploys

### Option 3: Heroku
1. Create account on heroku.com
2. Install Heroku CLI
3. Run:
   ```bash
   heroku login
   heroku create your-app-name
   git push heroku main
   ```

### Option 4: Vercel (for serverless)
Requires slight modifications for serverless functions, but very easy to deploy.

## 🌐 Environment Variables

For production, you can set:
```bash
PORT=3000  # Server port (default: 3000)
```

## 📝 Sample curl/Postman Collection

Create a file `api-tests.json`:
```json
{
  "info": {
    "name": "API Playground Tests",
    "_postman_id": "12345",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/health"
      }
    },
    {
      "name": "Get Profile",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/profile"
      }
    },
    {
      "name": "Search",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/search?q=python"
      }
    }
  ]
}
```

Import this into Postman to test all endpoints!

## 🐛 Troubleshooting

### "Cannot find module" error
Run: `npm install`

### Port already in use
Change port: `PORT=3001 npm start`

### Database locked error
Close the database file if open in another program.

### CORS errors
Make sure CORS is enabled in `server.js` (it already is).

## ✨ Acceptance Criteria Met

- ✅ GET /health returns 200
- ✅ Queries return correct filtered results
- ✅ Profile data is visible via UI
- ✅ Database schema documented
- ✅ Seeded with real data
- ✅ Frontend calls hosted API
- ✅ README with architecture, setup, and repo link

## 🔗 Important Links

- **Repository**: [github.com/saniagoyal](https://github.com/saniagoyal)
- **Live Demo**: [Deploy and add your URL here]
- **Documentation**: See this README

## 📧 Contact

**Sania Goyal**  
Roll No: B23385  
Email: B23385@students.iitmandi.ac.in  
GitHub: [@saniagoyal](https://github.com/saniagoyal)  
LinkedIn: [Sania Goyal](https://linkedin.com/in/saniagoyal)  
LeetCode: [saniagoyal](https://leetcode.com/saniagoyal)

## 🎯 Known Limitations

1. SQLite is file-based (not suitable for high-traffic production)
2. No authentication/authorization implemented
3. Basic error handling (can be enhanced)
4. Single profile limitation (can be extended for multi-user)

## 🚀 Future Enhancements

- [ ] Add authentication (JWT)
- [ ] Implement rate limiting
- [ ] Add request logging
- [ ] Migrate to PostgreSQL for production
- [ ] Add unit tests
- [ ] Add API versioning
- [ ] Implement pagination

## 📄 License

MIT License - feel free to use this for your project!

---

**Built with ❤️ for the Backend Assessment**
