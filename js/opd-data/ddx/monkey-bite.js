OPD_DATA.add("ddx", {
 "monkey-bite": {
  "name": "Monkey bite (B virus exposure)",
  "page": "animal-bite-wounds",
  "ask": [
   "Deep, or on the head, neck or trunk?",
   "Washed within 5 minutes, for 15 minutes?",
   "Was the monkey ill, or did it have oral ulcers?",
   "Fever, blisters or tingling at the bite within a month? Refer the same day."
  ],
  "exam": ["general", "bite-wound", "nodes"],
  "tests": [],
  "treatment": [
   {
    "formulary": "ACYCLOVIR",
    "formulation": "Acyclovir 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "800 mg (2 tablets) 5 times a day for 14 days", "calc": null},
    "note": "Against B virus: very rare, but it kills most of those who fall ill. Give it for a deep bite, for the head, neck or trunk, or when it was not washed well at once; for a small clean scratch, talk it over. Start today. Stocked from the district hospital up.",
    "link": "#/drug/aciclovir",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 25,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 25, 800 mg every 8 hours; under 10, 800 mg every 12 hours."
     }
    ],
    "sources": ["cdc-bvirus", "neml2025"]
   },
   {
    "formulary": "PURIFIED VERO-CELL RABIES VACCINE (PVRV)",
    "formulation": "Purified vero cell rabies vaccine injection (0.5mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "0.1 mL intradermally at 2 places (both upper arms) on days 0, 3 and 7", "calc": null},
    "note": "Rabies first: as for any other animal, with RIG when the skin is broken. Each dose must raise a pale blister in the skin; if not, give that one again beside it. Never in the buttock. Watch for 15 to 20 minutes.",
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
  "noFirstLineVerdict": "Wash for 15 minutes and start the rabies steps. Ring the district hospital about B virus the same day.",
  "sources": ["cdc-bvirus", "rabies-bt2024", "guide", "neml2025"],
  "short": "Monkey bite (B virus exposure)",
  "weights": {"animal-bite": 0.1},
  "signs": [],
  "look": [
   {"sys": "skin", "text": "Depth; blisters at the bite"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["deep", 1],
   ["vesicle-bite", 3],
   ["blood-bite", 1]
  ]
 }
});
