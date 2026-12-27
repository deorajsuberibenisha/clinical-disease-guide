OPD_DATA.add("ddx", {
 "gingival-enlargement": {
  "name": "Gingival hyperplasia (drug-induced or leukaemic)",
  "page": "gingival-enlargement",
  "ask": [
   "Phenytoin, amlodipine, nifedipine, ciclosporin?",
   "Pregnant?",
   "Pale, tired, bruises, fever? CBC today: leukaemia.",
   "Since childhood, in the family?"
  ],
  "exam": ["general", "teeth", "skin", "nodes"],
  "tests": [
   {"test": "cbc", "supports": "With a film, unless a medicine or pregnancy explains it", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Scaling and brushing. Ask the prescriber for another medicine; never stop phenytoin suddenly.",
  "sources": ["guide", "murtagh-ch60"],
  "short": "Gingival hyperplasia",
  "weights": {"mouth": 0.4},
  "signs": ["gingival hyperplasia", "gum hypertrophy", "gingival overgrowth"],
  "look": [
   {"sys": "ent", "text": "Gums grow over the teeth"},
   {"sys": "skin", "text": "Bruises, pallor"}
  ],
  "first": [
   {"test": "cbc", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["gum-grown", 3],
   ["gum-bleed", 1]
  ]
 }
});
