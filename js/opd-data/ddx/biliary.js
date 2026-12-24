OPD_DATA.add("ddx", {
 "biliary": {
  "name": "Biliary colic or cholecystitis (gallstones)",
  "page": "gallstones-adult",
  "ask": [
   "Steady pain in the right upper or upper middle abdomen, often after a fatty meal, going to the right shoulder or back?",
   "Gone within about 6 hours (colic), or lasting longer with fever (cholecystitis)?",
   "Yellow eyes, dark urine or shaking chills? Think of cholangitis.",
   "Known gallstones, or the same pain before?"
  ],
  "exam": ["general", "eyes", "abdomen"],
  "tests": [
   {
    "test": "ultrasound-abdomen",
    "supports": "Gallstones; a thick wall with fluid in cholecystitis; a wide duct when a stone blocks it",
    "against": "No stones and a normal gallbladder"
   },
   {"test": "cbc", "supports": "High WBC in cholecystitis", "against": ""},
   {"test": "lft", "supports": "Raised bilirubin and ALP when the duct is blocked", "against": ""},
   {"test": "amylase-lipase", "supports": "Three times normal: gallstone pancreatitis", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DICLOFENAC SODIUM",
    "formulation": "Diclofenac sodium 25mg/mL for both IM and IV injection (3mL) ampoule",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {"text": "75 mg deep IM once", "calc": null},
    "note": "For biliary colic (this guide's gallstones chapter). Then an ultrasound and the surgical clinic. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "note": "When an NSAID does not suit. Add morphine if the pain is severe.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "For severe pain. It does not worsen the outcome (this guide's gallstones chapter).",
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
    "note": "Cholecystitis: STG 2024. Nil by mouth, IV fluids, and refer (STG 2024).",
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
    "note": "Add to either antibiotic for cholangitis, severe cholecystitis or an older patient (this guide's gallstones chapter).",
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
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (2 vials of 1 g) IV once daily", "calc": null},
    "note": "Second choice, after the STG's ampicillin. This guide's chapters and WHO AWaRe prefer it, because many E. coli in the region resist ampicillin. The NEML lists the 1 g vial for RRH and NRH. For cholangitis, give it first, with metronidazole: STG 2024 does not cover cholangitis. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "who-aware2022"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV once daily", "calc": null},
    "note": "Where only 250 mg vials are stocked. Give the first dose, then refer. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "who-aware2022"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch24"],
  "short": "Gallstones or cholecystitis",
  "weights": {
   "abdominal-pain": 2.6,
   "fever": 1.2,
   "diarrhoea-vomiting": 0.5,
   "back-pain": 0.5,
   "joint-pain": 0.1,
   "chest-pain": 0.7,
   "rash-itch": 0.1
  },
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Murphy sign"},
   {"sys": "eyes", "text": "Jaundice"}
  ],
  "first": [
   {"test": "ultrasound-abdomen", "when": null},
   {"test": "lft", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Possible cholangitis: IV antibiotics (see Treatment), refer for drainage",
   "words": ["cholangitis"],
   "all": [
    ["fever", "febrile", "rigors", "chills", "shivering"],
    ["jaundice", "jaundiced", "icterus", "icteric", "yellow eyes"]
   ],
   "sites": ["ruq", "upper"]
  },
  "finds": [
   ["murphy", 3],
   ["ruq-tender", 2],
   ["gb-mass", 2],
   ["jaundice", 2]
  ]
 }
});
