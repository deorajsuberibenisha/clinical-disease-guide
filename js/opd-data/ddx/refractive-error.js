OPD_DATA.add("ddx", {
 "refractive-error": {
  "name": "Refractive error or presbyopia",
  "page": "refractive-error",
  "ask": [
   "Far, near, or both? From what age?",
   "Over 40, and only small print?",
   "Old glasses, how old?",
   "Headache after reading?"
  ],
  "exam": ["eyes"],
  "tests": [
   {
    "test": "refraction",
    "supports": "Better through a pinhole",
    "against": "No better: look for a disease of the eye"
   },
   {"test": "rbs", "supports": "Vision that changes from week to week", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Better through a pinhole: glasses. Refer for refraction; over 40 have the eye pressure checked too.",
  "sources": ["guide", "murtagh-ch65"],
  "short": "Refractive error or presbyopia",
  "weights": {"eye": 1.6},
  "signs": ["refractive error", "myopia", "hypermetropia", "astigmatism", "presbyopia", "short sighted", "long sighted"],
  "look": [
   {"sys": "eyes", "text": "Better through a pinhole"}
  ],
  "first": [
   {"test": "refraction", "when": "better through a pinhole"}
  ],
  "avoid": null,
  "finds": [
   ["pinhole", 3]
  ]
 }
});
