OPD_DATA.add("ddx", {
 "kerosene-poisoning": {
  "name": "Hydrocarbon ingestion (kerosene, petrol)",
  "page": "hydrocarbon-poisoning",
  "ask": [
   "Drank it, siphoned it, or sniffed it?",
   "Coughed or choked at that moment? It is in the lungs.",
   "Mixed with a pesticide?",
   "Alone and kindly: was it meant? Any thoughts of ending life?"
  ],
  "exam": ["general", "chest", "resp-look", "skin", "cns"],
  "tests": [
   {
    "test": "cxr",
    "supports": "At once when breathless; else after 6 hours if any cough",
    "against": "Early films can be normal"
   }
  ],
  "treatment": [
   {
    "formulary": "OXYGEN",
    "formulation": "Oxygen inhalation (Medical gas) cylinder",
    "classes": [],
    "role": "severe",
    "dose": {"text": "SpO₂ under 94%: by mask", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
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
  "noFirstLineVerdict": "No vomiting, no charcoal, no washout. Clothes off, wash the skin. Well and SpO₂ normal after 6 hours: home. Cough, fever or breathless: admit. No antibiotic or steroid for the first fever.",
  "sources": ["guide", "msd-poisons"],
  "short": "Kerosene (hydrocarbon) ingestion",
  "weights": {"poison": 1.8},
  "signs": [],
  "look": [
   {"sys": "resp", "text": "Breathing rate, SpO₂, crackles"},
   {"sys": "general", "text": "Smell, drowsy"}
  ],
  "first": [
   {
    "test": "cxr",
    "when": "cough or breathless",
    "needs": ["cough", "coughing", "breathless", "difficulty breathing", "choked", "fast breathing"]
   }
  ],
  "avoid": "Making them vomit; a washout",
  "act": {
   "text": "Kerosene or petrol swallowed: never make them vomit, no washout. SpO₂ and breathing rate for 6 hours. Cough, tachypnoea or drowsy: oxygen, chest X-ray, admit or refer",
   "words": [
    "kerosene",
    "petrol",
    "diesel",
    "thinner",
    "paint thinner",
    "turpentine",
    "lamp oil",
    "lighter fluid",
    "paraffin",
    "glue sniffing",
    "sniffing glue",
    "solvent"
   ],
   "only": {
    "complaints": ["poison"]
   }
  },
  "finds": [
   ["fast-breathing", 2],
   ["crackles-one", 2],
   ["crackles-bases", 2],
   ["wheeze", 1],
   ["drowsy", 1]
  ]
 }
});
