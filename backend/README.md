# Flask SQLite Backend

This is a Flask backend application with SQLite database integration.

## Setup Instructions

1. Make sure you have Python 3.8+ installed
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On Unix or MacOS:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

## Running the Application

1. Start the Flask server:
   ```bash
   python app.py
   ```
2. The server will start at `http://localhost:5000`

## Available Endpoints

- `GET /`: Welcome message
- `GET /users`: List all users in the database

## Database Management

The SQLite database is automatically created as `database.db` in the backend directory when you first run the application.

To view the database contents, you can use:
- SQLite command line tool
- DB Browser for SQLite (recommended for GUI interface)
- Python shell with SQLAlchemy

### Using Python Shell to View Database

```python
from app import db, User
# List all users
users = User.query.all()
for user in users:
    print(user)
```

## Adding New Models

To add new models, create new classes in `app.py` that inherit from `db.Model`. For example:

```python
class NewModel(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(80), nullable=False)
```

After adding new models, the tables will be automatically created when you restart the application. 