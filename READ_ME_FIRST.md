# ⚡ QUICK START - READ THIS FIRST!

## 🎯 Why You're Seeing Old Data

If you already ran the server before, it created a database file (`profile.db`) with sample data. The new code won't overwrite existing data - it only creates data if the database is empty.

## ✅ Solution (Takes 30 seconds)

### Step 1: Delete Old Database

**Windows Users:**
1. Look for a file called `profile.db` in the api-playground folder
2. Delete it (or run `del profile.db` in command prompt)
3. OR just double-click `reset-database.bat`

**Mac/Linux Users:**
1. Open terminal in the api-playground folder
2. Run: `rm profile.db`
3. OR run: `bash reset-database.sh`

### Step 2: Start Fresh Server

```bash
node server.js
```

### Step 3: Open Browser

Go to: http://localhost:3000

**You'll now see:**
- ✅ Sania Goyal's name and details
- ✅ All skills from your resume (Python, TensorFlow, etc.)
- ✅ All 3 projects (AI/ML Image Classification, Movie Recommender, Netflix Clone)
- ✅ Edit buttons everywhere!

## 🎨 What's Actually New?

### 1. Your Real Data:
- **Profile:** Sania Goyal, B23385@students.iitmandi.ac.in, IIT Mandi
- **17+ Skills:** Python, C++, TensorFlow, PyTorch, NumPy, Pandas, etc.
- **3 Projects:** AI/ML Image Classification, Movie Recommender, Netflix Clone

### 2. Edit Functionality (NEW!):
- ✏️ **Edit Profile Button** - Click to update your info
- ➕ **Add Skill Button** - Add new skills
- ✏️ **Edit buttons** on each skill
- 🗑️ **Delete buttons** on each skill
- ➕ **Add Project Button** - Add new projects  
- ✏️ **Edit buttons** on each project
- 🗑️ **Delete buttons** on each project

### 3. New API Endpoints (NEW!):
- `POST /skills` - Add skill
- `PUT /skills/:id` - Update skill
- `DELETE /skills/:id` - Delete skill
- `POST /projects` - Add project
- `PUT /projects/:id` - Update project
- `DELETE /projects/:id` - Delete project

## 🧪 Test the New Features:

1. **View Profile** - Should show "Sania Goyal"
2. **Click "✏️ Edit Profile"** - A modal should pop up
3. **Click "💡 All Skills"** - Should show Python, TensorFlow, etc.
4. **Click "+ Add Skill"** - Add a test skill like "React"
5. **Click the ✏️ button** on any skill - Edit it
6. **Click the 🗑️ button** on the test skill - Delete it
7. **Click "🚀 All Projects"** - Should show your 3 projects
8. **Click "+ Add Project"** - Add a test project
9. **Edit and delete** the test project

## 📁 Files Changed:

1. **server.js** - Lines 65-110 have your resume data + Lines 261-396 have new edit endpoints
2. **public/index.html** - Complete rewrite with modals and edit functions (400+ lines new)

---

**If you still see old data after deleting profile.db, make sure you:**
1. Actually deleted the file (check if it's gone)
2. Stopped the old server (Ctrl+C)
3. Started a fresh server
4. Hard refresh your browser (Ctrl+Shift+R or Cmd+Shift+R)
