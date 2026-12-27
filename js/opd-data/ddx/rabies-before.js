OPD_DATA.add("ddx", {
 "rabies-before": {
  "name": "Rabies exposure in a previously vaccinated person",
  "page": "rabies-adult",
  "ask": [
   "Is there a card or a record? At least 2 doses count.",
   "When was the last full course? Under 3 months: only wash the wound.",
   "No proof: treat as never vaccinated, with RIG if category III.",
   "Immunosuppression? Then the full course and RIG."
  ],
  "exam": ["general", "bite-wound", "nodes"],
  "tests": [],
  "treatment": [
   {
    "formulary": "PURIFIED VERO-CELL RABIES VACCINE (PVRV)",
    "formulation": "Purified vero cell rabies vaccine injection (0.5mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "0.1 mL intradermally at 1 place on days 0 and 3", "calc": null},
    "note": "No RIG. Each dose must raise a pale blister in the skin; if not, give that one again beside it. Never in the buttock. Watch for 15 to 20 minutes.",
    "link": "#/drug/rabies_vaccine",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Pregnant: give it, in the same dose. Pregnancy and breastfeeding never stop rabies vaccine or RIG."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["rabies-bt2024", "neml2025"]
   },
   {
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "If the last one was over 5 years ago, or it is not known. Under 3 doses ever: finish the course.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "ANTI-TETANUS IMMUNOGLOBULIN (HUMAN)",
    "formulation": "Anti-tetanus immunoglobulin (Human) 500 IU injection vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "250 IU IM once, in another limb than the Td", "calc": null},
    "note": "Under 3 tetanus doses ever, or not known; with HIV or very immunosuppression, always. 500 IU (the whole vial) when the wound is over 24 hours old or full of dirt. Stocked from the district hospital up.",
    "link": "#/drug/tetanus_ig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Wash for 15 minutes and send the patient today to where the vaccine is kept.",
  "sources": ["rabies-bt2024", "neml2025"],
  "short": "Rabies exposure, previously vaccinated",
  "weights": {"animal-bite": 0.4},
  "signs": [],
  "look": [
   {"sys": "general", "text": "The card: how many doses, and when"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["blood-bite", 1]
  ]
 }
});
