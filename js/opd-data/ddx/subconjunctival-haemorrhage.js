OPD_DATA.add("ddx", {
 "subconjunctival-haemorrhage": {
  "name": "Subconjunctival haemorrhage",
  "page": "eyelid-disorders",
  "ask": [
   "Bright red patch, no pain, vision normal?",
   "Coughing, vomiting, lifting, rubbing?",
   "An injury? Look for an open globe or a fracture.",
   "Warfarin, aspirin? Bruises or bleeding elsewhere?"
  ],
  "exam": ["eyes", "arms-bp", "skin"],
  "tests": [
   {"test": "inr", "supports": "On warfarin", "against": ""},
   {"test": "cbc", "supports": "Both eyes, comes back, or bruises", "against": "Not for one patch"}
  ],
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
    "note": "Only if it aches.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No aspirin, ibuprofen or diclofenac", "calc": null},
    "note": "They make it bleed more. Paracetamol instead.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Nothing to treat: it clears in 2 to 3 weeks. Cold compresses, no rubbing or straining. Measure the BP.",
  "sources": ["stg2024", "guide", "murtagh-ch40"],
  "short": "Subconjunctival haemorrhage",
  "weights": {"eye": 0.9},
  "signs": ["subconjunctival haemorrhage", "subconjunctival hemorrhage", "subconjunctival bleed"],
  "look": [
   {"sys": "eyes", "text": "Flat, bright red, sharp edge; the back edge can be seen"},
   {"sys": "cvs", "text": "BP"}
  ],
  "first": [
   {
    "test": "inr",
    "when": "on warfarin",
    "needs": ["warfarin", "on warfarin", "anticoagulant"]
   }
  ],
  "avoid": null,
  "finds": [
   ["blood-patch", 3],
   ["bruises", 1]
  ]
 }
});
