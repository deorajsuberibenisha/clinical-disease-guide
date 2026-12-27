OPD_DATA.add("ddx", {
 "nasal-polyps": {
  "name": "Nasal polyps or chronic rhinosinusitis",
  "page": "nasal-polyps",
  "ask": [
   "Nasal obstruction on both sides for over 12 weeks, with loss of smell?",
   "Thick discharge or postnasal drip, facial pressure?",
   "Asthma, or wheeze after aspirin or an NSAID?",
   "One side only, or blood? Think of a tumour, not a polyp."
  ],
  "exam": ["general", "nose-sinuses", "chest"],
  "tests": [
   {"test": "nasal-endoscopy", "supports": "Every polyp, and before any operation", "against": ""},
   {"test": "ct-sinuses", "supports": "Asked by ENT, not in the OPD", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "FLUTICASONE FUROATE (nasal)",
    "formulation": "Fluticasone nasal spray 27.5 mcg/actuation (120 actuation)",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2 sprays in each nostril once a day; 1 spray once it is controlled", "calc": null},
    "note": "Long term. It works over weeks, not days. Every day, not only when it runs. Stocked at NRH and RRH, and at a DH with an ENT specialist.",
    "link": "#/drug/fluticasone_nasal",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Rinse each nostril with saline once or twice a day", "calc": null},
    "note": "Or half a teaspoon of salt and a pinch of baking soda in 250 mL of boiled, cooled water.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Refer to ENT: a polyp on one side soon, on both sides if the spray fails. No aspirin or NSAID when they bring on wheeze.",
  "sources": ["guide", "murtagh-ch48"],
  "short": "Nasal polyps or chronic rhinosinusitis",
  "weights": {"nose": 0.9},
  "signs": [
   "nasal polyp",
   "nasal polyps",
   "polyp in nose",
   "polyp in the nose",
   "polyp nose",
   "polyps in nose",
   "nose polyp",
   "nose polyps",
   "polyposis",
   "nasal polyposis",
   "antrochoanal polyp"
  ],
  "look": [
   {"sys": "ent", "text": "Pale, smooth, painless to touch; both sides"}
  ],
  "first": [
   {"test": "nasal-endoscopy", "when": "polyp on one side"}
  ],
  "avoid": null,
  "finds": [
   ["nose-polyp", 3],
   ["postnasal", 1]
  ]
 }
});
