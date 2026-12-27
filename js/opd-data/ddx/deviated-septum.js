OPD_DATA.add("ddx", {
 "deviated-septum": {
  "name": "Deviated nasal septum or turbinate hypertrophy",
  "page": "nasal-septum-disorders",
  "ask": ["The same side blocked for years?", "An old injury to the nose?", "Snoring, or poor sleep?"],
  "exam": ["nose-sinuses"],
  "tests": [],
  "treatment": [
   {
    "formulary": "FLUTICASONE FUROATE (nasal)",
    "formulation": "Fluticasone nasal spray 27.5 mcg/actuation (120 actuation)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "2 sprays in each nostril once a day; 1 spray once it is controlled", "calc": null},
    "note": "A trial for the rhinitis that comes with it. Every day, not only when it runs. Stocked at NRH and RRH, and at a DH with an ENT specialist.",
    "link": "#/drug/fluticasone_nasal",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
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
   }
  ],
  "noFirstLineVerdict": "No symptoms: nothing to do. Still blocked after the spray: refer to ENT, not urgently.",
  "sources": ["guide", "murtagh-ch48"],
  "short": "Deviated nasal septum",
  "weights": {"nose": 0.6},
  "signs": [
   "deviated septum",
   "deviated nasal septum",
   "dns",
   "septal deviation",
   "septum deviated",
   "nasal septum deviated",
   "crooked septum",
   "septal spur",
   "turbinate hypertrophy",
   "enlarged turbinates",
   "hypertrophied turbinates",
   "septal perforation",
   "perforated septum",
   "hole in nasal septum"
  ],
  "look": [
   {"sys": "ent", "text": "Airflow on each side; septum bent"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["septum-bent", 3],
   ["one-blocked", 2]
  ]
 }
});
