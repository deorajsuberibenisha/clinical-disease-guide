OPD_DATA.add("ddx", {
 "postnasal-drip": {
  "name": "Upper airway cough syndrome (postnasal drip from rhinitis or sinusitis)",
  "page": "allergic-rhinitis",
  "ask": [
   "Runny or blocked nose, sneezing or itchy eyes?",
   "Feels mucus dripping down the throat; keeps clearing the throat?",
   "Cough worse lying down at night or on waking?",
   "Facial pain, or thick coloured discharge for over 10 days? That suggests sinusitis."
  ],
  "exam": ["nose-sinuses", "mouth-ears"],
  "tests": [],
  "treatment": [
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "10 mg once daily", "calc": null},
    "note": "For allergic rhinitis, with saline nasal rinses and less dust, smoke and damp (this guide's rhinitis chapter). Murtagh notes over-the-counter antihistamines do little for the cough itself.",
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
      "text": "Halve the dose if eGFR is under 30 (this guide's rhinitis chapter)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "FLUTICASONE FUROATE (nasal)",
    "formulation": "Fluticasone nasal spray 27.5 mcg/actuation (120 actuation)",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2 sprays in each nostril once daily for the first week, then 1 to 2 sprays", "calc": null},
    "note": "For persistent or moderate to severe rhinitis. It takes days to work, so use it every day.",
    "link": "#/drug/fluticasone_nasal",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "Bacterial sinusitis: 500 mg (2 capsules) three times daily for 5 days", "calc": null},
    "note": "Only if over 10 days without improvement, worse after improving, or severe (fever of 39 °C or more with purulent discharge and facial pain for 3 to 4 days), as this guide's URTI chapter advises.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch32"],
  "short": "Postnasal drip (rhinosinusitis)",
  "weights": {"cough": 2, "sore-throat": 1},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Mucus at the back of the throat, swollen turbinates"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["postnasal", 3],
   ["turbinates", 2]
  ]
 }
});
