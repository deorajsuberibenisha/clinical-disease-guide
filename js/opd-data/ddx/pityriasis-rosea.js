OPD_DATA.add("ddx", {
 "pityriasis-rosea": {
  "name": "Pityriasis rosea",
  "page": "pityriasis-rosea",
  "ask": [
   "One bigger oval patch first, then many smaller ones a week or two later?",
   "On the trunk, along the ribs, with a fine scale inside the edge?",
   "Palms and soles too, a sore weeks ago, a new partner? Syphilis: test."
  ],
  "exam": ["rash", "mouth-genitals", "nodes"],
  "tests": [
   {
    "test": "syphilis",
    "supports": "Every adult with this rash",
    "against": "A negative test makes syphilis unlikely"
   },
   {"test": "hiv-rapid", "supports": "With the syphilis serology", "against": ""}
  ],
  "treatment": [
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
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% ointment (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Twice a day for 1 to 2 weeks, on the itchy patches", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CALAMINE",
    "formulation": "Calamine powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Lotion made up by the pharmacy, dabbed on 3 to 4 times a day", "calc": null},
    "note": "",
    "link": "#/drug/calamine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "It goes by itself in 6 to 8 weeks and leaves no scars. In the first 15 weeks of pregnancy tell the obstetric team. Longer than 3 months: biopsy.",
  "sources": ["stg2024", "guide", "murtagh-ch113"],
  "short": "Pityriasis rosea",
  "weights": {"rash-itch": 1.0},
  "signs": [
   "pityriasis rosea",
   "herald patch",
   "fir tree",
   "christmas tree",
   "one large patch first",
   "one big patch first"
  ],
  "look": [
   {"sys": "skin", "text": "One bigger patch, then ovals along the ribs; palms and soles clear"}
  ],
  "first": [
   {"test": "syphilis", "when": null},
   {"test": "hiv-rapid", "when": null}
  ],
  "avoid": null,
  "against": ["blisters", "vesicles"],
  "finds": [
   ["herald", 3],
   ["ribs", 3]
  ]
 }
});
