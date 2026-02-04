const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Database setup
const db = new sqlite3.Database('./profile.db', (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      education TEXT,
      github TEXT,
      linkedin TEXT,
      portfolio TEXT
    )
  `, (err) => {
    if (err) console.error('Error creating profile table:', err);
  });

  db.run(`
    CREATE TABLE IF NOT EXISTS skills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      skill_name TEXT NOT NULL UNIQUE
    )
  `, (err) => {
    if (err) console.error('Error creating skills table:', err);
  });

  db.run(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      links TEXT
    )
  `, (err) => {
    if (err) console.error('Error creating projects table:', err);
  });

  // Insert sample data
  seedDatabase();
}

// Seed database with your data
function seedDatabase() {
  // FORCE DELETE ALL OLD DATA AND INSERT FRESH DATA
  db.run('DELETE FROM profile', () => {
    db.run('DELETE FROM skills', () => {
      db.run('DELETE FROM projects', () => {
        
        // Add Sania's profile
        db.run(`
          INSERT INTO profile (name, email, education, github, linkedin, portfolio)
          VALUES (?, ?, ?, ?, ?, ?)
        `, [
          'Sania Goyal',
          'B23385@students.iitmandi.ac.in',
          'B.Tech in Materials Science and Engineering, IIT Mandi (2023-2027) | CGPA: 8.03',
          'https://github.com/saniagoyal',
          'https://linkedin.com/in/saniagoyal',
          'https://leetcode.com/saniagoyal'
        ], (err) => {
          if (err) console.error('Error inserting profile:', err);
          else console.log('✅ Profile inserted: Sania Goyal');
        });

        // Add skills from resume
        const skills = [
          'Python', 'C++', 'HTML', 'CSS', 'SQL',
          'TensorFlow', 'PyTorch', 'Scikit-learn', 'NumPy', 'Pandas', 'OpenCV', 'Keras',
          'Git', 'MySQL', 'VS Code', 'Google Colab', 'Streamlit',
          'Product Management', 'Problem Solving'
        ];
        skills.forEach(skill => {
          db.run('INSERT INTO skills (skill_name) VALUES (?)', [skill]);
        });
        console.log('✅ Skills inserted: ' + skills.length + ' skills');

        // Add projects from resume
        const projects = [
          {
            title: 'AI/ML Image Classification',
            description: 'Designed and implemented a CNN for multi-class image classification with dataset preprocessing, data augmentation, and hyperparameter tuning. Achieved strong classification accuracy by optimizing network depth and regularization techniques. (2024)',
            links: 'https://github.com/saniagoyal/image-classification'
          },
          {
            title: 'Movie Recommendation System',
            description: 'Developed a content-based recommendation system using TMDb dataset with Pandas and NLP techniques. Implemented cosine similarity for relevance scores and integrated with interactive Streamlit web interface for real-time recommendations. (2025)',
            links: 'https://github.com/saniagoyal/movie-recommender'
          },
          {
            title: 'Netflix Clone',
            description: 'Designed a responsive Netflix homepage clone with pixel-perfect layout and styling using HTML and CSS. (2025)',
            links: 'https://github.com/saniagoyal/netflix-clone'
          }
        ];
        projects.forEach(project => {
          db.run(
            'INSERT INTO projects (title, description, links) VALUES (?, ?, ?)',
            [project.title, project.description, project.links]
          );
        });
        console.log('✅ Projects inserted: ' + projects.length + ' projects');

        console.log('🎉 Database FORCE SEEDED with Sania\'s data from resume!');
      });
    });
  });
}

// ============ API ENDPOINTS ============

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'API is running!' });
});

// CREATE - Add/Update profile
app.post('/profile', (req, res) => {
  const { name, email, education, github, linkedin, portfolio } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  db.get('SELECT * FROM profile WHERE id = 1', (err, row) => {
    if (row) {
      // Update existing profile
      db.run(
        `UPDATE profile SET name = ?, email = ?, education = ?, github = ?, linkedin = ?, portfolio = ? WHERE id = 1`,
        [name, email, education, github, linkedin, portfolio],
        function(err) {
          if (err) {
            return res.status(500).json({ error: err.message });
          }
          res.json({ message: 'Profile updated successfully', id: 1 });
        }
      );
    } else {
      // Create new profile
      db.run(
        `INSERT INTO profile (name, email, education, github, linkedin, portfolio) VALUES (?, ?, ?, ?, ?, ?)`,
        [name, email, education, github, linkedin, portfolio],
        function(err) {
          if (err) {
            return res.status(500).json({ error: err.message });
          }
          res.json({ message: 'Profile created successfully', id: this.lastID });
        }
      );
    }
  });
});

// READ - Get profile
app.get('/profile', (req, res) => {
  db.get('SELECT * FROM profile WHERE id = 1', (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    res.json(row);
  });
});

// UPDATE - Update profile (same as POST for this use case)

// GET projects by skill
app.get('/projects', (req, res) => {
  const { skill } = req.query;

  if (skill) {
    // Filter by skill (searching in title or description)
    db.all(
      `SELECT * FROM projects WHERE title LIKE ? OR description LIKE ?`,
      [`%${skill}%`, `%${skill}%`],
      (err, rows) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        res.json(rows);
      }
    );
  } else {
    // Get all projects
    db.all('SELECT * FROM projects', (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(rows);
    });
  }
});

// GET skills (top skills or search)
app.get('/skills', (req, res) => {
  db.all('SELECT * FROM skills', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

app.get('/skills/top', (req, res) => {
  db.all('SELECT * FROM skills LIMIT 10', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// SEARCH endpoint
app.get('/search', (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.status(400).json({ error: 'Query parameter "q" is required' });
  }

  const results = {
    profile: null,
    skills: [],
    projects: []
  };

  // Search in profile
  db.get(
    `SELECT * FROM profile WHERE name LIKE ? OR email LIKE ? OR education LIKE ?`,
    [`%${q}%`, `%${q}%`, `%${q}%`],
    (err, row) => {
      if (row) results.profile = row;

      // Search in skills
      db.all(
        `SELECT * FROM skills WHERE skill_name LIKE ?`,
        [`%${q}%`],
        (err, rows) => {
          results.skills = rows || [];

          // Search in projects
          db.all(
            `SELECT * FROM projects WHERE title LIKE ? OR description LIKE ?`,
            [`%${q}%`, `%${q}%`],
            (err, rows) => {
              results.projects = rows || [];
              res.json(results);
            }
          );
        }
      );
    }
  );
});

// GET work experience (using projects as work for now)
app.get('/work', (req, res) => {
  db.all('SELECT * FROM projects', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// ============ SKILL MANAGEMENT ENDPOINTS ============

// Add a new skill
app.post('/skills', (req, res) => {
  const { skill_name } = req.body;
  
  if (!skill_name) {
    return res.status(400).json({ error: 'Skill name is required' });
  }

  db.run(
    'INSERT INTO skills (skill_name) VALUES (?)',
    [skill_name],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE')) {
          return res.status(400).json({ error: 'Skill already exists' });
        }
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'Skill added successfully', id: this.lastID });
    }
  );
});

// Update a skill
app.put('/skills/:id', (req, res) => {
  const { id } = req.params;
  const { skill_name } = req.body;

  if (!skill_name) {
    return res.status(400).json({ error: 'Skill name is required' });
  }

  db.run(
    'UPDATE skills SET skill_name = ? WHERE id = ?',
    [skill_name, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Skill not found' });
      }
      res.json({ message: 'Skill updated successfully' });
    }
  );
});

// Delete a skill
app.delete('/skills/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM skills WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Skill not found' });
    }
    res.json({ message: 'Skill deleted successfully' });
  });
});

// ============ PROJECT MANAGEMENT ENDPOINTS ============

// Add a new project
app.post('/projects', (req, res) => {
  const { title, description, links } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Project title is required' });
  }

  db.run(
    'INSERT INTO projects (title, description, links) VALUES (?, ?, ?)',
    [title, description || '', links || ''],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'Project added successfully', id: this.lastID });
    }
  );
});

// Update a project
app.put('/projects/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, links } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Project title is required' });
  }

  db.run(
    'UPDATE projects SET title = ?, description = ?, links = ? WHERE id = ?',
    [title, description, links, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Project not found' });
      }
      res.json({ message: 'Project updated successfully' });
    }
  );
});

// Delete a project
app.delete('/projects/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM projects WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json({ message: 'Project deleted successfully' });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📝 API Documentation:`);
  console.log(`   GET    /health          - Health check`);
  console.log(`   GET    /profile         - Get your profile`);
  console.log(`   POST   /profile         - Create/Update profile`);
  console.log(`   GET    /projects        - Get all projects`);
  console.log(`   GET    /projects?skill=python - Get projects by skill`);
  console.log(`   POST   /projects        - Add new project`);
  console.log(`   PUT    /projects/:id    - Update project`);
  console.log(`   DELETE /projects/:id    - Delete project`);
  console.log(`   GET    /skills          - Get all skills`);
  console.log(`   GET    /skills/top      - Get top skills`);
  console.log(`   POST   /skills          - Add new skill`);
  console.log(`   PUT    /skills/:id      - Update skill`);
  console.log(`   DELETE /skills/:id      - Delete skill`);
  console.log(`   GET    /search?q=...    - Search across all data`);
  console.log(`   GET    /work            - Get work experience`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Database connection closed');
    process.exit(0);
  });
});
