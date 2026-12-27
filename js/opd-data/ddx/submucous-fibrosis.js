OPD_DATA.add("ddx", {
 "submucous-fibrosis": {
  "name": "Oral submucous fibrosis",
  "page": "oral-submucous-fibrosis",
  "ask": [
   "Doma or supari: how many a day, how many years?",
   "Burning with chilli, dry mouth?",
   "Mouth opens less year by year? Count the fingers.",
   "An ulcer, lump or white patch? It turns into cancer."
  ],
  "exam": ["mouth-ears", "teeth", "nodes"],
  "tests": [
   {"test": "hb", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "VITAMIN B COMPLEX",
    "formulation": "Vitamin B complex tablet: containing Vitamin B1 (Thiamine) 1.2 mg ; Vitamin B2 (Riboflavin) 1.4 mg ; Vitamin B3 (Nicotinamide) 16 mg; Vitamin B5 (Calcium D Pantothenate) 6 mg; Vitamin B6 (Pyridoxine HCL) 1.4 mg; Vitamin B12 (Cyanocobalamin) 2.5 mg; Folic acid 200 mcg; Biotin 50 mcg",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet 3 times a day", "calc": null},
    "note": "STG 2024 gives vitamins; the evidence is weak. It never replaces the referral.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "stg2024"]
   },
   {
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 tablet twice daily for 3 months", "calc": null},
    "note": "When the Hb or the iron is low.",
    "link": "#/drug/ferrous",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Stop doma for good: nothing else stops it. Stretch the mouth open 5 times a day, less chilli. Refer to the dental surgeon; look into the mouth every 6 months.",
  "sources": ["stg2024", "guide"],
  "short": "Oral submucous fibrosis",
  "weights": {"mouth": 0.7},
  "signs": ["submucous fibrosis", "osmf", "fibrous bands"],
  "look": [
   {"sys": "ent", "text": "Pale, stiff cheeks with bands; fingers between the teeth"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["bands", 3],
   ["opens-less", 2]
  ]
 }
});
