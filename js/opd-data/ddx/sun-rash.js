OPD_DATA.add("ddx", {
 "sun-rash": {
  "name": "Sunburn or photodermatitis",
  "page": "photodermatoses",
  "ask": [
   "Only face, neck, V of the chest, backs of the hands; clear under the chin and clothes?",
   "New medicine: doxycycline, hydrochlorothiazide, co-trimoxazole, NSAID, griseofulvin?",
   "Itchy papules each spring? Plant juice, then sun?",
   "Cheeks, painful mouth, arthralgia, hair loss? Lupus.",
   "Snow or high places, sore eyes?"
  ],
  "exam": ["rash", "mouth-genitals", "joint"],
  "tests": [
   {"test": "ana", "supports": "Cheeks, joints, oral ulcers", "against": ""},
   {"test": "cbc", "supports": "The same", "against": ""},
   {"test": "urine-re", "supports": "The same", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% ointment (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Body: twice a day for 1 week", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Face: twice a day for 1 week", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg once a day while it itches", "calc": null},
    "note": "",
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
    "sources": ["guide"]
   },
   {
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "On peeling or burnt skin, after cooling with water", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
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
    "note": "For the pain of a sunburn.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "DOXYCYCLINE",
    "formulation": "Doxycycline 100mg capsule",
    "classes": ["tetracycline"],
    "role": "avoid",
    "dose": {"text": "Stop doxycycline, or any medicine that brings it on", "calc": null},
    "note": "The rash comes back with the sun while they take it.",
    "link": "#/drug/doxycycline",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Wide hat, long sleeves, collar, shade from 10 to 3; sunscreen SPF 30 or more (bought). Cool wet cloths for a burn. Change the medicine if one fits.",
  "sources": ["guide", "murtagh-ch112"],
  "short": "Sunburn or photodermatitis",
  "weights": {"rash-itch": 0.7},
  "signs": [
   "sunburn",
   "sun burn",
   "sunburnt",
   "photodermatitis",
   "photosensitivity",
   "polymorphic light eruption",
   "sun allergy"
  ],
  "look": [
   {"sys": "skin", "text": "Stops at the collar and cuffs; clear under the chin"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["light", 3],
   ["butterfly", 1]
  ]
 }
});
