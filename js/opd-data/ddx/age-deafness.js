OPD_DATA.add("ddx", {
 "age-deafness": {
  "name": "Presbycusis (age-related hearing loss)",
  "page": "hearing-loss",
  "ask": [
   "Both ears, slowly, over 60?",
   "Hears the voice, not the words, worst in a crowd?",
   "One side only, sudden, or with a discharge? Another cause.",
   "Low mood, alone, falls?"
  ],
  "exam": ["ears", "hearing"],
  "tests": [
   {"test": "audiogram", "supports": "High tones lost on both sides", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Take out wax first, then audiometry and hearing aids at ENT. Family: face them, one at a time, slow and clear, not shouting. No medicine helps.",
  "sources": ["guide", "murtagh-ch33"],
  "short": "Presbycusis (age-related hearing loss)",
  "weights": {"ear": 1.6},
  "signs": ["presbycusis"],
  "look": [
   {"sys": "ent", "text": "Wax? Drum normal; whisper lost on both sides"}
  ],
  "first": [
   {"test": "audiogram", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["hear-both", 3],
   ["ear-normal", 2]
  ]
 }
});
