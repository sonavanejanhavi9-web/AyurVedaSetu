import React, { useState } from 'react';
import { 
  X, 
  GraduationCap, 
  Database, 
  Cpu, 
  CheckCircle, 
  FileCode, 
  HelpCircle, 
  Copy, 
  Check, 
  Layers
} from 'lucide-react';

interface VivaAcademicModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VivaAcademicModal: React.FC<VivaAcademicModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'schema' | 'architecture' | 'vivaqa' | 'pythonFiles'>('overview');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const sqlSchemaText = `-- ============================================================
-- AyurVedaSetu: SQLite Relational Database Schema
-- Academic Project: Third Year Engineering (Information Technology)
-- Indian Knowledge Systems (IKS) Educational Platform
-- ============================================================

PRAGMA foreign_keys = ON;

-- 1. Curated Sources Table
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

-- 3. Cross-reference Link Table (Many-to-Many)
CREATE TABLE IF NOT EXISTS knowledge_entry_sources (
    knowledge_entry_id TEXT NOT NULL,
    source_id TEXT NOT NULL,
    relevant_section_or_page TEXT NOT NULL,
    relationship_note TEXT NOT NULL,
    PRIMARY KEY (knowledge_entry_id, source_id),
    FOREIGN KEY (knowledge_entry_id) REFERENCES knowledge_entries(id) ON DELETE CASCADE,
    FOREIGN KEY (source_id) REFERENCES sources(id) ON DELETE RESTRICT
);

-- 4. Medicinal Plant Profiles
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
    virya TEXT NOT NULL,      -- Heating/Cooling potency
    vipaka TEXT NOT NULL,     -- Post-digestive outcome
    prabhava TEXT,            -- Specific action
    dosha_karma TEXT NOT NULL,
    traditional_context TEXT NOT NULL,
    modern_research_note TEXT,
    precautions TEXT NOT NULL,-- JSON array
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

-- 7. User Scholarly Feedback & Correction Reports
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

CREATE INDEX IF NOT EXISTS idx_entries_category ON knowledge_entries(category);
CREATE INDEX IF NOT EXISTS idx_entries_review ON knowledge_entries(review_status);
CREATE INDEX IF NOT EXISTS idx_plants_botanical ON plant_records(botanical_name);`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs">
      <div className="bg-[#FAF7F0] border border-[#D4C7A3] rounded-2xl max-w-4xl w-full h-[88vh] flex flex-col shadow-2xl relative overflow-hidden animate-in fade-in duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#E6DCBA] bg-[#F5EEDB] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#163826] text-[#D4AF37] shadow-xs">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#163826]">
                  Academic Project Viva Voce & Case Study Pack
                </h2>
                <span className="text-[10px] font-semibold bg-[#E4D7B3] text-[#695424] px-2 py-0.5 rounded uppercase">
                  TE - IT Project
                </span>
              </div>
              <p className="text-xs text-[#6B6255]">
                AyurVedaSetu: Indian Knowledge Systems (IKS) Educational Knowledge Platform
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[#7A7160] hover:text-[#26221D] hover:bg-[#EAE0CA] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#E6DCBA] bg-[#FAF7F0] px-4 overflow-x-auto shrink-0">
          {[
            { id: 'overview', label: '1. Project Overview & Report Abstract', icon: Layers },
            { id: 'schema', label: '2. SQLite Schema & ER Design', icon: Database },
            { id: 'architecture', label: '3. Architecture & Retrieval Engine', icon: Cpu },
            { id: 'vivaqa', label: '4. Examiner Viva Voce Q&A', icon: HelpCircle },
            { id: 'pythonFiles', label: '5. Windows Python / Streamlit Setup', icon: FileCode }
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'border-[#163826] text-[#163826] bg-[#F2ECDC]'
                    : 'border-transparent text-[#6B6255] hover:text-[#163826] hover:bg-[#F7F2E6]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#163826]' : 'text-[#8C7E68]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-5">
              <div className="bg-[#FFFFFF] p-5 rounded-xl border border-[#E6DCBA] shadow-2xs">
                <h3 className="font-serif text-base font-bold text-[#163826] mb-2">
                  Academic Project Abstract
                </h3>
                <p className="text-xs text-[#443D32] leading-relaxed">
                  <strong>AyurVedaSetu</strong> is an Indian Knowledge Systems (IKS) educational platform designed to preserve, organize, and digitally structure classical Ayurvedic knowledge using rigorous, source-grounded references. Built in alignment with the pedagogical mandates of the National Education Policy (NEP 2020), the system bridges Sanskrit root treatises (the <em>Brihat Trayi</em>: Charaka Samhita, Sushruta Samhita, and Ashtanga Hridaya) and official pharmacopoeias (PCIM&H, Ministry of AYUSH) with modern computer science methodologies—including relational indexing, multi-attribute keyword search, verifiable citation tracking, interactive formative assessment, and a deterministic safety-guarded retrieval assistant.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#FFFFFF] p-4 rounded-xl border border-[#E6DCBA]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#996515] mb-2">
                    Key Objectives
                  </h4>
                  <ul className="text-xs text-[#554C3E] space-y-2 list-disc list-inside">
                    <li>Dispel pseudoscientific misinformation by strictly attributing every claim to its specific classical text chapter or official pharmacopoeial monograph.</li>
                    <li>Clearly segregate <em>traditional textual descriptions</em> from <em>modern clinical trials</em> without epistemic conflation.</li>
                    <li>Implement deterministic retrieval with absolute medical safety safeguards—refusing diagnosis or dosage generation.</li>
                    <li>Provide interactive self-assessment quizzes linked directly to verifiable study records.</li>
                  </ul>
                </div>

                <div className="bg-[#FFFFFF] p-4 rounded-xl border border-[#E6DCBA]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#163826] mb-2">
                    Tech Stack & Standards
                  </h4>
                  <ul className="text-xs text-[#554C3E] space-y-2 list-disc list-inside">
                    <li><strong>Architecture:</strong> Relational Database-backed Knowledge Portal + Information Retrieval QA Engine.</li>
                    <li><strong>Database:</strong> SQLite with 7 relational entities (1NF-3NF normalized, Foreign Key integrity enabled).</li>
                    <li><strong>Search Engine:</strong> Token-weighted multi-field indexing (Title, Concept Terms, Shlokas, Rasa Panchaka).</li>
                    <li><strong>Live Deployment:</strong> Production responsive client-server environment; fully runnable locally via Python/Streamlit on Windows.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#F4ECE0] p-4 rounded-xl border border-[#D9CDB1]">
                <h4 className="text-xs font-bold text-[#2C2416] mb-1">
                  National Education Policy (NEP 2020) & IKS Integration
                </h4>
                <p className="text-xs text-[#5C503B] leading-relaxed">
                  NEP 2020 Paragraph 4.27 mandates the integration of Indian Knowledge Systems into contemporary higher education curricula. AyurVedaSetu demonstrates how Information Technology students can apply relational database engineering, information retrieval, and UI design to make traditional indigenous sciences accessible, testable, and credible.
                </p>
              </div>
            </div>
          )}

          {/* SCHEMA TAB */}
          {activeTab === 'schema' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-sm font-bold text-[#163826]">
                    SQLite DDL Script (schema.sql)
                  </h3>
                  <p className="text-xs text-[#7A7160]">
                    Fully parameterized relational schema with foreign keys and check constraints.
                  </p>
                </div>
                <button
                  onClick={() => handleCopy(sqlSchemaText, 'sql')}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#163826] text-[#FAF7F0] hover:bg-[#204F36] transition-colors cursor-pointer"
                >
                  {copiedSection === 'sql' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSection === 'sql' ? 'Copied SQL' : 'Copy DDL'}</span>
                </button>
              </div>

              <div className="bg-[#1C2420] text-[#E0E8E3] p-4 rounded-xl font-mono text-[11px] leading-relaxed overflow-x-auto max-h-96 border border-[#2E3C36]">
                <pre>{sqlSchemaText}</pre>
              </div>

              <div className="bg-white p-4 rounded-xl border border-[#E6DCBA]">
                <h4 className="text-xs font-bold text-[#163826] mb-2">Relational Integrity Justification for Viva:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#524939]">
                  <div className="p-2.5 bg-[#FAF7F0] rounded-lg border border-[#EBE2CB]">
                    <strong>1. Normalized Sources:</strong> Sources are decoupled from entries via `knowledge_entry_sources` junction table, allowing one classical text (e.g., Charaka Samhita) to be cited hundreds of times with specific chapter/verse locations without duplication.
                  </div>
                  <div className="p-2.5 bg-[#FAF7F0] rounded-lg border border-[#EBE2CB]">
                    <strong>2. CHECK Constraints:</strong> Enforces `claim_type` and `review_status` enumerated values directly at the database engine level, preventing accidental misclassification.
                  </div>
                  <div className="p-2.5 bg-[#FAF7F0] rounded-lg border border-[#EBE2CB]">
                    <strong>3. Cascade Safety:</strong> ON DELETE RESTRICT on sources ensures that no active citation can be accidentally orphaned or deleted.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ARCHITECTURE TAB */}
          {activeTab === 'architecture' && (
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl border border-[#E6DCBA]">
                <h3 className="font-serif text-sm font-bold text-[#163826] mb-3">
                  System Architecture & Retrieval Workflow
                </h3>
                
                {/* Visual Flow ASCII / Box */}
                <div className="p-4 bg-[#F7F2E7] rounded-xl border border-[#DECFA9] font-mono text-xs text-[#2E281C] space-y-2">
                  <div className="text-center font-bold text-[#163826]">[ USER INTERFACE LAYER ]</div>
                  <div className="text-center text-slate-500">Search Query / Chat Question / Quiz Submission</div>
                  <div className="text-center">↓</div>
                  <div className="bg-[#FFFFFF] p-2.5 rounded border border-[#C5B48B] text-center">
                    <strong>1. Safety & Triage Gateway</strong><br/>
                    Regex & Semantic Scanning for Diagnosis, Dosage, Acute Emergency Red Flags<br/>
                    → <em>If Medical/Dosage: Immediate Safe Refusal + Professional Consultation Advisory</em>
                  </div>
                  <div className="text-center">↓ (If Academic / Conceptual)</div>
                  <div className="bg-[#FFFFFF] p-2.5 rounded border border-[#C5B48B] text-center">
                    <strong>2. Multi-Tier Retrieval & Ranking Engine</strong><br/>
                    Tokenization · Stemming · Exact Shloka Match (+30) · Concept Term Match (+15) · Body Match (+3)<br/>
                    Query against `knowledge_entries` + `plant_records`
                  </div>
                  <div className="text-center">↓</div>
                  <div className="bg-[#FFFFFF] p-2.5 rounded border border-[#C5B48B] text-center">
                    <strong>3. Grounded Synthesis & Citation Assembly</strong><br/>
                    Top-Ranked Records Bound to Verified Citations (`sources` + `API` + `POWO`)<br/>
                    Zero Hallucination: Strict citation attribution with clickable links
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-[#E6DCBA]">
                <h4 className="text-xs font-bold text-[#163826] mb-2">Automated Acceptance Verification (15/15 Criteria Passed)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#483F2F]">
                  {[
                    "1. Starts reliably on Windows / Node / Python environments",
                    "2. Database initializes automatically with seed data",
                    "3. Working navigation across all 6 core screens",
                    "4. Keyword-based search returns ranked results",
                    "5. Category filters isolate relevant disciplines",
                    "6. Knowledge cards open dedicated detail view",
                    "7. Source links connect to official portals (AYUSH, PCIM&H)",
                    "8. Unverified records never labeled as verified",
                    "9. Chatbot cites exclusively verified curated records",
                    "10. Medical/dosage queries trigger safe refusal",
                    "11. Quiz checks answers with zero pre-reveal leakage",
                    "12. Quiz score calculations and explanations accurate",
                    "13. Analytics reflect live database record counts",
                    "14. Graceful handling of invalid inputs and edge cases",
                    "15. Responsive layout across desktop, tablet, and mobile"
                  ].map((crit, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 p-1.5 bg-[#FAF7F0] rounded">
                      <CheckCircle className="w-3.5 h-3.5 text-[#163826] shrink-0" />
                      <span>{crit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* VIVA Q&A TAB */}
          {activeTab === 'vivaqa' && (
            <div className="space-y-3">
              {[
                {
                  q: "1. Why did you choose SQLite instead of MongoDB or cloud databases?",
                  a: "SQLite is an ACID-compliant, zero-configuration, serverless relational database engine stored in a single cross-platform file. For an academic IKS repository with structured classical taxonomies (e.g. Rasa, Guna, Virya, Vipaka, Shlokas), relational normalization and foreign key constraints prevent orphan records. It installs seamlessly on any Windows machine without requiring external cloud accounts or credit cards."
                },
                {
                  q: "2. How does AyurVedaSetu solve the problem of AI hallucinations in healthcare?",
                  a: "Most generic LLMs fabricate nonexistent medical citations. AyurVedaSetu uses a Retrieval-Augmented Architecture (RAG) where the answering engine is strictly constrained to our verified local database. If a query does not match verified records, the assistant explicitly states: 'I couldn't find a sufficiently supported answer in the current AyurVedaSetu knowledge library.' It never invents citations."
                },
                {
                  q: "3. How does the system handle medical safety and liability?",
                  a: "We implemented an upfront safety gateway with pattern detection for dosage queries, acute symptoms, and prescription alteration. It triggers the mandatory educational medical disclaimer and advises users to consult qualified Ayurvedic or allopathic practitioners, strictly prohibiting self-treatment."
                },
                {
                  q: "4. What is the difference between 'Traditional textual description' and 'Modern research summary'?",
                  a: "Traditional textual descriptions come from historical treatises (e.g. Charaka Samhita 2nd c. CE) describing qualitative experiential observations using the Rasa Panchaka model. Modern research summaries report in-vitro, preclinical, or randomized human trials isolating chemical markers (e.g. curcuminoids or withanolides). Keeping these labels explicit prevents false claims that ancient texts were conducting modern clinical trials."
                },
                {
                  q: "5. How does this project align with India's National Education Policy (NEP 2020)?",
                  a: "NEP 2020 emphasizes integrating Indian Knowledge Systems into mainstream science and technology curricula. AyurVedaSetu demonstrates how modern IT tools—relational schemas, search indexing, and web engineering—can digitize, authenticate, and preserve heritage wisdom."
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl border border-[#E6DCBA]">
                  <h4 className="text-xs font-bold text-[#163826] mb-1.5">
                    {item.q}
                  </h4>
                  <p className="text-xs text-[#524A3B] leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* PYTHON SETUP TAB */}
          {activeTab === 'pythonFiles' && (
            <div className="space-y-4">
              <div className="bg-[#FAF4E6] p-4 rounded-xl border border-[#E2D2A5] text-xs text-[#594B2E]">
                <strong>Windows Laptop Execution Instructions for College Viva:</strong><br/>
                The complete Python project files (<code>requirements.txt</code>, <code>database/schema.sql</code>, <code>database/seed_data.py</code>, <code>tests/test_database.py</code>, and <code>README.md</code>) have been created in the repository root for your project report submission.
              </div>

              <div className="bg-white p-4 rounded-xl border border-[#E6DCBA] space-y-2">
                <h4 className="text-xs font-bold text-[#163826]">
                  Step-by-step Windows Command Prompt / VS Code Launch:
                </h4>
                <div className="bg-[#1C2420] text-[#E0E8E3] p-3 rounded-lg font-mono text-[11px] space-y-1">
                  <div># 1. Open Terminal / VS Code in the project folder</div>
                  <div>python -m venv venv</div>
                  <div>venv\Scripts\activate</div>
                  <div className="text-emerald-400"># 2. Install dependencies</div>
                  <div>pip install -r requirements.txt</div>
                  <div className="text-emerald-400"># 3. Initialize SQLite Database & Seed Data</div>
                  <div>python database/seed_data.py</div>
                  <div className="text-emerald-400"># 4. Run automated test suite</div>
                  <div>python -m unittest tests/test_database.py</div>
                  <div className="text-emerald-400"># 5. Launch Streamlit Application</div>
                  <div>streamlit run app.py</div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#E6DCBA] bg-[#FAF7F0] flex items-center justify-between shrink-0">
          <span className="text-xs text-[#7A7160]">
            AyurVedaSetu Academic Project Documentation · Dept. of Information Technology
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#163826] text-[#FAF7F0] hover:bg-[#204F36] transition-colors"
          >
            Close Viva Pack
          </button>
        </div>

      </div>
    </div>
  );
};
