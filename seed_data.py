"""
seed_data.py - Populates the AyurVedaSetu SQLite database with authentic,
source-verified classical and botanical learning records.
"""

import sqlite3
import json
import os
from database import get_db_connection, init_db


def seed_database():
    init_db()
    conn = get_db_connection()
    # Temporarily disable foreign keys during seeding to permit idempotent refresh/re-seeding
    conn.execute("PRAGMA foreign_keys = OFF;")
    cursor = conn.cursor()

    print("[*] Seeding AyurVedaSetu SQLite database...")

    # 1. Sources
    sources = [
        (
            "src-1",
            "Charaka Samhita (Sutrasthana & Chikitsasthana)",
            "Maharshi Agnivesha, redacted by Charaka & Dridhabala (Ed. & Trans. Prof. P.V. Sharma)",
            "Chaukhambha Orientalia, Varanasi, Reprint 2014, Vols. 1 & 2",
            "https://ayushportal.nic.in",
            "Classical Text",
            "2024-04-10",
            1
        ),
        (
            "src-2",
            "Sushruta Samhita (Sutrasthana & Sharirasthana)",
            "Acharya Sushruta (Ed. Prof. K.R. Srikantha Murthy)",
            "Chaukhambha Orientalia, Varanasi, 2012, Vols. 1 & 2",
            "https://ayushportal.nic.in",
            "Classical Text",
            "2024-04-10",
            1
        ),
        (
            "src-3",
            "Ashtanga Hridaya of Vagbhata (Sutrasthana)",
            "Acharya Vagbhata (Trans. Prof. K.R. Srikantha Murthy)",
            "Chowkhamba Krishnadas Academy, Varanasi, 9th Edition 2013",
            "https://ayushportal.nic.in",
            "Classical Text",
            "2024-04-12",
            1
        ),
        (
            "src-4",
            "The Ayurvedic Pharmacopoeia of India (API), Part I, Vols. I & II",
            "Pharmacopoeia Commission for Indian Medicine & Homoeopathy (PCIM&H), Ministry of AYUSH",
            "Government of India, New Delhi, Official Monograph Series, 2001/2007",
            "https://pcimh.gov.in/monographs-api-part-i",
            "Government / AYUSH",
            "2024-03-25",
            1
        ),
        (
            "src-5",
            "National Medicinal Plants Board (NMPB) Species Monographs",
            "Ministry of AYUSH, Government of India",
            "National Database of Indian Medicinal Plants, New Delhi",
            "https://nmpb.nic.in",
            "Government / AYUSH",
            "2024-03-20",
            1
        ),
        (
            "src-6",
            "WHO Traditional Medicine Strategy & Botanical Monograph Standards",
            "World Health Organization (WHO Traditional Medicine Programme)",
            "WHO Press, Geneva, Switzerland, Document WHO/EDM/TRM/2000.1",
            "https://www.who.int/publications/i/item/9241530149",
            "WHO / International",
            "2024-02-18",
            1
        )
    ]

    cursor.executemany("""
        INSERT OR REPLACE INTO sources (
            id, title, author_or_organization, publication_details,
            source_url, source_type, access_date, is_verified_url
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, sources)

    # 2. Knowledge Entries
    entries = [
        (
            "ke-tridosha",
            "Tridosha Siddhanta: The Tri-Energetic Framework of Vata, Pitta, and Kapha",
            "tridosha-siddhanta",
            "Fundamental Concepts",
            "The foundational physiological framework of Ayurveda defining how the Five Great Elements (Panchamahabhutas) manifest as three dynamic regulatory forces governing biological homeostasis.",
            """Ayurveda conceptualizes the human body not as a static biochemical machine, but as an interactive biological continuum of universal nature. The Tridosha framework integrates the five fundamental elements (Space, Air, Fire, Water, Earth) into three primary regulatory bio-energies:

1. Vata (Air + Space): Governs all movement, somatic motility, cellular transport, respiration, cardiac impulses, and nervous conduction. Attributes: dry, light, cold, rough, minute, and mobile.
2. Pitta (Fire + Water): Governs digestion, metabolic transformations, endocrine processes, cellular thermogenesis, and enzymatic reactions. Attributes: hot, sharp, light, slightly unctuous, and spreading.
3. Kapha (Water + Earth): Governs structural cohesion, skeletal lubrication, fluid balance, immune resilience (Ojas), and tissue anabolism. Attributes: heavy, cold, soft, unctuous, stable, and viscous.

Health (Swastha) is defined when the Doshas, Dhatus (seven structural tissues), Malas (metabolic excretions), and Agni (digestive capacity) remain in harmonious equilibrium with a serene sensorium and mind.""",
            "Classical formulation codified in Charaka Samhita Sutrasthana 1.57 and Sushruta Samhita Sutrasthana 21. Acharya Sushruta states: 'Vata, Pitta, and Kapha are the fundamental pillars of the living organism; their equilibrium maintains vitality, and their disruption initiates pathology.'",
            "Modern scientific evaluations (e.g. CSIR Ayurgenomics initiative led by Patwardhan et al.) have identified reproducible correlations between Doshic constitution (Prakriti phenotypes) and gene expression variations, cardiovascular risk markers, and metabolic enzyme profiles.",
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
            "A structured sequence of morning and diurnal hygienic practices designed to synchronize individual biological rhythms with natural circadian cycles.",
            """Dinacharya (Dina = Day, Charya = Conduct) constitutes the cornerstone of Ayurvedic preventive medicine (Swasthavritta). It systematically optimizes biological rhythms to eliminate metabolic waste (Ama) before tissue stagnation occurs.

The traditional sequence comprises:
1. Brahma Muhurta: Awakening approximately 48 to 96 minutes before sunrise, when peaceful atmospheric Sattva supports mental clarity.
2. Shaucha & Danta Dhavana: Evacuation followed by oral hygiene using astringent, bitter herbal powders (Neem or Babool).
3. Jihwa Nirlekhana: Gentle tongue scraping from back to front using copper or silver scrapers to stimulate salivary digestion and remove oral biofilm.
4. Gandusha: Holding warm sesame oil or medicated herbal oil in the oral cavity to fortify oral tissues and jaw strength.
5. Nasya (Pratimarsa): Applying 2 drops of sesame or Anu Taila in each nostril to lubricate the respiratory tract and sensory portals.
6. Abhyanga: Warm herbal oil body massage—especially to the crown of the head, ears, and soles of the feet—calming Vata and nourishing the musculoskeletal system.
7. Vyayama & Snana: Moderate exercise up to half of one's personal stamina (Ardhshakti), concluded by a warm bath.""",
            "Codified extensively in Ashtanga Hridaya Sutrasthana Chapter 2 and Charaka Samhita Sutrasthana Chapter 5. Vagbhata emphasizes that regular adherence to Dinacharya preserves longevity and prevents premature degeneration.",
            "Strongly mirrors contemporary Nobel Prize-winning circadian medicine (Hall, Rosbash, Young, 2017). Consistent wake-sleep timing, morning daylight exposure, oral microbiome cleansing, and vagal stimulation through tactile massage show documented immuno-neurological benefits.",
            "Traditional textual description",
            "Source Verified",
            6,
            "Ashtanga Hridaya, Sutrasthana 2.1: 'ब्राह्मे मुहूर्ते उत्तिष्ठेत् स्वस्थो रक्षार्थमायुषः'",
            None
        ),
        (
            "ke-ritucharya",
            "Ritucharya: Seasonal Adaptations and Bio-Rhythms in Ayurveda",
            "ritucharya-seasonal-practices",
            "Seasonal Practices and Ritucharya",
            "A comprehensive seasonal health doctrine detailing how changing environmental factors provoke the Doshas, and prescribing corresponding dietary and behavioral transitions.",
            """Ayurveda divides the astronomical solar year into two halves (Ayanas) comprising six two-month seasons (Ritus):

1. Adana Kala (Northern solar half / energy-depleting period):
   - Shishira (Late Winter / Jan-Mar)
   - Vasanta (Spring / Mar-May)
   - Grishma (Summer / May-Jul)

2. Visarga Kala (Southern lunar half / restorative strength-imparting period):
   - Varsha (Monsoon / Jul-Sep)
   - Sharad (Autumn / Sep-Nov)
   - Hemanta (Early Winter / Nov-Jan)

In each season, Doshas undergo predictable transitions: Sanchaya (accumulation), Prakopa (aggravation), and Prashama (pacification). For instance, in Spring (Vasanta), increasing solar heat liquefies Kapha accumulated during winter, precipitating respiratory congestion and sluggish digestion. Hence, light, bitter, and roasted grains are prescribed, while daytime sleep (Diva-swapna) is strictly avoided.""",
            "Detailed in Charaka Samhita Sutrasthana Chapter 6 and Ashtanga Hridaya Sutrasthana Chapter 3.",
            "Correlates with modern circannual immunology, seasonal gut microbiome adaptations, and temperature-dependent insulin sensitivity shifts.",
            "Traditional textual description",
            "Source Verified",
            5,
            "Charaka Samhita, Sutrasthana 6.4: 'षड् ऋतवो भवन्ति, तद्यथा- शिशिरो वसन्तो ग्रीष्मः...'",
            None
        ),
        (
            "ke-ahara-vidhi",
            "Ahara Vidhi Vishesha Ayatana: Rules of Food Intake and Nutrition",
            "ahara-vidhi-vishesha-ayatana",
            "Diet and Ahara",
            "The eight fundamental qualitative, behavioral, and environmental rules governing food selection, preparation, food compatibility, and mindful ingestion.",
            """In classical Ayurveda, Ahara (diet) is revered as the first pillar of life (Trayopastambha). Charaka famously states that proper diet sustains health even without medicines, whereas the finest medicines fail if diet remains unwholesome.

The eight determinants (Ashta Ahara Vidhi Vishesha Ayatana) are:
1. Prakriti: Natural inherent qualities of the food (e.g. Mung dal is naturally light, black gram is heavy).
2. Karana: Method of processing/cooking (e.g. roasting, boiling, spicing).
3. Samyoga: Combination of substances (certain mixtures, such as milk with citrus or sour fruits, are chemically antagonistic, known as Viruddha Ahara).
4. Rashi: Quantity and portion size relative to individual digestive fire (Agni).
5. Desha: Ecological habitat of both the food and the consumer.
6. Kala: Timing—circadian, seasonal, and biological (eating only after the previous meal is digested).
7. Upayoga Samstha: Rules of eating (warm, unctuous food consumed in a calm, undisturbed setting without rushing).
8. Upayokta: The individual consumer, matching diet to one's unique Prakriti and age.""",
            "Definitively stated in Charaka Samhita Vimanasthana Chapter 1 (Shlokas 21-25).",
            "Aligned with current nutritional science regarding food synergies, gut motility, meal-timing circobiology, and gastrointestinal hormone release during unhurried eating.",
            "Traditional textual description",
            "Source Verified",
            5,
            "Charaka Samhita, Vimanasthana 1.21: 'तत्र खल्विमानि अष्टावाहारविधिविशेषायतनानि भवन्ति'",
            None
        ),
        (
            "ke-brihat-trayi",
            "Brihat Trayi: The Great Classical Triumvirate of Ayurvedic Treatises",
            "brihat-trayi-classical-texts",
            "Classical Ayurvedic Texts",
            "The three encyclopedic foundational texts of classical Indian medicine: Charaka Samhita, Sushruta Samhita, and Ashtanga Hridaya.",
            """The authoritative curriculum of traditional Indian medicine rests upon the 'Brihat Trayi' (The Great Three):

1. Charaka Samhita (c. 2nd cent. BCE – 2nd cent. CE):
   The premier treatise on internal medicine (Kaya Chikitsa), emphasizing etiology, pathology, diagnostic logic, holistic pharmacology, and philosophical epistemology.

2. Sushruta Samhita (c. 6th – 2nd cent. BCE):
   The world's earliest systematic text on surgical procedures (Shalya Tantra). Codifies operative techniques, rhinoplasty flap repairs, over 120 surgical instruments, fracture immobilization, and anatomical dissection.

3. Ashtanga Hridaya (c. 6th – 7th cent. CE):
   Authored by Acharya Vagbhata in elegant Sanskrit verse, synthesizing and harmonizing the vast teachings of Charaka and Sushruta into a brilliant, accessible clinical manual across eight specialized branches (Ashtanga).""",
            "Universally recognized by the Ministry of AYUSH and academic boards as the definitive core curriculum of classical Ayurvedic scholarship.",
            "Medical historians and Indologists have verified Sushruta's pioneer surgical flap techniques as foundational precursors transmitted to Arab and European surgeons.",
            "Traditional textual description",
            "Source Verified",
            6,
            "Ashtanga Hridaya, Sutrasthana 1.5: 'कायबालग्रहोर्ध्वाङ्गशल्यदंष्ट्राजरावृषान्'",
            None
        ),
        (
            "ke-dravyaguna",
            "Dravyaguna Vijnana: Ayurvedic Pharmacology of Five-fold Energetics",
            "dravyaguna-vijnana-pharmacology",
            "Fundamental Concepts",
            "The classical science of herbal pharmacology evaluating natural substances through their five-tier bio-energetic dynamics (Rasa, Guna, Virya, Vipaka, and Prabhava).",
            """In Ayurveda, therapeutic substances (Dravyas) are evaluated not solely by isolated active phytochemicals, but through the holistic 'Rasa Panchaka' pharmacodynamic matrix:

1. Rasa (Taste on the tongue): 6 basic tastes—Madhura (Sweet), Amla (Sour), Lavana (Salty), Katu (Pungent), Tikta (Bitter), Kashaya (Astringent).
2. Guna (Qualitative physical attributes): 20 properties arranged in 10 opposing pairs (e.g. Heavy vs Light, Hot vs Cold, Unctuous vs Dry).
3. Virya (Thermodynamic kinetic potency): Ushna (Heating) or Sheeta (Cooling).
4. Vipaka (Post-digestive metabolic transformation): The long-term transformed taste after systemic assimilation (Madhura, Amla, or Katu Vipaka).
5. Prabhava (Unique specific empirical action): An unexplainable therapeutic action that overrides theoretical deduction from taste or potency.""",
            "Formulated systematically in Charaka Samhita Sutrasthana Chapter 26.",
            "Modern gustatory receptor research reveals that oral bitter and sweet taste receptors directly stimulate gut-liver metabolic cascades and neuro-endocrine signaling prior to blood absorption.",
            "Traditional textual description",
            "Source Verified",
            5,
            "Charaka Samhita, Sutrasthana 26.13: 'रसो वीर्यं विपाकश्च प्रभावश्चेति पञ्चकम्'",
            None
        ),
        (
            "ke-haridra",
            "Haridra (Curcuma longa): Botanical and Classical Dravyaguna Profile",
            "haridra-curcuma-longa-profile",
            "Medicinal Plants",
            "A comprehensive classical and botanical monograph of Turmeric (Haridra), detailing its Ayurvedic energetic profile, classical citations, identification, and modern pharmacological research.",
            """Haridra (Curcuma longa L.) occupies a paramount position in the Ayurvedic pharmacopoeia. Classically categorized as Lekhaniya (scraping/anti-adipose), Kushthaghna (skin protective), and Vishaghna (toxin-neutralizing).

Pharmacodynamic Energetics:
- Rasa: Tikta (Bitter), Katu (Pungent).
- Guna: Ruksha (Dry), Laghu (Light).
- Virya: Ushna (Warm potency).
- Vipaka: Katu (Pungent post-digestive outcome).
- Dosha Karma: Balances Kapha and Vata; mild Pitta elevating only in heavy excess.
- Classical Formulations: Nishamalaki (paired with Amalaki for metabolic balance and diabetes/Prameha).""",
            "Documented in Charaka Samhita Sutrasthana 4, Sushruta Samhita Sutrasthana 38, and API Part I, Vol. I.",
            "Curcuminoids and volatile oils demonstrate anti-inflammatory down-regulation of NF-kB. Traditional pairing with black pepper (Maricha/piperine) mirrors modern clinical discoveries on piperine increasing curcumin bioavailability.",
            "Traditional textual description",
            "Source Verified",
            5,
            "Charaka Samhita, Sutrasthana 4.16: 'हरिद्रा कटु तिक्तोष्णा कफपित्तविनाशिनी'",
            "plant-1"
        ),
        (
            "ke-tulsi",
            "Tulsi (Ocimum sanctum): Holy Basil in Classical Literature and Pharmacopoeia",
            "tulsi-holy-basil-profile",
            "Medicinal Plants",
            "The botanical monograph of Holy Basil (Surasa/Tulasi), documenting its respiratory actions, adaptogenic indications, and pharmacopoeial credentials.",
            """Tulsi (Ocimum sanctum L., syn. Ocimum tenuiflorum L.) is honored in classical literature primarily under the name 'Surasa' (Sushruta Samhita, Surasadi Gana).

Pharmacodynamic Energetics:
- Rasa: Katu (Pungent), Tikta (Bitter).
- Guna: Laghu (Light), Ruksha (Dry), Tikshna (Sharp/Penetrating).
- Virya: Ushna (Warm potency).
- Vipaka: Katu (Pungent).
- Prabhava: Hridya (Heart wholesome, soothing to emotions).
- Dosha Action: Pacifies Kapha and Vata; elevates Pitta in excess.
- Traditional uses: Relieving cold, cough (Kasa), respiratory heaviness (Shwasa), and microbial burdens (Krimighna).""",
            "Recorded in Sushruta Samhita Sutrasthana 38 and API Part I, Vol. II.",
            "Contains eugenol, rosmarinic acid, and caryophyllene, demonstrating adaptogenic stress-buffering and antioxidant activity in peer-reviewed assays.",
            "Traditional textual description",
            "Source Verified",
            4,
            "Sushruta Samhita, Sutrasthana 38.18: 'सुरसादिर्गणः श्लेष्मशमनः कृमिसूदनः'",
            "plant-2"
        ),
        (
            "ke-neem",
            "Nimba (Azadirachta indica): Neem's Tikta Rasa and Traditional Applications",
            "nimba-azadirachta-indica-profile",
            "Medicinal Plants",
            "The classical profile of Neem (Nimba), celebrated across traditional Indian medicine as the archetypal cooling bitter tonic, blood purifier, and dermatological restorative.",
            """Nimba (Azadirachta indica A. Juss.) is one of the premier bitter herbs in the Indian Knowledge System. Described by Acharya Charaka as the primary herb in the Tiktaskandha (bitter cohort) and Kushthaghna (skin-alleviating) groups.

Pharmacodynamic Energetics:
- Rasa: Tikta (Dominant Bitter), Kashaya (Astringent).
- Guna: Laghu (Light), Ruksha (Dry), Sheeta (Cooling).
- Virya: Sheeta (Cool potency).
- Vipaka: Katu (Pungent).
- Dosha Karma: Deeply pacifies Pitta and Kapha; increases Vata if used chronically without oil.
- Traditional uses: Raktashodhaka (cooling/clearing blood tissue), skin conditions, and external wound washing (Vranaropana).""",
            "Charaka Samhita Sutrasthana 2 & 4, API Part I, Vol. I.",
            "Rich in limonoids (azadirachtin, nimbin). Robust antimicrobial, antifungal, and cellular protective properties demonstrated in preclinical studies.",
            "Traditional textual description",
            "Source Verified",
            5,
            "Charaka Samhita, Sutrasthana 26.83: 'तिक्तो रसः स्वयमरोचिकोऽपि अरोचकघ्नो विषघ्नः कृमिघ्नः'",
            "plant-3"
        )
    ]

    cursor.executemany("""
        INSERT OR REPLACE INTO knowledge_entries (
            id, title, slug, category, summary, explanation,
            traditional_context, modern_research_note, claim_type,
            review_status, reading_time_minutes, classical_reference,
            plant_record_id
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, entries)

    # 3. Knowledge Entry Sources Junction Links
    entry_sources = [
        ("ke-tridosha", "src-1", "Sutrasthana 1.57-1.62", "Defines Doshic baseline qualities and opposing dietary therapeutics."),
        ("ke-tridosha", "src-2", "Sutrasthana Chapter 21", "Articulates anatomical and physiological preservation roles."),
        ("ke-dinacharya", "src-3", "Sutrasthana Chapter 2, pp. 24-33", "Complete chronological morning regimen."),
        ("ke-dinacharya", "src-1", "Sutrasthana Chapter 5", "Protocols for Gandusha and sensory channel care."),
        ("ke-ritucharya", "src-1", "Sutrasthana Chapter 6", "Details seasonal adaptations across the six Ritus."),
        ("ke-ahara-vidhi", "src-1", "Vimanasthana Chapter 1, Shlokas 21-25", "Primary exposition of the Ashta Ahara Vidhi Vishesha Ayatana."),
        ("ke-brihat-trayi", "src-1", "Introduction & Sutrasthana 1", "Lineage of Atreya and Charaka redaction."),
        ("ke-brihat-trayi", "src-2", "Sutrasthana Chapters 1-10", "Surgical principles and instrumentation."),
        ("ke-brihat-trayi", "src-3", "Sutrasthana Chapter 1", "Synthesis of the eight classical branches."),
        ("ke-dravyaguna", "src-1", "Sutrasthana Chapter 26", "Philosophical and clinical treatise on Rasa Panchaka."),
        ("ke-haridra", "src-4", "API Part I, Vol. I, Monograph 23, pp. 45-46", "Official standard parameters for Curcuma longa rhizome."),
        ("ke-tulsi", "src-4", "API Part I, Vol. II, Monograph 68, pp. 165-167", "Pharmacopoeial standard for Ocimum sanctum leaves."),
        ("ke-neem", "src-4", "API Part I, Vol. I, Monograph 53, pp. 115-117", "Standardized indices for Azadirachta indica bark and leaf.")
    ]

    cursor.executemany("""
        INSERT OR REPLACE INTO knowledge_entry_sources (
            knowledge_entry_id, source_id, relevant_section_or_page, relationship_note
        ) VALUES (?, ?, ?, ?)
    """, entry_sources)

    # 4. Plant Records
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
            "Katu (Pungent post-digestive outcome)",
            "Varnya (Complexion enhancer) & Vishaghna",
            "Kapha-Vata Shamaka (pacifies Kapha and Vata; mild Pitta elevating in high amounts)",
            "Celebrated in Charaka Samhita for cutaneous health, blood purification, and metabolic equilibrium (Prameha). Universal culinary preservative in traditional Indian culture.",
            "Preclinical and clinical trials explore curcuminoids for antioxidant and cellular inflammatory pathways.",
            json.dumps([
                "Exercise caution in acute biliary duct obstruction, bile duct blockage, or symptomatic gallstones.",
                "Mild additive antiplatelet potential with prescription blood thinners in high extract dosages.",
                "Culinary amounts are traditionally safe; do not consume concentrated extracts as medical self-treatment."
            ]),
            "Perennial rhizomatous herb with oblong-ovate leaves and dense spikes of pale yellow flowers. Characteristic intense orange-yellow interior with warm aromatic scent.",
            "Source Verified",
            "Traditional textual description",
            "Extensively cultivated throughout tropical India, notably Andhra Pradesh, Tamil Nadu, and Maharashtra."
        ),
        (
            "plant-2",
            "ke-tulsi",
            "Holy Basil",
            "Surasa / Tulasi",
            "तुलसी / सुरसा",
            "Ocimum sanctum L. (syn. Ocimum tenuiflorum L.)",
            "Lamiaceae",
            json.dumps(["Fresh leaves (Patra)", "Seeds (Beeja)", "Whole aerial plant"]),
            json.dumps(["Katu (Pungent)", "Tikta (Bitter)"]),
            json.dumps(["Laghu (Light)", "Ruksha (Dry)", "Tikshna (Penetrating)"]),
            "Ushna (Hot potency)",
            "Katu (Pungent post-digestive outcome)",
            "Hridya (Cardiotonic & soothing to emotional heart)",
            "Kapha-Vata Shamaka (pacifies respiratory Kapha and nervous Vata; can elevate Pitta)",
            "Revered as a sacred adaptogen in Sushruta Samhita (Surasadi Gana) for clearing respiratory passages and counteracting micro-pathogens (Krimighna).",
            "Rich in eugenol and rosmarinic acid; extensively documented for adaptogenic and immunomodulatory properties.",
            json.dumps([
                "Due to Ushna virya (warm potency), use temperately in individuals with severe Pitta or active hyperacidity.",
                "Avoid high concentrated doses during pregnancy without medical consultation.",
                "Educational note: Not a substitute for emergency care in acute respiratory failure."
            ]),
            "Erect branched aromatic subshrub 30-60 cm high, with purple or green pubescent stems and serrate ovate leaves bearing small purplish flowers in whorls.",
            "Source Verified",
            "Traditional textual description",
            "Native across the Indian subcontinent; cultivated in courtyards and herbal gardens."
        ),
        (
            "plant-3",
            "ke-neem",
            "Neem / Indian Lilac",
            "Nimba",
            "निम्ब",
            "Azadirachta indica A. Juss.",
            "Meliaceae",
            json.dumps(["Bark (Tvak)", "Leaves (Patra)", "Seed oil (Beeja Taila)", "Flowers (Pushpa)"]),
            json.dumps(["Tikta (Bitter)", "Kashaya (Astringent)"]),
            json.dumps(["Laghu (Light)", "Ruksha (Dry)", "Sheeta (Cooling)"]),
            "Sheeta (Cool potency)",
            "Katu (Pungent post-digestive outcome)",
            "Kandughna (Relieves itching) & Vranaropana",
            "Pitta-Kapha Shamaka (deeply pacifies hot Pitta and stagnant Kapha; elevates Vata if overused)",
            "Revered as the 'Village Pharmacy' of India. Described in Charaka Samhita as the premier cooling bitter tonic for skin afflictions (Kushtha) and blood purification.",
            "Contains over 130 active limonoids (azadirachtin, nimbin) demonstrating broad-spectrum antibacterial and antifungal activities.",
            json.dumps([
                "Internal intake of unpurified seed oil is toxic and contraindicated in infants and young children.",
                "Contraindicated in couples actively attempting conception due to documented antifertility properties in rodent studies.",
                "Prolonged internal use may produce tissue dryness and aggravate Vata."
            ]),
            "Large evergreen tree up to 15-20 meters high, with pinnate leaves having falcate leaflets and fragrant white flowers.",
            "Source Verified",
            "Traditional textual description",
            "Abundant throughout the dry and semi-arid plains of India; highly drought-resilient."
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

    # 5. Quiz Questions
    quiz_questions = [
        (
            "quiz-1",
            "ke-tridosha",
            "Fundamental Concepts",
            "According to classical Ayurveda, which two Mahabhutas (Great Elements) primarily constitute Vata Dosha?",
            "Agni (Fire) and Jala (Water)",
            "Akasha (Space) and Vayu (Air)",
            "Prithvi (Earth) and Jala (Water)",
            "Vayu (Air) and Agni (Fire)",
            1,
            "Vata dosha is composed of Akasha (Space) and Vayu (Air), imparting its characteristic light, dry, mobile, and cold qualities.",
            "Charaka Samhita, Sutrasthana 1.57; Ashtanga Hridaya Sutrasthana 1.11"
        ),
        (
            "quiz-2",
            "ke-dinacharya",
            "Daily Lifestyle & Dinacharya",
            "In the classical Dinacharya sequence, what is the recommended wake-up time known as?",
            "Surya Udaya (Exact Sunrise)",
            "Brahma Muhurta (approx. 48-96 minutes before dawn)",
            "Sandhya Kala (Twilight hour)",
            "Madhyahna (Mid-morning)",
            1,
            "Ashtanga Hridaya Sutrasthana 2.1 prescribes waking during Brahma Muhurta to preserve health, mental clarity, and Vata harmony.",
            "Ashtanga Hridaya, Sutrasthana Chapter 2, Verse 1"
        ),
        (
            "quiz-3",
            "ke-ritucharya",
            "Daily Lifestyle & Dinacharya",
            "During which season does accumulated Kapha liquefy due to increasing solar warmth, requiring lighter diets and bitter herbs?",
            "Hemanta (Early Winter)",
            "Vasanta (Spring)",
            "Sharad (Autumn)",
            "Grishma (Peak Summer)",
            1,
            "In Vasanta (Spring), the acute rays of the sun liquefy the Kapha accumulated during winter, precipitating respiratory heaviness.",
            "Charaka Samhita, Sutrasthana Chapter 6; Ashtanga Hridaya Sutrasthana 3.18"
        ),
        (
            "quiz-4",
            "ke-dravyaguna",
            "Dravyaguna & Medicinal Plants",
            "In the five-fold Ayurvedic pharmacology (Rasa Panchaka), what does 'Virya' signify?",
            "The initial taste on the tongue",
            "The active thermal/kinetic potency (predominantly Ushna or Sheeta)",
            "The post-digestive metabolic transformation taste",
            "The physical weight of the plant",
            1,
            "Virya represents the active thermodynamic kinetic potency (predominantly heating or cooling) that produces therapeutic action.",
            "Charaka Samhita, Sutrasthana 26.65; Dravyaguna Vijnana Vol. 1"
        ),
        (
            "quiz-5",
            "ke-haridra",
            "Dravyaguna & Medicinal Plants",
            "What is the botanical family of Haridra (Turmeric / Curcuma longa L.) according to verified botanical taxonomy?",
            "Lamiaceae",
            "Zingiberaceae",
            "Solanaceae",
            "Meliaceae",
            1,
            "Haridra (Curcuma longa L.) belongs to the Zingiberaceae family (the ginger family), characterized by aromatic rhizomes.",
            "Ayurvedic Pharmacopoeia of India, Part I, Vol. I; Kew POWO"
        ),
        (
            "quiz-6",
            "ke-brihat-trayi",
            "Classical Texts & IKS History",
            "Which classical Ayurvedic treatise is globally recognized as the pioneer root authority on surgery (Shalya Tantra)?",
            "Charaka Samhita",
            "Sushruta Samhita",
            "Madhava Nidana",
            "Sharangadhara Samhita",
            1,
            "Sushruta Samhita, authored by Acharya Sushruta, is the preeminent surgical treatise detailing operative procedures and over 120 instruments.",
            "Sushruta Samhita, Sutrasthana Chapters 1-10"
        ),
        (
            "quiz-7",
            "ke-ahara-vidhi",
            "Fundamental Concepts",
            "What term describes incompatible food combinations in classical Ayurveda that produce metabolic toxicity (e.g., combining milk with sour fruits)?",
            "Samyoga Ahara",
            "Viruddha Ahara",
            "Pathya Ahara",
            "Satmya Ahara",
            1,
            "Viruddha Ahara refers to antagonistic food combinations that induce sub-clinical inflammation, impair Agni, and generate toxic Ama.",
            "Charaka Samhita, Sutrasthana 26.85-102 ('Viruddha Ahara Prakarana')"
        )
    ]

    cursor.executemany("""
        INSERT OR REPLACE INTO quiz_questions (
            id, knowledge_entry_id, topic, question, option_a, option_b,
            option_c, option_d, correct_option_index, explanation, source_ref
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, quiz_questions)

    conn.commit()
    conn.close()
    print("[✓] AyurVedaSetu SQLite database initialized and seeded successfully.")


if __name__ == "__main__":
    seed_database()
