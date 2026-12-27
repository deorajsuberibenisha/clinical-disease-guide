OPD_DATA.add("ddx", {
 "malabsorption": {
  "name": "Coeliac disease or malabsorption",
  "page": "coeliac-malabsorption",
  "ask": [
   "Pale, bulky, greasy stools that float, with weight loss?",
   "Worse with wheat or barley (bread, momo, noodles)?",
   "Anaemia that does not get better on iron, mouth ulcers, sore tongue, tingling feet?",
   "Heavy alcohol, or pancreatitis before?"
  ],
  "exam": ["general", "abdomen", "skin", "mouth-ears"],
  "tests": [
   {"test": "cbc", "supports": "Anaemia from iron deficiency, folate or B12", "against": ""},
   {"test": "stool-re", "supports": "Giardia and worms are commoner: look for them first", "against": ""},
   {"test": "hiv-rapid", "supports": "HIV can cause it", "against": ""},
   {
    "test": "coeliac-serology",
    "supports": "Suggests coeliac disease",
    "against": "Not reliable once gluten has been stopped"
   }
  ],
  "treatment": [],
  "noFirstLineVerdict": "Look for and treat Giardia and worms first. Do not start a gluten-free diet before the blood test.",
  "sources": ["guide", "murtagh-ch34"],
  "short": "Coeliac disease or malabsorption",
  "weights": {"diarrhoea-vomiting": 0.3, "abdominal-pain": 0.4, "fever": -1},
  "signs": [],
  "look": [
   {"sys": "general", "text": "Thin, pale, ankle oedema"},
   {"sys": "ent", "text": "Mouth ulcers, sore tongue"}
  ],
  "first": [
   {"test": "cbc", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["wasted", 2],
   ["pallor", 2],
   ["smooth-tongue", 3],
   ["oedema", 1],
   ["mouth-ulcers", 1]
  ]
 }
});
