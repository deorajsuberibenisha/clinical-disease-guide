OPD_DATA.add("ddx", {
 "bowel-cancer": {
  "name": "Colorectal cancer",
  "page": "colorectal-cancer-adult",
  "ask": [
   "Over 40, with loose stools or constipation that is new for them?",
   "Blood in the stool? Do not put it down to haemorrhoids without examining.",
   "Weight loss, tiredness, or a feeling of not emptying?",
   "Colorectal cancer or polyps in the family?"
  ],
  "exam": ["general", "abdomen", "rectal", "nodes"],
  "tests": [
   {"test": "cbc", "supports": "Anaemia from slow bleeding", "against": ""},
   {"test": "stool-occult-blood", "supports": "Hidden blood", "against": "A negative test does not exclude it"},
   {"test": "colonoscopy", "supports": "With biopsy, makes the diagnosis", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "No medicine to start: do a rectal examination and refer for colonoscopy.",
  "sources": ["guide", "murtagh-ch34"],
  "short": "Colorectal cancer",
  "weights": {"diarrhoea-vomiting": 0.3, "abdominal-pain": 0.6, "fever": -1},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Mass in the abdomen or on rectal examination"},
   {"sys": "general", "text": "Pallor, weight loss"}
  ],
  "first": [
   {"test": "cbc", "when": null}
  ],
  "avoid": null,
  "fromAge": 40,
  "ageUp": {"from": 40, "add": 1},
  "finds": [
   ["rectal-mass", 3],
   ["rif-mass", 2],
   ["big-mass", 2],
   ["red-blood", 2],
   ["pallor", 2],
   ["wasted", 1],
   ["liver-hard", 1]
  ]
 }
});
