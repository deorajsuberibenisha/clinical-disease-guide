OPD_DATA.add("ddx", {
 "ovarian-cyst-torsion": {
  "name": "Ovarian cyst or torsion",
  "page": "ovarian-adult",
  "ask": [
   "Sudden one-sided lower pain with vomiting? Think of torsion.",
   "Pain in waves for days before it?",
   "A known cyst, or fertility treatment?",
   "Mid-cycle and brief? It may be ovulation pain.",
   "Bloated, full early, and over 50? Think of ovarian cancer."
  ],
  "exam": ["general", "abdomen", "bimanual"],
  "tests": [
   {"test": "pregnancy-test", "supports": "Exclude an ectopic first", "against": ""},
   {
    "test": "ultrasound-abdomen",
    "supports": "A cyst or a large ovary; free blood",
    "against": "Blood flow on Doppler does not exclude torsion"
   },
   {"test": "cbc", "supports": "Falling Hb if a cyst is bleeding", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "What they need for the day while nil by mouth", "calc": null},
    "note": "Possible torsion: surgeon or gynaecologist now, without waiting for a scan, to save the ovary (this guide's ovarian chapter).",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "For severe pain.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor kidney function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, when needed", "calc": null},
    "note": "A simple cyst under 5 cm, or ovulation pain, once the pregnancy test is negative. A 5 to 7 cm cyst: scan yearly; larger, refer. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
      "text": "Ibuprofen: avoid in moderate kidney disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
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
    "note": "For mild pain.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch94"],
  "short": "Ovarian cyst or torsion",
  "weights": {"abdominal-pain": 1, "heavy-irregular-periods": 0.1},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "One-sided lower tenderness or a mass"}
  ],
  "first": [
   {"test": "ultrasound-abdomen", "when": null}
  ],
  "avoid": null,
  "who": "f",
  "finds": [
   ["one-side-low", 3],
   ["low-mass", 3],
   ["side-mass", 3],
   ["side-tender", 1],
   ["guarding", 1]
  ]
 }
});
