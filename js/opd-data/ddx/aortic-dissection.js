OPD_DATA.add("ddx", {
 "aortic-dissection": {
  "name": "Acute aortic dissection",
  "page": "aortic-aneurysm-dissection",
  "ask": [
   "Sudden, tearing, at its worst from the first minute, in the chest or between the shoulder blades?",
   "Hypertension, pregnancy, or a tall thin person with long fingers (Marfan)?",
   "BP or pulse different in the two arms?",
   "Syncope, weak arm or leg, abdominal pain?"
  ],
  "exam": ["general", "heart", "chest", "cns", "leg-nerves", "abdomen"],
  "tests": [
   {"test": "ecg", "supports": "Often normal", "against": "An MI can come with it"},
   {"test": "cxr", "supports": "Wide shadow around the aorta", "against": "Normal in many"},
   {"test": "ct-aorta", "supports": "Shows it", "against": ""},
   {"test": "rft", "supports": "Before the CT, if it does not delay it", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "Pain drives the BP up: treat it first.",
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
    "formulary": "LABETALOL",
    "formulation": "Labetalol 5mg/mL injection (20mL) vial",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "20 mg (4 mL) IV over 2 minutes, then 40 mg (8 mL) to 80 mg (16 mL) every 10 minutes; 300 mg at most",
     "calc": null
    },
    "note": "Aim for a pulse of about 60 and a systolic BP of 100 to 120, while they stay awake and pass urine. Not with asthma, bradycardia, heart block or heart failure (NEMF).",
    "link": "#/drug/labetalol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "ASPIRIN",
    "formulation": "Aspirin 75mg enteric coated tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No aspirin, clopidogrel or heparin", "calc": null},
    "note": "Given for an MI, they can kill here. Check both arms first.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Two IV lines, oxygen if the SpO₂ is low, blood group and cross-match, and refer now: surgery or close BP control at a referral hospital.",
  "sources": ["guide", "neml2025"],
  "short": "Aortic dissection",
  "weights": {
   "back-pain": 0.4,
   "abdominal-pain": 0.3,
   "fever": -2,
   "chest-pain": 0.6,
   "dizziness": 0.1,
   "limb-weakness": 0.15
  },
  "signs": [
   "tearing",
   "ripping",
   "bp different in the arms",
   "bp different in both arms",
   "unequal pulses",
   "pulse deficit"
  ],
  "look": [
   {"sys": "cvs", "text": "BP in both arms, all pulses, a new murmur"}
  ],
  "first": [
   {"test": "ecg", "when": null},
   {"test": "cxr", "when": null}
  ],
  "avoid": "Aspirin or heparin until the BP has been taken in both arms",
  "act": {
   "text": "Possible dissection: BP in both arms, lower the pulse and the BP (see Treatment), refer now for a CT aortogram",
   "words": [
    "tearing",
    "ripping",
    "bp different in the arms",
    "bp different in both arms",
    "unequal pulses",
    "pulse deficit"
   ],
   "only": {
    "complaints": ["back-pain", "chest-pain", "dizziness", "fits"]
   },
   "more": [
    {
     "text": "Tearing chest or back pain and then a weak, numb or cold limb: possible dissection. BP and pulses in both arms, no anticoagulant, refer now for a CT aortogram",
     "only": {
      "complaints": ["limb-weakness"]
     },
     "all": [
      ["tearing", "tearing pain", "sudden chest pain", "severe chest pain", "severe back pain", "sudden back pain"],
      [
       "sudden",
       "suddenly",
       "sudden chest pain",
       "sudden back pain",
       "tearing",
       "tearing pain",
       "cold",
       "no pulse"
      ]
     ],
     "sites": ["limb", "legs", "leg", "stroke", "cold", "hand"]
    }
   ]
  },
  "avoidOnly": {
   "sites": ["upper"],
   "complaints": ["chest-pain"]
  },
  "finds": [
   ["arm-diff", 3],
   ["pulses-unequal", 3],
   ["murmur-ar", 3],
   ["muffled", 1],
   ["clammy", 1],
   ["hemiparesis", 1]
  ],
  "often": "compare the BP in both arms and get a chest X-ray; refer on the story"
 }
});
