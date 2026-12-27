OPD_DATA.add("ddx", {
 "jaw-tumour": {
  "name": "Odontogenic cyst or jaw tumour",
  "page": "jaw-tumours-cysts",
  "ask": [
   "Hard, slow, painless swelling of the bone?",
   "Teeth loose or moved, no caries?",
   "Numb lip or chin? Cancer.",
   "Fast, over weeks, in a young person? Lymphoma, sarcoma."
  ],
  "exam": ["face", "teeth", "neck", "nodes"],
  "tests": [
   {"test": "xray-jaw", "supports": "A dark hole in the bone", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "X-ray, then the maxillofacial surgeon: this week when fast, painful or numb. No extraction of the loose tooth first.",
  "sources": ["guide"],
  "short": "Odontogenic cyst or jaw tumour",
  "weights": {"mouth": 0.3},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Hard bony swelling, teeth moved"},
   {"sys": "cns", "text": "Numb lower lip"}
  ],
  "first": [
   {"test": "xray-jaw", "when": "every one"}
  ],
  "avoid": null,
  "finds": [
   ["jaw-bony", 3],
   ["tooth-moved", 2]
  ]
 }
});
