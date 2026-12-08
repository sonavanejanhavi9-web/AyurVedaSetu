"""
AyurVedaSetu - SQLite Database Initialization and Seed Data Script
Third-Year Engineering IT College Capstone Project
"""

import sqlite3
import json
import os

DB_PATH = os.path.join(os.path.dirname(__file__), "ayurvedasetu.db")
SCHEMA_PATH = os.path.join(os.path.dirname(__file__), "schema.sql")

def initialize_database():
    print(f"[*] Initializing AyurVedaSetu SQLite database at: {DB_PATH}")
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # Read and execute schema
    with open(SCHEMA_PATH, "r", encoding="utf-8") as f:
        schema_sql = f.read()
    cursor.executescript(schema_sql)

    # 1. Seed Sources
    sources = [
        (
            "src-1",
            "Charaka Samhita (Sutrasthana, Chapters 1-8)",
            "Maharshi Agnivesha, revised by Charaka & Dridhabala (Ed. & Trans. P.V. Sharma)",
            "Chaukhambha Orientalia, Varanasi, Reprint Edition 2014, Vol. 1, pp. 12-78",
            "https://ayushportal.nic.in",
            "Classical Text",
            "2024-04-10",
            1
        ),
        (
            "src-2",
            "Sushruta Samhita (Sharirasthana & Sutrasthana)",
            "Acharya Sushruta (Ed. K.R. Srikantha Murthy)",
            "Chaukhambha Orientalia, Varanasi, 2012, Vol. 1-2",
            "https://ayushportal.nic.in",
            "Classical Text",
            "2024-04-10",
            1
        ),
        (
            "src-3",
            "Ashtanga Hridaya of Vagbhata (Sutrasthana)",
            "Acharya Vagbhata (Trans. Prof. K.R. Srikantha Murthy)",
            "Chowkhamba Krishnadas Academy, Varanasi, 9th Edition 2013, Chapters 1-4",
            "https://ayushportal.nic.in",
            "Classical Text",
            "2024-04-12",
            1
        ),
        (
            "src-4",
            "The Ayurvedic Pharmacopoeia of India (API), Part I, Vol. I & II",
            "Pharmacopoeia Commission for Indian Medicine & Homoeopathy (PCIM&H), Ministry of AYUSH",
            "Government of India, New Delhi, Official Monograph Series, 2001/2007",
            "https://pcimh.gov.in/monographs-api-part-i",
            "Government / AYUSH",
            "2024-03-25",
            1
        )
    ]

    cursor.executemany("""
        INSERT OR REPLACE INTO sources (id, title, author_or_organization, publication_details, source_url, source_type, access_date, is_verified_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, sources)

    # 2. Seed Knowledge Entries
    entries = [
        (
            "ke-tridosha",
            "Tridosha Siddhanta: The Tri-Energetic Framework of Vata, Pitta, and Kapha",
            "tridosha-siddhanta",
            "Fundamental Concepts",
            "The central physiological framework in Ayurveda defining how Panchamahabhutas manifest as three functional biological forces governing homeostasis, metabolism, and structure.",
            "Ayurveda conceptualizes living organisms as dynamic micro-cosmic expressions of the universal macrocosm. Vata governs movement, Pitta governs transformation, Kapha governs structure.",
            "Formulated in Charaka Samhita Sutrasthana 1.57 and Sushruta Samhita Sutrasthana 21.",
            "Patwardhan et al. have correlated Prakriti phenotypes with genomic polymorphisms (Ayurgenomics).",
            "Traditional textual description",
            "Source Verified",
            5,
            "Charaka Samhita, Sutrasthana 1.57: 'वातपित्तकफाश्चोक्ताः शारीरा दोषसंग्रहः'",
            None
        ),
        (
            "ke-dinacharya",
            "Dinacharya: Classical Daily Regimen for Circadian Harmony",
            "dinacharya-daily-regimen",
            "Daily Lifestyle and Dinacharya",
            "The classical sequence of proactive daily hygienic, mental, and physical routines designed to align human chronobiology with natural diurnal rhythms.",
            "Prescribes waking during Brahma Muhurta, tongue scraping, oil pulling (Gandusha), Nasya, and daily warm oil massage (Abhyanga).",
            "Codified in Ashtanga Hridaya Sutrasthana Chapter 2 and Charaka Samhita Sutrasthana Chapter 5.",
            "Matches modern chronobiology and circadian medicine insights.",
            "Traditional textual description",
            "Source Verified",
            6,
            "Ashtanga Hridaya, Sutrasthana 2.1: 'ब्राह्मे मुहूर्ते उत्तिष्ठेत् स्वस्थो रक्षार्थमायुषः'",
            None
        )
    ]

    cursor.executemany("""
        INSERT OR REPLACE INTO knowledge_entries (
            id, title, slug, category, summary, explanation, traditional_context,
            modern_research_note, claim_type, review_status, reading_time_minutes,
            classical_reference, plant_record_id
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, entries)

    # 3. Seed Plant Records
    plants = [
        (
            "plant-1",
            "ke-haridra",
            "Turmeric",
            "Haridra",
            "हरिद्रा",
            "Curcuma longa L.",
            "Zingiberaceae",
            json.dumps(["Dried rhizome (Kanda / Rhizoma)"]),
            json.dumps(["Tikta (Bitter)", "Katu (Pungent)"]),
            json.dumps(["Ruksha (Dry)", "Laghu (Light)"]),
            "Ushna (Hot potency)",
            "Katu (Pungent)",
            "Varnya & Vishaghna",
            "Kapha-Vata Shamaka",
            "Celebrated in Charaka Samhita for cutaneous health and metabolic balance (Prameha).",
            "Extensively investigated for active curcuminoids.",
            json.dumps(["Caution in acute bile duct obstruction", "Additive antiplatelet potential"]),
            "Perennial rhizomatous herb with dense flower spikes and aromatic yellow rhizomes.",
            "Source Verified",
            "Traditional textual description",
            "Tropical India"
        )
    ]

    cursor.executemany("""
        INSERT OR REPLACE INTO plant_records (
            id, knowledge_entry_id, common_name, sanskrit_name, sanskrit_script,
            botanical_name, family, parts_used, rasa, guna, virya, vipaka,
            prabhava, dosha_karma, traditional_context, modern_research_note,
            precautions, identification_notes, review_status, claim_type, habitat
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, plants)

    # 4. Seed Quiz Questions
    quiz_qs = [
        (
            "quiz-1",
            "ke-tridosha",
            "Fundamental Concepts",
            "According to classical Ayurveda, which two Mahabhutas primarily constitute Vata Dosha?",
            "Agni (Fire) and Jala (Water)",
            "Akasha (Space) and Vayu (Air)",
            "Prithvi (Earth) and Jala (Water)",
            "Vayu (Air) and Agni (Fire)",
            1,
            "Vata dosha is composed of Akasha and Vayu, imparting its dry, light, and mobile attributes.",
            "Charaka Samhita, Sutrasthana 1.57"
        ),
        (
            "quiz-2",
            "ke-dinacharya",
            "Daily Lifestyle & Dinacharya",
            "In the classical Dinacharya sequence, what is the recommended wake-up time known as?",
            "Surya Udaya (Exact Sunrise)",
            "Brahma Muhurta (approx. 48-96 mins before dawn)",
            "Sandhya Kala",
            "Madhyahna",
            1,
            "Ashtanga Hridaya Sutrasthana 2.1 prescribes waking during Brahma Muhurta to preserve vitality.",
            "Ashtanga Hridaya Sutrasthana 2.1"
        )
    ]

    cursor.executemany("""
        INSERT OR REPLACE INTO quiz_questions (
            id, knowledge_entry_id, topic, question, option_a, option_b, option_c,
            option_d, correct_option_index, explanation, source_ref
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, quiz_qs)

    conn.commit()
    conn.close()
    print("[✓] SQLite database successfully seeded with verified IKS records.")

if __name__ == "__main__":
    initialize_database()
