OPD_DATA.add("ddx", {
 "acne-rosacea": {
  "name": "Acne vulgaris or rosacea",
  "page": "acne-rosacea",
  "ask": [
   "Blackheads, pustules, lumps, scars; face, chest, back?",
   "Fairness or steroid cream, oils, steroid tablets, TB medicine?",
   "Irregular periods, more hair on the face?",
   "Over 30, flushing, red cheeks, no blackheads? Rosacea.",
   "How much does it trouble them? Ask about mood."
  ],
  "exam": ["rash"],
  "tests": [
   {"test": "pregnancy-test", "supports": "Before doxycycline", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {"text": "Moderate or severe: 100 mg once a day; look again after 3 months", "calc": null},
    "note": "With benzoyl peroxide gel 2.5 to 5% at night (bought), never alone. STG 2024: 4 to 6 months; stop at 3 if clear. Swallow with a full glass, sitting up; cover from the sun.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% ointment (15g) tube",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid cream on the face", "calc": null},
    "note": "It brings more spots and thin red skin.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Mild: the gel from the shop at night (named below) and no tablets, wash twice a day with mild soap, no squeezing, no fairness creams or oils. It takes 6 to 8 weeks to work. Scars, lumps, pregnant and severe, or no better at 3 months: dermatology.",
  "sources": ["stg2024", "guide", "murtagh-ch112"],
  "short": "Acne or rosacea",
  "weights": {"rash-itch": 0.7},
  "signs": ["acne", "pimples", "pimple", "rosacea", "blackheads", "comedones"],
  "look": [
   {"sys": "skin", "text": "Blackheads, pustules, lumps, scars; or red cheeks without blackheads"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["comedones", 3],
   ["flush", 3],
   ["cheeks", 1],
   ["acne", 2]
  ]
 }
});
