OPD_DATA.add("ddx", {
 "limb-ischaemia": {
  "name": "Acute limb ischaemia",
  "page": "acute-limb-ischaemia",
  "ask": [
   "Painful, pale, cold, no pulse, numb, cannot move: how many, since what hour?",
   "Irregular pulse, rheumatic valve, MI? An embolus.",
   "Calf pain on walking for months, smoker? A clot on a narrow artery.",
   "Calf hard, fixed blue patches? It may be too late to save."
  ],
  "exam": ["general", "limb", "pulse", "heart", "motor", "sensory"],
  "tests": [
   {"test": "ecg", "supports": "Atrial fibrillation", "against": ""},
   {"test": "limb-doppler", "supports": "", "against": ""},
   {"test": "rft", "supports": "Potassium, kidneys", "against": ""},
   {"test": "ck", "supports": "", "against": ""},
   {"test": "blood-group", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "HEPARIN (Unfractionated)",
    "formulation": "Heparin 5000 IU/mL injection (5mL) vial",
    "classes": [],
    "role": "severe",
    "dose": {"text": "70 to 100 units/kg IV at once (about 5,000 units, 1 mL), on the word of the surgeon", "calc": null},
    "note": "Stocked at RRH and NRH only: do not hold the journey for it. Not with bleeding, a stroke, or a dissection of the aorta.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "cirse2026", "neml2025"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "The pain is severe.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["guide"]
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
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "6 hours to save the limb: ring the surgeon at JDWNRH or the regional hospital now, and send. Nil by mouth, limb level with the bed, loose cotton wool round it. No heat, no ice, no raising, no massage.",
  "sources": ["guide", "cirse2026"],
  "short": "Acute limb ischaemia",
  "weights": {"limb-weakness": 0.7},
  "signs": [
   "acute limb ischaemia",
   "acute limb ischemia",
   "limb ischaemia",
   "limb ischemia",
   "pulseless limb",
   "pulseless leg",
   "pulseless arm"
  ],
  "look": [
   {"sys": "cvs", "text": "Every pulse of both sides; irregular pulse, murmur"},
   {"sys": "msk", "text": "Cold up to where? Calf hard, toes move?"},
   {"sys": "cns", "text": "Light touch on the toes or fingers"}
  ],
  "first": [
   {"test": "ecg", "when": null}
  ],
  "avoid": "Heat, ice, raising the limb, or waiting for a scan",
  "act": {
   "text": "Cold, pale or pulseless limb: acute limb ischaemia, 6 hours to save it. Feel every pulse, ECG, nil by mouth, limb level and padded, no heat. Ring the surgeon and refer now (see Treatment)",
   "words": [
    "acute limb ischaemia",
    "acute limb ischemia",
    "limb ischaemia",
    "limb ischemia",
    "pulseless limb",
    "pulseless leg",
    "pulseless arm"
   ],
   "all": [],
   "sites": ["cold"],
   "only": {
    "complaints": ["limb-weakness"]
   },
   "unless": [
    "snow",
    "frostbite",
    "raynaud",
    "raynauds",
    "chilblain",
    "chilblains",
    "in cold water",
    "in cold weather",
    "in winter",
    "for years",
    "since years",
    "since childhood"
   ],
   "more": [
    {
     "text": "Cold, pale or pulseless limb: acute limb ischaemia, 6 hours to save it. Feel every pulse, ECG, nil by mouth, limb level and padded, no heat. Ring the surgeon and refer now (see Treatment)",
     "only": {
      "complaints": ["limb-weakness"]
     },
     "unless": ["snow", "frostbite"],
     "sites": ["limb", "leg", "hand", "feet", "legs"],
     "all": [
      ["cold", "coldness", "mottled"],
      ["sudden", "suddenly", "painful", "severe pain", "since morning", "pale", "pallor", "white", "blue"]
     ]
    },
    {
     "text": "Cold, pale or pulseless limb: acute limb ischaemia, 6 hours to save it. Feel every pulse, ECG, nil by mouth, limb level and padded, no heat. Ring the surgeon and refer now (see Treatment)",
     "only": {
      "complaints": ["limb-weakness"]
     },
     "sites": ["limb", "leg", "hand", "feet", "legs"],
     "all": [
      ["no pulse", "pulse not felt", "absent pulse", "pulse absent", "pulses absent", "pulseless"]
     ]
    }
   ]
  },
  "avoidOnly": {
   "sites": ["cold"]
  },
  "finds": [
   ["no-pulse", 3],
   ["cold-limb", 3],
   ["irregular", 2],
   ["numb-beyond", 2],
   ["weak-beyond", 2],
   ["murmur-as", 1]
  ]
 }
});
