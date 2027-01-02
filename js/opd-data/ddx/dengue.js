OPD_DATA.add("ddx", {
 "dengue": {
  "name": "Dengue",
  "page": "dengue-adult",
  "ask": [
   "Lives in or visited a dengue area (southern districts, India) in the monsoon?",
   "Pain behind the eyes, severe body and joint aches?",
   "Rash, or bleeding from gums or nose, or melaena?",
   "Warning signs: abdominal pain, repeated vomiting, drowsiness or restlessness, passing less urine?",
   "Which day of illness? The critical phase is around the time the fever settles (about days 3 to 7)."
  ],
  "exam": ["general", "skin", "tourniquet", "abdomen", "chest"],
  "tests": [
   {
    "test": "dengue-rapid",
    "supports": "NS1 positive in the first 5 days; IgM positive from about day 5",
    "against": "NS1 and IgM both negative after day 5 make dengue less likely"
   },
   {
    "test": "cbc",
    "supports": "Low WBC and falling platelets; a rising haematocrit with falling platelets is a warning sign",
    "against": "High neutrophils favour a bacterial cause"
   },
   {"test": "lft", "supports": "Raised AST more than ALT", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "Also the antipyretic for the other causes of fever here.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide", "who-dengue2025"]
   },
   {
    "formulary": "ORAL REHYDRATION SALT (ORS)",
    "formulation": "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq; Sodium: 75 mEq or mmol/L; Chloride: 65 mEq or mmol/L; Potassium: 20 mEq or mmol/L; Citrate: 10 mmol/; osmolarity: 245 mOsm/L; Glucose: 13.5 g/L; Sodium chloride: 2.6 g/L; Potassium chloride: 1.5 g/L; Trisodium citrate dihydrate: 2.9 g/L) sachet",
    "classes": ["ors"],
    "role": "first-line",
    "dose": {"text": "Plenty of oral fluids; 1 sachet in 1 litre of clean water, sipped through the day", "calc": null},
    "note": "Ask the patient to watch the urine: passing less is a warning sign.",
    "link": "#/drug/ors",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["dengue2020", "who-dengue2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "Do not give", "calc": null},
    "note": "NSAIDs and aspirin raise the bleeding risk in dengue. Avoid intramuscular injections and steroids too.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "dengue2020", "murtagh-ch128"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "dengue2020", "who-dengue2025", "murtagh-ch128"],
  "short": "Dengue",
  "weights": {
   "fever": 2,
   "headache": 2,
   "abdominal-pain": 1,
   "diarrhoea-vomiting": 0.5,
   "back-pain": 0.4,
   "joint-pain": 1,
   "dizziness": 0.3,
   "rash-itch": 0.6,
   "heavy-irregular-periods": 0.2,
   "nose": 0.1,
   "mouth": 0.3
  },
  "signs": [],
  "look": [
   {"sys": "skin", "text": "Rash, petechiae, bleeding gums"},
   {"sys": "general", "text": "Cold hands, drowsy or restless"},
   {"sys": "abdomen", "text": "Tender liver, over 2 cm"},
   {"sys": "resp", "text": "Effusion"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "dengue-rapid", "when": null}
  ],
  "avoid": "NSAIDs, aspirin and IM injections while dengue is possible",
  "act": {
   "text": "If this is dengue, a warning sign is present: admit for IV fluids and close monitoring",
   "words": [
    "abdominal pain",
    "stomach pain",
    "belly pain",
    "epigastric pain",
    "pain abdomen",
    "pain in the abdomen",
    "persistent vomiting",
    "repeated vomiting",
    "vomiting repeatedly",
    "bleeding gums",
    "gum bleeding",
    "nose bleed",
    "nosebleed",
    "epistaxis",
    "vomiting blood",
    "haematemesis",
    "hematemesis",
    "melaena",
    "melena",
    "restless",
    "drowsy",
    "drowsiness"
   ],
   "only": {
    "complaints": ["fever", "headache"],
    "words": ["fever", "febrile", "fvr", "temp", "high temp", "pyrexia", "puo", "fuo"]
   },
   "unless": ["hay fever"]
  },
  "finds": [
   ["tq-pos", 3],
   ["dengue-rash", 3],
   ["petechiae", 2],
   ["gum-bleed", 2],
   ["liver-tender", 2],
   ["cold-hands", 2],
   ["stony", 1],
   ["restless", 1]
  ]
 }
});
