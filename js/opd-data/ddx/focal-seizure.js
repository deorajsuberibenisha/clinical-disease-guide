OPD_DATA.add("ddx", {
 "focal-seizure": {
  "name": "Focal seizure (from one part of the brain)",
  "page": "epilepsy-adult",
  "ask": [
   "Which part jerks first, and does it spread? Awake during it?",
   "Or stares, smacks the lips, picks at clothes, does not answer for 1 to 2 minutes?",
   "A strange smell or a rising feeling before it?",
   "Old stroke, head injury, brain infection, cancer, HIV, TB?"
  ],
  "exam": ["general", "cns", "motor", "fundi", "head-scalp"],
  "tests": [
   {"test": "rbs", "supports": "A very high sugar makes one side jerk", "against": ""},
   {"test": "ct-head", "supports": "Cyst, tumour, scar, stroke", "against": ""},
   {"test": "mri-brain", "supports": "When the CT is normal", "against": ""},
   {"test": "eeg", "supports": "", "against": "Normal does not exclude it"}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Something in one place of the brain until a scan says otherwise: refer this week, today if new weakness, fever or headache. Going on for 5 minutes: treat as any seizure.",
  "sources": ["guide", "stg2024", "murtagh-ch43"],
  "short": "Focal seizure",
  "weights": {"fits": 0.9},
  "signs": ["focal seizure", "focal seizures", "focal fits", "partial seizure"],
  "look": [
   {"sys": "cns", "text": "Weak or clumsy on the side that jerked"},
   {"sys": "eyes", "text": "Swollen discs"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "ct-head", "when": null}
  ],
  "avoid": "Calling it nerves because they stay awake",
  "finds": [
   ["hemiparesis", 2],
   ["papilloedema", 1]
  ],
  "often": "look for weakness on the side that jerked"
 }
});
