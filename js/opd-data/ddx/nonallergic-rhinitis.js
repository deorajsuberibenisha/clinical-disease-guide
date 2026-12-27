OPD_DATA.add("ddx", {
 "nonallergic-rhinitis": {
  "name": "Non-allergic rhinitis or rhinitis medicamentosa",
  "page": "nonallergic-rhinitis",
  "ask": [
   "Set off by cold air, smoke, strong smells, spicy food or a change of temperature, without itching?",
   "Decongestant drops for more than 3 days?",
   "Bukhari or kitchen smoke; dust in a quarry, mine or sawmill?",
   "Pregnant? On the pill, prazosin, or an NSAID?",
   "Old, with a clear, watery nose? One-sided after an injury is a CSF leak."
  ],
  "exam": ["general", "nose-sinuses"],
  "tests": [],
  "treatment": [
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
   },
   {
    "formulary": "FLUTICASONE FUROATE (nasal)",
    "formulation": "Fluticasone nasal spray 27.5 mcg/actuation (120 actuation)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "2 sprays in each nostril once a day; 1 spray once it is controlled", "calc": null},
    "note": "Also while the drops are being stopped. Every day, not only when it runs. Stocked at NRH and RRH, and at a DH with an ENT specialist.",
    "link": "#/drug/fluticasone_nasal",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "OXYMETAZOLINE",
    "formulation": "Oxymetazoline 0.05% nasal drop (5mL)",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "Stop the drops today", "calc": null},
    "note": "They keep the nose blocked. It is worse for about a week, then clears: saline and the steroid spray meanwhile.",
    "link": "#/drug/oxymetazoline",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Oxymetazoline: NEMF pregnancy category C. Saline first."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "murtagh-ch48"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch48"],
  "short": "Non-allergic rhinitis",
  "weights": {"nose": 1.5},
  "signs": [
   "rhinitis medicamentosa",
   "vasomotor rhinitis",
   "non allergic rhinitis",
   "rebound congestion",
   "using nasal drops",
   "uses nasal drops",
   "using nose drops",
   "nasal drops for weeks",
   "nasal drops for months",
   "cannot sleep without drops"
  ],
  "look": [
   {"sys": "ent", "text": "Red, swollen mucosa; clear fluid from one side?"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["red-lining", 3],
   ["clear-nose", 2]
  ]
 }
});
