OPD_DATA.add("ddx", {
 "slipped-hip": {
  "name": "Slipped capital femoral epiphysis (SCFE)",
  "page": "hip-child",
  "ask": [
   "10 to 16 years with a limp, and pain in the hip, thigh or only the knee?",
   "Foot turned out? Leg shorter?",
   "Does the hip turn out by itself when bent?",
   "Cannot stand on it at all? An emergency."
  ],
  "exam": ["general", "joint", "limb"],
  "tests": [
   {
    "test": "xray-joint",
    "supports": "BOTH hips, front and frog-leg: the ball has slid off the neck",
    "against": "The front view alone misses early slips"
   },
   {"test": "tsh", "supports": "Under 10 or over 16, or short", "against": ""}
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
    "note": "For pain, while they are moved lying down.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "No more steps: a wheelchair or stretcher. X-ray both hips and refer to the orthopaedic surgeon the same day.",
  "sources": ["guide", "murtagh-ch53"],
  "short": "Slipped femoral epiphysis (SCFE)",
  "weights": {"joint-pain": 0.3, "fever": -1},
  "signs": ["scfe", "sufe", "slipped epiphysis"],
  "look": [
   {"sys": "msk", "text": "Foot turned out, hip turns out as it bends"}
  ],
  "first": [
   {"test": "xray-joint", "when": "both hips, front and frog-leg"}
  ],
  "avoid": "Letting a teenager with a painful hip walk before the X-ray",
  "act": {
   "text": "Aged 10 to 16 with a limp: possible slipped hip. No more steps, X-ray both hips, refer today",
   "words": ["scfe", "sufe", "slipped epiphysis"],
   "all": [
    [
     "limp",
     "limping",
     "limps",
     "cannot walk",
     "unable to walk",
     "not able to walk",
     "cannot bear weight",
     "turned out"
    ],
    ["hip", "hips", "groin"]
   ],
   "sites": ["hip", "hip-injury"],
   "only": {
    "complaints": ["joint-pain"]
   }
  },
  "toAge": 18,
  "avoidOnly": {
   "sites": ["hip", "hip-injury"]
  },
  "finds": [
   ["foot-out", 3],
   ["hip-out", 3],
   ["limp", 1],
   ["hip-in", 2]
  ]
 }
});
