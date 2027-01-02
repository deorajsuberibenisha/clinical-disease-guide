OPD_DATA.add("ddx", {
 "neuropathy": {
  "name": "Peripheral neuropathy (toxic or metabolic)",
  "page": "neuropathy-adult",
  "ask": [
   "Both feet then hands, like socks and gloves?",
   "TB medicine, chemotherapy, HIV treatment, phenytoin, metronidazole for weeks?",
   "Alcohol, renal failure, HIV, thyroid?",
   "Battery, paint, solder, glue, pesticide at work?",
   "Quick, or weak more than numb? Guillain-Barré."
  ],
  "exam": ["general", "sensory", "motor", "leg-nerves", "skin-nerves"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "cbc", "supports": "High MCV: B12, alcohol", "against": ""},
   {"test": "rft", "supports": "", "against": ""},
   {"test": "tsh", "supports": "", "against": ""},
   {"test": "hiv-rapid", "supports": "", "against": ""},
   {"test": "syphilis", "supports": "", "against": ""},
   {"test": "vitamin-b12", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PYRIDOXINE (Vitamin B ) 6",
    "formulation": "Pyridoxine (Vitamin B6) 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "On isoniazid and already numb: 50 mg (2 tablets) 3 times a day. To prevent it: 25 mg (1 tablet) once a day",
     "calc": null
    },
    "note": "Keep 12 hours between it and the TB tablets, as the TB programme asks. Long courses of large doses harm the nerves themselves. Stocked from DH.",
    "link": "#/drug/pyridoxine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "THIAMINE (VITAMIN B1)",
    "formulation": "Thiamine (Vitamin B1) 75mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Drinks or eats poorly: 75 mg (1 tablet) 2 to 3 times a day, for up to 3 months", "calc": null},
    "note": "",
    "link": "#/drug/thiamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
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
   }
  ],
  "noFirstLineVerdict": "Find the cause and stop it: that is the treatment. Do not stop TB medicine alone: ring the TB programme. No cause, weakness, or worse within weeks: refer to the physician.",
  "sources": ["guide", "murtagh-ch22", "neml2025", "stg2024"],
  "short": "Peripheral neuropathy (toxic or metabolic)",
  "weights": {"limb-weakness": 1.6},
  "signs": ["glove and stocking", "polyneuropathy", "isoniazid neuropathy"],
  "look": [
   {"sys": "cns", "text": "Socks and gloves? Ankle reflexes; thick nerves"},
   {"sys": "general", "text": "Alcohol, pallor, weight"},
   {"sys": "ent", "text": "Blue line on the gums: lead"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "cbc", "when": null},
   {"test": "hiv-rapid", "when": null}
  ],
  "avoid": "Stopping TB medicine without the TB programme",
  "avoidOnly": {
   "sites": ["feet", "hand"]
  },
  "finds": [
   ["glove", 3],
   ["ankle-jerk", 2],
   ["reflex-lost", 2],
   ["gum-black", 2],
   ["romberg", 1],
   ["foot-drop", 1]
  ]
 }
});
