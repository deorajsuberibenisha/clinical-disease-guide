OPD_DATA.add("ddx", {
 "motor-neurone-disease": {
  "name": "Motor neurone disease",
  "page": "mnd-adult",
  "ask": [
   "Wasted, weak hand or foot for months, with fasciculation, sensation normal?",
   "Dysarthria, dysphagia, wasted, twitching tongue?",
   "Brisk reflexes in a wasted limb?"
  ],
  "exam": ["motor", "cranial", "sensory", "leg-nerves", "mouth-ears"],
  "tests": [
   {"test": "mri-spine", "supports": "", "against": "The neck can look the same, and can be treated"},
   {"test": "ck", "supports": "", "against": ""},
   {"test": "nerve-conduction", "supports": "", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Refer to the physician at JDWNRH. First exclude what can be treated: the cord in the neck, lead, thyroid. Soft food, chin down on swallowing.",
  "sources": ["guide", "murtagh-ch22"],
  "short": "Motor neurone disease",
  "weights": {"limb-weakness": 0.35},
  "signs": ["motor neurone disease", "motor neuron disease", "tongue fasciculation", "tongue fasciculations"],
  "look": [
   {"sys": "cns", "text": "Thin, twitching muscles with brisk reflexes; feeling normal"},
   {"sys": "ent", "text": "Tongue at rest: thin, twitching"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["fasciculation", 3],
   ["wasting-limb", 3],
   ["reflex-brisk", 2],
   ["bulbar", 2],
   ["plantar-up", 2],
   ["foot-drop", 1]
  ]
 }
});
