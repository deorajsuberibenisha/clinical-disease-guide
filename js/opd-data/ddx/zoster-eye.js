OPD_DATA.add("ddx", {
 "zoster-eye": {
  "name": "Herpes zoster ophthalmicus",
  "page": "herpes-zoster-ophthalmicus",
  "ask": [
   "Burning pain on one side of the forehead, then vesicles?",
   "Vesicles on the side or tip of the nose? The eye is likely involved.",
   "Red eye, photophobia, less vision?",
   "Under 50? HIV test."
  ],
  "exam": ["eyes", "skin", "cranial"],
  "tests": [
   {"test": "fluorescein", "supports": "Every one", "against": ""},
   {"test": "hiv-rapid", "supports": "Under 50, or widespread", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ACYCLOVIR",
    "formulation": "Acyclovir 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "800 mg (2 tablets) 5 times a day for 7 days", "calc": null},
    "note": "Best within 3 days of the rash; later too when the eye is involved or new vesicles come. Plenty of water. Stocked from DH.",
    "link": "#/drug/aciclovir",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 25,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 25, 800 mg every 8 hours; under 10, 800 mg every 12 hours."
     }
    ],
    "sources": ["guide", "neml2025"]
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
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "AMITRIPTYLINE",
    "formulation": "Amitriptyline 25mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "12.5 mg (half a tablet) at bedtime; 25 mg after a week if needed", "calc": null},
    "note": "Pain that keeps them awake, or stays after the rash. Not after a recent MI or with a heart rhythm problem, a distended bladder that does not empty, or glaucoma. Less in older people: falls.",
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
    "formulary": "PREDNISOLONE ACETATE",
    "formulation": "Prednisolone acetate 1% eye drop (5mL)",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid drops without a slit lamp", "calc": null},
    "note": "They make herpes, fungus and bacteria worse, and raise the eye pressure.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "The antiviral starts today. Aciclovir is stocked from DH: refer the same day. A red, painful or blurred eye: eye team the same day.",
  "sources": ["guide", "neml2025", "stg2024", "murtagh-ch40"],
  "short": "Herpes zoster ophthalmicus",
  "weights": {"eye": 0.4},
  "signs": [
   "zoster ophthalmicus",
   "herpes zoster ophthalmicus",
   "hzo",
   "ophthalmic zoster",
   "shingles of the eye",
   "shingles near the eye",
   "shingles near eye",
   "shingles in the eye",
   "shingles around the eye",
   "zoster near eye",
   "shingles on forehead and eye"
  ],
  "look": [
   {"sys": "skin", "text": "One side of the forehead, up to the midline; tip of the nose"},
   {"sys": "eyes", "text": "Red? Cornea with fluorescein"}
  ],
  "first": [
   {"test": "hiv-rapid", "when": "under 50"}
  ],
  "avoid": null,
  "act": {
   "text": "Vesicles on the forehead or nose with an eye complaint: herpes zoster ophthalmicus. Antiviral and eye team today; no steroid drops",
   "words": [
    "zoster ophthalmicus",
    "herpes zoster ophthalmicus",
    "hzo",
    "ophthalmic zoster",
    "shingles of the eye",
    "shingles near the eye",
    "shingles near eye",
    "shingles in the eye",
    "shingles around the eye",
    "zoster near eye",
    "shingles on forehead and eye",
    "vesicles on forehead",
    "blisters on forehead",
    "vesicles on the forehead",
    "blisters on the forehead",
    "vesicles on nose",
    "vesicles on the nose",
    "blisters on nose",
    "blisters on the nose",
    "vesicles on the tip of the nose",
    "vesicles on tip of nose",
    "blisters on the tip of the nose",
    "vesicles near the eye",
    "blisters near the eye",
    "blisters near eye",
    "blisters around the eye",
    "blisters around eye",
    "blisters on eyelid",
    "blisters on the eyelid",
    "vesicles on eyelid",
    "rash with vesicles on forehead",
    "rash on one side of forehead",
    "zoster ophthalmicus",
    "herpes zoster ophthalmicus",
    "hzo",
    "ophthalmic zoster",
    "shingles of the eye",
    "shingles near the eye",
    "shingles near eye",
    "shingles in the eye",
    "shingles around the eye",
    "zoster near eye",
    "shingles on forehead and eye"
   ],
   "only": {
    "complaints": ["eye"]
   }
  },
  "finds": [
   ["zoster-lid", 3],
   ["red-one", 2],
   ["white-spot", 1]
  ]
 }
});
