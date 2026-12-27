OPD_DATA.add("ddx", {
 "inside-itch": {
  "name": "Pruritus of systemic disease",
  "page": "generalised-pruritus",
  "ask": [
   "Itch before any marks, weeks, all over, awake at night?",
   "Jaundice, dark urine, pale stool? Liver or bile.",
   "Known renal disease, pedal oedema?",
   "Thirst; weight loss; night sweats; lumps in the neck? Diabetes, thyroid, lymphoma, HIV.",
   "Pale, or worse after a hot bath? Iron deficiency, polycythaemia."
  ],
  "exam": ["general", "rash", "scabies-places", "nodes", "abdomen", "neck"],
  "tests": [
   {"test": "cbc", "supports": "Iron deficiency, eosinophils, lymphoma, polycythaemia", "against": ""},
   {"test": "lft", "supports": "Bile held back", "against": ""},
   {"test": "rft", "supports": "Renal failure", "against": ""},
   {"test": "rbs", "supports": "Diabetes", "against": ""},
   {"test": "tsh", "supports": "Thyroid", "against": ""},
   {"test": "hiv-rapid", "supports": "HIV", "against": ""},
   {"test": "ferritin", "supports": "Iron deficiency without anaemia", "against": ""},
   {"test": "cxr", "supports": "Lymphoma, TB", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "2 to 3 times a day", "calc": null},
    "note": "Dry skin makes every itch worse.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg in the morning", "calc": null},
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
    "sources": ["guide"]
   },
   {
    "formulary": "HYDROXYZINE",
    "formulation": "Hydroxyzine hydrochloride 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "25 mg at night", "calc": null},
    "note": "When it keeps them awake. Not in old people (falls, confusion) or with a heart rhythm problem.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Hydroxyzine: the NEMF lists early pregnancy as a contraindication."},
     "breastfeeding": {"action": "hide", "text": "Hydroxyzine: the NEMF lists breastfeeding as a contraindication."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 50, "action": "warn", "text": "Hydroxyzine builds up in renal impairment: half the dose."}
    ],
    "sources": ["neml2025", "guide"]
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
  "noFirstLineVerdict": "Look again for scabies first. Then the blood tests, and treat what they show. All normal: grease, short nails, cool room, see them again in 4 weeks. Losing weight, or lumps: refer now.",
  "sources": ["guide", "murtagh-ch111"],
  "short": "Pruritus of systemic disease",
  "weights": {"rash-itch": 0.8},
  "signs": ["yellow eyes", "jaundice", "jaundiced", "icterus", "ckd", "dialysis", "kidney failure", "lymphoma"],
  "look": [
   {"sys": "eyes", "text": "Yellow, or pale"},
   {"sys": "nodes", "text": "Lymph nodes, goitre"},
   {"sys": "abdomen", "text": "Liver, spleen"},
   {"sys": "skin", "text": "Only scratch marks; the mid-back is clear"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "lft", "when": null},
   {"test": "rft", "when": null},
   {"test": "rbs", "when": null},
   {"test": "tsh", "when": null},
   {
    "test": "hiv-rapid",
    "when": "weight loss, or a risk",
    "needs": ["weight loss", "lost weight", "new partner", "multiple partners", "sti"]
   }
  ],
  "avoid": null,
  "finds": [
   ["lines-scratch", 3],
   ["scratch", 2],
   ["jaundice", 2],
   ["goitre", 1],
   ["all-nodes", 2],
   ["spleen", 1]
  ]
 }
});
