OPD_DATA.add("ddx", {
 "retinal-detachment": {
  "name": "Retinal detachment or tear",
  "page": "retinal-detachment",
  "ask": [
   "New floaters and flashes?",
   "A curtain or shadow from one side?",
   "Short-sighted, cataract operation, a blow to the eye?",
   "Is the centre still clear? Then hours count."
  ],
  "exam": ["eyes", "fundi"],
  "tests": [
   {"test": "eye-ultrasound", "supports": "The retina cannot be seen", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Retinal surgeon today, lying flat on the journey, no lifting. New floaters alone: retina looked at within a day.",
  "sources": ["guide", "murtagh-ch65"],
  "short": "Retinal detachment or tear",
  "weights": {"eye": 0.6},
  "signs": ["retinal detachment", "detached retina", "retinal tear"],
  "look": [
   {"sys": "eyes", "text": "Side vision with fingers; grey, folded retina"}
  ],
  "first": [],
  "avoid": null,
  "act": {
   "text": "A curtain or shadow over the vision: retinal detachment. Lie flat, no straining, retinal surgeon today",
   "words": [
    "retinal detachment",
    "detached retina",
    "retinal tear",
    "curtain",
    "curtain over the eye",
    "curtain over eye",
    "curtain over vision",
    "curtain over the vision",
    "curtain in front of eye",
    "curtain in front of the eye",
    "curtain coming down",
    "curtain falling",
    "shadow in vision",
    "shadow in side vision",
    "shadow over the eye",
    "loss of side vision",
    "shadow over vision",
    "shadow in the side of vision",
    "shadow from the side",
    "veil over the eye",
    "veil over vision",
    "retinal detachment",
    "detached retina",
    "retinal tear"
   ],
   "only": {
    "complaints": ["eye"]
   },
   "more": [
    {
     "text": "New floaters with flashes: retinal tear or detachment. Side vision, red reflex; the retina looked at within a day",
     "only": {
      "complaints": ["eye"]
     },
     "all": [
      [
       "floaters",
       "floater",
       "eye floaters",
       "floaters in eye",
       "floaters in eyes",
       "floaters in vision",
       "black floaters",
       "black spots in vision",
       "black dots in vision",
       "black dots in front of eyes",
       "black dots in front of eye",
       "black spots in front of eye",
       "black spots in front of eyes",
       "black spots in front of the eyes",
       "black spots before the eyes",
       "black spots before eyes",
       "spots before the eyes",
       "spots before eyes",
       "spots in front of eyes",
       "spots in front of the eyes",
       "dark spots in front of eyes",
       "dark spots in vision",
       "flies in front of eyes",
       "flies in front of the eye",
       "cobwebs in vision",
       "cobwebs in front of eye",
       "threads in vision",
       "muscae volitantes"
      ],
      [
       "flashes",
       "flashes of light",
       "flashes in eye",
       "flashes in the eye",
       "flashing lights",
       "flashing light",
       "flashes of light in eye",
       "light flashes",
       "lightning in eye",
       "photopsia",
       "floaters and flashes",
       "flashes and floaters"
      ]
     ]
    }
   ]
  },
  "finds": [
   ["curtain", 3],
   ["no-reflex", 2],
   ["acuity", 2]
  ]
 }
});
