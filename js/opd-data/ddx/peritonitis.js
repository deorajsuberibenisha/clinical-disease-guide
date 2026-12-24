OPD_DATA.add("ddx", {
 "peritonitis": {
  "name": "Perforation or peritonitis",
  "page": "acute-abdomen-adult",
  "ask": [
   "Sudden severe pain, then all over? (A perforated ulcer.)",
   "Lies still, and every movement or cough hurts?",
   "Ulcer, painkillers or steroids before this?",
   "Fever for 2 to 3 weeks before the pain? (A typhoid ulcer can perforate.)",
   "Better for some hours, then worse? The relief can be false."
  ],
  "exam": ["general", "abdomen", "hernia-scars", "rectal"],
  "tests": [
   {
    "test": "cxr",
    "supports": "Erect film: gas under the diaphragm",
    "against": "No gas in up to a quarter of perforations"
   },
   {"test": "xray-abdomen", "supports": "Free gas, or loops of an obstructed bowel", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Free fluid, an abscess", "against": ""},
   {"test": "cbc", "supports": "High WBC", "against": ""},
   {"test": "rft", "supports": "Kidney injury, low potassium", "against": ""},
   {"test": "ct-abdomen", "supports": "Finds the cause when the patient is stable", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "500 mL at a time, fast, until the pulse and BP improve; then to the urine output", "calc": null},
    "note": "Nil by mouth, a nasogastric tube on free drainage, a urinary catheter, oxygen, and refer to a surgeon now (STG 2024; this guide's acute abdomen chapter).",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "Pain relief does not hide the signs.",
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
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {"text": "1 g (2 vials of 500 mg) IV 6-hourly", "calc": null},
    "note": "STG 2024, with metronidazole. Do not delay the first dose, or the transfer.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "500 mg (one 100 mL bottle) IV over 20 minutes, 8-hourly", "calc": null},
    "note": "STG 2024, with ampicillin (or with ceftriaxone).",
    "link": "#/drug/metronidazole",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Metronidazole: the NEMF lists the first trimester of pregnancy as a contraindication."
     },
     "breastfeeding": {"action": "warn", "text": "Metronidazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, half the dose or every 12 hours."}
    ],
    "sources": ["stg2024", "neml2025"]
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
    "note": "Add to ampicillin and metronidazole in sepsis (this guide's appendicitis chapter).",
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
    "sources": ["guide"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (2 vials of 1 g) IV once daily", "calc": null},
    "note": "Second choice, after the STG's ampicillin. This guide's chapters and WHO AWaRe prefer it, because many E. coli in the region resist ampicillin. The NEML lists the 1 g vial for RRH and NRH. Give it with metronidazole. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "who-aware2022"]
   },
   {
    "formulary": "DICLOFENAC SODIUM",
    "formulation": "Diclofenac sodium 25mg/mL for both IM and IV injection (3mL) ampoule",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No diclofenac or other NSAID", "calc": null},
    "note": "The cause may be an ulcer, and the kidneys are at risk.",
    "link": "#/drug/diclofenac",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Diclofenac: avoid in pregnancy, especially from 20 weeks (this guide's diclofenac card; NEMF category C)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: diclofenac is not recommended in moderate kidney impairment."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "NEMF: diclofenac is not recommended in severe kidney impairment."
     }
    ],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch24"],
  "short": "Perforation or peritonitis",
  "weights": {"abdominal-pain": 1, "fever": 1, "diarrhoea-vomiting": 0.6},
  "signs": [
   "rigid",
   "rigid abdomen",
   "abdominal rigidity",
   "board like",
   "guarding",
   "rebound",
   "rebound tenderness",
   "peritonitis"
  ],
  "look": [
   {"sys": "abdomen", "text": "Rigid, guarding, rebound, no bowel sounds"},
   {"sys": "general", "text": "Lies still, fast pulse"}
  ],
  "first": [
   {"test": "cxr", "when": "erect, for free gas"}
  ],
  "avoid": null,
  "act": {
   "text": "Possible peritonitis: nil by mouth, IV fluids, nasogastric tube, IV antibiotics (see Treatment), refer now",
   "words": [
    "rigid",
    "rigid abdomen",
    "abdominal rigidity",
    "board like",
    "guarding",
    "rebound",
    "rebound tenderness",
    "peritonitis"
   ]
  },
  "finds": [
   ["rigid", 3],
   ["rebound", 3],
   ["silent", 3],
   ["lies-still", 3],
   ["still", 2],
   ["tap-pain", 2],
   ["guarding", 2],
   ["liver-dull-lost", 3],
   ["weak-fast", 1]
  ]
 }
});
