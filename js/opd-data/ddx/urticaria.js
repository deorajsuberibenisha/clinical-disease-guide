OPD_DATA.add("ddx", {
 "urticaria": {
  "name": "Urticaria",
  "page": "urticaria",
  "ask": [
   "Does each wheal go within a day, with no mark?",
   "Lips, tongue or throat swollen, short of breath, faint? Anaphylaxis.",
   "New food, medicine (NSAID, antibiotic, enalapril), sting, or an infection in the last days?",
   "Cold, sun, pressure, sweat, scratching?",
   "More than 6 weeks? Most days?"
  ],
  "exam": ["general", "rash", "mouth-genitals", "chest"],
  "tests": [
   {"test": "cbc", "supports": "Only after 6 weeks", "against": ""},
   {"test": "crp", "supports": "Only after 6 weeks", "against": ""},
   {"test": "stool-re", "supports": "After weeks, with a high eosinophil count", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "10 mg once a day; if that is not enough, 10 mg twice a day", "calc": null},
    "note": "Every day until a week after the last wheal, not only when it itches. Stop a medicine begun lately.",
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
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {"text": "30 mg (one and a half 20 mg tablets) once each morning for 5 to 7 days, then stop", "calc": null},
    "note": "Only for a severe attack without trouble in breathing. STG 2024 gives the same 30 mg as 10 mg three times a day. Not with an infection, varicella, possible TB or psoriasis. Check the sugar.",
    "link": "#/drug/prednisolone",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Prednisolone: NEMF pregnancy category C; give the lowest dose that works."},
     "breastfeeding": {"action": "warn", "text": "Prednisolone passes into milk: the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "0.5 mg (0.5 mL) into the outer thigh now, again after 5 minutes if no better", "calc": null},
    "note": "Any trouble with breathing, throat, voice or BP is anaphylaxis: this first, before any tablet.",
    "link": "#/drug/adrenaline_im",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Adrenaline in pregnancy: give it; the danger to the baby is the attack itself (NEMF category C)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No NSAID while the urticaria lasts", "calc": null},
    "note": "NSAIDs start and worsen urticaria. Paracetamol instead.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Most attacks end within days and no cause is found. Stop a new medicine. Go back at once for a swollen tongue or dyspnoea. Wheals that hurt, or stay over a day and leave a bruise: vasculitis, refer.",
  "sources": ["stg2024", "neml2025", "guide", "murtagh-ch113"],
  "short": "Urticaria",
  "weights": {"rash-itch": 2.1, "mouth": 0.1},
  "signs": [
   "hives",
   "urticaria",
   "urticria",
   "urticarial",
   "wheals",
   "wheal",
   "welts",
   "nettle rash",
   "dermographism",
   "angioedema",
   "swollen lips",
   "lips swollen",
   "lip swelling",
   "swelling of lips",
   "swelling of the lips"
  ],
  "look": [
   {"sys": "skin", "text": "Raised, pale middle; draw round one and look again tomorrow"},
   {"sys": "ent", "text": "Lips, tongue, voice"}
  ],
  "first": [],
  "avoid": "NSAIDs while the urticaria lasts",
  "against": ["painful rash", "rash painful", "burning rash", "scaly", "scaling", "scales", "pus"],
  "avoidOnly": {
   "complaints": ["rash-itch"],
   "notSites": ["bumps", "scaly", "pus", "pale"]
  },
  "finds": [
   ["wheals", 3],
   ["hives", 3],
   ["swollen-lips", 2],
   ["lips-swollen", 2]
  ]
 }
});
