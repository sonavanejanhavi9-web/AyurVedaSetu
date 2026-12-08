-- ============================================================
-- AyurVedaSetu: SQLite Relational Database Schema
-- Academic Project: Third Year Engineering (Information Technology)
-- Indian Knowledge Systems (IKS) Educational Knowledge Platform
-- ============================================================

PRAGMA foreign_keys = ON;

-- 1. Authoritative Sources Table
CREATE TABLE IF NOT EXISTS sources (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    author_or_organization TEXT NOT NULL,
    publication_details TEXT NOT NULL,
    source_url TEXT,
    source_type TEXT CHECK(source_type IN ('Classical Text', 'Government / AYUSH', 'Botanical Reference', 'Scientific Journal', 'WHO / International')),
    access_date TEXT,
    is_verified_url INTEGER DEFAULT 1
);

-- 2. Knowledge Entries Table
CREATE TABLE IF NOT EXISTS knowledge_entries (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    category TEXT NOT NULL,
    summary TEXT NOT NULL,
    explanation TEXT NOT NULL,
    traditional_context TEXT NOT NULL,
    modern_research_note TEXT,
    claim_type TEXT CHECK(claim_type IN ('Traditional textual description', 'Modern research summary', 'Educational interpretation', 'Pending verification')),
    review_status TEXT CHECK(review_status IN ('Source Verified', 'Reviewed Against Cited Edition', 'Educational Demo Entry', 'Pending Verification')),
    reading_time_minutes INTEGER DEFAULT 5,
    classical_reference TEXT,
    plant_record_id TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 3. Cross-reference Link Table (Many-to-Many Normalized Citations)
CREATE TABLE IF NOT EXISTS knowledge_entry_sources (
    knowledge_entry_id TEXT NOT NULL,
    source_id TEXT NOT NULL,
    relevant_section_or_page TEXT NOT NULL,
    relationship_note TEXT NOT NULL,
    PRIMARY KEY (knowledge_entry_id, source_id),
    FOREIGN KEY (knowledge_entry_id) REFERENCES knowledge_entries(id) ON DELETE CASCADE,
    FOREIGN KEY (source_id) REFERENCES sources(id) ON DELETE RESTRICT
);

-- 4. Medicinal Plant Botanical Records
CREATE TABLE IF NOT EXISTS plant_records (
    id TEXT PRIMARY KEY,
    knowledge_entry_id TEXT,
    common_name TEXT NOT NULL,
    sanskrit_name TEXT NOT NULL,
    sanskrit_script TEXT NOT NULL,
    botanical_name TEXT NOT NULL,
    family TEXT NOT NULL,
    parts_used TEXT NOT NULL, -- JSON array of strings
    rasa TEXT NOT NULL,       -- JSON array of tastes
    guna TEXT NOT NULL,       -- JSON array of qualities
    virya TEXT NOT NULL,      -- Ushna / Sheeta potency
    vipaka TEXT NOT NULL,     -- Post-digestive outcome
    prabhava TEXT,            -- Specific action
    dosha_karma TEXT NOT NULL,
    traditional_context TEXT NOT NULL,
    modern_research_note TEXT,
    precautions TEXT NOT NULL,-- JSON array of strings
    identification_notes TEXT NOT NULL,
    review_status TEXT NOT NULL,
    claim_type TEXT NOT NULL,
    habitat TEXT,
    FOREIGN KEY (knowledge_entry_id) REFERENCES knowledge_entries(id) ON DELETE SET NULL
);

-- 5. Interactive IKS Quiz Questions
CREATE TABLE IF NOT EXISTS quiz_questions (
    id TEXT PRIMARY KEY,
    knowledge_entry_id TEXT,
    topic TEXT NOT NULL,
    question TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    correct_option_index INTEGER CHECK(correct_option_index BETWEEN 0 AND 3),
    explanation TEXT NOT NULL,
    source_ref TEXT NOT NULL,
    FOREIGN KEY (knowledge_entry_id) REFERENCES knowledge_entries(id) ON DELETE SET NULL
);

-- 6. Quiz Attempts History
CREATE TABLE IF NOT EXISTS quiz_attempts (
    id TEXT PRIMARY KEY,
    topic TEXT NOT NULL,
    score INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    percentage REAL NOT NULL,
    attempted_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 7. Community Feedback & Academic Correction Reports
CREATE TABLE IF NOT EXISTS feedback (
    id TEXT PRIMARY KEY,
    record_id TEXT,
    record_title TEXT,
    feedback_type TEXT NOT NULL,
    message TEXT NOT NULL,
    user_name TEXT,
    user_role TEXT,
    submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Performance Indexes
CREATE INDEX IF NOT EXISTS idx_entries_category ON knowledge_entries(category);
CREATE INDEX IF NOT EXISTS idx_entries_review ON knowledge_entries(review_status);
CREATE INDEX IF NOT EXISTS idx_plants_botanical ON plant_records(botanical_name);
