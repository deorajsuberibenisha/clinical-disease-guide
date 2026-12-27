OPD_DATA.add("ddx", {
 "bites-stings": {
  "name": "Insect bites or stings",
  "page": "insect-stings",
  "ask": [
   "What was it, when, how many? Not seen, at night or in the field: a snake is possible. Type \"snake bite\".",
   "Urticaria all over, short of breath, a tight throat, faint? Anaphylaxis: treat now.",
   "Bumps in a line or a group, new each morning, a guest house or a new mattress? Bed bugs.",
   "A thin winding line that moves each day, after barefoot on wet soil or sand? Creeping worm.",
   "Many hornet or bee stings: how much urine, and what colour?"
  ],
  "exam": ["general", "rash", "mouth-genitals"],
  "tests": [
   {"test": "urine-re", "supports": "Many stings: dark urine", "against": ""},
   {"test": "rft", "supports": "Many stings: kidneys and potassium", "against": ""},
   {"test": "ck", "supports": "Many stings: muscle damage", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CETIRIZINE",
    "formulation": "Cetirizine 10mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "10 mg once a day for 5 to 7 days", "calc": null},
    "note": "Scrape a bee sting out at once, wash, cold cloth.",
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
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "TRIAMCINOLONE ACETONIDE",
    "formulation": "Triamcinolone acetonide 0.1% ointment (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Twice a day for 5 to 7 days, on the bumps", "calc": null},
    "note": "Thin layer, no bandage over it. Not on a fungal, bacterial or viral infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "HYDROCORTISONE",
    "formulation": "Hydrocortisone 1% cream (15g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Twice a day for 5 to 7 days", "calc": null},
    "note": "On the face, or where triamcinolone is not stocked.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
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
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for a day or two", "calc": null},
    "note": "Only if the insect was seen: after a bite nobody saw, a snake is possible, and it makes bleeding worse. Not after many stings, or while dengue is possible. Not with an ulcer or bleeding, heart failure, heart disease or a past stroke, or asthma made worse by NSAIDs (NEMF).",
    "link": "#/drug/ibuprofen",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Ibuprofen: not in the third trimester (this guide's card; NEMF category C). Paracetamol is the safer choice in pregnancy."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Ibuprofen: avoid in moderate renal disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "ALBENDAZOLE",
    "formulation": "Albendazole 400mg tablet (Flavoured-chewable)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Creeping worm: 400 mg once a day for 3 days", "calc": null},
    "note": "Up to 7 days if it still moves (CDC).",
    "link": "#/drug/albendazole",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Albendazole: not in the first 12 weeks of pregnancy (NEMF)."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["cdc-creeping", "guide", "neml2025"]
   },
   {
    "formulary": "ADRENALINE",
    "formulation": "Adrenaline 1mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "0.5 mg (0.5 mL) into the outer thigh now, again after 5 minutes if no better", "calc": null},
    "note": "For anaphylaxis: any trouble with breathing, throat, voice or BP.",
    "link": "#/drug/adrenaline_im",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Adrenaline in pregnancy: give it; the danger to the baby is the attack itself (NEMF category C)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "avoid",
    "dose": {"text": "No antibiotic for a swelling that came within a day", "calc": null},
    "note": "Even a big hot swelling is a reaction to the sting. Pus, or redness that starts after 2 to 3 days, is infection.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Cold cloth, wash, do not scratch. Leech: slide a nail under the thin end, then press for 10 to 15 minutes. Bed bugs: hot wash (60 °C or more) and sun for the bedding, seal the cracks. An eschar with a fever is scrub typhus.",
  "sources": ["stg2024", "guide", "cdc-creeping"],
  "short": "Insect bites or stings",
  "weights": {"rash-itch": 2.0, "snake-bite": 1.0},
  "signs": [
   "insect bite",
   "insect bites",
   "bug bite",
   "bug bites",
   "bed bug",
   "bed bugs",
   "bedbugs",
   "mosquito bite",
   "mosquito bites",
   "flea bites",
   "leech bite",
   "leech bites",
   "tick bite",
   "tick bites",
   "spider bite",
   "ant bites",
   "caterpillar",
   "stung",
   "bee sting",
   "bee stings",
   "wasp sting",
   "wasp stings",
   "hornet sting",
   "hornet stings",
   "creeping worm",
   "larva migrans"
  ],
  "look": [
   {"sys": "skin", "text": "A central point; in a line or a group; the sting left in"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Many stings: admit. IV fluids, urine colour and amount, kidneys, potassium and CK now, and again the next day",
   "words": [
    "20 stings",
    "21 stings",
    "22 stings",
    "23 stings",
    "24 stings",
    "25 stings",
    "26 stings",
    "27 stings",
    "28 stings",
    "29 stings",
    "30 stings",
    "31 stings",
    "32 stings",
    "33 stings",
    "34 stings",
    "35 stings",
    "36 stings",
    "37 stings",
    "38 stings",
    "39 stings",
    "40 stings",
    "41 stings",
    "42 stings",
    "43 stings",
    "44 stings",
    "45 stings",
    "46 stings",
    "47 stings",
    "48 stings",
    "49 stings",
    "50 stings",
    "51 stings",
    "52 stings",
    "53 stings",
    "54 stings",
    "55 stings",
    "56 stings",
    "57 stings",
    "58 stings",
    "59 stings",
    "60 stings",
    "70 stings",
    "75 stings",
    "80 stings",
    "90 stings",
    "100 stings",
    "150 stings",
    "200 stings",
    "many stings",
    "multiple stings",
    "hundreds of stings",
    "swarm",
    "swarm of bees",
    "attacked by bees",
    "attacked by hornets",
    "attacked by wasps"
   ],
   "all": [
    [
     "stung",
     "sting",
     "stings",
     "bee sting",
     "bee stings",
     "wasp sting",
     "wasp stings",
     "hornet sting",
     "hornet stings"
    ],
    ["dark urine", "red urine", "brown urine", "black urine", "cola", "little urine", "no urine", "less urine"]
   ],
   "only": {
    "complaints": ["rash-itch"]
   }
  },
  "finds": [
   ["punctum", 3],
   ["row-marks", 3],
   ["wheals", 1]
  ]
 }
});
