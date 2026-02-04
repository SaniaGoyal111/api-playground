# Database Schema

## Tables

### 1. profile
Stores your personal profile information.

| Column    | Type    | Description                      |
|-----------|---------|----------------------------------|
| id        | INTEGER | Primary key                      |
| name      | TEXT    | Your full name                   |
| email     | TEXT    | Your email (unique)              |
| education | TEXT    | Your education background        |
| github    | TEXT    | GitHub profile URL               |
| linkedin  | TEXT    | LinkedIn profile URL             |
| portfolio | TEXT    | Portfolio website URL            |

### 2. skills
Stores your technical skills.

| Column     | Type    | Description                      |
|------------|---------|----------------------------------|
| id         | INTEGER | Primary key                      |
| skill_name | TEXT    | Name of the skill (unique)       |

### 3. projects
Stores your projects and work experience.

| Column      | Type    | Description                      |
|-------------|---------|----------------------------------|
| id          | INTEGER | Primary key                      |
| title       | TEXT    | Project title                    |
| description | TEXT    | Project description              |
| links       | TEXT    | Project links (GitHub, live URL) |

## Sample Data

The database is automatically seeded with sample data when you first run the server. You should replace this with your actual information.

## Database File

The SQLite database is stored in `profile.db` in the project root directory.
