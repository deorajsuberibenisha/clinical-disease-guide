OPD_DATA.add("ddx", {
 "neck-root": {
  "name": "Cervical radiculopathy or referred neck pain",
  "page": "neckpain-adult",
  "ask": [
   "Pain from the neck into the arm, tingling or numb in some fingers?",
   "Turning or bending the neck brings it on; a hand on the head eases it?",
   "The shoulder itself moves freely?",
   "Clumsy hands, stiff legs, trouble with urine? The cord: refer today.",
   "Ptosis, wasted hand, a smoker? A tumour at the top of the lung."
  ],
  "exam": ["general", "neck", "joint", "limb", "leg-nerves", "chest"],
  "tests": [
   {
    "test": "xray-spine",
    "supports": "Injury, or a warning sign only",
    "against": "Wear on the film is common without pain"
   },
   {"test": "cxr", "supports": "A smoker, or a wasted hand", "against": ""},
   {"test": "mri-spine", "supports": "Weak arm or clumsy hands", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "400 mg every 8 hours with food, for 1 to 2 weeks", "calc": null},
    "note": "Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": "#/drug/ibuprofen",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Ibuprofen: not in the third trimester (this guide's card; NEMF category C). Paracetamol is the safer choice in pregnancy."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Ibuprofen: avoid in moderate renal disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["guide", "neml2025"]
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
    "note": "When an NSAID does not suit.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "20 mg once daily, while on the NSAID", "calc": null},
    "note": "Over 65, or on aspirin or a steroid.",
    "link": "#/drug/omeprazole",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Omeprazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "AMITRIPTYLINE",
    "formulation": "Amitriptyline 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "12.5 mg (half a tablet) at bedtime; 25 mg after a week if needed", "calc": null},
    "note": "For burning or shooting pain that keeps them awake. Not after a recent MI or with a heart rhythm problem, a distended bladder that does not empty, or glaucoma. Less in older people: falls.",
    "link": "#/drug/amitriptyline",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Amitriptyline: NEMF pregnancy category C; only when clearly needed."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Most settle in 6 to 12 weeks. Keep the neck moving; no collar beyond a few days; no load on the head or neck strap.",
  "sources": ["guide", "murtagh-ch51", "murtagh-ch52"],
  "short": "Cervical radiculopathy",
  "weights": {"joint-pain": 0.5, "fever": -1, "chest-pain": 0.3, "limb-weakness": 1.8},
  "signs": ["radiculopathy", "spurling"],
  "look": [
   {"sys": "msk", "text": "Neck movement brings it on"},
   {"sys": "cns", "text": "Arm power, reflexes and feeling; legs"}
  ],
  "first": [],
  "avoid": null,
  "against": [
   "fever",
   "febrile",
   "fvr",
   "temp",
   "high temp",
   "pyrexia",
   "puo",
   "fuo",
   "rigors",
   "chills",
   "weight loss",
   "lost weight",
   "losing weight",
   "night sweats",
   "night sweat",
   "evening fever",
   "gibbus",
   "hot joint",
   "hot and swollen",
   "hot swollen",
   "hot and red",
   "red hot",
   "red and hot",
   "red and swollen",
   "swollen and red",
   "swollen and hot",
   "hot to touch"
  ],
  "finds": [
   ["neck-move", 3],
   ["arm-root", 3],
   ["numb-root", 2],
   ["reflex-lost", 1],
   ["reflex-brisk", 1]
  ]
 }
});
