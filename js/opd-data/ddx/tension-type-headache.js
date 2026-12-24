OPD_DATA.add("ddx", {
 "tension-type-headache": {
  "name": "Tension-type headache",
  "page": "headache-adult",
  "ask": [
   "A pressing or tight band around the head, on both sides, mild to moderate?",
   "Not made worse by routine activity, and no vomiting (light or noise may bother, but not both)?",
   "On most days for hours, often building through the day; with stress, worry, poor sleep or skipped meals?",
   "Neck ache or stiffness as well? Tender upper neck joints point to a headache from the neck (cervicogenic).",
   "Low mood or worry? Ask about depression (STG 2024)."
  ],
  "exam": ["general", "head-scalp", "neck", "cns", "fundi"],
  "tests": [
   {
    "test": "cbc",
    "supports": "STG 2024 lists a blood count; anaemia (Hb under 100 g/L) can itself cause headache (Murtagh)",
    "against": ""
   }
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "With reassurance, relaxation and regular meals and sleep (STG 2024). Keep painkillers to fewer than 10 to 15 days a month, or they cause medication-overuse headache.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg (1 tablet) three times daily after food, when needed", "calc": null},
    "note": "Not with a stomach ulcer or bleeding, heart failure, or asthma made worse by NSAIDs (this guide's ibuprofen card); avoid with heart disease, a past stroke, uncontrolled BP or poor leg circulation (NEMF).",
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
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "ASPIRIN",
    "formulation": "Aspirin 300mg (Effervescent) tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {
     "text": "600 to 900 mg (2 to 3 effervescent tablets of 300 mg) dissolved in water, when needed; maximum 4 g a day",
     "calc": null
    },
    "note": "Stocked from DH. Not under 16, with a stomach ulcer, or with asthma made worse by aspirin (NEMF).",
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
    "formulary": "AMITRIPTYLINE",
    "formulation": "Amitriptyline 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "For chronic tension-type headache (15 or more days a month): 12.5 mg (half a tablet) at night, increased slowly to 25 to 75 mg",
     "calc": null
    },
    "note": "Stocked from DH. Not after a recent heart attack, or with an irregular heart rhythm, heart block, mania or severe liver disease; best avoided in older people (falls, confusion). Drowsiness and a dry mouth are common; it is dangerous in overdose, so ask about mood and give small supplies (this guide's amitriptyline card and headache chapter).",
    "link": "#/drug/amitriptyline",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch45", "neml2025"]
   },
   {
    "formulary": "CODEINE PHOSPHATE",
    "formulation": "Codeine phosphate 15mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "Do not give codeine or other opioids for tension-type headache", "calc": null},
    "note": "Opioids add little and cause medication-overuse headache and dependence (this guide's headache chapter).",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "murtagh-ch45"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch45"],
  "short": "Tension-type headache",
  "weights": {"headache": 2, "fever": -1},
  "signs": [],
  "look": [
   {"sys": "head", "text": "Tender scalp"},
   {"sys": "nodes", "text": "Tender upper neck joints"}
  ],
  "first": [],
  "avoid": "Codeine or other opioids, or a CT scan just to reassure, in a typical primary headache",
  "finds": [
   ["scalp-sore", 2],
   ["neck-stiff-pain", 2],
   ["neck-c2", 2]
  ],
  "often": "check the BP and the discs once"
 }
});
