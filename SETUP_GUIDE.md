# API Playground - Sania Goyal's Portfolio

A full-stack web application for managing and showcasing your portfolio, skills, and projects with a beautiful UI and complete CRUD operations.

## 🌟 Features

- **Profile Management**: View and edit your personal information, education, and social links
- **Skills Management**: Add, edit, and delete your skills
- **Projects Management**: Add, edit, and delete your projects with descriptions and links
- **Search Functionality**: Search across all your data (profile, skills, projects)
- **Responsive Design**: Beautiful gradient UI that works on all devices
- **Real-time Updates**: Changes reflect immediately without page refresh

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## 🚀 Installation

1. Navigate to the project directory:
```bash
cd api-playground
```

2. Install dependencies:
```bash
npm install
```

## 💻 Running the Application

### ⚠️ IMPORTANT - First Time Setup or If You See Old Data:

If you're running this for the first time OR if you see old sample data instead of Sania's data, you need to reset the database:

**On Mac/Linux:**
```bash
rm profile.db
```

**On Windows:**
```bash
del profile.db
```

**Or simply run the reset script:**
- **Mac/Linux:** `bash reset-database.sh`
- **Windows:** Double-click `reset-database.bat`

### Then Start the Server:

1. Start the server:
```bash
node server.js
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

The fresh database will be automatically created with Sania's resume data!

## 📊 Database

The application uses SQLite database that is automatically created on first run with your resume data:

**Profile Information:**
- Name: Sania Goyal
- Email: B23385@students.iitmandi.ac.in
- Education: B.Tech in Materials Science and Engineering, IIT Mandi
- GitHub, LinkedIn, LeetCode links

**Skills:** Python, C++, HTML, CSS, SQL, TensorFlow, PyTorch, Scikit-learn, NumPy, Pandas, OpenCV, Keras, Git, MySQL, VS Code, Google Colab, Streamlit, Product Management, Problem Solving

**Projects:**
- AI/ML Image Classification
- Movie Recommendation System
- Netflix Clone

## 🔧 API Endpoints

### Profile
- `GET /profile` - Get your profile
- `POST /profile` - Create/Update profile

### Skills
- `GET /skills` - Get all skills
- `POST /skills` - Add new skill
- `PUT /skills/:id` - Update skill
- `DELETE /skills/:id` - Delete skill

### Projects
- `GET /projects` - Get all projects
- `GET /projects?skill=python` - Get projects by skill
- `POST /projects` - Add new project
- `PUT /projects/:id` - Update project
- `DELETE /projects/:id` - Delete project

### Search
- `GET /search?q=...` - Search across all data

### Health Check
- `GET /health` - Check if API is running

## 🎨 Features in the UI

### View Profile
Click "📋 View Profile" to see your complete profile information including:
- Personal details
- Education
- Contact information
- Achievements
- LeetCode progress

### Edit Profile
Click "✏️ Edit Profile" to update:
- Name
- Email
- Education details
- GitHub URL
- LinkedIn URL
- Portfolio/LeetCode URL

### Manage Skills
1. Click "💡 All Skills" to view all your skills
2. Click "+ Add Skill" to add a new skill
3. Click the edit button (✏️) on any skill to modify it
4. Click the delete button (🗑️) to remove a skill

### Manage Projects
1. Click "🚀 All Projects" to view all your projects
2. Click "+ Add Project" to add a new project with:
   - Title
   - Description
   - GitHub/Demo link
3. Click "✏️ Edit" on any project to modify it
4. Click "🗑️ Delete" to remove a project

### Search
- Type any keyword in the search bar
- Press Enter or click Search
- Results will show matching profiles, skills, and projects

## 🛠️ Tech Stack

- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Styling**: Custom CSS with gradient design

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🎯 Use Cases

This application is perfect for:
- Personal portfolio management
- Project showcasing
- Skills tracking
- Resume data organization
- Interview preparation
- Academic project requirements

## 📝 Notes

- The database file `profile.db` is created automatically on first run
- All data persists between server restarts
- The UI provides instant feedback for all operations
- Modal dialogs are used for editing to provide a smooth user experience

## 🔐 Security Note

This is a development project. For production use, consider adding:
- Authentication and authorization
- Input validation
- Rate limiting
- HTTPS
- Environment variables for sensitive data

## 📞 Contact

**Sania Goyal**
- Email: B23385@students.iitmandi.ac.in
- GitHub: https://github.com/saniagoyal
- LinkedIn: https://linkedin.com/in/saniagoyal
- LeetCode: https://leetcode.com/saniagoyal

## 🏆 Achievements

- 🥇 1st Position in Design Practicum among 40+ teams
- 💰 2.5 Lakh Grant under IIT Mandi Catalyst Initiative
- 💻 200+ DSA Problems Solved on LeetCode

## 📄 License

This project is for academic/personal use.

---

**Built with ❤️ at IIT Mandi**
