OPD_DATA.add("ddx", {
 "septic-arthritis": {
  "name": "Septic arthritis",
  "page": "bonejoint-adult",
  "ask": [
   "One joint hot, swollen, and too sore to move at all?",
   "Fever or shaking? A third have none.",
   "Diabetes, HIV, steroids, rheumatoid arthritis, an artificial joint, over 65?",
   "A wound, furuncle, injection or operation near it, or IV fluids?",
   "Young, sexually active: sore tendons, pustules, several joints then one? Gonococcus.",
   "Can gout be here too? Crystals do not exclude infection."
  ],
  "exam": ["general", "joint", "skin", "heart", "limb", "msk"],
  "tests": [
   {
    "test": "joint-fluid",
    "supports": "Cloudy; organisms, or over 50,000 cells mostly neutrophils",
    "against": "Clear fluid with few cells makes it unlikely. A negative Gram stain does not"
   },
   {"test": "blood-culture", "supports": "Two sets, before the antibiotic", "against": ""},
   {"test": "cbc", "supports": "High white cells and ESR", "against": "Normal does not exclude it"},
   {"test": "crp", "supports": "High, and falls with treatment", "against": ""},
   {"test": "rbs", "supports": "Diabetes", "against": ""},
   {"test": "rft", "supports": "Before the antibiotic doses", "against": ""},
   {"test": "xray-joint", "supports": "A break, or old bone infection", "against": "Normal in the first 2 weeks"},
   {"test": "urethral-swab", "supports": "Gonococcus", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CLOXACILLIN",
    "formulation": "Cloxacillin 250mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV slowly, 6-hourly", "calc": null},
    "note": "After the synovial fluid and blood cultures. Over 5 minutes, or as an infusion. STG 2024 gives ampicillin 500 mg 6-hourly, which most staphylococci resist. MRSA possible: vancomycin at the referral hospital.",
    "link": "#/drug/cloxacillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: cloxacillin is cleared more slowly in renal impairment: use with care."
     }
    ],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (2 vials of 1 g) IV once daily", "calc": null},
    "note": "Add it (or give it alone) when gonococcus or an enteric organism is likely: young and sexually active, older, diabetes, HIV. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV once daily", "calc": null},
    "note": "Where cloxacillin or the 1 g vial is not stocked: the first dose, then refer. Not in the same line as Ringer's lactate, which holds calcium (NEMF): use another line, or flush with saline first.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   },
   {
    "formulary": "AMPICILLIN",
    "formulation": "Ampicillin 500mg powder for injection vial",
    "classes": ["penicillin"],
    "role": "severe",
    "dose": {"text": "500 mg (1 vial) IV 6-hourly", "calc": null},
    "note": "The STG 2024 medicine and dose, when nothing else is stocked: the first dose, then refer.",
    "link": "#/drug/ampicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 50, every 6 to 12 hours; under 10, every 12 to 24 hours."
     }
    ],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "For severe pain, before the needle and the transfer.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["neml2025", "guide"]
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
    "note": "For pain and fever.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "An emergency: the cartilage is lost in days. Fluid and cultures, splint, refer now to have the joint washed out. Antibiotics alone are not enough.",
  "sources": ["stg2024", "guide", "neml2025", "murtagh-ch25"],
  "short": "Septic arthritis",
  "weights": {"joint-pain": 1.3, "fever": 1.2},
  "signs": ["septic arthritis", "pus from the joint", "pus in the joint"],
  "look": [
   {"sys": "msk", "text": "Hot, swollen, cannot be moved even gently"},
   {"sys": "skin", "text": "Furuncle, wound, pustules"},
   {"sys": "cvs", "text": "New murmur"}
  ],
  "first": [
   {
    "test": "joint-fluid",
    "when": "before the antibiotic",
    "needs": [
     "hot joint",
     "hot and swollen",
     "hot swollen",
     "hot and red",
     "red hot",
     "red and hot",
     "red and swollen",
     "swollen and red",
     "swollen and hot",
     "hot to touch",
     "fever",
     "febrile",
     "fvr",
     "temp",
     "high temp",
     "pyrexia",
     "puo",
     "fuo",
     "rigors",
     "chills",
     "cannot move",
     "cannot bend",
     "unable to move",
     "unable to bend",
     "boil",
     "boils",
     "abscess",
     "wound"
    ]
   },
   {
    "test": "blood-culture",
    "when": null,
    "needs": [
     "hot joint",
     "hot and swollen",
     "hot swollen",
     "hot and red",
     "red hot",
     "red and hot",
     "red and swollen",
     "swollen and red",
     "swollen and hot",
     "hot to touch",
     "fever",
     "febrile",
     "fvr",
     "temp",
     "high temp",
     "pyrexia",
     "puo",
     "fuo",
     "rigors",
     "chills",
     "cannot move",
     "cannot bend",
     "unable to move",
     "unable to bend",
     "boil",
     "boils",
     "abscess",
     "wound"
    ]
   },
   {
    "test": "cbc",
    "when": null,
    "needs": [
     "hot joint",
     "hot and swollen",
     "hot swollen",
     "hot and red",
     "red hot",
     "red and hot",
     "red and swollen",
     "swollen and red",
     "swollen and hot",
     "hot to touch",
     "fever",
     "febrile",
     "fvr",
     "temp",
     "high temp",
     "pyrexia",
     "puo",
     "fuo",
     "rigors",
     "chills",
     "cannot move",
     "cannot bend",
     "unable to move",
     "unable to bend",
     "boil",
     "boils",
     "abscess",
     "wound"
    ]
   },
   {
    "test": "crp",
    "when": null,
    "needs": [
     "hot joint",
     "hot and swollen",
     "hot swollen",
     "hot and red",
     "red hot",
     "red and hot",
     "red and swollen",
     "swollen and red",
     "swollen and hot",
     "hot to touch",
     "fever",
     "febrile",
     "fvr",
     "temp",
     "high temp",
     "pyrexia",
     "puo",
     "fuo",
     "rigors",
     "chills",
     "cannot move",
     "cannot bend",
     "unable to move",
     "unable to bend",
     "boil",
     "boils",
     "abscess",
     "wound"
    ]
   }
  ],
  "avoid": "An antibiotic before the synovial fluid and blood cultures, unless very ill",
  "act": {
   "text": "Possible septic arthritis: splint and refer now. Synovial fluid and blood cultures before the antibiotic (see Treatment), unless very ill or hours away",
   "words": ["septic arthritis", "pus from the joint", "pus in the joint"],
   "all": [
    ["fever", "febrile", "rigors", "chills", "shivering"],
    [
     "swollen",
     "swelling",
     "effusion",
     "cannot move",
     "cannot bend",
     "unable to move",
     "unable to bend",
     "cannot move it",
     "will not move",
     "hot joint",
     "hot and swollen",
     "hot swollen",
     "hot and red",
     "red hot",
     "red and hot",
     "red and swollen",
     "swollen and red",
     "swollen and hot",
     "hot to touch"
    ]
   ],
   "sites": ["hot", "knee", "shoulder", "elbow", "hand", "hip", "foot", "toe", "heel"],
   "only": {
    "complaints": ["joint-pain"]
   }
  },
  "avoidOnly": {
   "sites": ["hot"]
  },
  "finds": [
   ["cannot-move", 3],
   ["hot-joint", 3],
   ["effusion", 2],
   ["swollen-one", 2],
   ["murmur-new", 1],
   ["wound", 1]
  ]
 }
});
