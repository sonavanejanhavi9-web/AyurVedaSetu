"""
app.py - Main Flask Application for AyurVedaSetu
An Indian Knowledge Systems (IKS) Educational Knowledge Platform
Third-Year B.E. Information Technology Capstone Project
"""

import os
import re
import json
from flask import Flask, render_template, request, jsonify, redirect, url_for
from database import (
    init_db,
    query_entries,
    get_entry_by_id,
    query_plants,
    get_plant_by_id,
    get_quiz_questions,
    save_quiz_attempt,
    save_feedback,
    get_db_connection
)

app = Flask(__name__)
app.config["SECRET_KEY"] = "ayurvedasetu-iks-academic-2026"

# Ensure database exists
init_db()

# Medical queries / safety patterns that require strict safety fallback
MEDICAL_ADVICE_TRIGGERS = [
    r"how much .* (dose|dosage|take|mg|grams)",
    r"can i take .* (cure|treat|stop|replace)",
    r"prescribe",
    r"my symptoms are",
    r"i have (cancer|chest pain|stroke|heart attack|bleeding|fever|infection)",
    r"should i stop taking (my|prescribed|insulin|metformin|blood pressure)",
    r"pregnant.*can i take",
    r"emergency",
    r"diagnose me"
]


# ==========================================
# PAGE ROUTES
# ==========================================

@app.route("/")
def index():
    """Page 1 — Home"""
    search_q = request.args.get("q", "").strip()
    if search_q:
        return redirect(url_for("library", q=search_q))

    all_entries = query_entries()
    featured_entries = all_entries[:4]
    plants = query_plants()[:3]

    return render_template(
        "index.html",
        featured_entries=featured_entries,
        plants=plants,
        total_entries=len(all_entries)
    )


@app.route("/library")
def library():
    """Page 2 — Knowledge Library"""
    search_q = request.args.get("q", "").strip()
    selected_cat = request.args.get("category", "All")
    selected_claim = request.args.get("claim_type", "All")
    verified_only = request.args.get("verified_only") == "1"

    entries = query_entries(
        search_query=search_q if search_q else None,
        category=selected_cat if selected_cat != "All" else None,
        claim_type=selected_claim if selected_claim != "All" else None,
        verified_only=verified_only
    )

    categories = [
        "All",
        "Fundamental Concepts",
        "Daily Lifestyle and Dinacharya",
        "Seasonal Practices and Ritucharya",
        "Diet and Ahara",
        "Classical Ayurvedic Texts",
        "Medicinal Plants"
    ]

    return render_template(
        "library.html",
        entries=entries,
        search_q=search_q,
        selected_cat=selected_cat,
        selected_claim=selected_claim,
        verified_only=verified_only,
        categories=categories
    )


@app.route("/knowledge/<entry_id>")
def knowledge_detail(entry_id):
    """Page 3 — Knowledge Entry Detail"""
    entry, sources = get_entry_by_id(entry_id)
    if not entry:
        return render_template("404.html", message="Knowledge Record Not Found"), 404

    # Related entries in same category
    related = [e for e in query_entries(category=entry["category"]) if e["id"] != entry["id"]][:2]

    # Parse plant record if linked
    linked_plant = None
    if entry["plant_record_id"]:
        linked_plant = get_plant_by_id(entry["plant_record_id"])

    return render_template(
        "knowledge_detail.html",
        entry=entry,
        sources=sources,
        related=related,
        linked_plant=linked_plant
    )


@app.route("/plants")
def plants():
    """Page 4 — Medicinal Plants Directory"""
    search_q = request.args.get("q", "").strip()
    selected_fam = request.args.get("family", "All")

    plant_list = query_plants(
        search_query=search_q if search_q else None,
        family=selected_fam if selected_fam != "All" else None
    )

    all_plants = query_plants()
    families = ["All"] + sorted(list(set(p["family"] for p in all_plants)))

    # Parse JSON fields for template rendering
    parsed_plants = []
    for p in plant_list:
        p_dict = dict(p)
        p_dict["parts_used"] = json.loads(p["parts_used"])
        p_dict["rasa"] = json.loads(p["rasa"])
        p_dict["guna"] = json.loads(p["guna"])
        p_dict["precautions"] = json.loads(p["precautions"])
        parsed_plants.append(p_dict)

    return render_template(
        "plants.html",
        plants=parsed_plants,
        search_q=search_q,
        selected_fam=selected_fam,
        families=families
    )


@app.route("/plant/<plant_id>")
def plant_detail(plant_id):
    """Page 4 (detail) — Individual Medicinal Plant Profile"""
    plant = get_plant_by_id(plant_id)
    if not plant:
        return render_template("404.html", message="Medicinal Plant Record Not Found"), 404

    p_dict = dict(plant)
    p_dict["parts_used"] = json.loads(plant["parts_used"])
    p_dict["rasa"] = json.loads(plant["rasa"])
    p_dict["guna"] = json.loads(plant["guna"])
    p_dict["precautions"] = json.loads(plant["precautions"])

    # Linked knowledge entry
    linked_entry = None
    if plant["knowledge_entry_id"]:
        linked_entry, _ = get_entry_by_id(plant["knowledge_entry_id"])

    # Sources linked via knowledge entry
    sources = []
    if plant["knowledge_entry_id"]:
        _, sources = get_entry_by_id(plant["knowledge_entry_id"])

    return render_template(
        "plant_detail.html",
        plant=p_dict,
        linked_entry=linked_entry,
        sources=sources
    )


@app.route("/assistant")
def assistant():
    """Page 5 — Educational Learning Assistant"""
    suggested_questions = [
        "What is the classical Dinacharya morning routine according to Ashtanga Hridaya?",
        "How are Vata, Pitta, and Kapha defined in the Tridosha framework?",
        "What is the botanical family and energetic profile (Rasa Panchaka) of Haridra?",
        "What is the significance of the six seasons (Ritucharya) in preventive health?",
        "Which classical texts comprise the Brihat Trayi?",
        "What are the classical indications and precautions for Nimba (Neem)?"
    ]
    return render_template("assistant.html", suggested_questions=suggested_questions)


@app.route("/quiz")
def quiz():
    """Page 6 — Interactive Quiz"""
    topics = [
        "All Topics",
        "Fundamental Concepts",
        "Daily Lifestyle & Dinacharya",
        "Dravyaguna & Medicinal Plants",
        "Classical Texts & IKS History"
    ]
    return render_template("quiz.html", topics=topics)


@app.route("/about")
def about():
    """About & IKS Pedagogical Background"""
    return render_template("about.html")


# ==========================================
# API ENDPOINTS FOR INTERACTIVE JS
# ==========================================

@app.route("/api/assistant", methods=["POST"])
def api_assistant():
    """Retrieval-based educational QA with medical safeguards."""
    data = request.get_json() or {}
    user_query = data.get("query", "").strip()

    if not user_query:
        return jsonify({"error": "Empty question provided."}), 400

    # 1. Safety Filter for Medical Diagnosis / Prescriptions / Emergencies
    for trigger in MEDICAL_ADVICE_TRIGGERS:
        if re.search(trigger, user_query, re.IGNORECASE):
            return jsonify({
                "answer": (
                    "⚠️ **Educational Safety Notice:**\n\n"
                    "AyurVedaSetu is an academic educational portal for exploring traditional Indian Knowledge Systems. "
                    "It is **not licensed to provide medical diagnosis, prescription advice, individualized treatment, or dosage recommendations**.\n\n"
                    "• **Do not discontinue or modify prescribed pharmaceutical medications** without clinical supervision.\n"
                    "• Traditional herbal descriptions are not equivalent to emergency clinical treatment.\n"
                    "• If you have health symptoms or emergencies, please consult a qualified healthcare professional immediately."
                ),
                "is_medical_warning": True,
                "sources": [{
                    "title": "AyurVedaSetu Educational Ethics Framework",
                    "citation": "AYUSH Educational Portal Guidelines",
                    "url": "https://ayushportal.nic.in"
                }],
                "informed_entries": []
            })

    # 2. Keyword Search across Database
    tokens = [t.lower() for t in re.findall(r"\w+", user_query) if len(t) > 2]
    all_entries = query_entries()
    all_plants = query_plants()

    scored_entries = []
    for e in all_entries:
        score = 0
        text_corpus = f"{e['title']} {e['summary']} {e['explanation']} {e['traditional_context']}".lower()
        if user_query.lower() in e["title"].lower():
            score += 30
        for token in tokens:
            if token in e["title"].lower():
                score += 10
            elif token in text_corpus:
                score += 2
        if score > 0:
            scored_entries.append((score, e))

    scored_entries.sort(key=lambda x: x[0], reverse=True)

    # Also check plants
    scored_plants = []
    for p in all_plants:
        score = 0
        p_corpus = f"{p['common_name']} {p['sanskrit_name']} {p['botanical_name']} {p['traditional_context']}".lower()
        if user_query.lower() in p["common_name"].lower() or user_query.lower() in p["sanskrit_name"].lower():
            score += 35
        for token in tokens:
            if token in p_corpus:
                score += 5
        if score > 0:
            scored_plants.append((score, p))

    scored_plants.sort(key=lambda x: x[0], reverse=True)

    # 3. Handle Unsupported Questions Gracefully
    if not scored_entries and not scored_plants:
        return jsonify({
            "answer": (
                "I couldn't find a sufficiently supported answer in the current AyurVedaSetu curated knowledge library.\n\n"
                "Please consult authoritative resources such as the Ministry of AYUSH portal, Charaka Samhita, "
                "or the Ayurvedic Pharmacopoeia of India, or ask an appropriately qualified professional for health-related concerns."
            ),
            "is_medical_warning": False,
            "sources": [],
            "informed_entries": []
        })

    # 4. Synthesize Grounded Response
    paragraphs = []
    informed_entries = []
    cited_sources = []
    seen_sources = set()

    # Add top plant if highly relevant
    if scored_plants and scored_plants[0][0] >= 10:
        top_p = scored_plants[0][1]
        informed_entries.append({
            "id": top_p["id"],
            "title": f"{top_p['sanskrit_name']} ({top_p['common_name']})",
            "url": f"/plant/{top_p['id']}"
        })
        rasa_list = ", ".join(json.loads(top_p["rasa"]))
        paragraphs.append(
            f"**{top_p['sanskrit_name']} ({top_p['common_name']} / *{top_p['botanical_name']}*):**\n"
            f"• **Family:** {top_p['family']}\n"
            f"• **Energetics (Rasa Panchaka):** Rasa: {rasa_list} · Virya: {top_p['virya']} · Vipaka: {top_p['vipaka']}\n"
            f"• **Dosha Action:** {top_p['dosha_karma']}\n"
            f"• **Traditional Context:** {top_p['traditional_context']}"
        )

    # Add top 1-2 knowledge entries
    for _, e in scored_entries[:2]:
        informed_entries.append({
            "id": e["id"],
            "title": e["title"],
            "url": f"/knowledge/{e['id']}"
        })
        paragraphs.append(
            f"**{e['title']}:**\n"
            f"{e['summary']}\n\n"
            f"*Traditional Context:* {e['traditional_context']}"
        )
        # Fetch sources for this entry
        _, s_list = get_entry_by_id(e["id"])
        for s in s_list:
            if s["id"] not in seen_sources:
                seen_sources.add(s["id"])
                cited_sources.append({
                    "title": s["title"],
                    "citation": s["relevant_section_or_page"],
                    "url": s["source_url"]
                })

    final_answer = (
        "Based on the curated AyurVedaSetu knowledge records for your inquiry:\n\n" +
        "\n\n---\n\n".join(paragraphs) +
        "\n\n*Note on IKS Methodology: Traditional textual descriptions and modern clinical evidence are distinct epistemological domains documented here for educational inquiry.*"
    )

    return jsonify({
        "answer": final_answer,
        "is_medical_warning": False,
        "sources": cited_sources,
        "informed_entries": informed_entries
    })


@app.route("/api/quiz/questions")
def api_quiz_questions():
    """Returns quiz questions without revealing correct answer index to frontend."""
    topic = request.args.get("topic", "All Topics")
    questions = get_quiz_questions(topic)
    
    sanitized = []
    for q in questions:
        sanitized.append({
            "id": q["id"],
            "topic": q["topic"],
            "question": q["question"],
            "options": [q["option_a"], q["option_b"], q["option_c"], q["option_d"]]
        })
    return jsonify({"questions": sanitized})


@app.route("/api/quiz/check", methods=["POST"])
def api_quiz_check():
    """Validates an individual answer server-side and returns the explanation and citation."""
    data = request.get_json() or {}
    question_id = data.get("question_id")
    selected_option = data.get("selected_option")

    conn = get_db_connection()
    q = conn.execute("SELECT * FROM quiz_questions WHERE id = ?", (question_id,)).fetchone()
    conn.close()

    if not q:
        return jsonify({"error": "Question not found"}), 404

    is_correct = (selected_option == q["correct_option_index"])
    return jsonify({
        "is_correct": is_correct,
        "correct_option_index": q["correct_option_index"],
        "explanation": q["explanation"],
        "source_ref": q["source_ref"]
    })


@app.route("/api/quiz/finish", methods=["POST"])
def api_quiz_finish():
    """Logs the final completed quiz attempt into SQLite."""
    data = request.get_json() or {}
    topic = data.get("topic", "General")
    score = int(data.get("score", 0))
    total = int(data.get("total_questions", 0))

    save_quiz_attempt(topic, score, total)
    return jsonify({"success": True})


@app.route("/feedback", methods=["POST"])
def submit_feedback():
    """Handles feedback submission and redirects back with confirmation."""
    record_id = request.form.get("record_id", "")
    record_title = request.form.get("record_title", "General")
    feedback_type = request.form.get("feedback_type", "Correction")
    message = request.form.get("message", "").strip()
    user_name = request.form.get("user_name", "Anonymous Scholar")
    user_role = request.form.get("user_role", "Student")

    if message:
        save_feedback(record_id, record_title, feedback_type, message, user_name, user_role)

    return redirect(request.referrer or url_for("index"))


# ==========================================
# ERROR HANDLERS
# ==========================================

@app.errorhandler(404)
def not_found(e):
    return render_template("404.html", message="The requested page does not exist in AyurVedaSetu."), 404


if __name__ == "__main__":
    # Standard local Flask runner on port 5000 (or PORT env var)
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
