OPD_DATA.add("ddx", {
 "migraine": {
  "name": "Migraine (with or without aura)",
  "page": "headache-adult",
  "ask": [
   "Often one-sided and throbbing, moderate to severe, worse with activity, lasting 4 to 72 hours?",
   "Nausea or vomiting, or dislike of light and noise during attacks?",
   "An aura first: flashing lights, zigzag lines, a blind spot or tingling that spreads over 5 to 60 minutes?",
   "Family history? Triggers: the STG 2024 lists red wine, chocolate, some cheeses, missed meals, irregular sleep and glare or flashing lights; stress and periods are common too.",
   "How many headache days a month, and on how many days are painkillers taken? 10 or more points to overuse headache.",
   "Migraine with aura and on the combined pill? Advise another contraceptive (stroke risk)."
  ],
  "exam": ["general", "eyes", "fundi", "cns"],
  "tests": [],
  "treatment": [
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {
     "text": "400 mg (1 tablet) at the first sign of an attack (aura or headache), with metoclopramide; repeat after 8 hours if needed",
     "calc": null
    },
    "note": "The STG 2024 attack treatment. Take it early, and rest in a dark, quiet room. Not with a stomach ulcer or bleeding, heart failure, or asthma made worse by NSAIDs (this guide's ibuprofen card); avoid with heart disease, a past stroke, uncontrolled BP or poor leg circulation (NEMF).",
    "link": "#/drug/ibuprofen",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Ibuprofen: not in the third trimester (this guide's card; NEMF category C), and the guide's headache chapter advises against regular NSAIDs after 20 weeks. Paracetamol is the safer choice in pregnancy."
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
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 10mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "10 mg (1 tablet) with the painkiller, even without nausea; up to 3 times a day, for no more than 5 days",
     "calc": null
    },
    "note": "Helps the painkiller work and settles nausea. Can cause abnormal muscle spasms, especially in young women; caution in epilepsy and Parkinson's disease (NEMF).",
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
      "text": "NEMF: in severe kidney impairment avoid metoclopramide or use small doses (more abnormal movements)."
     }
    ],
    "sources": ["stg2024", "guide", "neml2025"]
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
    "note": "1 g at the start of the attack, with metoclopramide. The choice in pregnancy (this guide's headache chapter).",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "ASPIRIN",
    "formulation": "Aspirin 300mg (Effervescent) tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "900 mg (3 effervescent tablets of 300 mg) dissolved in water at the start of the attack, with metoclopramide",
     "calc": null
    },
    "note": "Stocked from DH. Not under 16, with a stomach ulcer, or with asthma made worse by aspirin.",
    "link": "#/drug/aspirin",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Aspirin: the NEMF lists pregnancy as a caution; avoid high doses late in pregnancy. Paracetamol is the safer choice."
     },
     "breastfeeding": {
      "action": "warn",
      "text": "Aspirin: the NEMF lists breastfeeding as a caution; use paracetamol or ibuprofen instead."
     },
     "minAgeY": 16
    },
    "renal": [],
    "sources": ["guide", "murtagh-ch45", "neml2025"]
   },
   {
    "formulary": "ERGOTAMINE + CAFFEINE",
    "formulation": "Ergotamine tartrate 1mg + Caffeine 100mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "1 tablet at the start of a severe attack, then 1 every 30 minutes if needed; at most 3 in 24 hours, 4 per attack, 6 a week, and 2 courses a month",
     "calc": null
    },
    "note": "STG 2024 lists it for severe attacks. NICE and this guide advise against ergots: they cause nausea, narrow the blood vessels and lead to overuse headache. Never daily, never with a triptan, and not with heart or vessel disease or severe hypertension. Stocked from DH.",
    "link": null,
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Ergotamine: contraindicated in pregnancy (NEMF category X)."},
     "breastfeeding": {"action": "hide", "text": "Ergotamine: contraindicated in breastfeeding (NEMF)."},
     "minAgeY": 18
    },
    "renal": [
     {"belowCrcl": 60, "action": "warn", "text": "NEMF: avoid ergotamine in kidney impairment."},
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "NEMF: ergotamine is contraindicated in severe kidney impairment."
     }
    ],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "10 mg (2 mL) IM, or slowly IV over at least 3 minutes, when vomiting or tablets have failed",
     "calc": null
    },
    "note": "With an injected NSAID (diclofenac), and IV fluids if dehydrated (Murtagh).",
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
      "text": "NEMF: in severe kidney impairment avoid metoclopramide or use small doses (more abnormal movements)."
     }
    ],
    "sources": ["guide", "murtagh-ch45", "neml2025"]
   },
   {
    "formulary": "DICLOFENAC SODIUM",
    "formulation": "Diclofenac sodium 25mg/mL for both IM and IV injection (3mL) ampoule",
    "classes": ["nsaid"],
    "role": "severe",
    "dose": {"text": "75 mg (3 mL) deep IM once, with metoclopramide", "calc": null},
    "note": "An injected NSAID (this guide's headache chapter); deep IM into the buttock, at most 2 days (NEMF). Not with any history of asthma, heart failure, heart disease or a past stroke, a stomach ulcer or bleeding, or any suspicion of a bleed in the brain (NEMF; this guide's diclofenac card).",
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
    "formulary": "PROPRANOLOL",
    "formulation": "Propranolol 40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "For prevention: 40 mg (1 tablet) twice daily, increased every 3 to 4 weeks as needed up to 160 to 240 mg a day in divided doses; stop if no better after 6 weeks at the full dose",
     "calc": null
    },
    "note": "For frequent or disabling attacks (as a rule, 2 or more bad attacks a month). Not with asthma, heart block or a slow pulse. Ask about mood: it is dangerous in overdose (this guide's headache chapter). Stocked from DH.",
    "link": "#/drug/propranolol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "AMITRIPTYLINE",
    "formulation": "Amitriptyline 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "For prevention: 12.5 mg (half a tablet) at night, increased slowly to 25 to 75 mg", "calc": null},
    "note": "The STG 2024 alternative to propranolol; useful with poor sleep or tension-type headache too. Stocked from DH. Not after a recent heart attack, or with an irregular heart rhythm, heart block, mania or severe liver disease; best avoided in older people (falls, confusion). Drowsiness and a dry mouth are common; it is dangerous in overdose, so ask about mood and give small supplies (this guide's amitriptyline card and headache chapter).",
    "link": "#/drug/amitriptyline",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "CODEINE PHOSPHATE",
    "formulation": "Codeine phosphate 15mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "Do not give codeine, tramadol or other opioids for migraine", "calc": null},
    "note": "They work poorly, and frequent use turns migraine into daily headache (Murtagh; this guide's headache chapter).",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch45"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch45"],
  "short": "Migraine",
  "weights": {"headache": 2, "fever": -1, "diarrhoea-vomiting": 0.5, "dizziness": 1.5},
  "signs": ["aura", "zigzag", "zig zag"],
  "look": [],
  "first": [],
  "avoid": "Codeine or other opioids, or a CT scan just to reassure, in a typical primary headache",
  "avoidOnly": {
   "complaints": ["headache"]
  },
  "finds": [
   ["scalp-sore", 1]
  ],
  "often": "look at the discs and check the BP once"
 }
});
