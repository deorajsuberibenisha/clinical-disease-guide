OPD_DATA.add("ddx", {
 "oesophagus-tear": {
  "name": "Oesophageal perforation or rupture (Boerhaave)",
  "page": "chest-pain-adult-approach",
  "ask": [
   "Hard or repeated vomiting, then sudden, severe pain?",
   "A fish bone, an endoscopy, acid or something sharp swallowed?",
   "Crackling under the skin of the neck, pain on swallowing, a fever within hours?"
  ],
  "exam": ["general", "chest", "chest-wall", "neck", "abdomen"],
  "tests": [
   {
    "test": "cxr",
    "supports": "Air beside the heart or in the neck, fluid on the left",
    "against": "Can be normal in the first hours"
   },
   {"test": "ct-chest", "supports": "Shows it", "against": ""},
   {"test": "ecg", "supports": "", "against": "An MI also comes with vomiting"}
  ],
  "treatment": [
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "Treat the pain.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (2 vials of 1 g) IV once daily", "calc": null},
    "note": "With metronidazole: the pair this guide uses for bowel perforation. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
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
    "note": "With ceftriaxone.",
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
  "noFirstLineVerdict": "Nil by mouth, not even tablets. IV fluids, oxygen, the first dose of IV antibiotics below, and a surgeon now: every hour counts.",
  "sources": ["murtagh-ch30", "guide"],
  "short": "Oesophageal perforation",
  "weights": {"chest-pain": 0.2},
  "signs": ["surgical emphysema", "subcutaneous emphysema", "crackling under the skin", "boerhaave"],
  "look": [
   {"sys": "nodes", "text": "Crackling under the skin of the neck"}
  ],
  "first": [
   {"test": "cxr", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Possible oesophageal perforation: nil by mouth, IV fluids, IV antibiotics (see Treatment), chest X-ray, surgeon now",
   "words": ["boerhaave"],
   "all": [
    [
     "after vomiting",
     "after repeated vomiting",
     "after retching",
     "vomited many times",
     "vomiting then",
     "after forceful vomiting",
     "after endoscopy",
     "fish bone",
     "bone stuck"
    ],
    ["sudden", "suddenly", "severe", "crackling", "crepitus", "surgical emphysema", "subcutaneous emphysema"]
   ],
   "only": {
    "complaints": ["chest-pain"]
   }
  },
  "finds": [
   ["neck-crackle", 3],
   ["crackling", 2],
   ["very-ill", 1]
  ]
 }
});
