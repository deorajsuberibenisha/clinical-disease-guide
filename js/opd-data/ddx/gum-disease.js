OPD_DATA.add("ddx", {
 "gum-disease": {
  "name": "Gingivitis or periodontitis",
  "page": "gum-disease",
  "ask": [
   "Bleeds on brushing, no pain? Plaque.",
   "Loose or long teeth, pus from the pockets? Periodontitis.",
   "Bruises, fever, heavy periods, tired? CBC first.",
   "Doma, smoking, diabetes, pregnant?",
   "Phenytoin, amlodipine, an anticoagulant?"
  ],
  "exam": ["teeth", "mouth-ears", "skin"],
  "tests": [
   {"test": "rbs", "supports": "Loose teeth or pus", "against": ""},
   {"test": "cbc", "supports": "Bruises, pallor, fever, or clean gums that bleed", "against": ""},
   {"test": "inr", "supports": "On warfarin", "against": ""}
  ],
  "treatment": [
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
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "Scaling by the dental hygienist. Soft brush twice a day, with fluoride paste, and between the teeth; it bleeds less within 2 weeks. Warm salt water. No antibiotic. No doma or tobacco.",
  "sources": ["guide", "stg2024", "murtagh-ch60"],
  "short": "Gingivitis or periodontitis",
  "weights": {"mouth": 1.7},
  "signs": ["gingivitis", "periodontitis", "periodontal pocket", "calculus on teeth"],
  "look": [
   {"sys": "ent", "text": "Red swollen edge, tartar, pus on pressing, loose teeth"}
  ],
  "first": [
   {
    "test": "cbc",
    "when": "bruises, pallor or fever",
    "needs": [
     "bruises",
     "bruise",
     "bruising",
     "easy bruising",
     "petechiae",
     "purpura",
     "purple spots",
     "red spots on skin",
     "red spots on legs",
     "low platelets",
     "platelets low",
     "thrombocytopenia",
     "heavy periods",
     "heavy menses",
     "epistaxis",
     "nose bleed",
     "nosebleed",
     "nose bleeding",
     "bleeding from nose",
     "gums and nose",
     "blood in urine",
     "black stool",
     "black stools",
     "melaena",
     "pale",
     "pallor",
     "tired",
     "tiredness",
     "weakness",
     "fatigue",
     "anaemia",
     "low hb",
     "weight loss",
     "lost weight",
     "bone pain",
     "infections again and again",
     "recurrent infections",
     "night sweats",
     "swollen glands",
     "abnormal blood count",
     "blasts",
     "high wbc",
     "fever",
     "febrile",
     "high fever",
     "chills",
     "rigors",
     "high grade fever"
    ]
   }
  ],
  "avoid": null,
  "finds": [
   ["gum-red", 3],
   ["tartar", 3],
   ["gum-bleed", 2]
  ]
 }
});
