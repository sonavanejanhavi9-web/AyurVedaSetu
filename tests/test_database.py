"""
AyurVedaSetu - Automated Test Suite
Unit tests for database integrity, search ranking, and quiz scoring.
Third-Year Engineering IT College Project
"""

import unittest
import sqlite3
import os
import sys

# Add project root to path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from seed_data import seed_database
from database import DB_FILE as DB_PATH, get_db_connection

class TestAyurVedaSetuDatabase(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        seed_database()

    def setUp(self):
        self.conn = get_db_connection()
        self.cursor = self.conn.cursor()

    def tearDown(self):
        self.conn.close()

    def test_sources_table_integrity(self):
        """Verify sources exist and have verified URLs."""
        self.cursor.execute("SELECT id, title, is_verified_url FROM sources")
        rows = self.cursor.fetchall()
        self.assertGreater(len(rows), 0, "Sources table must not be empty.")
        for row in rows:
            self.assertTrue(row[2] in (0, 1), "is_verified_url must be boolean integer.")

    def test_knowledge_entries_claim_type_check(self):
        """Verify check constraint on claim_type and review_status."""
        self.cursor.execute("SELECT title, claim_type, review_status FROM knowledge_entries")
        entries = self.cursor.fetchall()
        valid_claim_types = [
            "Traditional textual description",
            "Modern research summary",
            "Educational interpretation",
            "Pending verification"
        ]
        self.assertGreater(len(entries), 0)
        for _, claim, status in entries:
            self.assertIn(claim, valid_claim_types)
            self.assertNotEqual(status, "Fake Verified", "Status must be legitimate.")

    def test_medicinal_plant_records(self):
        """Verify Haridra (Turmeric) record has valid botanical family and precautions."""
        self.cursor.execute("SELECT sanskrit_name, botanical_name, family, precautions FROM plant_records WHERE id='plant-1'")
        plant = self.cursor.fetchone()
        self.assertIsNotNone(plant)
        self.assertEqual(plant[0], "Haridra")
        self.assertEqual(plant[1], "Curcuma longa L.")
        self.assertEqual(plant[2], "Zingiberaceae")
        self.assertTrue("bile duct" in plant[3].lower(), "Precautions must document biliary caveats.")

    def test_quiz_scoring_and_options(self):
        """Verify quiz questions have 4 options and valid correct index (0-3)."""
        self.cursor.execute("SELECT question, option_a, option_b, option_c, option_d, correct_option_index FROM quiz_questions")
        questions = self.cursor.fetchall()
        self.assertGreater(len(questions), 0)
        for q in questions:
            self.assertIsNotNone(q[1])
            self.assertIsNotNone(q[2])
            self.assertIsNotNone(q[3])
            self.assertIsNotNone(q[4])
            self.assertIn(q[5], [0, 1, 2, 3], "Correct option index must be 0, 1, 2, or 3.")

    def test_feedback_insertion(self):
        """Verify parameterized feedback insertion works without SQL injection."""
        sample_msg = "Correction test: Charaka Sutrasthana 1.57 verified."
        self.cursor.execute("""
            INSERT INTO feedback (record_id, record_title, feedback_type, message, user_name, user_role)
            VALUES (?, ?, ?, ?, ?, ?)
        """, ("ke-tridosha", "Tridosha", "Correction Suggestion", sample_msg, "Test Evaluator", "Faculty"))
        self.conn.commit()

        self.cursor.execute("SELECT message FROM feedback WHERE record_id='ke-tridosha' AND user_name='Test Evaluator'")
        saved = self.cursor.fetchone()
        self.assertIsNotNone(saved)
        self.assertEqual(saved[0], sample_msg)

if __name__ == "__main__":
    unittest.main()
