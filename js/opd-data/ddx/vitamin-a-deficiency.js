OPD_DATA.add("ddx", {
 "vitamin-a-deficiency": {
  "name": "Vitamin A deficiency (xerophthalmia)",
  "page": "vitamin-a-eye",
  "ask": [
   "Stumbles after dusk?",
   "Wasted, loose stools for weeks, measles, liver disease, heavy alcohol?",
   "Eats greens, carrots, pumpkin, egg, liver?",
   "Others at home?"
  ],
  "exam": ["eyes", "general"],
  "tests": [],
  "treatment": [
   {
    "formulary": "RETINOL (Vitamin A)",
    "formulation": "Retinol (Vitamin A) 200,000 units capsule",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "200,000 units (1 capsule) today, tomorrow and on day 14", "calc": null},
    "note": "Night vision comes back in 1 to 2 days. Every post has it.",
    "link": null,
    "avoidIn": {
     "pregnancy": {
      "action": "hide",
      "text": "Vitamin A 200,000 units: the NEMF lists pregnancy as a contraindication (birth defects). Ask the obstetrician."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["imnci-hosp2024", "neml2025", "guide"]
   },
   {
    "formulary": "CHLORAMPHENICOL",
    "formulation": "Chloramphenicol 0.4% eye drop (5mL)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "1 drop every 2 to 3 hours", "calc": null},
    "note": "When the cornea is dry or ulcerated: then refer today, both eyes covered with wet saline pads, no pressure.",
    "link": "#/drug/chloramphenicol_eye",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["imnci-hosp2024", "neml2025"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["guide", "neml2025", "imnci-hosp2024"],
  "short": "Vitamin A deficiency",
  "weights": {"eye": 0.1},
  "signs": [
   "bitot spots",
   "bitots spots",
   "bitot spot",
   "bitots spot",
   "xerophthalmia",
   "keratomalacia",
   "vitamin a deficiency",
   "night blindness",
   "nyctalopia"
  ],
  "look": [
   {"sys": "eyes", "text": "Dry, wrinkled white; foamy patch; cornea"},
   {"sys": "general", "text": "Weight, liver, stools"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "Dry or cloudy cornea with night blindness or wasting: vitamin A deficiency, and the eye can be lost in days. First capsule now (see Treatment), refer today",
   "words": ["keratomalacia"],
   "all": [
    [
     "cloudy cornea",
     "hazy cornea",
     "corneal ulcer",
     "dry cornea",
     "white spot on cornea",
     "cloudy eye",
     "cloudy eyes"
    ],
    [
     "night blindness",
     "nightblindness",
     "night blind",
     "cannot see at night",
     "cannot see in the night",
     "cannot see in the dark",
     "cannot see in dark",
     "cannot see in dim light",
     "cannot see after dusk",
     "cannot see after sunset",
     "cannot see in the evening",
     "unable to see at night",
     "unable to see in the dark",
     "not able to see at night",
     "cant see at night",
     "difficulty seeing at night",
     "difficulty in seeing at night",
     "difficulty seeing in the dark",
     "poor night vision",
     "poor vision at night",
     "decreased vision at night",
     "blurred vision at night",
     "nyctalopia",
     "stumbles at night",
     "stumbles after dusk",
     "stumbles in the dark",
     "bitot spots",
     "bitots spots",
     "bitot spot",
     "bitots spot",
     "xerophthalmia",
     "keratomalacia",
     "vitamin a deficiency",
     "wasted",
     "wasting",
     "malnourished",
     "malnutrition",
     "severe malnutrition"
    ]
   ],
   "only": {
    "complaints": ["eye"]
   }
  },
  "finds": [
   ["foamy", 3],
   ["wasted", 2],
   ["white-spot", 1]
  ]
 }
});
