OPD_DATA.add("ddx", {
 "corrosive-ingestion": {
  "name": "Corrosive ingestion (acid or alkali)",
  "page": "caustic-ingestion",
  "ask": [
   "What, how much? Battery acid, toilet or drain cleaner, bleach?",
   "Drooling, cannot swallow, hoarse, noisy breathing?",
   "Chest, back or abdominal pain? A hole.",
   "Alone and kindly: was it meant? Any thoughts of ending life?"
  ],
  "exam": ["mouth-ears", "general", "resp-look", "neck", "abdomen", "skin"],
  "tests": [
   {"test": "cxr", "supports": "Air under the diaphragm or in the chest", "against": "Does not exclude a hole"},
   {"test": "cbc", "supports": "", "against": ""},
   {"test": "blood-group", "supports": "", "against": ""},
   {"test": "endoscopy", "supports": "Also without burns in the mouth", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "For the pain. Watch the breathing.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["guide"]
   },
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "By mask, 10 to 15 L a minute; bag and mask when the breathing is slow or shallow", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Hypotension: 500 mL at a time", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "CHARCOAL",
    "formulation": "Charcoal activated powder (450g) packet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No charcoal", "calc": null},
    "note": "It does not bind it, and it can be breathed in.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Nil by mouth. No vomiting, no charcoal, no washout, no acid against alkali. Rinse the mouth; eyes and skin under water 20 minutes. Hoarse or stridor: airway first. Refer for endoscopy (JDWNRH, regional hospitals).",
  "sources": ["stg2024", "guide"],
  "short": "Corrosive ingestion",
  "weights": {"poison": 1.7},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Burns, drooling, hoarse"},
   {"sys": "abdomen", "text": "Guarding"}
  ],
  "first": [
   {"test": "cxr", "when": null}
  ],
  "avoid": "Making them vomit; water or milk when they drool",
  "act": {
   "text": "Acid, alkali or a cleaner swallowed: nil by mouth, never make them vomit. Drooling, hoarse or noisy breathing: airway now. Refer for endoscopy, also when the mouth looks normal",
   "words": [
    "acid",
    "battery acid",
    "battery water",
    "toilet cleaner",
    "harpic",
    "drain cleaner",
    "floor cleaner",
    "caustic soda",
    "caustic",
    "corrosive",
    "alkali",
    "bleach",
    "phenol",
    "phenyl",
    "phenyle",
    "lysol",
    "detergent",
    "dettol",
    "formalin"
   ],
   "only": {
    "complaints": ["poison"]
   }
  },
  "finds": [
   ["mouth-ulcers", 3],
   ["drools", 3],
   ["no-voice", 2],
   ["stridor", 2],
   ["guarding", 2],
   ["crackling", 2]
  ]
 }
});
