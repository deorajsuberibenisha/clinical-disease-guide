OPD_DATA.add("ddx", {
 "scabies": {
  "name": "Scabies",
  "page": "scabies-adult",
  "ask": [
   "Worse at night, and others itching at home, in the hostel, barracks or monastery?",
   "Finger webs, wrists, axillae, waist, buttocks, nipples, genitals?",
   "Treated before? With what, how, and was everyone treated the same night?",
   "Yellow crusts or pus on top?",
   "Thick crusts, HIV, steroids, very old or bed-bound? Crusted scabies: refer."
  ],
  "exam": ["general", "rash", "scabies-places"],
  "tests": [
   {"test": "hiv-rapid", "supports": "Thick crusts, or it keeps coming back", "against": ""},
   {"test": "urine-re", "supports": "Sores with pus and facial puffiness or dark urine", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PERMETHRIN",
    "formulation": "Permethrin 5% cream (60g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Whole body in the evening, also scalp, face and ears (not eyes or mouth); leave on overnight (8 to 14 hours), wash off; again after 1 week",
     "calc": null
    },
    "note": "The whole household on the same night, itching or not. Also between fingers and toes, under the nails, the umbilicus, buttocks and genitals. Put it on again after washing the hands. Wash clothes and bedding hot, or shut them in a bag for 3 days. The itch can go on for 2 to 4 weeks after a cure. It can be used in pregnancy (NEMF category B).",
    "link": "#/drug/permethrin",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "Permethrin: the NEMF advises care in breastfeeding. Wash the breasts before a feed, then put it on again."
     },
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "SULPHUR (precipitated/sublime)",
    "formulation": "Sulphur sublime 99.9% w/w powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10% ointment, whole body once a day for 3 days; again after 1 week", "calc": null},
    "note": "The pharmacy mixes it into soft paraffin. When there is no permethrin, or the itch and burrows are back after two proper treatments. Seizures pregnancy.",
    "link": "#/drug/sulphur_oint",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg at night for 1 to 2 weeks", "calc": null},
    "note": "For the itch. It does not kill the mites.",
    "link": "#/drug/cetirizine",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Cetirizine: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "Cetirizine: half the dose (5 mg) when CrCl is under 30 (this guide's cetirizine card)."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Twice a day for 1 week, on itchy lumps that stay", "calc": null},
    "note": "Only once both treatments are done.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% ointment (15g) tube",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid cream before the mites are killed", "calc": null},
    "note": "It calms the itch, and the mites spread.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Everyone on the same night, twice, one week apart. Wash clothes and bedding in hot water and dry them in the sun, or shut them in a bag for 3 days. The itch can go on for 2 to 4 weeks after a cure: look for new burrows before treating again. With pus on it, treat that too. Crusted scabies: separate and refer.",
  "sources": ["stg2024", "neml2025", "guide", "murtagh-ch111"],
  "short": "Scabies",
  "weights": {"rash-itch": 2.9, "vaginal-discharge": 0.2},
  "signs": ["scabies", "scabes", "scabbies", "burrow", "burrows", "finger webs", "web spaces", "crusted scabies"],
  "look": [
   {"sys": "skin", "text": "Burrows and bumps: webs, wrists, waist, buttocks, nipples, genitals"},
   {"sys": "general", "text": "Others with scratch marks"}
  ],
  "first": [
   {
    "test": "hiv-rapid",
    "when": "thick crusts",
    "needs": ["crusted scabies", "thick crusts", "norwegian"]
   }
  ],
  "avoid": "Treating one person: the whole household on the same night, or it comes back",
  "against": ["no itch", "no itching", "not itchy", "does not itch", "painful rash", "rash painful", "burning rash"],
  "avoidOnly": {
   "complaints": ["rash-itch"],
   "notSites": [
    "pus",
    "blisters",
    "pale",
    "dark",
    "purple",
    "spots",
    "face",
    "bite",
    "scalp",
    "anus",
    "sun",
    "wheals",
    "scaly"
   ]
  },
  "finds": [
   ["burrow", 3],
   ["burrows", 3],
   ["webs", 3],
   ["waist-bumps", 2],
   ["genital-bumps", 3]
  ]
 }
});
