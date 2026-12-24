OPD_DATA.add("ddx", {
 "rheumatic-fever": {
  "name": "Rheumatic fever",
  "page": "rhd-child",
  "ask": [
   "5 to 25 years, sore throat or skin sores 2 to 4 weeks ago?",
   "Large joints, one after the other: one settles as the next begins?",
   "Breathless, fast heart, chest pain, a new murmur?",
   "Jerky movements, dropping things, sudden crying (chorea)? Pink rings on the trunk, lumps over the elbows?",
   "Rheumatic fever before, or in a brother or sister?"
  ],
  "exam": ["general", "heart", "joint", "skin", "cns", "mouth-ears", "msk"],
  "tests": [
   {"test": "aso", "supports": "High or rising: a recent strep infection", "against": "Normal in 1 in 5"},
   {"test": "cbc", "supports": "ESR over 30", "against": "A normal ESR makes it unlikely, except with chorea"},
   {"test": "crp", "supports": "High", "against": ""},
   {"test": "ecg", "supports": "Long PR interval", "against": ""},
   {"test": "echo", "supports": "Valve leak, also when nothing is heard", "against": ""},
   {"test": "throat-swab", "supports": "Strep grows", "against": "Often gone by now"},
   {"test": "cxr", "supports": "Large heart, fluid in the lungs", "against": ""},
   {"test": "blood-culture", "supports": "Fever with a murmur: endocarditis", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "BENZATHINE BENZYLPENICILLIN",
    "formulation": "Benzathine benzylpenicillin 44g (2.4 million IU) powder for injection (5mL) vial",
    "classes": ["penicillin"],
    "role": "first-line",
    "dose": {"text": "2.4 million units (24 lakh, 1 vial) deep IM once", "calc": null},
    "note": "STG 2024. This guide's chapter and WHO give 1.2 million units (half a vial) from 30 kg, and 0.6 million under 30 kg. Test dose first; never into a vein; watch them for 30 minutes. Then 1.2 million units every 4 weeks for years: give the date of the next injection.",
    "link": "#/drug/benzathine_pen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "PHENOXYMETHYLPENICILLIN (Penicillin V)",
    "formulation": "Phenoxymethylpenicillin 250mg tablet",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "250 mg (1 tablet) every 6 hours for 10 days", "calc": null},
    "note": "When the injection cannot be given.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {"belowCrcl": 10, "action": "warn", "text": "NEMF: CrCl under 10, give it every 12 to 16 hours."}
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "ERYTHROMYCIN STEARATE",
    "formulation": "Erythromycin stearate 250mg tablet",
    "classes": ["macrolide"],
    "role": "alternative",
    "dose": {"text": "250 mg (1 tablet) every 6 hours for 10 days", "calc": null},
    "note": "For a penicillin allergy (NEMF dose).",
    "link": "#/drug/erythromycin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: in severe kidney impairment, maximum 1.5 g a day (risk to hearing)."
     }
    ],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "ASPIRIN",
    "formulation": "Aspirin 300mg (Effervescent) tablet",
    "classes": ["nsaid"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg every 6 hours after food (60 mg/kg a day); 4 g a day at most",
     "calc": {"mgPerKg": 15, "maxMg": 900, "per": "dose", "roundTo": 150}
    },
    "note": "Once the diagnosis is made, for 2 to 4 weeks, then less over 4 weeks. The joints settle in 1 to 2 days: if not, think again. Stop for ringing in the ears, fast breathing, flu or chickenpox. Under 16 the NEMF avoids aspirin; the STG 2024 uses it for this illness.",
    "link": "#/drug/aspirin",
    "avoidIn": {
     "pregnancy": {"action": "warn", "text": "Aspirin at this dose: not late in pregnancy; ring the specialist."},
     "breastfeeding": {"action": "warn", "text": "Aspirin at this dose: the NEMF advises care in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "Aspirin at this dose: avoid in severe kidney impairment; ring the specialist."
     }
    ],
    "sources": ["stg2024", "guide", "neml2025"]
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
    "note": "Until the diagnosis is clear, so that the moving joints are not hidden.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Rest, and refer everyone for an echo. Then an injection every 4 weeks for years: it is what saves the valves.",
  "sources": ["stg2024", "guide", "murtagh-ch25"],
  "short": "Rheumatic fever",
  "weights": {"joint-pain": 1.2, "fever": 1.5, "sore-throat": 0.8},
  "signs": [
   "chorea",
   "erythema marginatum",
   "joint to joint",
   "moves from joint",
   "one joint to another",
   "one joint after another",
   "moving from one joint",
   "migratory",
   "flitting"
  ],
  "look": [
   {"sys": "cvs", "text": "Murmur, fast pulse at rest, crackles, swollen legs"},
   {"sys": "cns", "text": "Jerky movements, milkmaid grip"},
   {"sys": "skin", "text": "Pink rings, lumps over the elbows"}
  ],
  "first": [
   {"test": "aso", "when": null},
   {"test": "cbc", "when": null},
   {"test": "ecg", "when": null},
   {"test": "echo", "when": "for every suspected case"}
  ],
  "avoid": "Aspirin or an NSAID before the diagnosis is made: it hides the moving joints",
  "act": {
   "text": "Possible rheumatic fever: rest in bed, ECG, ASO and CBC with ESR, and refer now for an echo",
   "words": ["chorea", "jerky movements", "erythema marginatum", "subcutaneous nodules"],
   "all": [
    [
     "joint to joint",
     "moves from joint",
     "moving from one joint",
     "one joint to another",
     "one joint after another",
     "migrating",
     "migratory",
     "flitting",
     "fleeting"
    ],
    [
     "murmur",
     "breathless",
     "breathlessness",
     "shortness of breath",
     "palpitations",
     "palpitation",
     "chest pain",
     "tachycardia"
    ]
   ],
   "only": {
    "complaints": ["joint-pain"]
   }
  },
  "avoidOnly": {
   "complaints": ["joint-pain"],
   "sites": ["many", "hot"]
  },
  "finds": [
   ["murmur-new", 3],
   ["jerky", 3],
   ["pink-rings", 3],
   ["nodules-elbow", 3],
   ["murmur-mr", 2],
   ["swollen-many", 1],
   ["fast", 1]
  ]
 }
});
