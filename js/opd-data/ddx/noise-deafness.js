OPD_DATA.add("ddx", {
 "noise-deafness": {
  "name": "Noise-induced hearing loss",
  "page": "noise-induced-hearing-loss",
  "ask": [
   "Drilling, quarry, mine, sawmill, tunnel, army: how many years?",
   "Must shout to be heard at one metre? Too loud (over 85 dB).",
   "Ringing after work?",
   "Others at work too?"
  ],
  "exam": ["ears", "hearing"],
  "tests": [
   {"test": "audiogram", "supports": "Dip at 4 kHz on both sides", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "It does not come back, but it stops when the noise stops: ear muffs or plugs every shift, quieter tools, a yearly audiometry. Write it as an occupational disease. Hearing aids at ENT.",
  "sources": ["guide", "murtagh-ch33"],
  "short": "Noise-induced hearing loss",
  "weights": {"ear": 1},
  "signs": ["noise induced hearing loss", "nihl"],
  "look": [
   {"sys": "ent", "text": "Drum normal; whisper lost on both sides"}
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
