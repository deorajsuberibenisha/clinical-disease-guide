OPD_DATA.add("ddx", {
 "open-angle-glaucoma": {
  "name": "Primary open-angle glaucoma",
  "page": "glaucoma",
  "ask": [
   "Bumps into things, misses steps?",
   "A parent, brother or sister with glaucoma?",
   "Steroid drops, tablets or inhaler for months?",
   "Drops from the eye unit, still used every day?"
  ],
  "exam": ["eyes", "fundi"],
  "tests": [
   {
    "test": "iop",
    "supports": "Family, over 40, or a large cup",
    "against": "Normal pressure does not exclude it"
   }
  ],
  "treatment": [
   {
    "formulary": "TIMOLOL MALEATE",
    "formulation": "Timolol maleate 0.5% eye drop (5mL)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 drop in each affected eye twice a day, for life", "calc": null},
    "note": "Started by the eye team; you may refill it. Not with asthma, COPD, bradycardia or heart block: the drops are absorbed (NEMF). Stocked from DH.",
    "link": "#/drug/timolol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Refer within weeks. What is lost does not come back; drops keep the rest. Brothers, sisters and children need a check.",
  "sources": ["guide", "neml2025", "murtagh-ch65"],
  "short": "Open-angle glaucoma",
  "weights": {"eye": 0.8},
  "signs": ["open angle glaucoma", "chronic glaucoma", "large cup", "cupped disc", "cup disc ratio"],
  "look": [
   {"sys": "eyes", "text": "Large cup in the disc, side vision lost"}
  ],
  "first": [
   {"test": "iop", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["cup", 3],
   ["fields", 1]
  ]
 }
});
