OPD_DATA.add("ddx", {
 "appendicitis": {
  "name": "Appendicitis",
  "page": "appendicitis-adult",
  "ask": [
   "Began around the navel, then settled in the right lower abdomen?",
   "Lost the appetite; vomiting that came after the pain?",
   "Worse on coughing, walking or bumps in the road?",
   "Suddenly better, then worse all over? Think of a burst appendix.",
   "For a woman: last period, missed period, discharge?"
  ],
  "exam": ["general", "abdomen", "hernia-scars", "testes", "rectal", "bimanual"],
  "tests": [
   {
    "test": "cbc",
    "supports": "High WBC with neutrophils",
    "against": "A normal WBC and CRP make it less likely, not impossible"
   },
   {"test": "crp", "supports": "Raised", "against": ""},
   {
    "test": "ultrasound-abdomen",
    "supports": "A swollen appendix that does not flatten; also ovary, stone, abscess",
    "against": "An appendix that is not seen does not exclude it"
   },
   {"test": "pregnancy-test", "supports": "Ectopic pregnancy looks the same", "against": ""},
   {
    "test": "urine-re",
    "supports": "A few cells are common next to the bladder: do not settle for UTI",
    "against": ""
   }
  ],
  "treatment": [
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "What they need for the day while nil by mouth; if in shock, 500 mL at a time, fast, checking after each",
     "calc": null
    },
    "note": "Nil by mouth, IV fluids, and refer (STG 2024).",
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
    "note": "Give it early: it does not hide the signs (this guide's appendicitis chapter).",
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
    "formulary": "DICLOFENAC SODIUM",
    "formulation": "Diclofenac sodium 25mg/mL for both IM and IV injection (3mL) ampoule",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "75 mg deep IM once", "calc": null},
    "note": "Where morphine is not stocked (STG 2024: pain relief with what is available). Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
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
    "sources": ["neml2025", "stg2024"]
   },
   {
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {"text": "1 g (2 vials of 500 mg) IV 6-hourly", "calc": null},
    "note": "STG 2024, with metronidazole. Give the first doses, then refer.",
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
    "note": "Add to ampicillin and metronidazole when the appendix may have burst, or in sepsis (this guide's appendicitis chapter).",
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
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch24"],
  "short": "Appendicitis",
  "weights": {"abdominal-pain": 2.4, "fever": 1, "diarrhoea-vomiting": 1.3, "urine-symptoms": 0.2},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Tender with guarding at McBurney point; Rovsing sign"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "ultrasound-abdomen", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["rif-tender", 3],
   ["rif-guard", 3],
   ["rovsing", 3],
   ["psoas", 2],
   ["rebound", 2],
   ["tender-right", 2],
   ["rif-mass", 2],
   ["lies-still", 1]
  ]
 }
});
