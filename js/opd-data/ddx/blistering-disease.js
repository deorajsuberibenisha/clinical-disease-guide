OPD_DATA.add("ddx", {
 "blistering-disease": {
  "name": "Autoimmune blistering disease (pemphigoid, pemphigus)",
  "page": "bullous-skin",
  "ask": [
   "Large tight blisters on itchy red skin, over 60?",
   "Loose blisters that burst and leave raw skin, with oral ulcers?",
   "A new medicine: furosemide, gliptin, penicillin?"
  ],
  "exam": ["general", "rash", "mouth-genitals"],
  "tests": [
   {"test": "skin-biopsy", "supports": "It gives the name", "against": ""},
   {"test": "rbs", "supports": "Before steroids", "against": ""},
   {"test": "cbc", "supports": "Before treatment", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "On raw skin, under clean non-stick gauze", "calc": null},
    "note": "Leave the roof on the blisters; let the fluid out of large tight ones.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% ointment (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Twice a day on the red skin while they wait to be seen", "calc": null},
    "note": "Not on infected skin.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {"text": "After a call to the dermatologist: 0.5 mg/kg (30 mg for 60 kg) once each morning", "calc": null},
    "note": "The skin sample is taken first if it can be. Treat for months, never stop at once. Check the sugar and BP.",
    "link": "#/drug/prednisolone",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Prednisolone: NEMF pregnancy category C; give the lowest dose that works."},
     "breastfeeding": {"action": "warn", "text": "Prednisolone passes into milk: the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {"text": "Pemphigoid, on the dermatologist's advice: 100 mg twice a day", "calc": null},
    "note": "To need less steroid.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Refer within days; today if the mouth is raw, over a tenth of the skin is raw, or there is a fever. Clean gauze, grease, fluids.",
  "sources": ["guide", "murtagh-ch113"],
  "short": "Pemphigoid or pemphigus",
  "weights": {"rash-itch": 0.2, "mouth": 0.2},
  "signs": [
   "pemphigus",
   "pemphigoid",
   "tense blisters",
   "tense bullae",
   "flaccid blisters",
   "nikolsky",
   "dermatitis herpetiformis"
  ],
  "look": [
   {"sys": "skin", "text": "Tight or loose blisters; how much is raw"},
   {"sys": "ent", "text": "Oral ulcers"}
  ],
  "first": [
   {"test": "skin-biopsy", "when": "suspected"}
  ],
  "avoid": null,
  "finds": [
   ["tense-blisters", 3],
   ["loose-blisters", 3],
   ["raw", 2],
   ["mouth-ulcers", 1]
  ]
 }
});
