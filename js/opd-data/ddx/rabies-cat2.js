OPD_DATA.add("ddx", {
 "rabies-cat2": {
  "name": "Rabies exposure, WHO category II (nibble, scratch or graze without blood)",
  "page": "rabies-adult",
  "ask": [
   "Look in a good light: is the skin truly whole at every mark? If not, category III.",
   "Did it bleed at all, even once?",
   "A wild animal or a bat? Then category III.",
   "Immunosuppression? Then RIG as well.",
   "Ate raw meat, or handled the carcass, of an animal with rabies?"
  ],
  "exam": ["general", "bite-wound", "nodes"],
  "tests": [],
  "treatment": [
   {
    "formulary": "PURIFIED VERO-CELL RABIES VACCINE (PVRV)",
    "formulation": "Purified vero cell rabies vaccine injection (0.5mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "0.1 mL intradermally at 2 places (both upper arms) on days 0, 3 and 7", "calc": null},
    "note": "Each dose must raise a pale blister in the skin; if not, give that one again beside it. Never in the buttock. Watch for 15 to 20 minutes. Late for a dose: go on from there, do not start again.",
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
    "formulary": "PURIFIED VERO-CELL RABIES VACCINE (PVRV)",
    "formulation": "Purified vero cell rabies vaccine injection (0.5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "0.5 mL IM into the upper arm on days 0, 3 and 7, and once more between day 14 and day 28",
     "calc": null
    },
    "note": "Only when it cannot go into the skin. The NEML stocks it for the skin.",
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
    "formulary": "EQUINE RABIES IMMUNOGLOBULIN (ERIG)",
    "formulation": "Anti-rabies immunoglobulin, Equine (eRIG) 300 IU/mL injection (5mL) vial",
    "classes": ["horse-rig"],
    "role": "alternative",
    "dose": {
     "text": "40 IU/kg at most, once, into and round every wound",
     "calc": {"mgPerKg": 40, "unit": "IU", "perMl": 300, "roundTo": 10, "per": "dose"}
    },
    "note": "Only with immunosuppression (HIV not under control, steroids, cancer treatment). With the first vaccine dose, or up to day 7 after it, not later. Read the label: 300 IU in each mL, 5 mL in a vial. As much as the wounds take, gently in a finger, ear or nose; many wounds: thin it with saline. Do not put the rest into a muscle, unless saliva reached an eye or the mouth, or small wounds may be hidden. Not on an empty stomach, not with the vaccine's syringe or near its place; watch for 30 minutes, adrenaline ready. An infected wound gets it too. The older NEMF stops at 3,000 IU (75 kg). Stocked from the district hospital up. From a PHC: first vaccine dose now, then send the patient the same day.",
    "link": "#/drug/erig",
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
   }
  ],
  "noFirstLineVerdict": "Wash for 15 minutes and send the patient today to where the vaccine is kept.",
  "sources": ["rabies-bt2024", "neml2025", "penjor2020"],
  "short": "Category II rabies exposure",
  "weights": {"animal-bite": 2.2},
  "signs": [],
  "look": [
   {"sys": "skin", "text": "No blood and no break at any mark"}
  ],
  "first": [],
  "avoid": null,
  "against": [
   "puncture",
   "punctures",
   "puncture wound",
   "puncture wounds",
   "laceration",
   "lacerations",
   "deep bite",
   "deep wound"
  ],
  "finds": [
   ["scratch-only", 3]
  ]
 }
});
