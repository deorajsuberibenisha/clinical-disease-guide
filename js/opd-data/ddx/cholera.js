OPD_DATA.add("ddx", {
 "cholera": {
  "name": "Cholera, or another severe acute watery diarrhoea",
  "page": "cholera",
  "ask": [
   "Sudden, painless, very large watery stools like rice water?",
   "Cramps in the legs, a hoarse voice, no urine?",
   "Others ill in the village, or travel to an area with cholera?"
  ],
  "exam": ["general", "hydration", "abdomen"],
  "tests": [
   {
    "test": "stool-culture",
    "supports": "Vibrio cholerae: send the sample before the antibiotic, but do not wait for it",
    "against": ""
   },
   {"test": "rft", "supports": "Kidney injury, low potassium", "against": ""},
   {"test": "rbs", "supports": "Low glucose", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "COMPOUND SODIUM LACTATE SOLUTION",
    "formulation": "Compound sodium lactate solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Severe dehydration: 30 mL/kg in 30 minutes (again if the pulse is still weak), then 70 mL/kg over 2.5 to 3 hours",
     "calc": null
    },
    "note": "Fluids save the life. Go on replacing every stool. Check the pulse and the breathing every 15 to 30 minutes.",
    "link": "#/drug/ringer_lactate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {"text": "Some dehydration: 75 mL/kg over 4 hours. Then as much as is lost with each stool", "calc": null},
    "note": "One sachet in 1 L of boiled, cooled water, in small sips after vomiting. Go on eating.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "alternative",
    "dose": {"text": "300 mg (3 capsules) once, with moderate or severe dehydration", "calc": null},
    "note": "Shortens the illness; fluids come first. Tell the district health officer the same day.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {
      "action": "hide",
      "text": "Doxycycline: NEMF pregnancy category D. The WHO cholera task force does allow this single dose in pregnancy: ask a senior."
     },
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["gtfcc-cholera", "guide", "neml2025"]
   },
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "alternative",
    "dose": {"text": "1 g (2 tablets) once", "calc": null},
    "note": "When the first antibiotic does not suit, or the organism resists it.",
    "link": "#/drug/ciprofloxacin",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Ciprofloxacin: fluoroquinolones are avoided in pregnancy (NEMF category C)."},
     "breastfeeding": {"action": "warn", "text": "Ciprofloxacin: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 30 to 50, 250 to 500 mg 12-hourly; CrCl 5 to 29, 250 to 500 mg 18-hourly."
     }
    ],
    "sources": ["gtfcc-cholera", "guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "gtfcc-cholera", "murtagh-ch34"],
  "short": "Cholera",
  "weights": {"diarrhoea-vomiting": 1.4, "fever": -0.5},
  "signs": ["rice water", "rice water stool", "rice water stools", "cholera"],
  "look": [
   {"sys": "general", "text": "Sunken eyes, wrinkled fingers, weak pulse, cramps"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Possible cholera: replace fluids now, isolate, send a stool sample, tell the district health officer today",
   "words": ["rice water", "rice water stool", "rice water stools", "cholera"]
  },
  "finds": [
   ["thirsty", 1],
   ["crt-slow", 2],
   ["washerwoman", 3],
   ["sunken", 2],
   ["pinch-very-slow", 3],
   ["weak-fast", 2],
   ["loud", 1]
  ]
 }
});
