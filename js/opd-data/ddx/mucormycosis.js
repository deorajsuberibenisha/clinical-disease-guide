OPD_DATA.add("ddx", {
 "mucormycosis": {
  "name": "Mucormycosis (invasive fungal sinusitis)",
  "page": "invasive-mould-infections",
  "ask": [
   "Uncontrolled diabetes, ketoacidosis, steroids, chemotherapy, HIV or a transplant?",
   "Facial pain or numbness, a swollen cheek or eye, diplopia?",
   "Black crusts or black discharge from the nose, a black patch on the palate?"
  ],
  "exam": ["general", "nose-sinuses", "mouth-ears", "eyes", "cranial"],
  "tests": [
   {"test": "rbs", "supports": "Every facial pain with diabetes", "against": ""},
   {"test": "urine-ketones", "supports": "High glucose", "against": ""},
   {"test": "ct-sinuses", "supports": "Today, but do not wait for it", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Refer now to JDWNRH: ENT surgery and IV amphotericin B within hours. Treat ketoacidosis on the way.",
  "sources": ["guide"],
  "short": "Mucormycosis",
  "weights": {"nose": 0.2, "eye": 0.1, "mouth": 0.2},
  "signs": [
   "mucormycosis",
   "mucor",
   "black fungus",
   "black eschar",
   "black palate",
   "black patch on palate",
   "black patch on the palate",
   "fungal sinusitis"
  ],
  "look": [
   {"sys": "ent", "text": "Black crust in the nose or on the palate"},
   {"sys": "cns", "text": "Numb cheek, eye movements"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "urine-ketones", "when": "high glucose"},
   {"test": "ct-sinuses", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Diabetes or low immunity with a black crust, numb cheek or swollen eye: invasive fungal sinusitis. RBS and ketones now, refer to JDWNRH now for surgery",
   "words": [
    "mucormycosis",
    "mucor",
    "black fungus",
    "black eschar",
    "black palate",
    "black patch on palate",
    "black patch on the palate",
    "fungal sinusitis"
   ],
   "all": [
    [
     "diabetes",
     "diabetic",
     "dm",
     "t2dm",
     "t1dm",
     "type 2 diabetes",
     "uncontrolled diabetes",
     "dka",
     "ketoacidosis",
     "high sugar",
     "rbs high",
     "on steroids",
     "steroids",
     "prednisolone",
     "chemotherapy",
     "on chemotherapy",
     "leukaemia",
     "leukemia",
     "neutropenia",
     "hiv",
     "plhiv",
     "transplant",
     "kidney transplant"
    ],
    [
     "black crust",
     "black crusts",
     "black crust in nose",
     "black scab in nose",
     "black discharge",
     "black nasal discharge",
     "black discharge from nose",
     "blackish discharge",
     "black nose",
     "black eschar",
     "eschar",
     "black palate",
     "black patch on palate",
     "black patch on the palate",
     "ulcer on palate",
     "palate ulcer",
     "black skin on nose",
     "black skin on face",
     "black spot on nose",
     "mucormycosis",
     "mucor",
     "black fungus",
     "fungal sinusitis",
     "numb face",
     "facial numbness",
     "numbness of face",
     "numbness of cheek",
     "numb cheek",
     "numbness of the face",
     "numbness over cheek",
     "numbness over face",
     "loose teeth",
     "loose upper teeth",
     "facial palsy",
     "face weak",
     "proptosis",
     "bulging eye",
     "eye bulging",
     "eye pushed forward",
     "painful eye movement",
     "painful eye movements",
     "pain on eye movement",
     "pain on moving the eye",
     "pain on moving eye",
     "double vision",
     "diplopia",
     "ophthalmoplegia",
     "cannot move eye",
     "loss of vision",
     "vision loss",
     "swollen eye",
     "eye swelling",
     "facial swelling",
     "swelling of face",
     "face swelling",
     "cheek swelling"
    ]
   ],
   "only": {
    "complaints": ["nose", "eye"]
   },
   "more": [
    {
     "text": "Diabetes or low immunity with a black palate, numb cheek or swollen eye: mucormycosis. RBS and ketones now, refer to JDWNRH now for surgery",
     "only": {
      "complaints": ["mouth"]
     },
     "all": [
      [
       "hiv",
       "plhiv",
       "on art",
       "diabetes",
       "diabetic",
       "dm",
       "steroid",
       "steroids",
       "prednisolone",
       "inhaler",
       "steroid inhaler",
       "budesonide",
       "chemotherapy"
      ],
      [
       "black palate",
       "black patch",
       "black patch on palate",
       "numb cheek",
       "black cheek",
       "black nose",
       "black discharge",
       "bulging eye",
       "double vision"
      ]
     ]
    }
   ]
  },
  "finds": [
   ["black-crust", 3],
   ["face-numb", 3],
   ["proptosis", 2],
   ["eyes-limited", 2],
   ["lid-swollen", 2],
   ["cheek-swollen", 1]
  ]
 }
});
