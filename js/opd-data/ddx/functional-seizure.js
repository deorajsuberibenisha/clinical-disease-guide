OPD_DATA.add("ddx", {
 "functional-seizure": {
  "name": "Functional (dissociative) seizure",
  "page": "functional-neurological-disorder",
  "ask": [
   "Eyes shut tight? Longer than 5 minutes, coming and going?",
   "Head from side to side, limbs out of step, crying during it?",
   "Awake and clear soon after?",
   "Worry, loss, violence at home? Ask alone and kindly."
  ],
  "exam": ["general", "cns", "motor", "skin"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "ecg", "supports": "", "against": "An arrhythmia instead"},
   {"test": "eeg", "supports": "Normal during an attack", "against": "A normal one between attacks proves nothing"}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Real, not faked. Say so, name it, and keep them safe until it passes. No epilepsy medicine unless they have epilepsy too. Refer to psychiatry, or to medicine if in doubt.",
  "sources": ["stg2024", "guide"],
  "short": "Functional seizure",
  "weights": {"fits": 0.5},
  "signs": ["pseudoseizure", "pseudoseizures", "dissociative seizure", "dissociative seizures"],
  "look": [
   {"sys": "eyes", "text": "Shut, and resist opening"},
   {"sys": "ent", "text": "No bite on the side of the tongue"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "ecg", "when": null}
  ],
  "avoid": "Calling it fake; pain to wake them; repeated sedatives",
  "finds": [
   ["hoover", 2]
  ],
  "often": "the examination is normal; it can exist together with epilepsy"
 }
});
