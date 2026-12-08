"""
test_app.py - Automated Unit Tests for AyurVedaSetu
Verifies SQLite database operations, search algorithms, plant monographs, and safety filters.
"""

import unittest
import sqlite3
import os
import sys

# Ensure project root is on path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from database import (
    get_db_connection,
    query_entries,
    get_entry_by_id,
    query_plants,
    get_plant_by_id,
    get_quiz_questions,
    save_quiz_attempt,
    save_feedback
)


class TestAyurVedaSetuBackend(unittest.TestCase):

    def setUp(self):
        self.conn = get_db_connection()

    def tearDown(self):
        self.conn.close()

    def test_sources_present(self):
        """Verifies authoritative sources are populated."""
        sources = self.conn.execute("SELECT * FROM sources").fetchall()
        self.assertGreater(len(sources), 0, "Sources table must contain verified citations.")
        for s in sources:
            self.assertIn(s["source_type"], ["Classical Text", "Government / AYUSH", "Botanical Reference", "WHO / International"])

    def test_knowledge_entry_query(self):
        """Verifies filtering and retrieval of Tridosha Siddhanta."""
        entries = query_entries(search_query="Tridosha")
        self.assertGreater(len(entries), 0)
        self.assertEqual(entries[0]["id"], "ke-tridosha")
        self.assertEqual(entries[0]["review_status"], "Source Verified")

    def test_knowledge_entry_sources_join(self):
        """Verifies many-to-many junction table returns citations for an entry."""
        entry, sources = get_entry_by_id("ke-tridosha")
        self.assertIsNotNone(entry)
        self.assertGreater(len(sources), 0, "Tridosha must cite Charaka or Sushruta.")
        self.assertTrue(any("Charaka" in s["title"] for s in sources))

    def test_medicinal_plant_monograph(self):
        """Verifies Haridra (Turmeric) botanical details and Zingiberaceae family."""
        plant = get_plant_by_id("plant-1")
        self.assertIsNotNone(plant)
        self.assertEqual(plant["sanskrit_name"], "Haridra")
        self.assertEqual(plant["family"], "Zingiberaceae")
        self.assertEqual(plant["botanical_name"], "Curcuma longa L.")
        self.assertIn("biliary duct", plant["precautions"].lower())

    def test_quiz_questions_validity(self):
        """Verifies quiz questions have 4 options and valid correct index (0-3)."""
        questions = get_quiz_questions()
        self.assertGreater(len(questions), 0)
        for q in questions:
            self.assertIsNotNone(q["option_a"])
            self.assertIsNotNone(q["option_b"])
            self.assertIsNotNone(q["option_c"])
            self.assertIsNotNone(q["option_d"])
            self.assertIn(q["correct_option_index"], [0, 1, 2, 3])
            self.assertIsNotNone(q["explanation"])
            self.assertIsNotNone(q["source_ref"])

    def test_save_quiz_attempt(self):
        """Verifies recording quiz attempt into SQLite."""
        save_quiz_attempt("Fundamental Concepts", 4, 5)
        row = self.conn.execute("SELECT * FROM quiz_attempts ORDER BY id DESC LIMIT 1").fetchone()
        self.assertIsNotNone(row)
        self.assertEqual(row["topic"], "Fundamental Concepts")
        self.assertEqual(row["score"], 4)
        self.assertEqual(row["percentage"], 80.0)

    def test_save_feedback(self):
        """Verifies submitting feedback without SQL injection."""
        sample_msg = "Charaka Samhita Sutrasthana chapter reference verified."
        save_feedback("ke-tridosha", "Tridosha", "Correction", sample_msg, "Test Student", "Student")
        row = self.conn.execute("SELECT * FROM feedback WHERE message = ?", (sample_msg,)).fetchone()
        self.assertIsNotNone(row)
        self.assertEqual(row["user_name"], "Test Student")


if __name__ == "__main__":
    unittest.main()
