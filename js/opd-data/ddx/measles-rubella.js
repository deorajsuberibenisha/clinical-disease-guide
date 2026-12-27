OPD_DATA.add("ddx", {
 "measles-rubella": {
  "name": "Measles or rubella",
  "page": "measles-child",
  "ask": [
   "Fever, cough, rhinorrhoea, red eyes, then a rash from the face down?",
   "White grains inside the cheeks?",
   "Vaccinated twice? Travel, or contact with a case?",
   "Milder, with lymph nodes behind the ears and arthralgia? Rubella.",
   "Pregnant, or pregnant women near?"
  ],
  "exam": ["general", "rash", "mouth-genitals", "nodes", "chest"],
  "tests": [
   {
    "test": "measles-igm",
    "supports": "Every suspected case, sent through the DHO",
    "against": "Can be negative in the first 3 days"
   },
   {"test": "pregnancy-test", "supports": "Rubella harms the baby in early pregnancy", "against": ""},
   {"test": "cxr", "supports": "Short of breath", "against": ""}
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
    "note": "For fever.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "avoid",
    "dose": {"text": "No antibiotic for the measles itself", "calc": null},
    "note": "Only for a pneumonia or ear infection on top of it.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Mask, separate room, notify the DHO the same day, before the result. Home until 4 days after the rash began (rubella: 7 days). Contacts without two doses: vaccine within 3 days, not in pregnancy. A pregnant woman with it, or in contact: obstetrician today. Breathless, drowsy or cannot drink: refer.",
  "sources": ["stg2024", "guide", "murtagh-ch113"],
  "short": "Measles or rubella",
  "weights": {"rash-itch": 0.7, "fever": 1.7, "cough": 1.0, "sore-throat": 0.6},
  "signs": ["measles", "measels", "rubella", "german measles", "koplik"],
  "look": [
   {"sys": "ent", "text": "White grains inside the cheeks"},
   {"sys": "eyes", "text": "Red, watery"},
   {"sys": "skin", "text": "From behind the ears and the face, downward"},
   {"sys": "nodes", "text": "Behind the ears (rubella)"}
  ],
  "first": [
   {
    "test": "measles-igm",
    "when": "fever with it",
    "needs": ["fever", "febrile", "fvr", "temp", "high temp", "pyrexia", "puo", "fuo"]
   }
  ],
  "avoid": null,
  "act": {
   "text": "Fever and a rash with a cough or red eyes: measles until shown otherwise. Mask, separate room, blood for measles IgM, notify the district health officer today",
   "words": ["koplik", "koplik spots", "suspected measles"],
   "all": [
    ["fever", "febrile", "fvr", "temp", "high temp", "pyrexia", "puo", "fuo"],
    ["cough", "red eyes", "red eye", "eyes red", "conjunctivitis"],
    ["rash", "red spots", "spots", "measles", "maculopapular", "red rash"]
   ],
   "only": {
    "complaints": ["rash-itch"]
   },
   "unless": ["blisters", "vesicles", "chickenpox", "chicken pox", "hives", "urticaria", "eschar", "black scab", "purpura"]
  },
  "finds": [
   ["koplik", 3],
   ["face-down", 3],
   ["behind-ears", 3],
   ["red-both", 2],
   ["morbilli", 2]
  ]
 }
});
