OPD_DATA.add("ddx", {
 "ectropion-polyp": {
  "name": "Red cervix (ectropion) or polyp",
  "page": "postcoital-bleeding",
  "ask": [
   "Bleeding when touched or after sex, in a woman who is otherwise well?",
   "On the pill, pregnant, or young?",
   "A smooth red tongue at the opening of the cervix (a polyp)?",
   "Was her last cervical test clear?",
   "From 40, or bleeding again and again? Refer."
  ],
  "exam": ["general", "vulva", "speculum", "bimanual"],
  "tests": [
   {"test": "cervical-screening", "supports": "None in the last 5 years", "against": ""},
   {
    "test": "cervix-biopsy",
    "supports": "A polyp goes to the laboratory; a red patch that is hard or uneven",
    "against": ""
   },
   {"test": "cervical-swab", "supports": "Pus at the cervix", "against": ""},
   {"test": "pregnancy-test", "supports": "Bleeding, or a late period", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "A red cervix is common and normal: no treatment once infection and cancer are ruled out. A polyp is taken off and sent to the laboratory. Bleeding that goes on, above all from 40: refer within 2 weeks.",
  "sources": ["guide", "murtagh-ch97"],
  "short": "Red cervix (ectropion) or polyp",
  "weights": {"vaginal-discharge": 0.65, "heavy-irregular-periods": 0.8},
  "signs": [
   "ectropion",
   "cervical polyp",
   "polyp at the os",
   "polyp in the cervix",
   "red area round the os",
   "red area around the os"
  ],
  "look": [
   {"sys": "abdomen", "text": "A smooth red ring round the opening, or a red tongue in it"}
  ],
  "first": [],
  "avoid": null,
  "who": "f",
  "finds": [
   ["ectropion", 3],
   ["polyp", 3],
   ["cervix-bleeds", 1]
  ]
 }
});
