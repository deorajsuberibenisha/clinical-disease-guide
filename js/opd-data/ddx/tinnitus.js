OPD_DATA.add("ddx", {
 "tinnitus": {
  "name": "Tinnitus",
  "page": "tinnitus",
  "ask": [
   "Both ears, steady, with some hearing loss: benign.",
   "One ear only, or hearing down on that side? Vestibular schwannoma: ENT.",
   "Beats with the pulse? Listen over the neck and skull; BP, Hb; ENT.",
   "Noise, aspirin, gentamicin?",
   "Sleep, mood, thoughts of ending their life?"
  ],
  "exam": ["ears", "hearing", "cranial"],
  "tests": [
   {"test": "audiogram", "supports": "Every one over 3 months or on one side", "against": ""},
   {"test": "cbc", "supports": "It beats with the pulse", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Treat wax, infection, noise, the medicine. Explain: common, no tumour when both sides. Soft sound at night, less coffee, hearing aid when deaf. No medicine works.",
  "sources": ["guide", "stg2024", "murtagh-ch33"],
  "short": "Tinnitus",
  "weights": {"ear": 1.1},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Wax, drum, whisper on each side"},
   {"sys": "cvs", "text": "BP; listen over the neck when it beats with the pulse"}
  ],
  "first": [
   {"test": "audiogram", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["ear-normal", 1]
  ]
 }
});
