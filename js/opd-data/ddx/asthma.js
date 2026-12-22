OPD_DATA.add("ddx", {
 "asthma": {
  "name": "Asthma, including cough-variant asthma",
  "page": "asthma-adult",
  "ask": [
   "Wheeze, chest tightness or breathlessness that comes and goes?",
   "Cough at night or early in the morning, or with cold air, dust, smoke or exercise?",
   "Hay fever, eczema, or asthma in the family?",
   "Taking aspirin, an NSAID or a beta-blocker (including eye drops)?",
   "How often is the reliever used? Night waking, or past hospital stays for asthma?"
  ],
  "exam": ["general", "chest", "pef", "nose-sinuses"],
  "tests": [
   {
    "test": "cxr",
    "supports": "Usually normal; STG 2024 advises it only if an attack does not improve",
    "against": "Consolidation, a pneumothorax or heart failure point elsewhere"
   }
  ],
  "treatment": [
   {
    "formulary": "SALBUTAMOL",
    "formulation": "Salbutamol 100µg inhaler (200 actuations)",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Reliever: 2 puffs (100 µg each) when needed; in an attack, 4 to 10 puffs through a spacer every 20 minutes for the first hour",
     "calc": null
    },
    "note": "Check the inhaler technique and use a spacer. Salbutamol alone is not enough when symptoms are frequent: add a steroid inhaler (this guide's asthma chapter).",
    "link": "#/drug/salbutamol_reliever",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "BECLOMETHASONE DIPROPIONATE",
    "formulation": "Beclometasone dipropionate 50µg metered-dose Inhilar with meter reading (200 actuations)",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Preventer: 2 puffs (100 µg) twice daily, up to 4 puffs twice daily (low dose: 200 to 500 µg a day); rinse the mouth after use",
     "calc": null
    },
    "note": "For cough-variant asthma, Murtagh suggests a 2 to 4 week trial of a steroid inhaler.",
    "link": "#/drug/beclometasone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025", "murtagh-ch32"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Attack: 40 to 50 mg once daily for 5 to 7 days, no taper", "calc": null},
    "note": "STG 2024 gives 30 to 60 mg once daily for 7 days.",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "stg2024"]
   },
   {
    "formulary": "SALBUTAMOL",
    "formulation": "Salbutamol respiratory 5mg/mL solution (15mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Severe attack: 2.5 to 5 mg nebulised with oxygen, repeated every 20 minutes in the first hour if needed",
     "calc": null
    },
    "note": "",
    "link": "#/drug/salbutamol_reliever",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "HYDROCORTISONE SODIUM SUCCINATE",
    "formulation": "Hydrocortisone sodium succinate 100mg/mL injection (2mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "200 mg IV once (STG 2024, primary care); at hospital, 100 mg IV, then 8-hourly if needed",
     "calc": null
    },
    "note": "Refer if there is no improvement.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024"]
   },
   {
    "formulary": "DEXAMETHASONE",
    "formulation": "Dexamethasone 4mg/mL injection (2mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {"text": "4 mg IV once, where hydrocortisone is not available", "calc": null},
    "note": "STG 2024 primary-care option.",
    "link": "#/drug/dexamethasone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch32"],
  "short": "Asthma",
  "weights": {"cough": 2, "chest-pain": 0.8},
  "signs": [],
  "look": [
   {"sys": "resp", "text": "Wheeze, peak flow"}
  ],
  "first": [],
  "avoid": null
 }
});
