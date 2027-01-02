OPD_DATA.add("ddx", {
 "diabetic-neuropathy": {
  "name": "Diabetic neuropathy",
  "page": "diabetic-neuropathy",
  "ask": [
   "Both feet, toes first, for months, worse at night?",
   "Burns, cuts or hot stone bath not felt?",
   "Faint on standing, gastroparesis, impotence?",
   "One leg, sudden, or weak: not this. Think of stroke, a root, a cold limb."
  ],
  "exam": ["sensory", "leg-nerves", "skin-nerves", "limb", "skin"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "hba1c", "supports": "", "against": ""},
   {"test": "rft", "supports": "", "against": ""},
   {"test": "vitamin-b12", "supports": "On metformin for years", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "AMITRIPTYLINE",
    "formulation": "Amitriptyline 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "12.5 mg (half a tablet) at bedtime; 25 mg after a week if needed", "calc": null},
    "note": "Burning pain at night. Not after a recent MI or with a heart rhythm problem, a distended bladder that does not empty, or glaucoma. Less in older people: falls.",
    "link": "#/drug/amitriptyline",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Amitriptyline: NEMF pregnancy category C; only when clearly needed."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "GABAPENTIN",
    "formulation": "Gabapentin 300mg capsule",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "300 mg at night on day 1, 300 mg twice on day 2, then 300 mg 3 times a day", "calc": null},
    "note": "Nerve pain that amitriptyline does not hold, or when it cannot be given. Sleepy: no driving. Do not stop it suddenly. Stocked from DH.",
    "link": "#/drug/gabapentin",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Gabapentin: the NEMF advises caution in pregnancy and breastfeeding."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: caution in renal impairment: smaller doses, further apart."
     }
    ],
    "sources": ["neml2025", "guide"]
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
  "noFirstLineVerdict": "Bring the sugar down: that is the treatment. Show them: look at the soles every day, never barefoot, no hot stone bath or heater for the feet, shoes that fit, and the foot checked at every visit. Ulcer, or a cold foot: refer.",
  "sources": ["guide", "neml2025", "murtagh-ch22"],
  "short": "Diabetic neuropathy",
  "weights": {"limb-weakness": 1.8},
  "signs": ["diabetic neuropathy"],
  "look": [
   {"sys": "cns", "text": "Cotton wool and pin from the toes up; ankle reflexes"},
   {"sys": "skin", "text": "Between the toes and the soles: ulcer, burn"},
   {"sys": "cvs", "text": "Foot pulses"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "hba1c", "when": null}
  ],
  "avoid": "Hot stone bath, heaters and barefoot walking with peripheral neuropathy",
  "avoidOnly": {
   "sites": ["feet", "leg"]
  },
  "finds": [
   ["no-vibration", 2],
   ["glove", 3],
   ["ankle-jerk", 2],
   ["dark-folds", 1],
   ["wound", 1]
  ]
 }
});
