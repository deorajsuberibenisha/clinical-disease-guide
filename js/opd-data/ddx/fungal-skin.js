OPD_DATA.add("ddx", {
 "fungal-skin": {
  "name": "Superficial fungal infection (tinea, cutaneous candidiasis)",
  "page": "fungal-skin",
  "ask": [
   "A ring with a raised scaly edge, clearing in the middle?",
   "Groin, feet, between the toes, nails, under a belt or bra?",
   "Which cream was used? A mixed cream with a steroid hides the ring and spreads it.",
   "Others at home, or animals, with patches?",
   "Red and wet in the folds with small spots around it? Candida: look for diabetes."
  ],
  "exam": ["rash", "scalp-nails", "general"],
  "tests": [
   {
    "test": "skin-scraping",
    "supports": "Not sure, wide, nails, or no better on treatment",
    "against": "Does not rule it out"
   },
   {"test": "rbs", "supports": "Folds, wide, or it keeps coming back", "against": ""},
   {"test": "lft", "supports": "Before tablets for weeks", "against": ""},
   {"test": "hiv-rapid", "supports": "Very wide, or many nails", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "MICONAZOLE",
    "formulation": "Miconazole 2% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Twice a day until clear, then 1 week more (usually 2 to 4 weeks in all)", "calc": null},
    "note": "On the patch and 2 cm beyond the edge. Dry the folds and toes, cotton underwear, change socks, own towel.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Miconazole: NEMF pregnancy category C; on the skin, for a small area only."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "GRISEOFULVIN",
    "formulation": "Griseofulvin 250mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "750 mg (3 tablets) once a day with a fatty meal for 4 weeks; up to 1 g (4 tablets) if severe. Fingernails 3 months, toenails 6 months",
     "calc": null
    },
    "note": "For wide patches, feet, nails, after a steroid cream, or when the cream fails. LFT first. Not with liver disease, lupus or porphyria. Cover from the sun. The pill may fail: no pregnancy during it and for 1 month after; men should not father a child for 6 months after (NEMF).",
    "link": null,
    "avoidIn": {
     "pregnancy": {
      "action": "hide",
      "text": "Griseofulvin: the NEMF lists pregnancy as a contraindication. No pregnancy during it and for 1 month after."
     },
     "breastfeeding": {"action": "warn", "text": "Griseofulvin: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "FLUCONAZOLE",
    "formulation": "Fluconazole 100mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "150 mg (one and a half tablets) once a week for 2 to 4 weeks", "calc": null},
    "note": "When griseofulvin cannot be used. This weekly dose is not in the STG. Not for scalp or nails. Not with medicines that disturb the heart rhythm (NEMF).",
    "link": "#/drug/fluconazole",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Fluconazole: NEMF pregnancy category C; use a cream instead."},
     "breastfeeding": {"action": "warn", "text": "Fluconazole: the NEMF does not recommend it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 50 or under, half the dose when it is given more than once."
     }
    ],
    "sources": ["fluconazole-weekly", "neml2025"]
   },
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg once a day for 7 to 10 days", "calc": null},
    "note": "For the itch.",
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
    "role": "avoid",
    "dose": {"text": "No steroid cream, alone or mixed", "calc": null},
    "note": "The ring looks better, then spreads and becomes hard to clear.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Stop any mixed cream. Keep it dry, own towel and clothes, hot wash. Treat others with patches at the same time. No better after 4 weeks of proper use: scrape and refer to dermatology.",
  "sources": ["stg2024", "neml2025", "guide", "murtagh-ch112"],
  "short": "Tinea or cutaneous candidiasis",
  "weights": {"rash-itch": 2.7, "vaginal-discharge": 0.2},
  "signs": [
   "ringworm",
   "ring worm",
   "tinea corporis",
   "tinea cruris",
   "tinea pedis",
   "tinea capitis",
   "tinea unguium",
   "tinea incognito",
   "onychomycosis",
   "athletes foot",
   "athlete s foot",
   "jock itch",
   "dhobi itch",
   "fungal infection",
   "fungal rash",
   "clear centre",
   "clear center",
   "central clearing",
   "clearing in the middle",
   "koh positive",
   "scraping positive",
   "candidiasis",
   "intertrigo"
  ],
  "look": [
   {"sys": "skin", "text": "Ring with a scaly edge; groin, between the toes"},
   {"sys": "head", "text": "Thick yellow nails, bald scaly patch"}
  ],
  "first": [
   {
    "test": "skin-scraping",
    "when": "not sure, or no better",
    "needs": ["not better", "no better", "not clearing", "recurrent", "mixed cream", "steroid cream", "nails"]
   }
  ],
  "avoid": "Steroid cream, alone or mixed, on a ring or a groin rash",
  "finds": [
   ["ring", 3],
   ["groin-toes", 2],
   ["nails-thick", 3],
   ["bald-scaly", 3]
  ]
 }
});
