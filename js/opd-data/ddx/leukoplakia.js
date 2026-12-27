OPD_DATA.add("ddx", {
 "leukoplakia": {
  "name": "Oral leukoplakia or erythroplakia",
  "page": "oral-lesions",
  "ask": [
   "White, does not wipe off? Red patches are worse.",
   "How long? Doma, tobacco, alcohol?",
   "Hard, ulcer, bleeding, node in the neck? Cancer."
  ],
  "exam": ["mouth-ears", "teeth", "nodes"],
  "tests": [],
  "treatment": [
   {
    "formulary": "VITAMIN B COMPLEX",
    "formulation": "Vitamin B complex tablet: containing Vitamin B1 (Thiamine) 1.2 mg ; Vitamin B2 (Riboflavin) 1.4 mg ; Vitamin B3 (Nicotinamide) 16 mg; Vitamin B5 (Calcium D Pantothenate) 6 mg; Vitamin B6 (Pyridoxine HCL) 1.4 mg; Vitamin B12 (Cyanocobalamin) 2.5 mg; Folic acid 200 mcg; Biotin 50 mcg",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet 3 times a day", "calc": null},
    "note": "STG 2024 gives vitamins; the evidence is weak. It never replaces the referral.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "stg2024"]
   }
  ],
  "noFirstLineVerdict": "Every white or red patch that stays for 2 weeks: dentist, for a biopsy. Stop doma, tobacco and alcohol. Red, mixed or hard: urgent.",
  "sources": ["stg2024", "guide", "murtagh-ch60"],
  "short": "Oral leukoplakia or erythroplakia",
  "weights": {"mouth": 0.7},
  "signs": ["leukoplakia", "erythroplakia"],
  "look": [
   {"sys": "ent", "text": "Does not wipe off; red parts, hard parts"},
   {"sys": "nodes", "text": "Neck"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["patch-stays", 3]
  ]
 }
});
