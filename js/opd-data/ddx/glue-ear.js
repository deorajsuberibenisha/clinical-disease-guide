OPD_DATA.add("ddx", {
 "glue-ear": {
  "name": "Otitis media with effusion",
  "page": "otitis-media-effusion",
  "ask": [
   "Dull hearing for weeks after a viral URTI, no pain, no fever?",
   "One side only, no cold? Nasopharyngeal carcinoma until ENT has looked.",
   "Neck node, epistaxis, diplopia, numb face?"
  ],
  "exam": ["ears", "hearing", "nose-sinuses", "nodes", "cranial"],
  "tests": [
   {"test": "audiogram", "supports": "Over 3 months", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "After a viral URTI: swallow, chew, blow gently against a pinched nose several times a day; most clear within 3 months. No antibiotic, no antihistamine. One side without a viral URTI, or over 3 months: ENT must see the nasopharynx.",
  "sources": ["guide", "murtagh-ch39", "murtagh-ch33"],
  "short": "Otitis media with effusion",
  "weights": {"ear": 1.3},
  "signs": [
   "air fluid level",
   "fluid behind drum",
   "glue ear",
   "otitis media with effusion",
   "retracted tm",
   "tm retracted",
   "dull tm"
  ],
  "look": [
   {"sys": "ent", "text": "Drum dull, drawn in, a fluid line or bubbles; does not move"},
   {"sys": "nodes", "text": "Neck: one side in an adult"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["drum-dull", 3],
   ["drum-in", 2],
   ["fork-conductive", 2],
   ["hear-less", 1]
  ]
 }
});
