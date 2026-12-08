import { Source, KnowledgeEntry, PlantRecord, QuizQuestion } from '../types';

export const INITIAL_SOURCES: Source[] = [
  {
    id: 'src-1',
    title: 'Charaka Samhita (Sutrasthana, Chapters 1-8)',
    authorOrOrganization: 'Maharshi Agnivesha, revised by Charaka & Dridhabala (Ed. & Trans. P.V. Sharma)',
    publicationDetails: 'Chaukhambha Orientalia, Varanasi, Reprint Edition 2014, Vol. 1, pp. 12-78',
    sourceUrl: 'https://ayushportal.nic.in',
    sourceType: 'Classical Text',
    accessDate: '2024-04-10',
    isVerifiedUrl: true
  },
  {
    id: 'src-2',
    title: 'Sushruta Samhita (Sharirasthana & Sutrasthana)',
    authorOrOrganization: 'Acharya Sushruta (Ed. K.R. Srikantha Murthy)',
    publicationDetails: 'Chaukhambha Orientalia, Varanasi, 2012, Vol. 1-2',
    sourceUrl: 'https://ayushportal.nic.in',
    sourceType: 'Classical Text',
    accessDate: '2024-04-10',
    isVerifiedUrl: true
  },
  {
    id: 'src-3',
    title: 'Ashtanga Hridaya of Vagbhata (Sutrasthana)',
    authorOrOrganization: 'Acharya Vagbhata (Trans. Prof. K.R. Srikantha Murthy)',
    publicationDetails: 'Chowkhamba Krishnadas Academy, Varanasi, 9th Edition 2013, Chapters 1-4',
    sourceUrl: 'https://ayushportal.nic.in',
    sourceType: 'Classical Text',
    accessDate: '2024-04-12',
    isVerifiedUrl: true
  },
  {
    id: 'src-4',
    title: 'The Ayurvedic Pharmacopoeia of India (API), Part I, Vol. I & II',
    authorOrOrganization: 'Pharmacopoeia Commission for Indian Medicine & Homoeopathy (PCIM&H), Ministry of AYUSH, Govt of India',
    publicationDetails: 'Government of India, New Delhi, Official Monograph Series, 2001/2007',
    sourceUrl: 'https://pcimh.gov.in/monographs-api-part-i',
    sourceType: 'Government / AYUSH',
    accessDate: '2024-03-25',
    isVerifiedUrl: true
  },
  {
    id: 'src-5',
    title: 'National Medicinal Plants Board (NMPB) Species Database',
    authorOrOrganization: 'Ministry of AYUSH, Government of India',
    publicationDetails: 'Botanical nomenclature, agro-techniques, and therapeutic indices, New Delhi',
    sourceUrl: 'https://nmpb.nic.in',
    sourceType: 'Government / AYUSH',
    accessDate: '2024-03-20',
    isVerifiedUrl: true
  },
  {
    id: 'src-6',
    title: 'WHO Guidelines on Good Agricultural and Collection Practices (GACP) for Medicinal Plants',
    authorOrOrganization: 'World Health Organization (WHO Traditional Medicine Strategy)',
    publicationDetails: 'WHO Press, Geneva, Switzerland, 2003, ISBN 92 4 153014 9',
    sourceUrl: 'https://www.who.int/publications/i/item/9241530149',
    sourceType: 'WHO / International',
    accessDate: '2024-02-18',
    isVerifiedUrl: true
  },
  {
    id: 'src-7',
    title: 'Dravyaguna Vijnana (Study of the Essential Principles of Pharmacodynamics)',
    authorOrOrganization: 'Prof. P.V. Sharma',
    publicationDetails: 'Chaukhambha Bharati Academy, Varanasi, Vols 1 & 2, 2011',
    sourceUrl: 'https://ayushportal.nic.in',
    sourceType: 'Classical Text',
    accessDate: '2024-04-01',
    isVerifiedUrl: true
  },
  {
    id: 'src-8',
    title: 'Plants of the World Online (POWO) Botanical Database',
    authorOrOrganization: 'Royal Botanic Gardens, Kew',
    publicationDetails: 'Facilitated by the Royal Botanic Gardens, Kew (online taxonomic database)',
    sourceUrl: 'https://powo.science.kew.org',
    sourceType: 'Botanical Reference',
    accessDate: '2024-05-02',
    isVerifiedUrl: true
  }
];

export const INITIAL_PLANT_RECORDS: PlantRecord[] = [
  {
    id: 'plant-1',
    knowledgeEntryId: 'ke-haridra',
    commonName: 'Turmeric',
    sanskritName: 'Haridra',
    sanskritScript: 'हरिद्रा',
    botanicalName: 'Curcuma longa L.',
    family: 'Zingiberaceae',
    partsUsed: ['Dried rhizome (Kanda / Rhizoma)'],
    rasa: ['Tikta (Bitter)', 'Katu (Pungent)'],
    guna: ['Ruksha (Dry)', 'Laghu (Light)'],
    virya: 'Ushna (Hot potency)',
    vipaka: 'Katu (Pungent post-digestive outcome)',
    prabhava: 'Varnya (Complexion enhancer) & Vishaghna (Toxin-neutralizing)',
    doshaKarma: 'Tridoshashamaka, specifically balances Kapha and Vata; mild Pitta aggravating in excess',
    traditionalContext: 'Celebrated in Charaka Samhita Sutrasthana (Kushthaghna, Lekhaniya Mahakashaya) for supporting cutaneous health, normal blood circulation, and metabolic balance (Prameha). Mentioned as a fundamental culinary preservative and purification agent in traditional Indian domestic practices.',
    modernResearchNote: 'Extensively investigated for its active curcuminoids (notably curcumin). Research focuses on physiological cellular pathways related to NF-kB down-regulation and antioxidant enzymes (SOD, catalase) in preclinical models. Traditional use emphasizes whole whole rhizome powder with lipids or black pepper (Maricha/piperine) rather than isolated curcumin.',
    precautions: [
      'Caution in patients with acute biliary duct obstruction or symptomatic gallstones.',
      'Potential mild additive antiplatelet interaction when taken concurrently with prescription anticoagulants in high extract doses.',
      'High concentrated supplemental dosages may cause mild gastric irritation in hyperacidic individuals.',
      'Educational disclaimer: Culinary amounts are traditionally safe; do not consume concentrated extracts as medical self-treatment.'
    ],
    identificationNotes: 'Perennial rhizomatous herb; oblong ovate leaves; yellow flowers in dense spikes; characteristic intense orange-yellow interior with aromatic aroma.',
    reviewStatus: 'Source Verified',
    claimType: 'Traditional textual description',
    sourceRefs: [
      { sourceId: 'src-4', relevantSectionOrPage: 'API Part I, Vol. I, Monograph 23, pp. 45-46', relationshipNote: 'Standardized identity, microscopic characteristics, and traditional therapeutic indicators.' },
      { sourceId: 'src-7', relevantSectionOrPage: 'Vol. II, pp. 162-165', relationshipNote: 'Pharmacological energetics (Rasa-Panchaka) and classical synonyms.' }
    ],
    habitat: 'Cultivated extensively across tropical India, notably Andhra Pradesh, Tamil Nadu, and Maharashtra.'
  },
  {
    id: 'plant-2',
    knowledgeEntryId: 'ke-tulsi',
    commonName: 'Holy Basil',
    sanskritName: 'Surasa / Tulasi',
    sanskritScript: 'तुलसी / सुरसा',
    botanicalName: 'Ocimum sanctum L. (syn. Ocimum tenuiflorum L.)',
    family: 'Lamiaceae (Mint family)',
    partsUsed: ['Fresh leaves (Patra)', 'Seeds (Beeja)', 'Whole aerial plant'],
    rasa: ['Katu (Pungent)', 'Tikta (Bitter)'],
    guna: ['Laghu (Light)', 'Ruksha (Dry)', 'Tikshna (Sharp/Penetrating)'],
    virya: 'Ushna (Hot potency)',
    vipaka: 'Katu (Pungent post-digestive outcome)',
    prabhava: 'Hridya (Cardiotonic / wholesome to mind and emotional heart)',
    doshaKarma: 'Kapha-Vata Shamaka (pacifies Kapha and Vata doshas); mildly Pittavardhaka in excess',
    traditionalContext: 'Revered in Indian culture as sacred and in Sushruta Samhita (Surasadi Gana) for cleansing the respiratory tract, dispelling Pratishyaya (coryza), and balancing micro-pathogens (Krimighna). Extensively documented as an aromatic carminative and adaptogenic herb in classical Nighantus.',
    modernResearchNote: 'Rich in eugenol, rosmarinic acid, and caryophyllene. Literature documents adaptogenic, immunomodulatory, and antioxidant properties in laboratory assays, supporting neuro-endocrine homeostasis during stress.',
    precautions: [
      'Because of Ushna virya (warm potency), use temperately in individuals with pronounced Pitta aggravation or active hyperacidity.',
      'Avoid high medicinal doses during pregnancy or lactation without clinical supervision.',
      'Theoretical additive effect with hypoglycemic agents; monitor blood glucose if participating in clinical trials.',
      'Not a substitute for emergency intervention in severe respiratory distress.'
    ],
    identificationNotes: 'Erect branched aromatic subshrub, 30-60 cm high; purplish or green pubescent stems; ovate elliptic leaves with serrate margins; verticillaster inflorescence.',
    reviewStatus: 'Source Verified',
    claimType: 'Traditional textual description',
    sourceRefs: [
      { sourceId: 'src-4', relevantSectionOrPage: 'API Part I, Vol. II, Monograph 68, pp. 165-167', relationshipNote: 'Official pharmacopoeial standard for Ocimum sanctum leaf.' },
      { sourceId: 'src-2', relevantSectionOrPage: 'Sutrasthana Chapter 38 (Surasadi Gana), pp. 312', relationshipNote: 'Classical classification for respiratory and antimicrobial support.' }
    ],
    habitat: 'Native to the Indian subcontinent; widely cultivated in temple courtyards and household gardens.'
  },
  {
    id: 'plant-3',
    knowledgeEntryId: 'ke-neem',
    commonName: 'Neem / Indian Lilac',
    sanskritName: 'Nimba',
    sanskritScript: 'निम्ब',
    botanicalName: 'Azadirachta indica A. Juss.',
    family: 'Meliaceae (Mahogany family)',
    partsUsed: ['Bark (Tvak)', 'Leaves (Patra)', 'Seed oil (Beeja Taila)', 'Flowers (Pushpa)'],
    rasa: ['Tikta (Predominantly Bitter)', 'Kashaya (Astringent)'],
    guna: ['Laghu (Light)', 'Ruksha (Dry)', 'Sheeta (Cooling)'],
    virya: 'Sheeta (Cool potency)',
    vipaka: 'Katu (Pungent post-digestive outcome)',
    prabhava: 'Kandughna (Relieves itching) & Vranaropana (Wound cleansing and healing)',
    doshaKarma: 'Pitta-Kapha Shamaka (deeply pacifies hot Pitta and stagnant Kapha); increases Vata if overused',
    traditionalContext: 'Revered as the "Village Pharmacy" of India and described in Charaka Samhita as a premier Bitter tonic (Tiktaskandha). Extensively indicated for Twak Vikara (skin disorders), Raktashodhaka (blood purification), and fever (Jwara). Traditional spring Ritucharya prescribes chewing tender neem leaves to mitigate aggravated Kapha.',
    modernResearchNote: 'Contains over 130 biologically active limonoids, primarily azadirachtin, nimbin, and nimbidin. Documented for broad-spectrum antibacterial, antifungal, antimalarial, and anti-inflammatory activities in empirical assays.',
    precautions: [
      'Internal intake of unpurified seed oil is toxic and contraindicated in infants and young children (risk of Reye-like syndrome).',
      'Contraindicated in couples actively attempting conception due to demonstrated antifertility/spermicidal properties in rodent studies.',
      'Prolonged internal use may aggravate Vata (producing dryness, joint crepitus, or constipation).',
      'For educational study only; strict medical oversight is mandatory for any concentrated formulation.'
    ],
    identificationNotes: 'Large evergreen tree, up to 15-20 meters high; imparipinnate leaves with falcate leaflets and serrate margins; small white fragrant flowers; oblong drupaceous yellow fruits.',
    reviewStatus: 'Source Verified',
    claimType: 'Traditional textual description',
    sourceRefs: [
      { sourceId: 'src-4', relevantSectionOrPage: 'API Part I, Vol. I, Monograph 53, pp. 115-117', relationshipNote: 'Pharmacopoeial standards for Azadirachta indica bark and leaf.' },
      { sourceId: 'src-1', relevantSectionOrPage: 'Sutrasthana Chapter 2, pp. 24-26', relationshipNote: 'Inclusion in Tiktaskandha and seasonal purificatory diets.' }
    ],
    habitat: 'Abundant throughout the dry and semi-arid regions of India; resilient to drought.'
  },
  {
    id: 'plant-4',
    knowledgeEntryId: 'ke-ashwagandha',
    commonName: 'Indian Ginseng / Winter Cherry',
    sanskritName: 'Ashwagandha',
    sanskritScript: 'अश्वगन्धा',
    botanicalName: 'Withania somnifera (L.) Dunal',
    family: 'Solanaceae (Nightshade family)',
    partsUsed: ['Dried root (Mula)'],
    rasa: ['Tikta (Bitter)', 'Kashaya (Astringent)', 'Madhura (Sweet)'],
    guna: ['Laghu (Light)', 'Snigdha (Unctuous / Nourishing)'],
    virya: 'Ushna (Warm potency)',
    vipaka: 'Madhura (Sweet post-digestive outcome)',
    prabhava: 'Balya (Promotes strength) & Rasayana (Rejuvenative adaptogen)',
    doshaKarma: 'Vata-Kapha Shamaka (deeply pacifies depleted Vata and strengthens tissue); can slightly elevate Pitta',
    traditionalContext: 'Named "Ashwagandha" because the fresh root exudes an odor reminiscent of a vigorous horse, symbolizing the vital stamina it traditionally bestows. Celebrated in Charaka Samhita as a prime Balya and Brumhana (nourishing/anabolic) herb for convalescence, insomnia (Nidranasha), and reproductive vitality (Shukrala).',
    modernResearchNote: 'Bioactive withanolides (withaferin A, withanolide A) exert GABA-mimetic and neuroprotective actions, reducing serum cortisol levels in clinical trials evaluating chronic psychological stress and sleep quality.',
    precautions: [
      'Avoid high supplemental intake during pregnancy due to historical abortifacient concerns in unpurified root.',
      'Potential mild thyroid stimulating effect; caution in individuals with active hyperthyroidism.',
      'May potentiate the sedative action of benzodiazepines and barbiturates.',
      'Do not self-prescribe for severe clinical depressive disorders without medical supervision.'
    ],
    identificationNotes: 'Stout erect shrub 30-150 cm high; branches covered with star-shaped whitish hairs; greenish-yellow flowers; bright red berries enclosed in an inflated papery calyx.',
    reviewStatus: 'Source Verified',
    claimType: 'Traditional textual description',
    sourceRefs: [
      { sourceId: 'src-4', relevantSectionOrPage: 'API Part I, Vol. I, Monograph 10, pp. 19-21', relationshipNote: 'Root macro-microscopic parameters and chemical standardization.' },
      { sourceId: 'src-1', relevantSectionOrPage: 'Chikitsasthana Chapter 1 (Rasayana Pada), pp. 38', relationshipNote: 'Nutritive and strength-giving rejuvenation classification.' }
    ],
    habitat: 'Dry, subtropical stony ground across Rajasthan, Madhya Pradesh, Punjab, and Gujarat.'
  },
  {
    id: 'plant-5',
    knowledgeEntryId: 'ke-amalaki',
    commonName: 'Indian Gooseberry / Amla',
    sanskritName: 'Amalaki / Dhatri',
    sanskritScript: 'आमलकी / धात्री',
    botanicalName: 'Phyllanthus emblica L. (syn. Emblica officinalis Gaertn.)',
    family: 'Phyllanthaceae',
    partsUsed: ['Fresh and dried pericarp of fruit (Phala)'],
    rasa: ['Pancha-rasa (possesses 5 of the 6 tastes: Amla dominant, Kashaya, Madhura, Tikta, Katu; lacks only Lavana/salty)'],
    guna: ['Guru (Heavy)', 'Ruksha (Dry)', 'Sheeta (Cooling)'],
    virya: 'Sheeta (Cooling potency)',
    vipaka: 'Madhura (Sweet post-digestive outcome)',
    prabhava: 'Vayasthapana (Preserver of youthfulness and cellular longevity)',
    doshaKarma: 'Tridosha Shamaka (supremely pacifies Pitta via coolness & sweetness, Vata via sourness, Kapha via astringency & dryness)',
    traditionalContext: 'Regarded as the "Divine Nurturer" (Dhatri) in Ashtanga Hridaya. The foremost ingredient in classical Chyawanprash and Triphala. Uniquely cools excessive Pitta while rekindling digestive fire (Agni) without worsening burning sensations.',
    modernResearchNote: 'Exceptional concentration of heat-stable ascorbic acid (Vitamin C) complexed with hydrolyzable tannins (emblicanin A & B, punigluconin). Robust antioxidant and cytoprotective indices documented in peer-reviewed journals.',
    precautions: [
      'Extremely high sour taste intake on an empty stomach may cause transient hyperacidity in sensitive individuals.',
      'May produce loose stools when consumed in large raw quantities due to mild natural laxative properties.',
      'Safe for dietary consumption; therapeutic concentrated doses require appropriate contextual advice.'
    ],
    identificationNotes: 'Deciduous tree with smooth greenish-grey bark; pinnate branchlets resembling feathery leaves; pale green round fruits with 6 faint vertical furrows.',
    reviewStatus: 'Source Verified',
    claimType: 'Traditional textual description',
    sourceRefs: [
      { sourceId: 'src-4', relevantSectionOrPage: 'API Part I, Vol. I, Monograph 4, pp. 7-8', relationshipNote: 'Pharmacopoeial standards for dried Emblica fruit.' },
      { sourceId: 'src-3', relevantSectionOrPage: 'Sutrasthana Chapter 6 (Annaprashana), pp. 84-85', relationshipNote: 'Classical dietary ranking as best among rejuvenative fruits.' }
    ],
    habitat: 'Tropical and subtropical deciduous forests across peninsular India.'
  }
];

export const INITIAL_KNOWLEDGE_ENTRIES: KnowledgeEntry[] = [
  {
    id: 'ke-tridosha',
    title: 'Tridosha Siddhanta: The Tri-Energetic Framework of Vata, Pitta, and Kapha',
    slug: 'tridosha-siddhanta',
    category: 'Fundamental Concepts',
    summary: 'The central physiological framework in Ayurveda defining how Panchamahabhutas (Five Great Elements) manifest as three functional biological forces governing homeostasis, metabolism, and structure.',
    explanation: 'Ayurveda conceptualizes living organisms as dynamic micro-cosmic expressions of the universal macrocosm. The Tridosha framework synthesizes the five basic elements (Akasha/Space, Vayu/Air, Agni/Fire, Jala/Water, Prithvi/Earth) into three fundamental physiological energies:\n\n1. Vata (Air + Space): Governs all movement, neurotransmission, respiration, circulation, and peristalsis. Its attributes are dry, cold, light, subtle, mobile, and rough.\n2. Pitta (Fire + Water): Governs digestion, enzyme activities, cellular transformations, thermal regulation, and metabolic conversions. Its qualities are hot, sharp, light, slightly unctuous, and spreading.\n3. Kapha (Water + Earth): Governs structural cohesion, cellular lubricity, skeletal integrity, lymphatic fluid balance, and physical resilience. Its attributes are heavy, cold, unctuous, stable, smooth, and viscous.\n\nHealth (Swastha) is defined when the Doshas, Dhatus (seven bodily tissues), Malas (metabolic waste products), and Agni (digestive capacity) operate in harmonious equilibrium, accompanied by clarity of mind and senses.',
    traditionalContext: 'Classically formulated in Charaka Samhita Sutrasthana Chapter 1 (Shloka 57) and Sushruta Samhita Sutrasthana Chapter 21. Acharya Sushruta articulates: "Vata, Pitta, and Kapha are the primary supports of the bodily constitution; their balance preserves life, and their impairment leads to disease."',
    modernResearchNote: 'Contemporary physiological researchers (e.g., Patwardhan et al., CSIR Ayurgenomics initiative) have mapped Dosha Prakriti phenotypes to genomic variations, inflammatory cytokines, lipid metabolism profiles, and autonomic nervous system responsiveness.',
    keyTerms: [
      { term: 'Dosha', sanskritScript: 'दोष', transliteration: 'Doṣa', meaning: 'Bio-regulatory functional principles that have the capacity to maintain health or cause vitiation when imbalanced.' },
      { term: 'Prakriti', sanskritScript: 'प्रकृति', transliteration: 'Prakṛti', meaning: 'Inherent psychosomatic genetic-epigenetic constitution determined at conception.' },
      { term: 'Vikriti', sanskritScript: 'विकृति', transliteration: 'Vikṛti', meaning: 'Current temporary state of energetic imbalance deviating from innate baseline.' },
      { term: 'Swastha', sanskritScript: 'स्वस्थ', transliteration: 'Svastha', meaning: 'State of optimal well-being, being centered in one\'s true self with balanced physiological systems.' }
    ],
    keywords: ['Tridosha', 'Vata', 'Pitta', 'Kapha', 'Prakriti', 'Panchamahabhuta', 'Agni', 'Homeostasis'],
    claimType: 'Traditional textual description',
    reviewStatus: 'Source Verified',
    keyTakeaways: [
      'The Tridoshas are dynamic functional forces, not static bodily chemicals or bodily humors in the western medieval sense.',
      'Every human being possesses all three Doshas; individuals differ in their unique baseline proportions (Prakriti).',
      'Diet, seasons, diurnal rhythms, and mental states constantly influence Dosha fluctuation.',
      'Diagnosis in Ayurveda seeks to identify underlying root imbalances rather than merely masking isolated symptoms.'
    ],
    sources: [
      { sourceId: 'src-1', relevantSectionOrPage: 'Sutrasthana 1.57 - 1.62, pp. 24-28', relationshipNote: 'Definitive exposition of Doshic qualities and their opposing dietary remedies.' },
      { sourceId: 'src-2', relevantSectionOrPage: 'Sutrasthana 21 (Vranaprashnam), pp. 182-190', relationshipNote: 'Physiological roles of Vata, Pitta, and Kapha in anatomical preservation.' }
    ],
    relatedEntryIds: ['ke-dinacharya', 'ke-ritucharya', 'ke-ahara-vidhi', 'ke-dravyaguna'],
    readingTimeMinutes: 5,
    classicalReference: 'Charaka Samhita, Sutrasthana 1.57: "वातपित्तकफाश्चोक्ताः शारीरा दोषसंग्रहः"'
  },
  {
    id: 'ke-dinacharya',
    title: 'Dinacharya: Classical Daily Regimen for Circadian Harmony',
    slug: 'dinacharya-daily-regimen',
    category: 'Daily Lifestyle and Dinacharya',
    summary: 'The classical sequence of proactive daily hygienic, mental, and physical routines designed to align human chronobiology with natural diurnal rhythms.',
    explanation: 'Dinacharya (Dina = day, Charya = conduct/regimen) is the foundational preventive health lifestyle described in classical Ayurvedic texts. It systematically structures the day to balance Doshic fluctuations and prevent the accumulation of toxic metabolic residues (Ama).\n\nThe traditional morning sequence includes:\n1. Brahma Muhurta Jagrana: Awakening roughly 48 minutes before sunrise when the atmosphere is charged with pristine Sattva and Vata clarity.\n2. Shaucha & Danta Dhavana: Evacuation of bowels and thorough oral hygiene using bitter/astringent herbal twigs (such as Neem or Karanja) or powders.\n3. Jihwa Nirlekhana: Tongue scraping from back to front using gold, silver, or copper scrapers to stimulate salivary secretions and clear oral biofilms.\n4. Gandusha / Kavala: Swishing cold-pressed sesame oil (Taila) or medicated decoctions in the mouth to strengthen dental enamel, gums, and masticatory muscles.\n5. Nasya (Pratimarsa Nasya): Instillation of 2 drops of medicated oil (Anu Taila) into each nostril to lubricate respiratory passages and protect upper sensory channels.\n6. Abhyanga: Daily self-massage with warm herbal oil, especially on the head (Shiro), ears (Karna), and soles of feet (Pada), followed by light exercise (Vyayama) and warm bath (Snana).',
    traditionalContext: 'Codified meticulously in Ashtanga Hridaya Sutrasthana Chapter 2 ("Dinacharya Adhyaya") and Charaka Samhita Sutrasthana Chapter 5 ("Matrashitiya Adhyaya"). Vagbhata stresses that one who adheres to this sequence preserves lifespan and ward off untimely senescence.',
    modernResearchNote: 'Matches modern chronobiology and circadian medicine insights (Nobel Prize in Physiology 2017: Hall, Rosbash, Young). Morning sunlight exposure, oral biome maintenance, vagal tone stimulation via warm tactile Abhyanga, and consistent sleep-wake cycles have demonstrable neuro-immune benefits.',
    keyTerms: [
      { term: 'Brahma Muhurta', sanskritScript: 'ब्राह्ममुहूर्त', transliteration: 'Brāhma Muhūrta', meaning: 'The auspicious circadian interval occurring 1 hour and 36 minutes before sunrise.' },
      { term: 'Abhyanga', sanskritScript: 'अभ्यङ्ग', transliteration: 'Abhyaṅga', meaning: 'Therapeutic warm oil application on the body to reduce Vata, nourish tissues, and enhance sleep.' },
      { term: 'Gandusha', sanskritScript: 'गण्डूष', transliteration: 'Gaṇḍūṣa', meaning: 'Holding oil or decoction in the oral cavity without gargling to strengthen oral structures.' },
      { term: 'Vyayama', sanskritScript: 'व्यायाम', transliteration: 'Vyāyāma', meaning: 'Physical exertion up to half of one\'s individual capacity (Ardhshakti), signaled by perspiration on the forehead.' }
    ],
    keywords: ['Dinacharya', 'Circadian', 'Abhyanga', 'Oil Pulling', 'Nasya', 'Preventive Health', 'Brahma Muhurta'],
    claimType: 'Traditional textual description',
    reviewStatus: 'Source Verified',
    keyTakeaways: [
      'Dinacharya is preventive medicine (Swasthavritta) aimed at maintaining baseline wellness before disease manifests.',
      'Oil application (Abhyanga) calms the nervous system and pacifies elevated Vata dosha.',
      'Oral hygiene protocols like tongue scraping remove morning microbial residues.',
      'Exercise is prescribed to half of one’s physiological capacity (Ardhshakti) to avoid tissue exhaustion.'
    ],
    sources: [
      { sourceId: 'src-3', relevantSectionOrPage: 'Sutrasthana Chapter 2, Shlokas 1-24, pp. 24-33', relationshipNote: 'Complete sequential morning regimen of Vagbhata.' },
      { sourceId: 'src-1', relevantSectionOrPage: 'Sutrasthana Chapter 5, pp. 78-95', relationshipNote: 'Detailed descriptions of Gandusha, Dhumapana, and head oiling.' }
    ],
    relatedEntryIds: ['ke-tridosha', 'ke-ritucharya', 'ke-ahara-vidhi'],
    readingTimeMinutes: 6,
    classicalReference: 'Ashtanga Hridaya, Sutrasthana 2.1: "ब्राह्मे मुहूर्ते उत्तिष्ठेत् स्वस्थो रक्षार्थमायुषः"'
  },
  {
    id: 'ke-ritucharya',
    title: 'Ritucharya: Seasonal Adaptations and Bio-Rhythms in Ayurveda',
    slug: 'ritucharya-seasonal-practices',
    category: 'Seasonal Practices and Ritucharya',
    summary: 'A seasonal guideline detailing how changing climatic conditions perturb the Doshas, and prescribing corresponding dietary and behavioral shifts throughout the six seasons.',
    explanation: 'Ayurveda divides the astronomical solar year into two halves (Ayanas) containing six distinct seasons (Ritus) of two months each:\n\n1. Adana Kala (Northern solstitial half / debilitating period of high solar intensity):\n   - Shishira (Late Winter / Jan-March)\n   - Vasanta (Spring / March-May)\n   - Grishma (Summer / May-July)\n\n2. Visarga Kala (Southern solstitial half / rejuvenating period of lunar dominance):\n   - Varsha (Monsoon / July-Sept)\n   - Sharad (Autumn / Sept-Nov)\n   - Hemanta (Early Winter / Nov-Jan)\n\nIn each season, specific Doshas experience a predictable three-stage transition: Sanchaya (accumulation), Prakopa (aggravation/provocation), and Prashama (natural pacification).\nFor instance, during Vasanta (spring), the warm sun liquefies Kapha accumulated during winter, leading to allergies, sluggish digestion, and heavy respiratory mucus. Hence, classical texts advise lighter, bitter, and astringent foods, honey, and vigorous exercise, while strictly warning against daytime sleep (Diva-swapna).',
    traditionalContext: 'Formulated in Charaka Samhita Sutrasthana Chapter 6 ("Tasyashitiya Adhyaya") and Ashtanga Hridaya Sutrasthana Chapter 3 ("Ritucharya Adhyaya").',
    modernResearchNote: 'Correlates with contemporary seasonal chronobiology, shifts in gut microbiome biodiversity across seasons, temperature-induced metabolic alterations, and seasonal affective fluctuations.',
    keyTerms: [
      { term: 'Ritu', sanskritScript: 'ऋतु', transliteration: 'Ṛtu', meaning: 'A two-month seasonal division governed by planetary, solar, and lunar relationships.' },
      { term: 'Visarga Kala', sanskritScript: 'विसर्ग काल', transliteration: 'Visarga Kāla', meaning: 'The bioclimatic period where lunar influence imparts strength and vitality (Bala).' },
      { term: 'Adana Kala', sanskritScript: 'आदान काल', transliteration: 'Ādāna Kāla', meaning: 'The bioclimatic period where solar intensity absorbs bodily unctuousness and strength.' }
    ],
    keywords: ['Ritucharya', 'Seasons', 'Vasanta', 'Sharad', 'Hemanta', 'Grishma', 'Varsha', 'Circannual'],
    claimType: 'Traditional textual description',
    reviewStatus: 'Source Verified',
    keyTakeaways: [
      'Human physiology is in constant dynamic interaction with climatic shifts.',
      'Spring (Vasanta) brings Kapha aggravation, demanding light diets and avoidance of daytime naps.',
      'Autumn (Sharad) witnesses Pitta flare-ups, managed by cooling, sweet, and bitter foods.',
      'Monsoon (Varsha) weakens digestive fire (Agni), requiring warming, dry, and easily digestible fare.'
    ],
    sources: [
      { sourceId: 'src-1', relevantSectionOrPage: 'Sutrasthana Chapter 6, pp. 98-118', relationshipNote: 'Detailed enumeration of the six seasons and dietary transitions.' },
      { sourceId: 'src-3', relevantSectionOrPage: 'Sutrasthana Chapter 3, pp. 34-48', relationshipNote: 'Concise poetic verses on seasonal Dosha accumulation and pacification.' }
    ],
    relatedEntryIds: ['ke-tridosha', 'ke-dinacharya', 'ke-ahara-vidhi'],
    readingTimeMinutes: 5,
    classicalReference: 'Charaka Samhita, Sutrasthana 6.4: "षड् ऋतवो भवन्ति, तद्यथा- शिशिरो वसन्तो ग्रीष्मः... "'
  },
  {
    id: 'ke-ahara-vidhi',
    title: 'Ahara Vidhi Vishesha Ayatana: Rules of Food Intake and Nutrition',
    slug: 'ahara-vidhi-vishesha-ayatana',
    category: 'Diet and Ahara',
    summary: 'The eight qualitative and behavioral dimensions governing food selection, preparation, combination, and mindful consumption in classical Ayurveda.',
    explanation: 'In Ayurveda, food (Ahara) is regarded as the foremost of the three pillars of life (Trayopastambha: Ahara, Nidra, Brahmacharya). Charaka declares that even the best medicine cannot save a patient who neglects diet, whereas a patient adhering strictly to wholesome diet rarely needs medication.\n\nCharaka Samhita outlines eight factors determining food wholesomeness (Ashta Ahara Vidhi Vishesha Ayatana):\n1. Prakriti (Natural qualities of food ingredients - e.g., Mung bean is light, Urad is heavy).\n2. Karana (Processing / Culinary transformation - e.g., roasting, steaming, adding digestive spices).\n3. Samyoga (Combination - combining milk with fish or citrus creates toxic incompatibilities known as Viruddha Ahara).\n4. Rashi (Quantity / Portion size - based on individual digestive capacity and volumetric stomach divisions).\n5. Desha (Habitat / Geographic origin - foods native to one’s ecological region are most harmonious).\n6. Kala (Time / Circadian & seasonal timing - eating only when the previous meal is fully digested).\n7. Upayoga Samstha (Rules of consumption - eating warm, unctuous food in a calm setting without rushing or distraction).\n8. Upayokta (The consumer - eating in harmony with one\'s own unique Prakriti and metabolic capacity).',
    traditionalContext: 'Formulated definitively in Charaka Samhita Vimanasthana Chapter 1 ("Rasa Vimana"). Charaka explains that the stomach should be filled two parts with solid food, one part with liquid, and one part left empty for the unobstructed circulation of Vata, Pitta, and Kapha.',
    modernResearchNote: 'Strong convergence with modern behavioral nutrition, mindful eating protocols, circadian-aligned meal timing, gastrointestinal transit time, and food-pairing biochemistry.',
    keyTerms: [
      { term: 'Viruddha Ahara', sanskritScript: 'विरुद्ध आहार', transliteration: 'Viruddha Āhāra', meaning: 'Incompatible food combinations that induce sub-clinical inflammation and metabolic disturbance.' },
      { term: 'Agni', sanskritScript: 'अग्नि', transliteration: 'Agni', meaning: 'The internal biological fire responsible for digestion, assimilation, and metabolic transformation.' },
      { term: 'Ama', sanskritScript: 'आम', transliteration: 'Āma', meaning: 'Un-metabolized, toxic, sticky intermediate product of sluggish digestion that blocks subtle micro-channels (Srotas).' }
    ],
    keywords: ['Ahara', 'Nutrition', 'Dietetics', 'Viruddha Ahara', 'Agni', 'Ama', 'Mindful Eating'],
    claimType: 'Traditional textual description',
    reviewStatus: 'Source Verified',
    keyTakeaways: [
      'How, when, and with what mindset you eat is just as important as what you eat.',
      'Never consume food until the previous meal has been completely digested (indicated by lightness and clean belching).',
      'Leave one-fourth of the gastric volume empty to facilitate peristaltic mixing.',
      'Incompatible food combinations like milk with sour fruits strain metabolic processing.'
    ],
    sources: [
      { sourceId: 'src-1', relevantSectionOrPage: 'Vimanasthana Chapter 1, Shlokas 21-25, pp. 228-235', relationshipNote: 'Primary treatise defining the Ashta Ahara Vidhi Vishesha Ayatana.' },
      { sourceId: 'src-3', relevantSectionOrPage: 'Sutrasthana Chapter 8 (Matrashitiya), pp. 112-120', relationshipNote: 'Practical dietary measurements and signs of proper digestion.' }
    ],
    relatedEntryIds: ['ke-tridosha', 'ke-dinacharya', 'ke-dravyaguna'],
    readingTimeMinutes: 5,
    classicalReference: 'Charaka Samhita, Vimanasthana 1.21: "तत्र खल्विमानि अष्टावाहारविधिविशेषायतनानि भवन्ति"'
  },
  {
    id: 'ke-brihat-trayi',
    title: 'Brihat Trayi: The Great Classical Triumvirate of Ayurvedic Treatises',
    slug: 'brihat-trayi-classical-texts',
    category: 'Classical Ayurvedic Texts',
    summary: 'The three authoritative encyclopedic root texts of Ayurveda: Charaka Samhita, Sushruta Samhita, and Ashtanga Hridaya, comprising the bedrock of classical Indian medical literature.',
    explanation: 'The historical canon of classical Ayurveda is traditionally structured around the "Brihat Trayi" (The Great Three):\n\n1. Charaka Samhita (c. 2nd century BCE - 2nd century CE):\n   The preeminent authority on internal medicine (Kaya Chikitsa). Composed in dialogue form between Maharshi Atreya and Agnivesha, redacting deep philosophical insights into causality (Karya-Karana Siddhanta), diagnostic methodology, pharmacology, and longevity.\n\n2. Sushruta Samhita (c. 6th - 2nd century BCE):\n   The world\'s earliest systematic treatise on surgery (Shalya Tantra). Detailed rhinoplasty, cataract couch surgery, laparotomy techniques, over 120 surgical instruments (Yantras and Shastras), anatomical dissection via water maceration, and the vital pressure points (Marma Vijnana).\n\n3. Ashtanga Hridaya (c. 6th - 7th century CE):\n   Authored by Acharya Vagbhata in poetic meter (Anushtubh). It harmonized and synthesized the teachings of Charaka and Sushruta into a brilliant, accessible clinical manual comprising the eight branches of Ayurveda (Ashtanga).',
    traditionalContext: 'Universally accepted by the Central Council of Indian Medicine (CCIM) and the Ministry of AYUSH as the fundamental curriculum texts for Ayurvedic scholarship and clinical training across India.',
    modernResearchNote: 'Historical and textual analyses by modern Indologists and historians of science have confirmed Sushruta\'s pioneer status in plastic surgery and reconstructive flap techniques, later transmitted via Arab translators to the West.',
    keyTerms: [
      { term: 'Brihat Trayi', sanskritScript: 'बृहत्त्रयी', transliteration: 'Bṛhattrayī', meaning: 'The Great Triad of classical Ayurvedic literature (Charaka, Sushruta, Vagbhata).' },
      { term: 'Kaya Chikitsa', sanskritScript: 'कायचिकित्सा', transliteration: 'Kāya Cikitsā', meaning: 'Internal medicine branch dealing with systemic metabolic disorders and systemic therapeutics.' },
      { term: 'Shalya Tantra', sanskritScript: 'शल्यतन्त्र', transliteration: 'Śalya Tantra', meaning: 'The surgical branch of Ayurveda pioneered by Acharya Sushruta.' }
    ],
    keywords: ['Brihat Trayi', 'Charaka Samhita', 'Sushruta Samhita', 'Ashtanga Hridaya', 'IKS', 'Medical History'],
    claimType: 'Traditional textual description',
    reviewStatus: 'Source Verified',
    keyTakeaways: [
      'Ayurveda is codified in rigorous, peer-debated classical treatises with verifiable textual lineages.',
      'Charaka provides foundational clinical medicine and philosophy of health.',
      'Sushruta laid down surgical principles that anticipated modern operative procedures by millennia.',
      'Ashtanga Hridaya offers the most lyrical and structured synthesis of traditional clinical knowledge.'
    ],
    sources: [
      { sourceId: 'src-1', relevantSectionOrPage: 'Introduction & Sutrasthana Chapter 1', relationshipNote: 'Contextual history of the oral transmission and redaction by Dridhabala.' },
      { sourceId: 'src-2', relevantSectionOrPage: 'Sutrasthana Chapters 1-10', relationshipNote: 'Surgical classification and surgical training methodology.' },
      { sourceId: 'src-3', relevantSectionOrPage: 'Sutrasthana Chapter 1', relationshipNote: 'The synthesis of the eight branches (Ashtanga) of medicine.' }
    ],
    relatedEntryIds: ['ke-tridosha', 'ke-iks-pillars', 'ke-dravyaguna'],
    readingTimeMinutes: 6,
    classicalReference: 'Ashtanga Hridaya, Sutrasthana 1.5: "कायबालग्रहोर्ध्वाङ्गशल्यदंष्ट्राजरावृषान्"'
  },
  {
    id: 'ke-dravyaguna',
    title: 'Dravyaguna Vijnana: Ayurvedic Pharmacology of Five-fold Energetics',
    slug: 'dravyaguna-vijnana-pharmacology',
    category: 'Fundamental Concepts',
    summary: 'The scientific study of substance energetics (Rasa, Guna, Virya, Vipaka, and Prabhava) explaining how medicinal plants and foods interact with biological tissues.',
    explanation: 'In classical Ayurveda, medicinal plants and therapeutic substances (Dravyas) are not understood merely by chemical active ingredients, but through a rigorous five-tier pharmacodynamic system known as the "Rasa Panchaka":\n\n1. Rasa (Taste on the tongue - 6 primary tastes):\n   - Madhura (Sweet), Amla (Sour), Lavana (Salty), Katu (Pungent), Tikta (Bitter), Kashaya (Astringent). Each taste is composed of specific elemental combinations.\n2. Guna (Physical & qualitative attributes - 20 Gurvadi Gunas arranged in ten opposing pairs):\n   - E.g., Heavy vs Light, Cold vs Hot, Unctuous vs Dry, Slow vs Sharp.\n3. Virya (Potency / Active kinetic energetic power):\n   - Primarily divided into Ushna (Hot/warming) and Sheeta (Cold/cooling).\n4. Vipaka (Post-digestive metabolic transformation outcome):\n   - The ultimate taste that emerges after systemic enzymatic transformation in the gut (Madhura, Amla, or Katu Vipaka).\n5. Prabhava (Unique, specific, unexplained pharmacodynamic action):\n   - An empirical action that overrides predictable mathematical deductions of Rasa and Virya (e.g., why Dhatura induces delirium despite having similar baseline attributes to other herbs).',
    traditionalContext: 'Formulated systematically in Charaka Samhita Sutrasthana Chapter 26 ("Atreya Bhadrakapyiya Adhyaya") and elaborated in medieval texts like Bhavaprakasha Nighantu and Raja Nighantu.',
    modernResearchNote: 'Modern ethnopharmacology and gustatory receptor research confirm that tongue taste receptors (TAS2Rs for bitter, TAS1Rs for sweet/umami) activate deep gut hormonal cascades, ghrelin/GLP-1 release, and liver metabolic genes prior to blood absorption.',
    keyTerms: [
      { term: 'Rasa Panchaka', sanskritScript: 'रसपञ्चक', transliteration: 'Rasa Pañcaka', meaning: 'The five-fold Ayurvedic pharmacology model: Taste, Quality, Potency, Post-digestive outcome, and Specific action.' },
      { term: 'Vipaka', sanskritScript: 'विपाक', transliteration: 'Vipāka', meaning: 'The transformed bio-energetic state of a substance after gastric and systemic combustion.' },
      { term: 'Prabhava', sanskritScript: 'प्रभाव', transliteration: 'Prabhāva', meaning: 'A distinctive, non-deducible medicinal impact unique to an individual herb.' }
    ],
    keywords: ['Dravyaguna', 'Rasa', 'Guna', 'Virya', 'Vipaka', 'Prabhava', 'Pharmacology', 'Herbalism'],
    claimType: 'Traditional textual description',
    reviewStatus: 'Source Verified',
    keyTakeaways: [
      'Ayurvedic pharmacology analyzes the whole plant rather than solely isolated molecules.',
      'The six tastes (Shad Rasa) directly dictate biological Doshic action.',
      'Virya reflects heating or cooling thermodynamic effects on tissue metabolism.',
      'Vipaka explains long-term post-digestive biological outcomes on bodily tissues (Dhatus).'
    ],
    sources: [
      { sourceId: 'src-1', relevantSectionOrPage: 'Sutrasthana Chapter 26, pp. 380-410', relationshipNote: 'The seminal philosophical debate on Rasa vs Dravya primacy.' },
      { sourceId: 'src-7', relevantSectionOrPage: 'Vol. 1, Chapters 1-4', relationshipNote: 'Modern standard textbook on Dravyaguna principles by Prof. P.V. Sharma.' }
    ],
    relatedEntryIds: ['ke-tridosha', 'ke-haridra', 'ke-tulsi', 'ke-neem'],
    readingTimeMinutes: 5,
    classicalReference: 'Charaka Samhita, Sutrasthana 26.13: "रसो वीर्यं विपाकश्च प्रभावश्चेति पञ्चकम्"'
  },
  {
    id: 'ke-haridra',
    title: 'Haridra (Curcuma longa): Botanical and Classical Dravyaguna Profile',
    slug: 'haridra-curcuma-longa-profile',
    category: 'Medicinal Plants',
    summary: 'A comprehensive classical and botanical monograph of Turmeric (Haridra), detailing its Ayurvedic energetic profile, classical citations, identification, and modern pharmacological research.',
    explanation: 'Haridra (Curcuma longa L.) holds a place of supreme honor in the Ayurvedic materia medica. Classically recognized as a broad-spectrum Lekhaniya (scraping / anti-adipose), Kushthaghna (dermatological cleanser), and Vishaghna (toxin-neutralizing) agent.\n\nFrom the standpoint of Rasa Panchaka:\n- Rasa: Tikta (Bitter) and Katu (Pungent).\n- Guna: Ruksha (Dry) and Laghu (Light).\n- Virya: Ushna (Heating potency).\n- Vipaka: Katu (Pungent post-digestive outcome).\n- Dosha Karma: Balances Kapha through its dryness and heat; calms Vata; mild Pitta aggravating only in severe excess.\n\nIn classical therapeutics, Haridra is virtually ubiquitous in managing Prameha (metabolic and urinary disorders, modernly compared to metabolic syndrome and diabetes) when combined with Amalaki (the famous formulation Nishamalaki).',
    traditionalContext: 'Documented in Charaka Samhita Sutrasthana 4, Sushruta Samhita Sutrasthana 38 (Haridradi Gana), and the Ayurvedic Pharmacopoeia of India (API) Part I, Vol. I.',
    modernResearchNote: 'Hundreds of clinical and preclinical trials validate the anti-inflammatory, antioxidant, and tissue-protective properties of curcuminoids and volatile turmerones. Traditional whole-herb administration with ghee (lipids) or black pepper (Maricha) aligns directly with modern evidence showing that piperine dramatically enhances curcumin bioavailability.',
    keyTerms: [
      { term: 'Lekhaniya', sanskritScript: 'लेखनीय', transliteration: 'Lekhanīya', meaning: 'Medicinal action that scrapes away excess fat, plaque, and accumulated toxic mucus.' },
      { term: 'Nishamalaki', sanskritScript: 'निशामलकी', transliteration: 'Niśāmalakī', meaning: 'Classical equal-parts formulation of Haridra (Nisha) and Amalaki for metabolic balance.' }
    ],
    keywords: ['Haridra', 'Turmeric', 'Curcuma longa', 'Curcumin', 'Nishamalaki', 'Prameha', 'Dravyaguna'],
    claimType: 'Traditional textual description',
    reviewStatus: 'Source Verified',
    keyTakeaways: [
      'Haridra is pungent and bitter with warm potency, ideal for clearing Kapha and fluid stagnancy.',
      'Traditionally paired with Amalaki (Nishamalaki) for endocrine and metabolic equilibrium.',
      'Classical usage utilizes the whole rhizome rather than isolated extracts alone.',
      'Individuals with acute bile duct blockage must exercise caution with concentrated doses.'
    ],
    sources: [
      { sourceId: 'src-4', relevantSectionOrPage: 'API Part I, Vol. I, Monograph 23, pp. 45-46', relationshipNote: 'Official pharmacopoeial botanical and chemical standards.' },
      { sourceId: 'src-1', relevantSectionOrPage: 'Sutrasthana Chapter 4, pp. 62-65', relationshipNote: 'Inclusion in Lekhaniya and Kushthaghna decads.' }
    ],
    relatedEntryIds: ['ke-dravyaguna', 'ke-tulsi', 'ke-neem', 'ke-amalaki'],
    readingTimeMinutes: 5,
    plantRecordId: 'plant-1',
    classicalReference: 'Charaka Samhita, Sutrasthana 4.16: "हरिद्रा कटु तिक्तोष्णा कफपित्तविनाशिनी"'
  },
  {
    id: 'ke-tulsi',
    title: 'Tulsi (Ocimum sanctum): Holy Basil in Classical Literature and Pharmacopoeia',
    slug: 'tulsi-holy-basil-profile',
    category: 'Medicinal Plants',
    summary: 'The classical botanical monograph of Holy Basil (Surasa/Tulasi), documenting its respiratory actions, adaptogenic indications, and pharmacopoeial credentials.',
    explanation: 'Tulsi (Ocimum sanctum L., syn. Ocimum tenuiflorum L.) is honored in India not only as an adaptogenic healing herb but as a divine botanic entity. In classical Ayurvedic texts, it is primarily categorized under the name "Surasa" in the Sushruta Samhita (Surasadi Gana).\n\nIts pharmacodynamic profile:\n- Rasa: Katu (Pungent), Tikta (Bitter).\n- Guna: Laghu (Light), Ruksha (Dry), Tikshna (Penetrating).\n- Virya: Ushna (Warm potency).\n- Vipaka: Katu (Pungent).\n- Prabhava: Hridya (Heart and psychological pacifier).\n- Dosha Action: Pacifies Kapha and Vata; can elevate Pitta if consumed in massive excess.\n\nIt is traditionally administered for Pratishyaya (rhinitis), Kasa (cough), Shwasa (dyspnea/asthma), and Krimi (intestinal and microbial parasites).',
    traditionalContext: 'Recorded in Sushruta Samhita Sutrasthana 38, Bhavaprakasha Nighantu (Vatadi Varga), and the Ayurvedic Pharmacopoeia of India Part I, Vol. II.',
    modernResearchNote: 'Extensively studied for its eugenol, carvacrol, and ursolic acid content. Demonstrates stress-modulating (adaptogenic), cardioprotective, and broad antimicrobial activity against common bacterial pathogens in vitro.',
    keyTerms: [
      { term: 'Surasa', sanskritScript: 'सुरसा', transliteration: 'Surasā', meaning: 'Classical Sanskrit designation for Tulsi denoting sweet aromatic fragrance and excellence.' },
      { term: 'Krimighna', sanskritScript: 'कृमिघ्न', transliteration: 'Kṛmighna', meaning: 'Agent that counteracts parasites, harmful bacteria, and microscopic pathogens.' }
    ],
    keywords: ['Tulsi', 'Holy Basil', 'Ocimum sanctum', 'Surasa', 'Respiratory Health', 'Adaptogen'],
    claimType: 'Traditional textual description',
    reviewStatus: 'Source Verified',
    keyTakeaways: [
      'Tulsi is pungent, bitter, and heating, making it supreme for respiratory mucus clearance.',
      'Classically designated as Hridya (nourishing to heart and emotional resilience).',
      'Extensively supported by modern adaptogenic and antioxidant research.',
      'Moderate use is advised in severe hyperacidic Pitta conditions.'
    ],
    sources: [
      { sourceId: 'src-4', relevantSectionOrPage: 'API Part I, Vol. II, Monograph 68, pp. 165-167', relationshipNote: 'Monograph with microscopic identification and macroscopic parameters.' },
      { sourceId: 'src-2', relevantSectionOrPage: 'Sutrasthana Chapter 38, pp. 312', relationshipNote: 'Surasadi Gana classification.' }
    ],
    relatedEntryIds: ['ke-dravyaguna', 'ke-haridra', 'ke-neem'],
    readingTimeMinutes: 4,
    plantRecordId: 'plant-2',
    classicalReference: 'Sushruta Samhita, Sutrasthana 38.18: "सुरसादिर्गणः श्लेष्मशमनः कृमिसूदनः"'
  },
  {
    id: 'ke-neem',
    title: 'Nimba (Azadirachta indica): Neem\'s Tikta Rasa and Traditional Applications',
    slug: 'nimba-azadirachta-indica-profile',
    category: 'Medicinal Plants',
    summary: 'The classical profile of Neem (Nimba), celebrated across traditional Indian medicine as the archetypal cooling bitter tonic, blood purifier, and dermatological restorative.',
    explanation: 'Nimba (Azadirachta indica A. Juss.) is one of the most prominent bitter herbs in the Indian Knowledge System. Described by Acharya Charaka as the primary drug in the Tiktaskandha (the bitter group of plants) and Kushthaghna Mahakashaya (herbs alleviating chronic skin afflictions).\n\nEnergetic characteristics:\n- Rasa: Tikta (Dominant Bitter), Kashaya (Astringent).\n- Guna: Laghu (Light), Ruksha (Dry), Sheeta (Cooling).\n- Virya: Sheeta (Distinctly Cold potency).\n- Vipaka: Katu (Pungent).\n- Dosha Karma: Supremely pacifies Pitta and Kapha; increases Vata if used chronically without unctuous adjuvants.\n\nTraditional therapeutic applications include Raktaprasadana (purification and cooling of overheated blood), Netrya (soothing ophthalmic washes), and Krimihara (dispelling parasites).',
    traditionalContext: 'Charaka Samhita Sutrasthana 2 & 4, Sushruta Samhita Sutrasthana 38 (Aragvadhadi Gana), and API Part I, Vol. I.',
    modernResearchNote: 'Modern scientific isolation of tetranortriterpenoids including azadirachtin and nimbin underscores its profound antimicrobial, antifungal, and insect-repellent capabilities. Safe when used externally and as traditionally directed.',
    keyTerms: [
      { term: 'Tiktaskandha', sanskritScript: 'तिक्तस्कन्ध', transliteration: 'Tiktaskandha', meaning: 'The classical cohort of bitter therapeutic plants described in Charaka Vimanasthana.' },
      { term: 'Raktashodhaka', sanskritScript: 'रक्तशोधक', transliteration: 'Raktaśodhaka', meaning: 'Herbal agent that clears toxic inflammatory metabolites from blood tissue.' }
    ],
    keywords: ['Neem', 'Nimba', 'Azadirachta indica', 'Bitter Rasa', 'Skin Health', 'Pitta Cleanser'],
    claimType: 'Traditional textual description',
    reviewStatus: 'Source Verified',
    keyTakeaways: [
      'Neem is one of the strongest cooling bitters in the entire Ayurvedic pharmacopoeia.',
      'Exceptional for soothing heated inflammatory Pitta skin conditions.',
      'Caution: unpurified seed oil is toxic for internal consumption in infants.',
      'Long-term internal consumption can increase dryness and Vata.'
    ],
    sources: [
      { sourceId: 'src-4', relevantSectionOrPage: 'API Part I, Vol. I, Monograph 53, pp. 115-117', relationshipNote: 'Bark and leaf therapeutic indices and ash values.' },
      { sourceId: 'src-1', relevantSectionOrPage: 'Sutrasthana Chapter 2, pp. 24-26', relationshipNote: 'Tiktaskandha classification.' }
    ],
    relatedEntryIds: ['ke-dravyaguna', 'ke-haridra', 'ke-tulsi'],
    readingTimeMinutes: 5,
    plantRecordId: 'plant-3',
    classicalReference: 'Charaka Samhita, Sutrasthana 26.83: "तिक्तो रसः स्वयमरोचिकोऽपि अरोचकघ्नो विषघ्नः कृमिघ्नः"'
  },
  {
    id: 'ke-panchakarma',
    title: 'Panchakarma: Five Cleansing and Bio-Purification Protocols',
    slug: 'panchakarma-five-purification-actions',
    category: 'Traditional Therapies',
    summary: 'The five classical bio-purification and detoxification procedures of Ayurveda designed to eliminate deep-seated metabolic toxins and reset physiological homeostasis.',
    explanation: 'Panchakarma (Pancha = Five, Karma = Action/Procedure) represents the supreme purificatory branch of Ayurveda (Shodhana Chikitsa). While palliative therapies (Shamana) pacify minor Doshic disturbances, Panchakarma uproots accumulated morbid Doshas so they do not recur.\n\nThe Five Classical Karmas:\n1. Vamana: Therapeutic emesis, primarily aimed at expelling deep-seated Kapha from the stomach and respiratory channels.\n2. Virechana: Therapeutic purgation, specifically targeting aggravated Pitta in the liver, gallbladder, and small intestine.\n3. Basti: Medicated enema therapies (oil-based Anuvasana and decoction-based Niruha), regarded as the "half of all medicine" (Ardha Chikitsa) for mastering Vata disorders.\n4. Nasya: Nasal administration of medicated oils and herbal powders to eliminate morbid Doshas from the supra-clavicular region (Urdhwajatru).\n5. Raktamokshana: Regulated blood-letting (via medical leeches / Jalaukavacharana or venesection) for chronic toxic Pitta-blood pathology.\n\nPanchakarma is NEVER performed in isolation; it requires rigorous Poorvakarma (preparatory Snehana/oleation and Swedana/sudation to loosen toxins) and Paschatkarma (strict post-purification dietary regimen / Samsarjana Krama to rebuild digestive fire).',
    traditionalContext: 'Meticulously detailed in Charaka Samhita Siddhisthana (Chapters 1-12) and Sushruta Samhita Chikitsasthana (Chapters 33-38).',
    modernResearchNote: 'Clinical investigations indicate that Panchakarma protocols mobilize lipophilic xenobiotics (environmental persistent organic pollutants like PCBs and DDE) stored in adipose tissue, with measurable excretion profiles following therapeutic ghee administration.',
    keyTerms: [
      { term: 'Shodhana', sanskritScript: 'शोधन', transliteration: 'Śodhana', meaning: 'Radical bio-purification and systemic detoxification aimed at eradicating root pathology.' },
      { term: 'Samsarjana Krama', sanskritScript: 'संसर्जन क्रम', transliteration: 'Saṁsarjana Krama', meaning: 'The graduated post-cleansing dietary protocol (Peya, Vilepi, Yusha) that rekindles digestive Agni.' },
      { term: 'Basti', sanskritScript: 'बस्ति', transliteration: 'Basti', meaning: 'Medicated trans-rectal delivery regarded as the premier master therapy for Vata dosha.' }
    ],
    keywords: ['Panchakarma', 'Shodhana', 'Vamana', 'Virechana', 'Basti', 'Nasya', 'Detoxification'],
    claimType: 'Traditional textual description',
    reviewStatus: 'Source Verified',
    keyTakeaways: [
      'Panchakarma is an intensive clinical hospital-based therapy, not a casual spa treatment.',
      'Rigorous preparation (oleation and sweating) is mandatory before any evacuation.',
      'Basti (medicated enema) is considered the supreme therapeutic intervention in internal medicine.',
      'The graduated dietary reset (Samsarjana Krama) is crucial to rekindle delicate digestive Agni.'
    ],
    sources: [
      { sourceId: 'src-1', relevantSectionOrPage: 'Siddhisthana Chapters 1-4, pp. 620-655', relationshipNote: 'Principles and indications of Basti and Shodhana.' },
      { sourceId: 'src-2', relevantSectionOrPage: 'Chikitsasthana Chapters 33-35, pp. 480-510', relationshipNote: 'Surgical and purificatory protocols including Jalauka (leeches).' }
    ],
    relatedEntryIds: ['ke-tridosha', 'ke-dinacharya', 'ke-ahara-vidhi'],
    readingTimeMinutes: 6,
    classicalReference: 'Charaka Samhita, Sutrasthana 16.20: "दोषाः कदाचित् कुप्यन्ति जिता लङ्घनपाचनैः। जिताः संशोधनैस्तु न तेषां पुनरुद्भवः॥"'
  },
  {
    id: 'ke-iks-pillars',
    title: 'Indian Knowledge Systems (IKS): Epistemic Pillars of Ayurvedic Science',
    slug: 'iks-pillars-ayurvedic-science',
    category: 'IKS and Cultural Context',
    summary: 'An exploration of the Indian Knowledge Systems (IKS) epistemological foundations underpinning Ayurveda: Pramana Vijnana, ecological holism, and living tradition.',
    explanation: 'Ayurveda is one of the premier applied sciences within the Indian Knowledge Systems (IKS), functioning as an Upaveda of the Atharvaveda. Unlike modern reductionist paradigms that isolate single variables, the IKS epistemology behind Ayurveda relies on the "Chaturvidha Pramana" (Four Means of Valid Knowledge):\n\n1. Pratyaksha (Direct sensory empirical observation).\n2. Anumana (Logical and inductive inference based on invariable concomitance).\n3. Aptopadesha (Authoritative testimony of realized, unbiased seers and tested classical texts).\n4. Yukti (Contextual rational intellect that correlates multiple dynamic factors simultaneously).\n\nThrough this multi-dimensional epistemology, Ayurveda anticipated eco-systemic thinking: human physiology is inseparable from soil health, seasons, mental states, and cosmic cycles (Loka-Purusha Samya Vada: "Whatever is in the macrocosm is in the microcosm"). This philosophy aligns directly with India\'s National Education Policy (NEP 2020) vision of rejuvenating indigenous scientific traditions with rigorous academic inquiry.',
    traditionalContext: 'Formulated in Charaka Samhita Sutrasthana Chapter 11 ("Tishreshaniya Adhyaya") and Sharirasthana Chapter 5 ("Purushavichaya Sharira").',
    modernResearchNote: 'Systems biology and ecological medicine scholars now recognize that Ayurvedic holistic epistemology mirrors complex non-linear adaptive systems theory, network pharmacology, and personalized predictive medicine.',
    keyTerms: [
      { term: 'Aptopadesha', sanskritScript: 'आप्तोपदेश', transliteration: 'Āptopadeśa', meaning: 'Authoritative verbal testimony from noble scholars devoid of bias and delusion.' },
      { term: 'Yukti', sanskritScript: 'युक्ति', transliteration: 'Yukti', meaning: 'The rational synthesizing faculty that deduces correct interventions through contextual reasoning.' },
      { term: 'Loka-Purusha Samya', sanskritScript: 'लोकपुरुषसाम्य', transliteration: 'Loka-Puruṣa Sāmya', meaning: 'The principle of macrocosm-microcosm equivalence uniting humans and universal nature.' }
    ],
    keywords: ['IKS', 'Indian Knowledge Systems', 'Pramana', 'NEP 2020', 'Epistemology', 'Systems Biology'],
    claimType: 'Educational interpretation',
    reviewStatus: 'Source Verified',
    keyTakeaways: [
      'Ayurveda is rooted in an empirical, logical, and testimony-tested epistemic framework (Pramana Vijnana).',
      'The principle of Loka-Purusha Samya establishes that individual health cannot be divorced from planetary health.',
      'Yukti (contextual reasoning) empowers doctors to tailor treatments for unique individual constitutions.',
      'AyurVedaSetu directly advances the IKS pedagogical mandate of NEP 2020 through source-grounded digital learning.'
    ],
    sources: [
      { sourceId: 'src-1', relevantSectionOrPage: 'Sutrasthana Chapter 11, Shlokas 13-25, pp. 165-172', relationshipNote: 'Exposition of the four Pramanas as tools for scientific investigation.' },
      { sourceId: 'src-1', relevantSectionOrPage: 'Sharirasthana Chapter 5, pp. 415-420', relationshipNote: 'The Loka-Purusha Samya Vada doctrine of ecological unity.' }
    ],
    relatedEntryIds: ['ke-brihat-trayi', 'ke-tridosha', 'ke-dravyaguna'],
    readingTimeMinutes: 6,
    classicalReference: 'Charaka Samhita, Sharirasthana 5.3: "पुरुषोऽयं लोकसंमितः, यावन्तो हि लोके मूर्तिमन्तो भावविशेषास्तावन्तः पुरुषे"'
  }
];

export const INITIAL_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'quiz-1',
    knowledgeEntryId: 'ke-tridosha',
    topic: 'Fundamental Concepts',
    question: 'According to classical Ayurveda, which two Mahabhutas (Great Elements) primarily constitute Vata Dosha?',
    options: [
      'Agni (Fire) and Jala (Water)',
      'Akasha (Space) and Vayu (Air)',
      'Prithvi (Earth) and Jala (Water)',
      'Vayu (Air) and Agni (Fire)'
    ],
    correctOptionIndex: 1,
    explanation: 'Vata dosha is composed of Akasha (Ether/Space) and Vayu (Air), imparting its characteristic light, dry, mobile, and cold attributes that govern all physical movements and nerve impulses.',
    sourceRef: 'Charaka Samhita, Sutrasthana 1.57; Ashtanga Hridaya Sutrasthana 1.11'
  },
  {
    id: 'quiz-2',
    knowledgeEntryId: 'ke-dinacharya',
    topic: 'Daily Lifestyle & Dinacharya',
    question: 'In the classical Dinacharya sequence, what is the recommended time for waking up known as?',
    options: [
      'Surya Udaya (Exact Sunrise)',
      'Brahma Muhurta (approx. 48-96 minutes before dawn)',
      'Sandhya Kala (Twilight hour)',
      'Madhyahna (Mid-morning)'
    ],
    correctOptionIndex: 1,
    explanation: 'Ashtanga Hridaya Sutrasthana 2.1 prescribes waking during "Brahma Muhurta" (the auspicious circadian window before sunrise) to preserve health, mental clarity, and optimal Vata harmony.',
    sourceRef: 'Ashtanga Hridaya, Sutrasthana Chapter 2, Verse 1'
  },
  {
    id: 'quiz-3',
    knowledgeEntryId: 'ke-ritucharya',
    topic: 'Daily Lifestyle & Dinacharya',
    question: 'During which season does accumulated Kapha liquefy due to increasing solar warmth, requiring lighter diets and bitter herbs?',
    options: [
      'Hemanta (Early Winter)',
      'Vasanta (Spring)',
      'Sharad (Autumn)',
      'Grishma (Peak Summer)'
    ],
    correctOptionIndex: 1,
    explanation: 'In Vasanta (Spring), the acute rays of the sun liquefy the Kapha accumulated during winter, precipitating respiratory heaviness, sluggish digestion, and seasonal allergies if not counteracted by light and bitter foods.',
    sourceRef: 'Charaka Samhita, Sutrasthana Chapter 6; Ashtanga Hridaya Sutrasthana 3.18'
  },
  {
    id: 'quiz-4',
    knowledgeEntryId: 'ke-dravyaguna',
    topic: 'Dravyaguna & Medicinal Plants',
    question: 'In the five-fold Ayurvedic pharmacology (Rasa Panchaka), what does "Virya" signify?',
    options: [
      'The initial taste on the tongue',
      'The active thermal/kinetic potency (predominantly Ushna or Sheeta)',
      'The post-digestive metabolic transformation taste',
      'The physical weight of the herb'
    ],
    correctOptionIndex: 1,
    explanation: 'Virya represents the potency or active thermodynamic kinetic power of a substance (predominantly Ushna/heating or Sheeta/cooling) that produces therapeutic action in the body.',
    sourceRef: 'Charaka Samhita, Sutrasthana 26.65; Dravyaguna Vijnana Vol. 1'
  },
  {
    id: 'quiz-5',
    knowledgeEntryId: 'ke-haridra',
    topic: 'Dravyaguna & Medicinal Plants',
    question: 'What is the botanical family of Haridra (Turmeric / Curcuma longa L.) according to verified botanical taxonomy?',
    options: [
      'Lamiaceae',
      'Zingiberaceae',
      'Solanaceae',
      'Meliaceae'
    ],
    correctOptionIndex: 1,
    explanation: 'Haridra (Curcuma longa L.) belongs to the Zingiberaceae family (the ginger family), characterized by aromatic tuberous rhizomes with rich essential oils and curcuminoids.',
    sourceRef: 'Ayurvedic Pharmacopoeia of India, Part I, Vol. I; Kew POWO'
  },
  {
    id: 'quiz-6',
    knowledgeEntryId: 'ke-brihat-trayi',
    topic: 'Classical Texts & IKS History',
    question: 'Which classical Ayurvedic treatise is globally recognized as the pioneer root authority on surgery (Shalya Tantra)?',
    options: [
      'Charaka Samhita',
      'Sushruta Samhita',
      'Madhava Nidana',
      'Sharangadhara Samhita'
    ],
    correctOptionIndex: 1,
    explanation: 'Sushruta Samhita, composed by Acharya Sushruta, is the preeminent surgical treatise detailing rhinoplasty, operative techniques, suture methods, and over 120 surgical instruments.',
    sourceRef: 'Sushruta Samhita, Sutrasthana Chapter 1-10; History of Indian Medicine'
  },
  {
    id: 'quiz-7',
    knowledgeEntryId: 'ke-ahara-vidhi',
    topic: 'Fundamental Concepts',
    question: 'What term describes incompatible food combinations in classical Ayurveda that produce metabolic toxicity (e.g., combining milk with sour fruits)?',
    options: [
      'Samyoga Ahara',
      'Viruddha Ahara',
      'Pathya Ahara',
      'Satmya Ahara'
    ],
    correctOptionIndex: 1,
    explanation: 'Viruddha Ahara refers to antagonistic or incompatible food combinations that induce sub-clinical inflammation, impair Agni, and trigger the formation of toxic Ama.',
    sourceRef: 'Charaka Samhita, Sutrasthana 26.85-102 ("Viruddha Ahara Prakarana")'
  },
  {
    id: 'quiz-8',
    knowledgeEntryId: 'ke-amalaki',
    topic: 'Dravyaguna & Medicinal Plants',
    question: 'Out of the six classical tastes (Shad Rasa), which single taste is absent in Amalaki (Emblica officinalis)?',
    options: [
      'Madhura (Sweet)',
      'Tikta (Bitter)',
      'Lavana (Salty)',
      'Kashaya (Astringent)'
    ],
    correctOptionIndex: 2,
    explanation: 'Amalaki is famed as "Pancha-rasa" because it possesses 5 of the 6 tastes (Amla dominant, Kashaya, Madhura, Tikta, Katu), lacking only Lavana (Salty taste).',
    sourceRef: 'Charaka Samhita, Chikitsasthana 1.1; Bhavaprakasha Nighantu'
  }
];
