OPD_DATA.add("ddx", {
 "bleeding-rash": {
  "name": "Purpura (thrombocytopenia or vasculitis)",
  "page": "easy-bruising-approach",
  "ask": [
   "Do the spots stay when pressed?",
   "Nose, gums, heavy periods, melaena, haematuria?",
   "Palpable purpura on the legs, abdominal pain, arthralgia? Vasculitis.",
   "Anticoagulant, NSAID, steroid, ara, liver disease?",
   "Fever, very ill? Meningococcal infection: treat now."
  ],
  "exam": ["general", "rash", "nodes", "abdomen", "mouth-genitals"],
  "tests": [
   {"test": "cbc", "supports": "Platelets, today", "against": ""},
   {"test": "blood-film", "supports": "Thrombocytopenia, or odd white cells", "against": ""},
   {"test": "inr", "supports": "Bruises, liver, anticoagulant", "against": ""},
   {"test": "urine-re", "supports": "Blood or protein: vasculitis of the kidney", "against": ""},
   {"test": "rft", "supports": "The same", "against": ""},
   {"test": "hiv-rapid", "supports": "Thrombocytopenia", "against": ""},
   {"test": "dengue-rapid", "supports": "Fever, first 5 days", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PREDNISOLONE",
    "formulation": "Prednisolone 20mg tablet",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "Thrombocytopenia (under 30) and nothing else wrong, after a call to the specialist: 1 mg/kg (60 mg for 60 kg) once each morning",
     "calc": null
    },
    "note": "The peripheral smear is looked at first: a steroid can hide a leukaemia. Not over 6 weeks. Check the sugar.",
    "link": "#/drug/prednisolone",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Prednisolone: NEMF pregnancy category C; give the lowest dose that works."},
     "breastfeeding": {"action": "warn", "text": "Prednisolone passes into milk: the NEMF advises care."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No NSAID or aspirin", "calc": null},
    "note": "They make the bleeding worse.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "BENZATHINE BENZYLPENICILLIN",
    "formulation": "Benzathine benzylpenicillin 44g (2.4 million IU) powder for injection (5mL) vial",
    "classes": ["penicillin"],
    "role": "avoid",
    "dose": {"text": "No IM injection", "calc": null},
    "note": "It bleeds deep when platelets are low.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Platelets under 20, bleeding from the mouth or bowel, or a headache: refer now. Blood or protein in the urine, or abdominal pain: refer this week. No heavy work, no IM injections.",
  "sources": ["guide", "murtagh-ch113"],
  "short": "Purpura (thrombocytopenia or vasculitis)",
  "weights": {"rash-itch": 0.4, "fever": 0.3},
  "signs": [
   "petechiae",
   "petechial",
   "purpura",
   "purpuric",
   "itp",
   "vasculitis",
   "henoch",
   "hsp",
   "low platelets",
   "thrombocytopenia"
  ],
  "look": [
   {"sys": "skin", "text": "Stays when pressed; flat (platelets) or raised (vasculitis)"},
   {"sys": "ent", "text": "Gums, blood blisters"},
   {"sys": "abdomen", "text": "Spleen"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "blood-film", "when": "thrombocytopenia"},
   {"test": "urine-re", "when": "raised spots, joints"},
   {"test": "rft", "when": "raised spots, joints"}
  ],
  "avoid": null,
  "finds": [
   ["no-fade", 3],
   ["raised-purple", 3],
   ["purpura", 3],
   ["petechiae", 2],
   ["gum-bleed", 2],
   ["legs-buttocks", 2],
   ["spleen", 1]
  ]
 }
});
