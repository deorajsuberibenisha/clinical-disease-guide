OPD_DATA.add("ddx", {
 "psoriasis": {
  "name": "Psoriasis",
  "page": "psoriasis",
  "ask": [
   "Thick red patches with silver scale on elbows, knees, scalp, lower back?",
   "Pitted or lifting nails, stiff or swollen fingers?",
   "Others in the family? Sore throat 2 weeks before many small spots?",
   "Beta-blocker, lithium, antimalarial, or steroid tablets just stopped?",
   "Flat purple itchy papules on the wrists, white lines in the mouth? Lichen planus: refer."
  ],
  "exam": ["rash", "scalp-nails", "joint"],
  "tests": [
   {"test": "hiv-rapid", "supports": "Sudden and severe", "against": ""},
   {"test": "syphilis", "supports": "Palms and soles, or small spots all over", "against": ""},
   {"test": "skin-biopsy", "supports": "Not sure", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% ointment (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Body: twice a day for 2 to 4 weeks, then less often", "calc": null},
    "note": "Refer: over a tenth of the skin, face, hands or genitals, painful joints, or no better after 4 weeks. Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "Face and folds: twice a day for up to 2 weeks", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "2 to 3 times a day, thick on the scale", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "COAL TAR",
    "formulation": "Coal tar solution 20% (400mL) bottle",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5% tar with 6% salicylic acid in soft paraffin, at night on thick patches", "calc": null},
    "note": "Made up by the pharmacy. Not on the face, folds or genitals. It stains and smells.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid tablets or injections", "calc": null},
    "note": "When they stop, it can come back as pustules or red skin all over.",
    "link": "#/drug/prednisolone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "For life, not catching, and it can be kept quiet. Refer: over a tenth of the skin, face, hands or genitals, painful joints, or no better after 4 weeks. Less ara, no smoking.",
  "sources": ["stg2024", "neml2025", "guide", "murtagh-ch112"],
  "short": "Psoriasis",
  "weights": {"rash-itch": 1.4, "joint-pain": 0.3, "vaginal-discharge": 0.1},
  "signs": [
   "psoriasis",
   "psoriatic",
   "silvery",
   "silver scale",
   "silver scales",
   "pitted nails",
   "nail pitting",
   "auspitz",
   "lichen planus"
  ],
  "look": [
   {"sys": "skin", "text": "Elbows, knees, lower back: thick silver scale"},
   {"sys": "head", "text": "Scalp; pitted nails"},
   {"sys": "msk", "text": "Swollen fingers"}
  ],
  "first": [],
  "avoid": "Steroid tablets or injections in psoriasis",
  "against": ["blisters", "vesicles"],
  "finds": [
   ["silver", 3],
   ["extensor", 3],
   ["nails-pit", 3],
   ["scalp-scale", 2],
   ["dactylitis", 2]
  ]
 }
});
