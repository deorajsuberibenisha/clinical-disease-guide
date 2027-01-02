OPD_DATA.add("ddx", {
 "coloured-urine": {
  "name": "Pigmenturia (food or drugs) or rhabdomyolysis",
  "page": "haematuria-adult",
  "ask": [
   "Beetroot, rifampicin (orange-red), nitrofurantoin or metronidazole (brown), or vitamins (yellow)?",
   "Too little water, heat or hard work? Then it is only concentrated.",
   "Dark after a crush, a seizure, heat, a very long climb or a snake bite, with myalgia? The kidneys are at risk.",
   "Pale or yellow after a medicine or broad beans (G6PD deficiency)?",
   "Is it the period, and not the urine?"
  ],
  "exam": ["general", "hydration", "msk", "skin", "eyes"],
  "tests": [
   {
    "test": "urine-re",
    "supports": "Dipstick positive for blood, but no red cells under the microscope: muscle or broken red cells",
    "against": "Red cells: real bleeding"
   },
   {"test": "ck", "supports": "Over 1,000: rhabdomyolysis", "against": ""},
   {"test": "rft", "supports": "High creatinine and potassium", "against": ""},
   {"test": "cbc", "supports": "Falling Hb: red cells breaking", "against": ""},
   {"test": "lft", "supports": "Jaundice", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Rhabdomyolysis: 1 to 2 L IV fast, then 200 to 300 mL an hour", "calc": null},
    "note": "Aim for about 200 mL of urine an hour, watch for overload, check the potassium and an ECG, and refer (this guide's rhabdomyolysis chapter).",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Colour from food or a medicine is harmless: explain, and test again after it is stopped. Drink enough to keep the urine pale. Do not stop TB treatment for it.",
  "sources": ["guide", "murtagh-ch64"],
  "short": "Pigmenturia or rhabdomyolysis",
  "weights": {"urine-symptoms": 0.7, "fever": 0.1},
  "signs": ["rifampicin", "beetroot", "crush injury", "crushed", "g6pd"],
  "look": [
   {"sys": "msk", "text": "Swollen, tense, tender muscles"},
   {"sys": "eyes", "text": "Pallor, jaundice"}
  ],
  "first": [
   {"test": "urine-re", "when": null},
   {
    "test": "ck",
    "when": "myalgia",
    "needs": [
     "muscle pain",
     "sore muscles",
     "myalgia",
     "crush",
     "crushed",
     "seizure",
     "seizures",
     "fits",
     "heat stroke",
     "snake bite"
    ]
   }
  ],
  "avoid": null,
  "act": {
   "text": "Dark or red urine after a crush, a seizure, heat or a snake bite: IV fluids now (see Treatment), potassium, ECG, RFT, clotting; refer",
   "words": ["rhabdomyolysis"],
   "all": [
    [
     "dark",
     "red urine",
     "cola",
     "coke",
     "brown urine",
     "black urine",
     "tea coloured",
     "blood in urine",
     "blood in the urine",
     "haematuria",
     "hematuria",
     "little urine",
     "no urine"
    ],
    [
     "crush",
     "crushed",
     "landslide",
     "buried",
     "found lying",
     "heat stroke",
     "electric shock",
     "electrocuted",
     "fits",
     "seizure",
     "seizures",
     "convulsion",
     "snake bite",
     "snakebite",
     "snake"
    ]
   ],
   "only": {
    "complaints": ["urine-symptoms"]
   },
   "sameAs": "crush-injury"
  },
  "finds": [
   ["muscles-tense", 3],
   ["pallor", 1],
   ["jaundice", 2],
   ["urine-dark", 2]
  ]
 }
});
