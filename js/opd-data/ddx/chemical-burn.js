OPD_DATA.add("ddx", {
 "chemical-burn": {
  "name": "Chemical burn",
  "page": "burns-adult",
  "ask": [
   "Which chemical? See the bottle.",
   "Acid, or alkali (lime, cement, caustic soda)? Alkali goes on burning for hours.",
   "In the eye too?",
   "Swallowed or breathed in?"
  ],
  "exam": ["burn", "eyes", "limb"],
  "tests": [],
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
   },
   {
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "If the last one was over 5 years ago, or it is not known. Under 3 doses ever: finish the course.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "ANTI-TETANUS IMMUNOGLOBULIN (HUMAN)",
    "formulation": "Anti-tetanus immunoglobulin (Human) 500 IU injection vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "500 IU (the whole vial) IM once, in another limb than the Td", "calc": null},
    "note": "Under 3 tetanus doses ever, or not known. The NEMF gives 500 IU after a burn. Stocked from the district hospital up.",
    "link": "#/drug/tetanus_ig",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025"]
   }
  ],
  "noFirstLineVerdict": "Gloves on. Brush off dry powder, clothes off, running water for at least 30 minutes, longer for cement and lime. No neutralising. Then refer.",
  "sources": ["guide", "msf-burns", "stg2024"],
  "short": "Chemical burn",
  "weights": {"injury": 0.2},
  "signs": [
   "battery acid",
   "acid splash on",
   "acid splashed on",
   "chemical burn",
   "chemical burns",
   "acid burn",
   "acid burns",
   "acid attack",
   "battery acid",
   "sulphuric acid",
   "alkali burn",
   "caustic soda",
   "cement burn",
   "toilet cleaner",
   "harpic",
   "chemical splash",
   "chemical injury",
   "hydrofluoric acid",
   "paraquat"
  ],
  "look": [
   {"sys": "skin", "text": "Powder left in folds, under nails and rings"},
   {"sys": "eyes", "text": "Eyes too"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Chemical on the skin: wash it now. Gloves, brush off powder, clothes off, running water for at least 30 minutes, no neutralising; eyes too; then refer",
   "words": [
    "battery acid",
    "acid splash on",
    "acid splashed on",
    "chemical burn",
    "chemical burns",
    "acid burn",
    "acid burns",
    "acid attack",
    "battery acid",
    "sulphuric acid",
    "alkali burn",
    "caustic soda",
    "cement burn",
    "toilet cleaner",
    "harpic",
    "chemical splash",
    "chemical injury",
    "hydrofluoric acid",
    "paraquat",
    "battery acid",
    "acid splash on",
    "acid splashed on",
    "chemical burn",
    "chemical burns",
    "acid burn",
    "acid burns",
    "acid attack",
    "battery acid",
    "sulphuric acid",
    "alkali burn",
    "caustic soda",
    "cement burn",
    "toilet cleaner",
    "harpic",
    "chemical splash",
    "chemical injury",
    "hydrofluoric acid",
    "paraquat"
   ],
   "all": [
    [
     "burn",
     "burns",
     "a burn",
     "burnt",
     "burned",
     "burn injury",
     "burn wound",
     "burn wounds",
     "burnt by",
     "burned by",
     "burnt with",
     "scald",
     "splash",
     "spilled",
     "fell on",
     "poured"
    ],
    ["acid", "alkali", "lime", "cement", "wet cement", "bleach", "chemical"]
   ],
   "only": {
    "complaints": ["injury"]
   },
   "unless": [
    "years ago",
    "last year",
    "months ago",
    "old scar",
    "scar",
    "old burn",
    "old fracture",
    "healed",
    "poisontaken"
   ],
   "more": [
    {
     "text": "Chemical on the skin: wash it now. Gloves, brush off powder, clothes off, running water for at least 30 minutes, no neutralising; eyes too; then refer",
     "only": {
      "complaints": ["injury"]
     },
     "all": [
      ["poisontaken"],
      [
       "skin",
       "face",
       "hand",
       "hands",
       "arm",
       "arms",
       "leg",
       "legs",
       "foot",
       "feet",
       "fingers",
       "on chest",
       "on the chest",
       "on neck",
       "on the neck",
       "on body",
       "on the body",
       "eye",
       "eyes",
       "splashed",
       "splash",
       "spilled",
       "spilt"
      ],
      [
       "battery acid",
       "acid splash on",
       "acid splashed on",
       "chemical burn",
       "chemical burns",
       "acid burn",
       "acid burns",
       "acid attack",
       "battery acid",
       "sulphuric acid",
       "alkali burn",
       "caustic soda",
       "cement burn",
       "toilet cleaner",
       "harpic",
       "chemical splash",
       "chemical injury",
       "hydrofluoric acid",
       "paraquat",
       "acid",
       "alkali",
       "bleach",
       "chemical"
      ]
     ]
    }
   ]
  },
  "finds": [
   ["burn-chemical", 3],
   ["burn-deep", 1]
  ]
 }
});
