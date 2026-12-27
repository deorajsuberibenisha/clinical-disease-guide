OPD_DATA.add("ddx", {
 "traumatic-ulcer": {
  "name": "Traumatic oral ulcer or mucosal burn",
  "page": "oral-lesions",
  "ask": [
   "A sharp tooth, denture, bite, hot food, or a seizure?",
   "Aspirin or lime laid on the gum? A burn.",
   "Healed 2 weeks after the cause is gone? If not, biopsy."
  ],
  "exam": ["mouth-ears", "teeth", "nodes"],
  "tests": [],
  "treatment": [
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
   }
  ],
  "noFirstLineVerdict": "Take away the cause: smooth the tooth, leave the denture out. Warm salt water. Look again after 2 weeks: not healed means the dentist, over 3 weeks a biopsy.",
  "sources": ["murtagh-ch60", "guide", "stg2024"],
  "short": "Traumatic oral ulcer",
  "weights": {"mouth": 1.2},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Sharp tooth or denture edge beside it"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["ulcer-sharp", 3],
   ["mouth-ulcers", 1]
  ]
 }
});
