OPD_DATA.add("ddx", {
 "anthrax": {
  "name": "Cutaneous anthrax",
  "page": "anthrax",
  "ask": [
   "Skinned, cut up or ate an animal that was sick or died, or handled hides, in the last 2 weeks?",
   "Began as an itchy bump, then a blister, now a black sore without pain?",
   "Much swelling around it?",
   "Face or neck, fever, hypotension, many blisters? Refer now.",
   "Who else handled the animal?"
  ],
  "exam": ["general", "rash", "nodes"],
  "tests": [
   {
    "test": "pus-swab",
    "supports": "Fluid from a blister, before treatment: ring the laboratory first",
    "against": ""
   },
   {"test": "blood-culture", "supports": "With a fever", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "first-line",
    "dose": {"text": "100 mg twice a day for 7 to 10 days", "calc": null},
    "note": "Start today; do not wait for the result. Do not cut the sore. Notify the DHO and the livestock officer today.",
    "link": "#/drug/doxycycline",
    "avoidIn": {
     "pregnancy": {"action": "hide", "text": "Doxycycline: NEMF pregnancy category D (affects fetal teeth and bone)."},
     "breastfeeding": {"action": "warn", "text": "Doxycycline: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["zoonoses2025", "guide", "neml2025"]
   },
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "first-line",
    "dose": {"text": "500 mg twice a day for 7 to 10 days", "calc": null},
    "note": "In pregnancy the danger of anthrax is greater than that of this medicine: ring the obstetrician.",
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
    "sources": ["zoonoses2025", "guide", "neml2025"]
   },
   {
    "formulary": "PHENOXYMETHYLPENICILLIN (Penicillin V)",
    "formulation": "Phenoxymethylpenicillin 250mg tablet",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 tablets) every 6 hours for 5 days", "calc": null},
    "note": "The STG 2024 choice, for a mild sore. The newer zoonoses guideline prefers the two above.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, give it every 12 to 16 hours."}
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 8 hours for 5 days", "calc": null},
    "note": "The STG's other choice for a mild sore.",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Do not cut or squeeze it. Cover it, wear gloves, burn the dressings. Notify the DHO and the livestock officer the same day; those who touched the animal need medicine for 7 days. The black sore goes on for 1 to 2 weeks even when the treatment works. Face or neck, fever or hypotension: first dose, then refer now.",
  "sources": ["zoonoses2025", "stg2024", "guide"],
  "short": "Cutaneous anthrax",
  "weights": {"rash-itch": 0.15, "fever": 0.1},
  "signs": [
   "anthrax",
   "malignant pustule",
   "dead animal",
   "dead cow",
   "dead yak",
   "dead cattle",
   "dead ox",
   "dead horse",
   "dead sheep",
   "dead goat",
   "dead pig",
   "sick animal",
   "sick cow",
   "sick yak",
   "sick cattle",
   "sick ox",
   "sick horse",
   "sick sheep",
   "sick goat",
   "sick pig",
   "died animal",
   "died cow",
   "died yak",
   "died cattle",
   "died ox",
   "died horse",
   "died sheep",
   "died goat",
   "died pig",
   "animal died",
   "cow died",
   "yak died",
   "cattle died",
   "ox died",
   "horse died",
   "sheep died",
   "goat died",
   "pig died",
   "skinned a",
   "skinned the",
   "skinning",
   "slaughtered",
   "butchered",
   "carcass",
   "raw hide",
   "hides"
  ],
  "look": [
   {"sys": "skin", "text": "Painless, black centre, much swelling round it"}
  ],
  "first": [
   {"test": "pus-swab", "when": "before treatment, ring the laboratory"}
  ],
  "avoid": "Cutting or squeezing a black, painless ulcer",
  "act": {
   "text": "Black, painless ulcer after a sick or dead animal: possible anthrax. Treat now (see Treatment), do not cut it, cover it, notify the district health officer and the livestock officer today",
   "words": ["anthrax", "malignant pustule"],
   "all": [
    ["black", "painless", "black centre", "black sore", "black scab", "eschar"],
    [
     "dead animal",
     "dead cow",
     "dead yak",
     "dead cattle",
     "dead ox",
     "dead horse",
     "dead sheep",
     "dead goat",
     "dead pig",
     "sick animal",
     "sick cow",
     "sick yak",
     "sick cattle",
     "sick ox",
     "sick horse",
     "sick sheep",
     "sick goat",
     "sick pig",
     "died animal",
     "died cow",
     "died yak",
     "died cattle",
     "died ox",
     "died horse",
     "died sheep",
     "died goat",
     "died pig",
     "animal died",
     "cow died",
     "yak died",
     "cattle died",
     "ox died",
     "horse died",
     "sheep died",
     "goat died",
     "pig died",
     "skinned a",
     "skinned the",
     "skinning",
     "slaughtered",
     "butchered",
     "carcass",
     "raw hide",
     "hides"
    ]
   ],
   "only": {
    "complaints": ["rash-itch"]
   }
  },
  "avoidOnly": {
   "sites": ["pus"]
  },
  "finds": [
   ["eschar-swelling", 3]
  ]
 }
});
