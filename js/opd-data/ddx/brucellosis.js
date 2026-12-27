OPD_DATA.add("ddx", {
 "brucellosis": {
  "name": "Brucellosis",
  "page": "brucellosis",
  "ask": [
   "Fever that comes and goes, drenching sweats, tired, joints or back sore for weeks?",
   "Yaks, cattle or goats, a birth or abortion in the herd, slaughter, raw milk or fresh cheese?",
   "Swollen testis, splenomegaly, low mood?",
   "Weak legs, headache or a new murmur? Spine, brain or heart: refer now."
  ],
  "exam": ["general", "joint", "back", "abdomen", "testes", "heart", "nodes"],
  "tests": [
   {
    "test": "brucella-serology",
    "supports": "SAT 1:160 or more",
    "against": "Repeat after 2 weeks if it still seizures"
   },
   {"test": "blood-culture", "supports": "2 to 3 sets; warn the laboratory", "against": ""},
   {"test": "cbc", "supports": "Normal or low white cells", "against": ""},
   {"test": "lft", "supports": "Slightly high", "against": ""},
   {"test": "cxr", "supports": "", "against": "TB looks the same: exclude it first"}
  ],
  "treatment": [
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "first-line",
    "dose": {"text": "100 mg twice daily with food for 6 weeks", "calc": null},
    "note": "Always with a second medicine: alone it comes back. After the blood is sent and TB is unlikely; ring the specialist.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["zoonoses2025", "guide"]
   },
   {
    "formulary": "GENTAMICIN",
    "formulation": "Gentamicin 40mg/mL injection (2mL) vial",
    "classes": ["aminoglycoside"],
    "role": "severe",
    "dose": {
     "text": "5 mg/kg IV once daily",
     "calc": {"mgPerKg": 5, "per": "day", "roundTo": 20}
    },
    "note": "With doxycycline, for the first 7 to 10 days, IV or IM. Check the kidneys twice a week.",
    "link": "#/drug/gentamicin",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Gentamicin: NEMF pregnancy category D."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 25 to 60, once every 24 hours; 10 to 25, every 48 hours; avoid once-daily dosing if CrCl is under 20."
     }
    ],
    "sources": ["zoonoses2025", "guide"]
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
    "note": "For pain and fever.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Send serum to RCDC. Boil milk; gloves for births and slaughter; tell the livestock officer. In pregnancy, or with the spine, brain or heart: the specialist decides.",
  "sources": ["zoonoses2025", "guide", "murtagh-ch25"],
  "short": "Brucellosis",
  "weights": {"joint-pain": 0.6, "fever": 1.2},
  "signs": ["brucella", "brucellosis"],
  "look": [
   {"sys": "abdomen", "text": "Spleen, tender testis"},
   {"sys": "msk", "text": "Sacroiliac joints, spine"},
   {"sys": "nodes", "text": "Nodes"}
  ],
  "first": [
   {"test": "brucella-serology", "when": null},
   {"test": "blood-culture", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["spleen", 2],
   ["si-tender", 2],
   ["behind-testis", 2],
   ["all-nodes", 1]
  ]
 }
});
