OPD_DATA.add("ddx", {
 "urethral-stricture": {
  "name": "Urethral stricture",
  "page": "urethral-stricture",
  "ask": [
   "Thin or split stream for months, better with straining, dribbling after?",
   "A catheter, a fall astride, a broken pelvis or gonorrhoea, even years ago?",
   "Infections that keep coming back, or an abscess between the legs?"
  ],
  "exam": ["general", "abdomen", "penis", "testes", "rectal"],
  "tests": [
   {"test": "urine-re", "supports": "Infection", "against": ""},
   {"test": "ultrasound-abdomen", "supports": "How much urine is left after passing it", "against": ""},
   {"test": "urine-culture", "supports": "Before any procedure", "against": ""},
   {"test": "rft", "supports": "Back pressure on the kidneys", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "No medicine opens it: refer to a surgeon. If a catheter does not pass, stop; if he cannot pass urine, the bladder is drained from above.",
  "sources": ["stg2024", "guide"],
  "short": "Urethral stricture",
  "weights": {"urine-symptoms": 0.9, "fever": -1},
  "signs": ["spraying", "split stream", "pelvic fracture", "straddle injury", "fall astride"],
  "look": [
   {"sys": "abdomen", "text": "Narrow opening, a hard cord along the urethra"}
  ],
  "first": [
   {"test": "urine-re", "when": null},
   {"test": "ultrasound-abdomen", "when": "urine left in the bladder"}
  ],
  "avoid": null,
  "finds": [
   ["narrow", 3],
   ["cord", 3],
   ["bladder", 1]
  ]
 }
});
