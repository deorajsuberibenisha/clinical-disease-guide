OPD_DATA.add("ddx", {
 "vitiligo-dark-marks": {
  "name": "Vitiligo, melasma or post-inflammatory hyperpigmentation",
  "page": "vitiligo",
  "ask": [
   "Milk white, sharp edge, hands, around the mouth and eyes, white hairs in it? Vitiligo.",
   "Brown on both cheeks and forehead, after pregnancy, the pill or sun? Melasma.",
   "Where a rash, burn or pimple was? Marks that fade over months.",
   "Acanthosis nigricans (dark velvety skin on the neck and axillae)? Look for diabetes.",
   "Fairness cream from the shop? It may hold a steroid or mercury."
  ],
  "exam": ["rash", "skin-nerves"],
  "tests": [
   {"test": "tsh", "supports": "Vitiligo", "against": ""},
   {"test": "rbs", "supports": "Dark velvet skin, or vitiligo", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Vitiligo of the face: twice a day, look again after 2 months", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% ointment (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Vitiligo elsewhere: once or twice a day, look again after 2 months", "calc": null},
    "note": "Stop when the skin gets thin. Not on dark marks or melasma.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Not catching, not dangerous, and not leprosy when it feels normally. Sun hat and sunscreen (bought): white skin burns, and sun darkens the brown marks. No fairness creams. Wide or fast vitiligo: dermatology.",
  "sources": ["stg2024", "guide"],
  "short": "Vitiligo or hyperpigmentation",
  "weights": {"rash-itch": 0.6},
  "signs": ["vitiligo", "melasma", "chloasma", "milk white", "milky white", "acanthosis nigricans"],
  "look": [
   {"sys": "skin", "text": "Milk white, sharp edge, no scale; or brown on both cheeks"},
   {"sys": "cns", "text": "It feels normally"}
  ],
  "first": [],
  "avoid": null,
  "against": ["numb", "no feeling", "loss of sensation"],
  "finds": [
   ["milk-white", 3],
   ["brown-cheek", 3],
   ["patch-feels", 2]
  ]
 }
});
