OPD_DATA.add("ddx", {
 "anaemia": {
  "name": "Anaemia",
  "page": "anaemia-adult",
  "ask": [
   "Tired, breathless on effort, palpitations, a pale face, for weeks?",
   "Heavy or long periods, many births, melaena, haemorrhoids, vomited blood?",
   "NSAIDs, aspirin, ara? Barefoot in the fields (hookworm)?",
   "Little meat, eggs or greens? Tea or milk with every meal?",
   "Peripheral neuropathy and a sore tongue: B12. Jaundice and dark urine: haemolysis. Bruises, fever or bleeding gums: the bone marrow. Refer."
  ],
  "exam": ["general", "heart", "abdomen", "nodes"],
  "tests": [
   {
    "test": "cbc",
    "supports": "Small cells: iron, or thalassaemia. Large cells: B12, folate, ara",
    "against": "A normal Hb: look for another cause"
   },
   {
    "test": "hb",
    "supports": "Under 12 g/dL in a woman, 13 in a man, 11 in pregnancy",
    "against": "Over 10: rarely enough to make anyone breathless by itself"
   },
   {
    "test": "ferritin",
    "supports": "Low: iron is short",
    "against": "Normal does not exclude it during an infection"
   },
   {"test": "blood-film", "supports": "Broken, large or young cells", "against": ""},
   {
    "test": "stool-occult-blood",
    "supports": "Bleeding from the bowel: men, and women after the menopause",
    "against": ""
   },
   {"test": "stool-re", "supports": "Hookworm", "against": "One negative stool does not exclude it"}
  ],
  "treatment": [
   {
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "1 tablet once a day (every other day if it upsets the stomach), until 3 months after the Hb is normal",
     "calc": null
    },
    "note": "On an empty stomach with fruit, 2 hours away from tea, milk and antacids. Melaena is normal. The Hb should rise by 2 g/dL in 3 to 4 weeks; if not, look again. The NEMF gives 1 tablet twice a day. In pregnancy: 1 or 2 a day.",
    "link": "#/drug/ferrous",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025", "stg2024"]
   },
   {
    "formulary": "ALBENDAZOLE",
    "formulation": "Albendazole 400mg tablet (Flavoured-chewable)",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "400 mg once; chew the tablet", "calc": null},
    "note": "For hookworm.",
    "link": "#/drug/albendazole",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Albendazole: not in the first 12 weeks of pregnancy (NEMF)."},
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "IRON SUCROSE",
    "formulation": "Iron sucrose 20mg/mL injection (5mL) ampoule",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "200 mg (two 5 mL ampoules) IV per dose, up to 3 times a week, to the total worked out from the weight and the Hb",
     "calc": null
    },
    "note": "When tablets fail or cannot be taken, or in late pregnancy. Adrenaline at hand; test dose and 30 minutes of watching (NEMF).",
    "link": "#/drug/iron_sucrose",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Iron sucrose: not in the first 12 weeks of pregnancy (this guide's chapter on anaemia in pregnancy)."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "FOLIC ACID",
    "formulation": "Folic acid 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "5 mg once a day for 4 months", "calc": null},
    "note": "Large cells, once B12 has been tested or replaced. Folic acid alone can harm the nerves when B12 is short.",
    "link": "#/drug/folic_acid",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or other NSAID", "calc": null},
    "note": "They make the stomach bleed.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Find the bleeding as well as the iron: men and women after the menopause need the bowel looked at. Refer for blood with an Hb under 7 g/dL, under 8 with heart disease, or breathless at rest: one unit at a time, slowly.",
  "sources": ["stg2024", "guide", "neml2025", "murtagh-ch38"],
  "short": "Anaemia",
  "weights": {"breathlessness": 1.3, "dizziness": 1.9, "rash-itch": 0.2, "heavy-irregular-periods": 0.6},
  "signs": [
   "low hb",
   "hb low",
   "severe pallor",
   "severely pale",
   "severe anaemia",
   "severe anemia",
   "koilonychia",
   "hb 2",
   "hb 3",
   "hb 4",
   "hb 5",
   "hb 6",
   "hb 7",
   "hb 8",
   "hb 9",
   "haemoglobin 2",
   "haemoglobin 3",
   "haemoglobin 4",
   "haemoglobin 5",
   "haemoglobin 6",
   "haemoglobin 7",
   "haemoglobin 8",
   "haemoglobin 9",
   "hemoglobin 2",
   "hemoglobin 3",
   "hemoglobin 4",
   "hemoglobin 5",
   "hemoglobin 6",
   "hemoglobin 7",
   "hemoglobin 8",
   "hemoglobin 9"
  ],
  "look": [
   {"sys": "general", "text": "Pale palms, nails and eyelids"},
   {"sys": "cvs", "text": "Tachycardia, soft murmur"},
   {"sys": "abdomen", "text": "Spleen; melaena on the glove"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "ferritin", "when": "iron"}
  ],
  "avoid": null,
  "act": {
   "text": "Severe anaemia: rest, sitting up and oxygen if breathless, blood group and cross-match, refer now for blood",
   "words": [
    "severe pallor",
    "severely pale",
    "severe anaemia",
    "severe anemia",
    "hb 2",
    "hb 3",
    "hb 4",
    "hb 5",
    "hb 6",
    "haemoglobin 2",
    "haemoglobin 3",
    "haemoglobin 4",
    "haemoglobin 5",
    "haemoglobin 6",
    "hemoglobin 2",
    "hemoglobin 3",
    "hemoglobin 4",
    "hemoglobin 5",
    "hemoglobin 6"
   ],
   "only": {
    "complaints": ["breathlessness", "dizziness", "heavy-irregular-periods", "fits"]
   },
   "more": [
    {
     "text": "Breathless at rest with heavy bleeding: severe anaemia. Sit her up, oxygen, Hb, blood group and cross-match, refer now for blood",
     "only": {
      "complaints": ["heavy-irregular-periods"]
     },
     "words": [
      "breathless at rest",
      "breathlessness at rest",
      "short of breath at rest",
      "shortness of breath at rest",
      "breathless on talking",
      "breathless while talking",
      "cannot lie flat"
     ]
    }
   ]
  },
  "finds": [
   ["pallor", 3],
   ["pale-palms", 3],
   ["spoon-nails", 3],
   ["murmur-flow", 2],
   ["fast", 1],
   ["smooth-tongue", 2],
   ["spleen", 1],
   ["black-stool", 2]
  ]
 }
});
