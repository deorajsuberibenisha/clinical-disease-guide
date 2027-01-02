OPD_DATA.add("ddx", {
 "hepatic-encephalopathy": {
  "name": "Hepatic encephalopathy",
  "page": "hepatic-encephalopathy",
  "ask": [
   "Jaundice, abdominal distension, ara for years, or hepatitis B?",
   "Sleeps by day, awake at night, slow speech, flapping hands?",
   "Melaena or vomited blood, fever, constipation, a diuretic, a sleeping tablet?",
   "Jaundice only days old: acute liver failure? Paracetamol, mushrooms, herbal medicine, TB medicine?"
  ],
  "exam": ["general", "hands", "cns", "abdomen", "abd-tap", "rectal", "skin"],
  "tests": [
   {"test": "rbs", "supports": "Hypoglycaemia is common in liver failure", "against": ""},
   {"test": "lft", "supports": "", "against": ""},
   {"test": "inr", "supports": "High: the liver fails", "against": ""},
   {"test": "rft", "supports": "Potassium, sodium, creatinine", "against": ""},
   {"test": "cbc", "supports": "", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "Cirrhosis, ascites: tap it for infection", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "LACTULOSE",
    "formulation": "Lactulose 10g/15mL solution (100mL) bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "30 mL every 8 hours orally or NG tube, until 2 to 3 soft stools a day", "calc": null},
    "note": "As an enema when they cannot swallow. Stocked from DH.",
    "link": "#/drug/lactulose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "METRONIDAZOLE",
    "formulation": "Metronidazole 5mg/mL solution (100mL) single-dose plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "500 mg (one 100 mL bottle) IV over 20 minutes, 8-hourly", "calc": null},
    "note": "With lactulose in the STG 2024.",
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
    "formulary": "THIAMINE (VITAMIN B1)",
    "formulation": "Thiamine (Vitamin B1) 100mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "100 mg IV once when they drink", "calc": null},
    "note": "",
    "link": "#/drug/thiamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "DEXTROSE",
    "formulation": "Dextrose 25% solution for injection (100mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "RBS under 70 mg/dL: 50 mL IV, and check again after 10 minutes", "calc": null},
    "note": "",
    "link": "#/drug/dextrose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "DIAZEPAM",
    "formulation": "Diazepam 5mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No diazepam or other sedative, no diuretic", "calc": null},
    "note": "Both bring it on or deepen it.",
    "link": "#/drug/diazepam",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Treat what set it off: bleeding, infection (tap the ascites), constipation, a diuretic, a sedative. Airway on the side. Refer. Jaundice under 8 weeks with confusion and a high INR is acute liver failure: ring JDWNRH now; lactulose has no proven benefit there.",
  "sources": ["stg2024", "guide", "neml2025"],
  "short": "Hepatic encephalopathy",
  "weights": {"consciousness": 1.4, "fits": 0.4},
  "signs": ["hepatic encephalopathy", "liver failure", "asterixis", "flapping tremor", "fulminant hepatitis"],
  "look": [
   {"sys": "general", "text": "Jaundice, flapping hands, sweet breath"},
   {"sys": "abdomen", "text": "Ascites, spleen; melaena"},
   {"sys": "skin", "text": "Spider naevi, bruises"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "lft", "when": null},
   {"test": "inr", "when": null},
   {"test": "rft", "when": null},
   {"test": "cbc", "when": null}
  ],
  "avoid": "Diuretics, sedatives and enemas with soap in liver disease",
  "act": {
   "text": "Confused or sleepy with jaundice, ascites or known liver disease: hepatic encephalopathy, or acute liver failure when the jaundice is new. RBS, look for bleeding and infection, no sedative, treat now (see Treatment), refer now",
   "words": [],
   "all": [
    [
     "confused",
     "confusion",
     "disoriented",
     "disorientation",
     "not oriented",
     "delirium",
     "delirious",
     "altered sensorium",
     "altered mental status",
     "altered behaviour",
     "altered consciousness",
     "encephalopathy",
     "drowsy",
     "drowsiness",
     "lethargic",
     "stupor",
     "obtunded",
     "hard to wake",
     "semi conscious",
     "semiconscious",
     "not fully conscious",
     "low gcs",
     "gcs low",
     "unconscious",
     "unresponsive",
     "coma",
     "comatose",
     "not waking",
     "not waking up",
     "not responding",
     "hallucinations",
     "hallucinating",
     "seeing things",
     "agitated",
     "abnormal behaviour",
     "staring"
    ],
    [
     "jaundice",
     "yellow eyes",
     "cirrhosis",
     "liver disease",
     "liver failure",
     "liver patient",
     "ascites",
     "hepatic encephalopathy",
     "asterixis",
     "flapping tremor",
     "hands flapping",
     "hepatitis"
    ]
   ],
   "only": {
    "complaints": ["consciousness"]
   }
  },
  "avoidOnly": {
   "complaints": ["consciousness"]
  },
  "finds": [
   ["flap", 3],
   ["jaundice", 3],
   ["shifting", 2],
   ["spider", 2],
   ["confused", 2],
   ["drowsy", 2],
   ["liver-hard", 1],
   ["spleen", 1],
   ["black-stool", 1],
   ["bruises", 1]
  ]
 }
});
