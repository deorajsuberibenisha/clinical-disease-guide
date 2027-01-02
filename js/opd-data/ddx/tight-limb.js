OPD_DATA.add("ddx", {
 "tight-limb": {
  "name": "Compartment syndrome, or a tourniquet left on",
  "page": "compartment-adult",
  "ask": [
   "Is a band still on? Since when?",
   "Does stretching the fingers or toes hurt far more than the rest?",
   "Cold, numb, pale, or no pulse?"
  ],
  "exam": ["bite-limb", "limb", "general"],
  "tests": [
   {
    "test": "clotting-20",
    "supports": "Liquid at 20 minutes: antivenom",
    "against": "Clotted: repeat every 6 hours for 24 hours"
   },
   {"test": "ck", "supports": "Muscle damage", "against": ""},
   {"test": "rft", "supports": "Potassium and kidneys", "against": ""},
   {"test": "urine-re", "supports": "Dark: muscle damage", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "MORPHINE",
    "formulation": "Morphine 10mg/mL injection (1mL) ampoule",
    "classes": [],
    "role": "severe",
    "dose": {"text": "2.5 to 5 mg IV slowly, repeated every 5 to 15 minutes until comfortable", "calc": null},
    "note": "In hospital, with care. Not with nerve signs.",
    "link": "#/drug/morphine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Morphine builds up in poor renal function: use smaller doses, for example 1 to 2 mg, further apart (this guide's morphine card)."
     }
    ],
    "sources": ["snakebite-bt2024", "neml2025"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, diclofenac or aspirin", "calc": null},
    "note": "They make bleeding worse and harm the kidneys.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["snakebite-bt2024", "who-snake2016"]
   }
  ],
  "noFirstLineVerdict": "Limb level with the heart, antivenom first when there are signs of venom, and the surgeon now. No cut until the blood clots: most swollen limbs do not need one.",
  "sources": ["snakebite-bt2024", "who-snake2016", "guide"],
  "short": "Compartment syndrome or tourniquet",
  "weights": {"snake-bite": 0.6, "limb-weakness": 0.3},
  "signs": ["compartment syndrome"],
  "look": [
   {"sys": "skin", "text": "A band still on? Limb tense, cold, pale"},
   {"sys": "cvs", "text": "Pulses below the bite"},
   {"sys": "msk", "text": "Stretch the fingers or toes: far more pain?"}
  ],
  "first": [
   {"test": "clotting-20", "when": null},
   {"test": "ck", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "A tourniquet is on: leave it until IV access and the team are ready for a collapse, then release it. Write down when it was tied",
   "words": [
    "tied a",
    "tied around",
    "tied round",
    "tied the",
    "tied at",
    "tied above",
    "tied on",
    "rag tied",
    "rubber tied",
    "handkerchief tied",
    "band on",
    "tight cloth",
    "tourniquet",
    "tourniquet on",
    "tourniquet applied",
    "tight band",
    "band tied",
    "ligature",
    "ligature applied",
    "ligated",
    "rope tied",
    "rope",
    "string tied",
    "cloth tied",
    "tied with",
    "tied with a cloth",
    "tied with cloth",
    "tied with rope",
    "tied a cloth",
    "tied a rope",
    "tied above",
    "tied above the bite",
    "tied tightly",
    "tied tight",
    "tightly tied",
    "leg tied",
    "arm tied",
    "hand tied",
    "foot tied",
    "limb tied",
    "tied the leg",
    "tied the limb",
    "tied his leg",
    "tied her leg",
    "tied the arm",
    "has been tied",
    "was tied",
    "is tied",
    "bandage tied",
    "tight bandage",
    "tight cloth",
    "tight rope"
   ],
   "unless": [
    "band removed",
    "tourniquet removed",
    "ligature removed",
    "tourniquet released",
    "band released",
    "rope removed",
    "cloth removed",
    "already removed",
    "removed the tourniquet",
    "removed the band"
   ],
   "more": [
    {
     "text": "Limb tense, or far worse on stretching the fingers or toes, cold or numb: surgeon now. No cut until the blood clots",
     "words": [
      "compartment syndrome",
      "possible compartment syndrome",
      "pain on stretching",
      "pain on stretch",
      "pain on passive stretch",
      "pain on passive stretching",
      "painful to stretch",
      "severe pain on stretching",
      "pain when toes are moved",
      "pain when fingers are moved",
      "pain on moving the toes",
      "pain on moving the fingers",
      "pain on moving toes",
      "pain on moving fingers"
     ],
     "all": [
      [
       "tense",
       "very tense",
       "tight",
       "hard",
       "tight as wood",
       "tense limb",
       "leg tense",
       "foot tense",
       "arm tense",
       "hand tense",
       "calf tense",
       "tense swelling",
       "tensely swollen"
      ],
      [
       "cold",
       "numb",
       "numbness",
       "pale",
       "no pulse",
       "pulses absent",
       "pulse absent",
       "pulseless",
       "pulse not felt",
       "no pulses",
       "severe pain",
       "very severe pain",
       "unbearable pain",
       "out of proportion",
       "cannot move the toes",
       "cannot move the fingers",
       "cannot move toes",
       "cannot move fingers",
       "tingling"
      ]
     ]
    },
    {
     "text": "Numb, cold or weak beyond a plaster, a slab or a bandage: open every layer to the skin now, limb level with the heart. Pain on stretching the fingers or toes, or no better in 30 minutes: compartment syndrome, surgeon now",
     "only": {
      "complaints": ["limb-weakness"]
     },
     "sites": ["hand", "leg", "feet", "limb", "drop", "cold"],
     "all": [
      [
       "plaster",
       "pop",
       "cast",
       "after plaster",
       "tight plaster",
       "slab",
       "tight bandage",
       "bandage",
       "splint",
       "tourniquet",
       "tight band"
      ]
     ]
    },
    {
     "text": "Numb, cold or weak beyond a plaster, a slab or a bandage: open every layer to the skin now, limb level with the heart. Pain on stretching the fingers or toes, or no better in 30 minutes: compartment syndrome, surgeon now",
     "only": {
      "complaints": ["limb-weakness"]
     },
     "all": [
      [
       "plaster",
       "pop",
       "cast",
       "after plaster",
       "tight plaster",
       "slab",
       "tight bandage",
       "bandage",
       "splint",
       "tourniquet",
       "tight band"
      ],
      [
       "fingers blue",
       "blue fingers",
       "toes blue",
       "blue toes",
       "fingers cold",
       "cold fingers",
       "toes cold",
       "fingers swollen",
       "swollen fingers",
       "toes swollen",
       "blue and numb",
       "numb and blue",
       "swollen and numb",
       "numb and swollen"
      ]
     ]
    }
   ]
  },
  "finds": [
   ["stretch-pain", 3],
   ["tense", 3],
   ["tense-limb", 3],
   ["band", 3],
   ["no-pulse-bite", 2],
   ["no-pulse", 2],
   ["cold-limb", 2]
  ]
 }
});
