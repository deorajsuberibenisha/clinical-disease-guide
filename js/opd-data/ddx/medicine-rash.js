OPD_DATA.add("ddx", {
 "medicine-rash": {
  "name": "Drug eruption",
  "page": "adverse-drug-reactions",
  "ask": [
   "Every medicine of the last 8 weeks: tablets, injections, TB and gout medicine, analgesics, shop and traditional ones?",
   "Began 4 to 14 days after the start, or within a day or two if taken before?",
   "One round dark patch that comes back at the same place with the same tablet?",
   "Skin painful, blisters, painful mouth or eyes, fever, facial swelling or lymph nodes? The severe kind."
  ],
  "exam": ["general", "rash", "mouth-genitals", "nodes"],
  "tests": [
   {"test": "cbc", "supports": "Fever, facial swelling or wide rash: eosinophils", "against": ""},
   {"test": "lft", "supports": "The same", "against": ""},
   {"test": "rft", "supports": "The same", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg once a day until the itch is gone", "calc": null},
    "note": "",
    "link": "#/drug/cetirizine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Cetirizine: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "Cetirizine: half the dose (5 mg) when CrCl is under 30 (this guide's cetirizine card)."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% ointment (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Twice a day for 1 week, on the itchy parts", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Twice a day for 1 week, on the face or where triamcinolone is not stocked", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "CALAMINE",
    "formulation": "Calamine powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Lotion made up by the pharmacy, dabbed on 3 to 4 times a day", "calc": null},
    "note": "",
    "link": "#/drug/calamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Stop the medicine that fits best; if it is for TB, HIV or seizures, ring the clinic that gave it first. Write its name on the patient's card and in the notes, and tell them never to take it again. It fades in 1 to 2 weeks. See them again in 2 days. Report it to the national centre (BFDA form).",
  "sources": ["stg2024", "guide", "murtagh-ch113"],
  "short": "Drug eruption",
  "weights": {"rash-itch": 1.8, "fever": 0.8},
  "signs": [
   "drug rash",
   "drug eruption",
   "drug reaction",
   "drug allergy",
   "fixed drug eruption",
   "fde",
   "rash after antibiotics",
   "rash after medicine"
  ],
  "look": [
   {"sys": "skin", "text": "Both sides, from the trunk outward; or one round dark patch"},
   {"sys": "ent", "text": "Mouth, eyes: must be clean"}
  ],
  "first": [
   {
    "test": "cbc",
    "when": "fever or facial swelling",
    "needs": ["fever", "febrile", "fvr", "temp", "high temp", "pyrexia", "puo", "fuo", "swollen face"]
   },
   {
    "test": "lft",
    "when": "fever or facial swelling",
    "needs": ["fever", "febrile", "fvr", "temp", "high temp", "pyrexia", "puo", "fuo", "swollen face"]
   }
  ],
  "avoid": null,
  "against": [
   "painful rash",
   "rash painful",
   "rash is painful",
   "rash hurts",
   "skin painful",
   "painful skin",
   "skin hurts",
   "skin is painful",
   "tender skin",
   "skin tender",
   "skin sore",
   "mouth sores",
   "mouth sore",
   "sores in the mouth",
   "sores in mouth",
   "sore mouth",
   "mouth ulcers",
   "mouth ulcer",
   "raw lips",
   "crusted lips",
   "sore lips",
   "lips peeling",
   "red eyes",
   "sore eyes",
   "eyes red",
   "genital sores",
   "genital ulcers",
   "swollen face",
   "facial swelling",
   "swelling of face",
   "swelling of the face",
   "face swollen",
   "face swelling",
   "swollen glands",
   "lymph nodes",
   "lymphadenopathy",
   "swollen lymph nodes"
  ],
  "finds": [
   ["trunk-out", 3],
   ["drug-patch", 3],
   ["maculopap", 2],
   ["morbilli", 1]
  ]
 }
});
