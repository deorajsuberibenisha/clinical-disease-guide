OPD_DATA.add("ddx", {
 "hearing-nerve-tumour": {
  "name": "Vestibular schwannoma (acoustic neuroma)",
  "page": "vestibular-schwannoma",
  "ask": [
   "Hearing slowly worse in one ear, or ringing in one ear only?",
   "Unsteady rather than spinning, over months?",
   "Hears a voice on the phone but not the words, on that side?",
   "A numb or weak face on that side? Morning headache?"
  ],
  "exam": ["ears", "balance", "cns", "fundi"],
  "tests": [
   {"test": "audiogram", "supports": "Worse on one side: refer", "against": ""},
   {"test": "mri-brain", "supports": "Shows it, with contrast", "against": ""},
   {"test": "ct-head", "supports": "", "against": "Misses the small ones"}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Ears clear, and hearing worse on one side: refer to ENT for audiometry, then an MRI. No tablet helps. Do not call it age or wax without looking.",
  "sources": ["guide", "murtagh-ch35"],
  "short": "Vestibular schwannoma",
  "weights": {"dizziness": 0.3, "ear": 0.35},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Hears less on one side, ear clear"},
   {"sys": "cns", "text": "Feeling in the face, blink"}
  ],
  "first": [
   {"test": "audiogram", "when": null}
  ],
  "avoid": null,
  "fromAge": 25,
  "finds": [
   ["hear-less", 3],
   ["face-numb", 3],
   ["unsteady", 1]
  ]
 }
});
