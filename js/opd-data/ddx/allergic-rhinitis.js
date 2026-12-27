OPD_DATA.add("ddx", {
 "allergic-rhinitis": {
  "name": "Allergic rhinitis",
  "page": "allergic-rhinitis",
  "ask": [
   "Bouts of sneezing, an itchy nose, watery rhinorrhoea, itchy red eyes?",
   "When: each spring, all year, on sweeping, near animals, in a damp room?",
   "Asthma or eczema, in the patient or the family? Wheeze at night?",
   "How much does it disturb sleep, school or work?",
   "Decongestant drops every day?"
  ],
  "exam": ["general", "nose-sinuses", "eyes", "chest"],
  "tests": [],
  "treatment": [
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "10 mg once a day", "calc": null},
    "note": "For sneezing, itching and rhinorrhoea. Every PHC has it.",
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
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "FLUTICASONE FUROATE (nasal)",
    "formulation": "Fluticasone nasal spray 27.5 mcg/actuation (120 actuation)",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2 sprays in each nostril once a day; 1 spray once it is controlled", "calc": null},
    "note": "For nasal obstruction, or symptoms on most days. Every day, not only when it runs. Stocked at NRH and RRH, and at a DH with an ENT specialist.",
    "link": "#/drug/fluticasone_nasal",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Rinse each nostril with saline once or twice a day", "calc": null},
    "note": "Or half a teaspoon of salt and a pinch of baking soda in 250 mL of boiled, cooled water.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "OXYMETAZOLINE",
    "formulation": "Oxymetazoline 0.05% nasal drop (5mL)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 to 2 drops in each nostril twice a day, for 3 days at most", "calc": null},
    "note": "Only at the start, to let the spray reach the mucosa. Longer use causes rebound congestion. Care with hypertension, heart disease, diabetes, hyperthyroidism and angle-closure glaucoma (NEMF). Stocked from DH.",
    "link": "#/drug/oxymetazoline",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Oxymetazoline: NEMF pregnancy category C. Saline first."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "neml2025", "murtagh-ch48"],
  "short": "Allergic rhinitis",
  "weights": {"nose": 2.6, "eye": 0.3},
  "signs": ["allergic rhinitis", "hay fever", "hayfever", "nasal allergy", "allergic nose"],
  "look": [
   {"sys": "ent", "text": "Pale, swollen turbinates; crease across the nose"},
   {"sys": "resp", "text": "Wheeze: asthma goes with it"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["turbinates", 3],
   ["clear-nose", 2],
   ["wheeze", 1]
  ]
 }
});
