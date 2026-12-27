OPD_DATA.add("ddx", {
 "macular-degeneration": {
  "name": "Age-related macular degeneration",
  "page": "macular-degeneration",
  "ask": [
   "Straight lines look bent, a grey spot in the centre?",
   "In weeks: the wet kind, urgent. Over years: the dry kind?",
   "Tobacco?"
  ],
  "exam": ["eyes", "fundi"],
  "tests": [],
  "treatment": [],
  "noFirstLineVerdict": "New bending or a dark centre: eye team this week, injections can save it. Slow: refer. No tobacco. Side vision stays: they will not go blind.",
  "sources": ["guide", "murtagh-ch65"],
  "short": "Age-related macular degeneration",
  "weights": {"eye": 0.4},
  "signs": ["macular degeneration", "armd", "amsler", "drusen"],
  "look": [
   {"sys": "eyes", "text": "Squared paper: lines bend, a gap in the centre"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["centre-lost", 3],
   ["acuity", 2]
  ]
 }
});
