"""
database.py - SQLite Database Management for AyurVedaSetu
Handles connection, table initialization, and parameterized CRUD operations.
Suitable for Third-Year Engineering IT College Viva demonstration.
"""

import sqlite3
import os

DB_FILE = os.path.join(os.path.dirname(__file__), "ayurvedasetu.db")


def get_db_connection():
    """Returns a SQLite connection with Row factory enabled for dictionary-like access."""
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def init_db():
    """Creates the normalized database tables if they do not already exist."""
    conn = get_db_connection()
    cursor = conn.cursor()

    # 1. Authoritative Sources Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS sources (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        author_or_organization TEXT NOT NULL,
        publication_details TEXT NOT NULL,
        source_url TEXT,
        source_type TEXT NOT NULL,
        access_date TEXT,
        is_verified_url INTEGER DEFAULT 1
    )
    """)

    # 2. Knowledge Entries Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS knowledge_entries (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        slug TEXT UNIQUE NOT NULL,
        category TEXT NOT NULL,
        summary TEXT NOT NULL,
        explanation TEXT NOT NULL,
        traditional_context TEXT NOT NULL,
        modern_research_note TEXT,
        claim_type TEXT NOT NULL,
        review_status TEXT NOT NULL,
        reading_time_minutes INTEGER DEFAULT 5,
        classical_reference TEXT,
        plant_record_id TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    """)

    # 3. Knowledge Entry Source Junction Table (Many-to-Many)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS knowledge_entry_sources (
        knowledge_entry_id TEXT NOT NULL,
        source_id TEXT NOT NULL,
        relevant_section_or_page TEXT NOT NULL,
        relationship_note TEXT NOT NULL,
        PRIMARY KEY (knowledge_entry_id, source_id),
        FOREIGN KEY (knowledge_entry_id) REFERENCES knowledge_entries(id) ON DELETE CASCADE,
        FOREIGN KEY (source_id) REFERENCES sources(id) ON DELETE RESTRICT
    )
    """)

    # 4. Medicinal Plant Records Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS plant_records (
        id TEXT PRIMARY KEY,
        knowledge_entry_id TEXT,
        common_name TEXT NOT NULL,
        sanskrit_name TEXT NOT NULL,
        sanskrit_script TEXT NOT NULL,
        botanical_name TEXT NOT NULL,
        family TEXT NOT NULL,
        parts_used TEXT NOT NULL,
        rasa TEXT NOT NULL,
        guna TEXT NOT NULL,
        virya TEXT NOT NULL,
        vipaka TEXT NOT NULL,
        prabhava TEXT,
        dosha_karma TEXT NOT NULL,
        traditional_context TEXT NOT NULL,
        modern_research_note TEXT,
        precautions TEXT NOT NULL,
        identification_notes TEXT NOT NULL,
        review_status TEXT NOT NULL,
        claim_type TEXT NOT NULL,
        habitat TEXT,
        FOREIGN KEY (knowledge_entry_id) REFERENCES knowledge_entries(id) ON DELETE SET NULL
    )
    """)

    # 5. Quiz Questions Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS quiz_questions (
        id TEXT PRIMARY KEY,
        knowledge_entry_id TEXT,
        topic TEXT NOT NULL,
        question TEXT NOT NULL,
        option_a TEXT NOT NULL,
        option_b TEXT NOT NULL,
        option_c TEXT NOT NULL,
        option_d TEXT NOT NULL,
        correct_option_index INTEGER NOT NULL,
        explanation TEXT NOT NULL,
        source_ref TEXT NOT NULL,
        FOREIGN KEY (knowledge_entry_id) REFERENCES knowledge_entries(id) ON DELETE SET NULL
    )
    """)

    # 6. Quiz Attempts Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS quiz_attempts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        topic TEXT NOT NULL,
        score INTEGER NOT NULL,
        total_questions INTEGER NOT NULL,
        percentage REAL NOT NULL,
        attempted_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    """)

    # 7. User Scholarly Feedback Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS feedback (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        record_id TEXT,
        record_title TEXT,
        feedback_type TEXT NOT NULL,
        message TEXT NOT NULL,
        user_name TEXT,
        user_role TEXT,
        submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    """)

    conn.commit()
    conn.close()


def query_entries(search_query=None, category=None, claim_type=None, verified_only=False):
    """Searches and filters knowledge entries using parameterized SQL."""
    conn = get_db_connection()
    sql = "SELECT * FROM knowledge_entries WHERE 1=1"
    params = []

    if category and category != "All":
        sql += " AND category = ?"
        params.append(category)

    if claim_type and claim_type != "All":
        sql += " AND claim_type = ?"
        params.append(claim_type)

    if verified_only:
        sql += " AND review_status = 'Source Verified'"

    if search_query:
        term = f"%{search_query.strip()}%"
        sql += """ AND (
            title LIKE ? OR 
            summary LIKE ? OR 
            explanation LIKE ? OR 
            traditional_context LIKE ?
        )"""
        params.extend([term, term, term, term])

    sql += " ORDER BY title ASC"
    entries = conn.execute(sql, params).fetchall()
    conn.close()
    return entries


def get_entry_by_id(entry_id):
    """Retrieves an entry and its linked sources."""
    conn = get_db_connection()
    entry = conn.execute("SELECT * FROM knowledge_entries WHERE id = ?", (entry_id,)).fetchone()
    if not entry:
        conn.close()
        return None, []

    sources = conn.execute("""
        SELECT s.*, kes.relevant_section_or_page, kes.relationship_note
        FROM sources s
        JOIN knowledge_entry_sources kes ON s.id = kes.source_id
        WHERE kes.knowledge_entry_id = ?
    """, (entry_id,)).fetchall()

    conn.close()
    return entry, sources


def query_plants(search_query=None, family=None):
    """Searches medicinal plant records."""
    conn = get_db_connection()
    sql = "SELECT * FROM plant_records WHERE 1=1"
    params = []

    if family and family != "All":
        sql += " AND family = ?"
        params.append(family)

    if search_query:
        term = f"%{search_query.strip()}%"
        sql += """ AND (
            common_name LIKE ? OR 
            sanskrit_name LIKE ? OR 
            botanical_name LIKE ? OR 
            traditional_context LIKE ?
        )"""
        params.extend([term, term, term, term])

    sql += " ORDER BY common_name ASC"
    plants = conn.execute(sql, params).fetchall()
    conn.close()
    return plants


def get_plant_by_id(plant_id):
    """Retrieves a single plant record."""
    conn = get_db_connection()
    plant = conn.execute("SELECT * FROM plant_records WHERE id = ?", (plant_id,)).fetchone()
    conn.close()
    return plant


def get_quiz_questions(topic=None):
    """Retrieves quiz questions filtered by topic."""
    conn = get_db_connection()
    if topic and topic != "All Topics":
        questions = conn.execute("SELECT * FROM quiz_questions WHERE topic = ?", (topic,)).fetchall()
    else:
        questions = conn.execute("SELECT * FROM quiz_questions").fetchall()
    conn.close()
    return questions


def save_quiz_attempt(topic, score, total_questions):
    """Records a completed quiz attempt."""
    conn = get_db_connection()
    pct = round((score / total_questions) * 100, 1) if total_questions > 0 else 0
    conn.execute(
        "INSERT INTO quiz_attempts (topic, score, total_questions, percentage) VALUES (?, ?, ?, ?)",
        (topic, score, total_questions, pct)
    )
    conn.commit()
    conn.close()


def save_feedback(record_id, record_title, feedback_type, message, user_name, user_role):
    """Stores user correction or citation feedback."""
    conn = get_db_connection()
    conn.execute(
        "INSERT INTO feedback (record_id, record_title, feedback_type, message, user_name, user_role) VALUES (?, ?, ?, ?, ?, ?)",
        (record_id, record_title, feedback_type, message, user_name, user_role)
    )
    conn.commit()
    conn.close()
