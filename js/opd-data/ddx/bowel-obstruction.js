OPD_DATA.add("ddx", {
 "bowel-obstruction": {
  "name": "Intestinal obstruction (hernia, adhesions, volvulus)",
  "page": "bowel-obstruction-adult",
  "ask": [
   "Cramps that come and go, with vomiting and abdominal distension?",
   "Last stool, and last flatus?",
   "An operation before, or a groin lump that no longer goes back?",
   "Older man with sudden great distension? Think of sigmoid volvulus.",
   "Now a constant pain, fever or tenderness? The bowel may be dying."
  ],
  "exam": ["general", "abdomen", "hernia-scars", "rectal"],
  "tests": [
   {
    "test": "xray-abdomen",
    "supports": "Wide loops with fluid levels; one huge bent loop in sigmoid volvulus",
    "against": "A normal film early does not exclude it"
   },
   {"test": "rft", "supports": "Low potassium, kidney injury", "against": ""},
   {"test": "cbc", "supports": "A high WBC suggests dying bowel", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Wide moving loops, a hernia, worms", "against": ""},
   {"test": "ct-abdomen", "supports": "Shows the level, the cause and the blood supply", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "500 mL at a time, fast, if in shock; then replace what the tube drains, and what they need for the day",
     "calc": null
    },
    "note": "Nil by mouth, a nasogastric tube on free drainage, a urinary catheter, correct the potassium, and a surgeon now (this guide's bowel obstruction chapter).",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "For severe pain, while arranging the transfer.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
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
    "note": "If there is fever, tenderness or shock: with metronidazole (STG 2024 for the acute abdomen).",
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
    "note": "With the ampicillin, if there is fever, tenderness or shock.",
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
    "formulary": "METOCLOPRAMIDE",
    "formulation": "Metoclopramide 5mg/mL injection (2mL) ampoule",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No metoclopramide", "calc": null},
    "note": "Contraindicated in obstruction (NEMF).",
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
    "formulary": "SENNA",
    "formulation": "Senna 15mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No laxatives, dicyclomine or albendazole", "calc": null},
    "note": "Contraindicated in obstruction (NEMF). Worms are treated after the obstruction has settled.",
    "link": "#/drug/senna",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch24"],
  "short": "Intestinal obstruction",
  "weights": {"abdominal-pain": 1.4, "diarrhoea-vomiting": 0.9},
  "signs": [
   "no stool or flatus",
   "no stools or flatus",
   "no flatus",
   "not passing flatus",
   "not passed flatus",
   "not passing gas",
   "not passing wind",
   "unable to pass flatus",
   "absolute constipation",
   "obstipation",
   "tinkling bowel sounds",
   "visible peristalsis",
   "faeculent",
   "feculent",
   "faecal vomiting",
   "fecal vomiting"
  ],
  "look": [
   {"sys": "abdomen", "text": "Distension, scars, hernia sites, tinkling bowel sounds"}
  ],
  "first": [
   {"test": "xray-abdomen", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Possible obstruction: nil by mouth, nasogastric tube, IV fluids, abdominal X-ray, refer",
   "words": [
    "no stool or flatus",
    "no stools or flatus",
    "no flatus",
    "not passing flatus",
    "not passed flatus",
    "not passing gas",
    "not passing wind",
    "unable to pass flatus",
    "absolute constipation",
    "obstipation",
    "tinkling bowel sounds",
    "visible peristalsis",
    "faeculent",
    "feculent",
    "faecal vomiting",
    "fecal vomiting"
   ],
   "all": [
    [
     "distended",
     "distension",
     "distention",
     "swollen belly",
     "swollen abdomen",
     "bloated abdomen",
     "abdomen swollen",
     "abdomen distended",
     "abdomen bloated",
     "abdomen is swollen",
     "abdomen is distended",
     "abdomen is bloated",
     "belly swollen",
     "belly distended",
     "belly bloated",
     "belly is swollen",
     "belly is distended",
     "belly is bloated",
     "stomach swollen",
     "stomach distended",
     "stomach bloated",
     "stomach is swollen",
     "stomach is distended",
     "stomach is bloated",
     "tummy swollen",
     "tummy distended",
     "tummy bloated",
     "tummy is swollen",
     "tummy is distended",
     "tummy is bloated"
    ],
    ["vomiting", "vomited", "vomits", "vomit"]
   ],
   "more": [
    {
     "text": "Possible obstruction: nil by mouth, nasogastric tube, IV fluids, abdominal X-ray, refer",
     "words": [
      "not passing gas",
      "not passing wind",
      "not passing flatus",
      "not passing stool or gas",
      "not passing stool and gas",
      "not passing stools or gas",
      "not passing stools and gas",
      "not passing stool or wind",
      "not passing stool or flatus",
      "not passing stool and flatus",
      "not passing stools and flatus",
      "not passing motion or gas",
      "not passing motion and gas",
      "not passing gas or stool",
      "not passing gas and stool",
      "not passing gas or motion",
      "not passed gas",
      "not passed wind",
      "not passed flatus",
      "not passed stool or gas",
      "not passed stool and gas",
      "not passed stools or gas",
      "not passed stools and gas",
      "not passed stool or wind",
      "not passed stool or flatus",
      "not passed stool and flatus",
      "not passed stools and flatus",
      "not passed motion or gas",
      "not passed motion and gas",
      "not passed gas or stool",
      "not passed gas and stool",
      "not passed gas or motion",
      "cannot pass gas",
      "cannot pass wind",
      "cannot pass flatus",
      "cannot pass stool or gas",
      "cannot pass stool and gas",
      "cannot pass stools or gas",
      "cannot pass stools and gas",
      "cannot pass stool or wind",
      "cannot pass stool or flatus",
      "cannot pass stool and flatus",
      "cannot pass stools and flatus",
      "cannot pass motion or gas",
      "cannot pass motion and gas",
      "cannot pass gas or stool",
      "cannot pass gas and stool",
      "cannot pass gas or motion",
      "can not pass gas",
      "can not pass wind",
      "can not pass flatus",
      "can not pass stool or gas",
      "can not pass stool and gas",
      "can not pass stools or gas",
      "can not pass stools and gas",
      "can not pass stool or wind",
      "can not pass stool or flatus",
      "can not pass stool and flatus",
      "can not pass stools and flatus",
      "can not pass motion or gas",
      "can not pass motion and gas",
      "can not pass gas or stool",
      "can not pass gas and stool",
      "can not pass gas or motion",
      "unable to pass gas",
      "unable to pass wind",
      "unable to pass flatus",
      "unable to pass stool or gas",
      "unable to pass stool and gas",
      "unable to pass stools or gas",
      "unable to pass stools and gas",
      "unable to pass stool or wind",
      "unable to pass stool or flatus",
      "unable to pass stool and flatus",
      "unable to pass stools and flatus",
      "unable to pass motion or gas",
      "unable to pass motion and gas",
      "unable to pass gas or stool",
      "unable to pass gas and stool",
      "unable to pass gas or motion",
      "not able to pass gas",
      "not able to pass wind",
      "not able to pass flatus",
      "not able to pass stool or gas",
      "not able to pass stool and gas",
      "not able to pass stools or gas",
      "not able to pass stools and gas",
      "not able to pass stool or wind",
      "not able to pass stool or flatus",
      "not able to pass stool and flatus",
      "not able to pass stools and flatus",
      "not able to pass motion or gas",
      "not able to pass motion and gas",
      "not able to pass gas or stool",
      "not able to pass gas and stool",
      "not able to pass gas or motion"
     ]
    }
   ]
  },
  "finds": [
   ["scar-lump", 2],
   ["distended", 3],
   ["tinkling", 3],
   ["peristalsis", 3],
   ["hernia-stuck", 3],
   ["op-scar", 2],
   ["drum", 2],
   ["empty-rectum", 1],
   ["silent", 1],
   ["big-mass", 1]
  ]
 }
});
