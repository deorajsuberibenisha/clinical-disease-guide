OPD_DATA.add("ddx", {
 "bowel-ischaemia": {
  "name": "Bowel ischaemia",
  "page": "mesenteric-ischaemia",
  "ask": [
   "Sudden severe pain, far worse than the soft abdomen suggests?",
   "An irregular pulse, a recent heart attack, or heart failure?",
   "For weeks before: pain after every meal, weight loss, fear of eating?",
   "Blood in the stool, late?"
  ],
  "exam": ["general", "heart", "abdomen", "rectal"],
  "tests": [
   {"test": "ecg", "supports": "Atrial fibrillation, or a recent heart attack", "against": ""},
   {
    "test": "ct-abdomen",
    "supports": "CT angiography shows the blocked vessel: refer for it at once",
    "against": ""
   },
   {"test": "cbc", "supports": "High WBC", "against": "Normal blood tests do not exclude it"},
   {
    "test": "xray-abdomen",
    "supports": "Mainly to exclude obstruction or perforation",
    "against": "A normal film does not exclude it"
   }
  ],
  "treatment": [
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "500 mL at a time, fast, until the pulse and BP improve", "calc": null},
    "note": "Nil by mouth and refer now for CT angiography and surgery: hours decide (this guide's mesenteric ischaemia chapter).",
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
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (2 vials of 1 g) IV once daily", "calc": null},
    "note": "With metronidazole, before the transfer (this guide's mesenteric ischaemia chapter). Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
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
    "sources": ["guide"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "500 mg (one 100 mL bottle) IV over 20 minutes, 8-hourly", "calc": null},
    "note": "With ceftriaxone (this guide's mesenteric ischaemia chapter).",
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
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "murtagh-ch24"],
  "short": "Bowel ischaemia",
  "weights": {"abdominal-pain": 0.5, "diarrhoea-vomiting": 0.4},
  "signs": [],
  "look": [
   {"sys": "cvs", "text": "Irregular pulse"},
   {"sys": "abdomen", "text": "Severe pain but a soft abdomen"}
  ],
  "first": [],
  "avoid": null,
  "fromAge": 50,
  "finds": [
   ["soft-severe", 3],
   ["irregular", 3],
   ["red-blood", 1],
   ["silent", 1]
  ],
  "often": "pain far worse than the signs is itself the sign"
 }
});
