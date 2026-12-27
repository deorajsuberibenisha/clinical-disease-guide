OPD_DATA.add("ddx", {
 "acute-hepatitis": {
  "name": "Acute hepatitis (viral or alcoholic)",
  "page": "hepatitis-adult",
  "ask": [
   "Jaundice, dark urine, tiredness, nausea, no appetite?",
   "Others ill, or unsafe water (hepatitis A and E)? Injections, tattoos, a partner or mother with hepatitis B?",
   "How much alcohol, for how long, and when was the last drink?",
   "Medicines or herbal remedies: TB treatment, paracetamol overdose, traditional medicine?",
   "Confusion, sleepiness by day, bleeding or vomiting everything? Refer urgently.",
   "Pregnant? Hepatitis E is dangerous in pregnancy."
  ],
  "exam": ["general", "eyes", "abdomen", "cns"],
  "tests": [
   {
    "test": "lft",
    "supports": "ALT and AST in the hundreds or more: viral. AST twice the ALT or more, and rarely over 300: alcohol",
    "against": "A normal ALT"
   },
   {"test": "hbsag", "supports": "Hepatitis B", "against": "Negative does not exclude A, C or E"},
   {"test": "inr", "supports": "1.5 or more: severe, refer", "against": "Normal: the liver is coping"},
   {"test": "rbs", "supports": "Low glucose in liver failure", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Excludes a blocked duct or an abscess", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {"text": "500 mg every 6 hours when needed; no more than 2 g a day", "calc": null},
    "note": "Rest, fluids and small meals. No alcohol, NSAIDs or herbal remedies (this guide's hepatitis chapter).",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg IV over at least 3 minutes (5 mg if under 60 kg), up to 3 times a day", "calc": null},
    "note": "For vomiting. The NEMF advises a smaller dose in liver disease.",
    "link": "#/drug/metoclopramide",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Metoclopramide: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: in severe renal impairment avoid metoclopramide or use small doses (more abnormal movements)."
     }
    ],
    "sources": ["neml2025"]
   },
   {
    "formulary": "THIAMINE (VITAMIN B1)",
    "formulation": "Thiamine (Vitamin B1) 100mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Heavy alcohol use: 100 mg IV, before any glucose", "calc": null},
    "note": "Then orally. Refer alcoholic hepatitis with jaundice: a specialist decides about steroids (this guide's alcoholic hepatitis chapter).",
    "link": "#/drug/thiamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin", "calc": null},
    "note": "NSAIDs risk bleeding and kidney injury in liver disease (this guide's hepatitis chapter).",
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
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch24"],
  "short": "Acute hepatitis",
  "weights": {"abdominal-pain": 1.2, "fever": 1, "diarrhoea-vomiting": 1, "urine-symptoms": 0.2, "rash-itch": 0.3},
  "signs": [],
  "look": [
   {"sys": "eyes", "text": "Jaundice"},
   {"sys": "abdomen", "text": "Tender liver"},
   {"sys": "cns", "text": "Drowsy, flapping hands"}
  ],
  "first": [
   {"test": "lft", "when": null},
   {"test": "hbsag", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["jaundice", 3],
   ["liver-tender", 3],
   ["flap", 2],
   ["drowsy", 1],
   ["scratch", 1]
  ]
 }
});
