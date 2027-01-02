OPD_DATA.add("ddx", {
 "nerve-injury": {
  "name": "Nerve injury",
  "page": "peripheral-nerve-injury",
  "ask": [
   "Cut, fracture, dislocation, or an injection just before?",
   "Which part is numb, which movement is gone?",
   "Worse since the plaster? Open it now.",
   "Pulse beyond it?"
  ],
  "exam": ["motor", "sensory", "limb"],
  "tests": [
   {"test": "xray-limb", "supports": "", "against": ""},
   {"test": "nerve-conduction", "supports": "After 3 weeks", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "With a wound.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "A cut with a numb or weak part beyond it: wash, dress, splint, and to the surgeon within 24 hours. Fracture or dislocation: put it straight, test again, refer. After an injection: splint, physiotherapy, refer when weak. Write down what was lost before you treat.",
  "sources": ["guide", "murtagh-ch22"],
  "short": "Nerve injury",
  "weights": {"limb-weakness": 0.7},
  "signs": ["nerve injury", "nerve cut"],
  "look": [
   {"sys": "cns", "text": "Touch and movement beyond the injury, written down"},
   {"sys": "cvs", "text": "Pulse beyond it"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Numb or weak beyond a cut, a fracture or an injection: write down what is lost, feel the pulse. Wound: wash, dress, splint, and to the surgeon within 24 hours; bent limb: put it straight and test again",
   "words": [],
   "all": [
    [
     "cut",
     "laceration",
     "knife",
     "patang",
     "glass",
     "stab",
     "stabbed",
     "wound",
     "sickle",
     "chainsaw",
     "saw",
     "cut injury",
     "after injection",
     "after an injection",
     "after im injection",
     "injection in buttock",
     "injection in the buttock",
     "injection in arm",
     "injection given",
     "after intramuscular injection",
     "after an im injection",
     "im injection",
     "fracture",
     "dislocation",
     "dislocated",
     "broken"
    ]
   ],
   "sites": ["hand", "limb", "drop", "leg", "legs"],
   "only": {
    "complaints": ["limb-weakness"]
   }
  },
  "finds": [
   ["numb-beyond", 3],
   ["weak-beyond", 3],
   ["wrist-drop", 2],
   ["foot-drop", 2],
   ["deep", 1]
  ]
 }
});
