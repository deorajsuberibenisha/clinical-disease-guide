OPD_DATA.add("ddx", {
 "aphthous-ulcer": {
  "name": "Recurrent aphthous stomatitis",
  "page": "recurrent-aphthous-stomatitis",
  "ask": [
   "Small, round, yellow base, red edge, inside the lip or cheek, back every few months?",
   "Over 1 cm, or over 2 weeks? Dentist; over 3 weeks: biopsy.",
   "Genital ulcers, red eyes? Behçet, HIV, syphilis.",
   "Diarrhoea, weight loss, pallor?",
   "New medicine?"
  ],
  "exam": ["mouth-ears", "teeth", "nodes"],
  "tests": [
   {"test": "cbc", "supports": "Often, large, or pale", "against": ""},
   {"test": "ferritin", "supports": "Often back", "against": ""},
   {"test": "hiv-rapid", "supports": "Large, many, or slow to heal", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% oral paste (5g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "A thin film on the dry ulcer 3 times a day after food and at bedtime, for up to 2 weeks",
     "calc": null
    },
    "note": "From the first tingle. Not on blisters: herpes spreads under a steroid. Stocked from the district hospital up.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Triamcinolone: NEMF pregnancy category C; a little, for a few days."},
     "breastfeeding": {"action": "warn", "text": "Triamcinolone: the NEMF advises care in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["murtagh-ch60", "guide", "stg2024", "neml2025"]
   },
   {
    "formulary": "LIGNOCAINE",
    "formulation": "Lignocaine 2% gel (30g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "A little on the ulcer with a cotton bud, every 3 hours when needed", "calc": null},
    "note": "Before meals, for the pain. Not in a child under 12. Spit out what is left; no hot food while it is numb.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": 12},
    "renal": [],
    "sources": ["murtagh-ch60", "guide", "neml2025"]
   },
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "VITAMIN B COMPLEX",
    "formulation": "Vitamin B complex tablet: containing Vitamin B1 (Thiamine) 1.2 mg ; Vitamin B2 (Riboflavin) 1.4 mg ; Vitamin B3 (Nicotinamide) 16 mg; Vitamin B5 (Calcium D Pantothenate) 6 mg; Vitamin B6 (Pyridoxine HCL) 1.4 mg; Vitamin B12 (Cyanocobalamin) 2.5 mg; Folic acid 200 mcg; Biotin 50 mcg",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet 3 times a day", "calc": null},
    "note": "STG 2024 gives it to all; best with a poor diet.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "stg2024"]
   },
   {
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet twice daily for 3 months", "calc": null},
    "note": "When the Hb or the iron is low.",
    "link": "#/drug/ferrous",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["murtagh-ch60", "guide", "stg2024"],
  "short": "Aphthous stomatitis",
  "weights": {"mouth": 1.8},
  "signs": ["aphthous ulcer", "aphthous ulcers", "aphthae", "aphthous stomatitis"],
  "look": [
   {"sys": "ent", "text": "Small, round, yellow base, red edge; soft on touch"}
  ],
  "first": [],
  "avoid": "A steroid paste on blisters: herpes spreads",
  "avoidOnly": {
   "sites": ["ulcer"]
  },
  "finds": [
   ["ulcer-round", 3],
   ["mouth-ulcers", 2]
  ]
 }
});
