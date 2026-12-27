OPD_DATA.add("ddx", {
 "lice": {
  "name": "Pediculosis (head, body or pubic lice)",
  "page": null,
  "ask": [
   "Itch behind the ears and at the neck, nits stuck to the hair?",
   "School, hostel, monastery, sharing combs, caps or beds?",
   "Itch of the body with lice in the seams of the clothes?",
   "Pubic lice: a new partner? Test for syphilis and HIV."
  ],
  "exam": ["scalp-nails", "rash", "nodes"],
  "tests": [
   {"test": "syphilis", "supports": "Pubic lice", "against": ""},
   {"test": "hiv-rapid", "supports": "Pubic lice", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PERMETHRIN",
    "formulation": "Permethrin 5% cream (60g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Head lice: on dry hair and scalp overnight, wash off; again on day 9", "calc": null},
    "note": "Off label: the NEML stocks this cream for scabies, and the head-lice strength (1%) is bought. Pubic lice: on the hair of the groin, axillae and thighs.",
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
    "sources": ["cdc-lice", "neml2025"]
   },
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg at night for a few days", "calc": null},
    "note": "For the itch.",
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
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Comb wet, soapy hair with a fine comb from the scalp out, every 3 to 4 days for 2 weeks, until none are found twice. Look at everyone in the house and treat those with live lice. No need to shave. Body lice live in the clothes: hot wash, iron the seams, clean clothes. Never kerosene or insecticide.",
  "sources": ["cdc-lice", "murtagh-ch112", "neml2025"],
  "short": "Pediculosis (lice)",
  "weights": {"rash-itch": 1.0, "vaginal-discharge": 0.15},
  "signs": ["lice", "louse", "nits", "pediculosis"],
  "look": [
   {"sys": "head", "text": "Nits behind the ears and at the nape"},
   {"sys": "skin", "text": "Seams of the clothes; pubic hair"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["nits", 3]
  ]
 }
});
