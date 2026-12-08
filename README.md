# AyurVedaSetu — An IKS-Based Ayurvedic Knowledge Learning Platform

**Explore • Learn • Connect with India's Wisdom**

> **Academic Project:** Third-Year B.E. Information Technology (Indian Knowledge Systems Case Study)  
> **Curriculum Alignment:** NEP 2020 Indian Knowledge Systems (IKS) Paragraph 4.27  
> **Technology Stack:** HTML5, CSS3, Vanilla JavaScript, Python Flask, Jinja2 Templates, SQLite3

---

## 1. Project Overview & Abstract

**AyurVedaSetu ("The Bridge of Ayurveda")** is an educational web application designed to preserve, organize, and explore traditional Ayurvedic wisdom through source-grounded digital learning. Built as a Third-Year B.E. Information Technology academic project, it bridges classical Sanskrit medical treatises (the *Brihat Trayi*: Charaka Samhita, Sushruta Samhita, and Ashtanga Hridaya) and official Government of India pharmacopoeias (PCIM&H, Ministry of AYUSH) with modern software engineering methodologies.

The platform emphasizes **epistemological integrity**: traditional qualitative descriptions (based on the five-tier *Rasa Panchaka* pharmacology) are strictly demarcated from modern biomedical clinical research, dispelling pseudoscientific misinformation while honoring India's scientific heritage.

---

## 2. Six Functional Website Pages

1. **Page 1 — Home (`/`):**
   - Traditional Indian knowledge portal aesthetic (warm ivory backgrounds, forest green navigation, terracotta/antique-gold accents).
   - Hero section introducing the platform's educational objective.
   - Live search input redirecting queries to the knowledge repository.
   - Four core learning module cards: *Knowledge Library*, *Medicinal Plants*, *Learning Assistant*, and *Interactive Quiz*.
   - Featured shloka knowledge cards and curated plant profiles.
   - Prominent educational medical safety notice.

2. **Page 2 — Knowledge Library (`/library`):**
   - Searchable, filterable repository of structured Ayurvedic concepts.
   - Category filtering: *Fundamental Concepts*, *Daily Lifestyle (Dinacharya)*, *Seasonal Practices (Ritucharya)*, *Diet (Ahara)*, *Classical Texts*, and *Medicinal Plants*.
   - Filter by claim classification (*Traditional textual description*, *Modern research summary*, *Educational interpretation*).
   - Toggle to isolate *Source Verified* records.
   - Clean article-style card presentation with read time indicators and empty-state handling.

3. **Page 3 — Knowledge Entry (`/knowledge/<id>`):**
   - Comprehensive scholarly article format.
   - Sanskrit terminology with Devanagari script and transliteration.
   - Classical verse excerpts, plain-language explanations, and historical context.
   - Key pedagogical takeaways.
   - Bibliographic citations with volume, chapter, verse, and official portal links.
   - Interactive feedback submission form to report missing citations or suggest corrections.

4. **Page 4 — Medicinal Plants Directory (`/plants` & `/plant/<id>`):**
   - Searchable botanical directory (Haridra/Turmeric, Tulsi, Neem).
   - Detailed individual profiles featuring botanical nomenclature, plant family, and parts used (*Prayojyanga*).
   - Five-tier *Rasa Panchaka* energetic matrix: *Rasa* (taste), *Guna* (attributes), *Virya* (potency), *Vipaka* (post-digestive effect), *Prabhava*, and *Dosha Karma*.
   - Documented precautions and contraindications (strictly refusing dosage or prescription advice).

5. **Page 5 — Educational Learning Assistant (`/assistant` & `/api/assistant`):**
   - Clean chat-style interface connecting to an explainable, retrieval-based QA engine.
   - Formulates responses strictly from curated database records.
   - Pre-emptive safety filter: Detects acute medical symptoms, diagnosis requests, or dosage queries and outputs an educational disclaimer directing users to qualified healthcare professionals.
   - Displays exact cited sources with verification links and session conversation history.

6. **Page 6 — Interactive Quiz (`/quiz` & `/api/quiz/*`):**
   - Topic-based formative evaluation across classical subjects.
   - 4-option multiple-choice layout with zero pre-reveal answer leakage.
   - Instant visual check with classical explanation and exact verse citation.
   - Score tracking, progress bar, and final scorecard with retry and topic-switching capabilities.

---

## 3. Project Structure

```
ayurvedasetu/
├── app.py                     # Main Flask web application & API routes
├── database.py                # SQLite database helper & parameterized queries
├── seed_data.py               # Seed script with verified classical records
├── requirements.txt           # Python dependencies
├── README.md                  # Installation, testing & viva guide
├── templates/                 # Jinja2 HTML5 dynamic templates
│   ├── base.html              # Shared layout, header, footer, & safety banner
│   ├── index.html             # Page 1: Home page
│   ├── library.html           # Page 2: Knowledge Library
│   ├── knowledge_detail.html  # Page 3: Knowledge Entry article
│   ├── plants.html            # Page 4: Medicinal Plants directory
│   ├── plant_detail.html      # Page 4: Individual Plant profile
│   ├── assistant.html         # Page 5: Educational Learning Assistant
│   ├── quiz.html              # Page 6: Interactive IKS Quiz
│   ├── about.html             # About & IKS pedagogical framework
│   └── 404.html               # Not Found error page
├── static/
│   ├── css/
│   │   └── style.css          # Editorial Ayurvedic design system
│   └── js/
│       ├── main.js            # Mobile drawer & global navigation
│       ├── assistant.js       # Client-side retrieval assistant controller
│       └── quiz.js            # Interactive quiz engine & scoring
└── tests/
    └── test_app.py            # Automated unit tests for database and logic
```

---

## 4. Windows Laptop Local Execution Guide (VS Code)

Follow these steps to run the complete website locally on a Windows computer using VS Code and a Python virtual environment:

### Step 1: Open Terminal in Project Directory
Open **Command Prompt**, **PowerShell**, or the **VS Code integrated terminal** (`Ctrl + ~`) in the project directory:
```powershell
cd path\to\ayurvedasetu
```

### Step 2: Create and Activate Python Virtual Environment
```powershell
python -m venv venv
venv\Scripts\activate
```
*(On macOS/Linux: `source venv/bin/activate`)*

### Step 3: Install Required Dependencies
```powershell
pip install -r requirements.txt
```

### Step 4: Initialize and Seed SQLite Database
```powershell
python seed_data.py
```
*Expected Output:*
`[*] Seeding AyurVedaSetu SQLite database...`
`[✓] AyurVedaSetu SQLite database initialized and seeded successfully.`

### Step 5: Run Automated Unit Tests
```powershell
python -m unittest discover tests
```
*Expected Output:*
`Ran 12 tests in 0.011s - OK`

### Step 6: Start the Flask Web Application
```powershell
python app.py
```
*Expected Output:*
` * Running on http://127.0.0.1:5000`

### Step 7: Open in Web Browser
Open your browser and navigate to:
**http://127.0.0.1:5000**

---

## 5. Authoritative Primary Sources Used

Every record in the seeded database is derived from verifiable classical and government sources:
1. **Charaka Samhita** (Sutrasthana & Chikitsasthana), Ed. & Trans. Prof. P.V. Sharma, Chaukhambha Orientalia, Varanasi.
2. **Sushruta Samhita** (Sutrasthana & Sharirasthana), Ed. Prof. K.R. Srikantha Murthy, Chaukhambha Orientalia, Varanasi.
3. **Ashtanga Hridaya of Vagbhata** (Sutrasthana), Trans. Prof. K.R. Srikantha Murthy, Chowkhamba Krishnadas Academy, Varanasi.
4. **The Ayurvedic Pharmacopoeia of India (API)**, Part I, Vols. I & II, Ministry of AYUSH, Govt of India (PCIM&H).
5. **National Medicinal Plants Board (NMPB)** Species Monographs, Ministry of AYUSH, New Delhi.
6. **WHO Guidelines & Traditional Medicine Strategy**, World Health Organization, Geneva.

---

## 6. Viva Voce Questions & Answers

1. **Why was Flask chosen over complex frameworks?**  
   *Answer:* Flask is a lightweight WSGI microframework that allows direct control over HTTP request handling, Jinja2 template rendering, and SQLite transactions without unnecessary abstractions. It is easy to run, maintain, and inspect.
2. **How does SQLite support data integrity in this project?**  
   *Answer:* SQLite enforces `PRAGMA foreign_keys = ON`, guaranteeing referential integrity between knowledge entries and citations via the `knowledge_entry_sources` junction table. Parameterized SQL queries prevent SQL injection vulnerabilities.
3. **How does the Educational Assistant avoid AI hallucinations?**  
   *Answer:* Instead of ungrounded text generation, the assistant implements a deterministic retrieval mechanism that queries the local SQLite database. If an inquiry cannot be supported by verified records, it explicitly states its limitation and directs users to qualified professionals.
4. **How are medical ethics upheld?**  
   *Answer:* The platform includes a pre-emptive regex safety gateway that catches dosage or prescription queries, displaying a mandatory educational disclaimer and advising consultation with licensed healthcare practitioners.

---

## 7. Mandatory Educational Disclaimer

> *AyurVedaSetu is an educational platform for exploring traditional knowledge. It does not provide medical diagnosis, personalized treatment, or dosage advice. Traditional descriptions and modern clinical evidence are not interchangeable. Consult a qualified healthcare professional for medical concerns.*
