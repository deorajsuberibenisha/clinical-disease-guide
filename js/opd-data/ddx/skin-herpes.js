OPD_DATA.add("ddx", {
 "skin-herpes": {
  "name": "Herpes simplex (gingivostomatitis, labialis, eczema herpeticum)",
  "page": "viral-skin",
  "ask": [
   "Small blisters in a group, with tingling before, back at the same place?",
   "On eczema: painful punched-out sores that spread, fever?",
   "Near the eye, a red eye? See the eye doctor today.",
   "Many sore ulcers in the mouth with fever, first time? Gingivostomatitis: can they drink?",
   "Often, large or slow to heal? Test for HIV."
  ],
  "exam": ["general", "rash", "mouth-genitals", "nodes"],
  "tests": [
   {"test": "hiv-rapid", "supports": "Large, deep, or longer than 4 weeks", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ACYCLOVIR",
    "formulation": "Acyclovir 400mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "First attack: 400 mg 3 times a day for 10 days", "calc": null},
    "note": "Start within 3 days of the blisters. An ordinary herpes labialis needs none.",
    "link": "#/drug/aciclovir",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "ACYCLOVIR",
    "formulation": "Acyclovir 400mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Herpes on eczema: 400 mg now, then refer today for IV treatment", "calc": null},
    "note": "Do not wait for a test.",
    "link": "#/drug/aciclovir",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "WHITE SOFT PARAFFIN",
    "formulation": "White soft paraffin (1kg) jar",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "On the lips, often", "calc": null},
    "note": "So that they do not crack. The 3% aciclovir ointment on the NEML is for the eye.",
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
    "note": "For pain.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   },
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% ointment (15g) tube",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No steroid cream", "calc": null},
    "note": "It makes the sores spread.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Herpes labialis heals in 7 to 10 days. Wash hands, no kissing babies, do not touch the eyes. Herpes that spreads over eczema, near the eye, or with a weak immune system: refer today.",
  "sources": ["stg2024", "neml2025", "guide", "murtagh-ch113"],
  "short": "Herpes simplex",
  "weights": {"rash-itch": 0.8, "fever": 0.2, "mouth": 1},
  "signs": [
   "cold sore",
   "cold sores",
   "sore on lip",
   "sore on the lip",
   "herpes simplex",
   "herpes labialis",
   "eczema herpeticum",
   "punched out",
   "hsv"
  ],
  "look": [
   {"sys": "skin", "text": "Small blisters in a group; punched-out sores on eczema"},
   {"sys": "eyes", "text": "Red or sore eye"}
  ],
  "first": [],
  "avoid": "Steroid cream on blisters",
  "act": {
   "text": "Painful punched-out sores over eczema: herpes is spreading on it. Treat today (see Treatment), nothing with a steroid on it, refer today; eye doctor if near the eye",
   "words": ["eczema herpeticum"],
   "all": [
    ["eczema", "atopic", "atopic dermatitis"],
    ["punched out", "painful sores", "painful blisters", "painful sores spreading", "grouped blisters"]
   ],
   "only": {
    "complaints": ["rash-itch"]
   }
  },
  "avoidOnly": {
   "sites": ["blisters"]
  },
  "finds": [
   ["vesicles-group", 3],
   ["mouth-ulcers", 2]
  ]
 }
});
