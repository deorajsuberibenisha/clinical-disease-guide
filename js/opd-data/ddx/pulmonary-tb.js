OPD_DATA.add("ddx", {
 "pulmonary-tb": {
  "name": "Pulmonary tuberculosis",
  "page": "tb-adult",
  "ask": [
   "Cough for 2 weeks or more?",
   "Fever, night sweats, weight loss or poor appetite?",
   "Blood in the sputum?",
   "TB in the family or a close contact; TB treatment before?",
   "HIV, diabetes, steroids, heavy drinking or tobacco?"
  ],
  "exam": ["general", "nodes", "chest"],
  "tests": [
   {
    "test": "xpert",
    "supports": "MTB detected; the same test shows rifampicin resistance",
    "against": "Negative on a good sample makes TB less likely; repeat or refer if suspicion stays high"
   },
   {
    "test": "sputum-afb",
    "supports": "AFB seen (where there is no GeneXpert)",
    "against": "Negative smears do not exclude TB"
   },
   {
    "test": "cxr",
    "supports": "Upper-zone shadowing, cavities, enlarged hilar nodes or an effusion",
    "against": "A normal film makes active pulmonary TB less likely, though less so in HIV"
   },
   {"test": "hiv-rapid", "supports": "Test everyone with TB for HIV", "against": ""},
   {"test": "rbs", "supports": "Diabetes raises the TB risk", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ETHAMBUTOL(E) + ISONIAZID(H) + PYRAZINAMIDE(Z) + RIFAMPICIN(R) [4 FDC]",
    "formulation": "Ethambutol 275mg + Isoniazid 75mg + Pyrazinamide 400mg + Rifampicin 150mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Intensive phase, daily for 2 months: under 35 kg, 2 tablets; 35 to 54 kg, 3; 55 kg and over, 4",
     "calc": null
    },
    "note": "Start only once TB is confirmed (or diagnosed clinically by a medical officer). Register with the national TB programme, arrange directly observed treatment, give pyridoxine, and notify the case.",
    "link": null,
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "4-FDC: the NEMF advises avoiding it in breastfeeding, but this guide's TB chapter treats breastfeeding women with the standard regimen and pyridoxine 25 mg daily."
     },
     "minAgeY": null
    },
    "renal": [],
    "sources": ["tb2024", "stg2024", "guide"]
   },
   {
    "formulary": "ISONIAZID + RIFAMPICIN (2 FDC)",
    "formulation": "Isoniazid 75mg + Rifampicin 150mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Continuation phase, daily for 4 months: the same number of tablets as in the intensive phase",
     "calc": null
    },
    "note": "",
    "link": null,
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "2-FDC: the NEMF advises avoiding it in breastfeeding, but this guide's TB chapter treats breastfeeding women with the standard regimen and pyridoxine 25 mg daily."
     },
     "minAgeY": null
    },
    "renal": [],
    "sources": ["tb2024", "stg2024", "guide"]
   },
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "avoid",
    "dose": {"text": "Do not give a fluoroquinolone for a cough of 2 weeks or more until TB is excluded", "calc": null},
    "note": "Fluoroquinolones (ciprofloxacin, levofloxacin) partly treat TB, delay the diagnosis and breed resistance (this guide's pneumonia chapter).",
    "link": "#/drug/ciprofloxacin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "TB medicines are not stocked here: they come through the national TB programme. Collect sputum (and send it for Xpert), test for HIV, and refer to start treatment.",
  "sources": ["tb2024", "stg2024", "guide", "murtagh-ch32"],
  "short": "Pulmonary TB",
  "weights": {"fever": 2, "cough": 2, "chest-pain": 0.9, "breathlessness": 0.9},
  "signs": ["haemoptysis", "hemoptysis", "blood in sputum", "blood stained", "coughing blood"],
  "look": [
   {"sys": "resp", "text": "Coarse crackles or an effusion"},
   {"sys": "nodes", "text": "Neck or armpit nodes"},
   {"sys": "general", "text": "Weight loss, pallor"}
  ],
  "first": [],
  "avoid": "Ciprofloxacin and levofloxacin while TB is possible",
  "act": {
   "text": "Test for TB now, however short the illness: sputum (Xpert), chest X-ray, HIV test",
   "words": [
    "haemoptysis",
    "hemoptysis",
    "blood in sputum",
    "blood stained",
    "coughing blood",
    "night sweat",
    "weight loss",
    "lost weight",
    "losing weight"
   ]
  },
  "finds": [
   ["trachea-to", 2],
   ["crackles-upper", 3],
   ["matted", 2],
   ["wasted", 2],
   ["bronchial", 1],
   ["stony", 1],
   ["pallor", 1]
  ],
  "often": "send sputum whatever the chest sounds like"
 }
});
