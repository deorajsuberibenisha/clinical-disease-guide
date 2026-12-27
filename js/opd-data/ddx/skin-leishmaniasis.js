OPD_DATA.add("ddx", {
 "skin-leishmaniasis": {
  "name": "Cutaneous leishmaniasis",
  "page": "cutaneous-leishmaniasis",
  "ask": [
   "A painless ulcer with a raised edge, for weeks, on the face, arm or leg?",
   "Lives in or stayed in a warm valley (Mongar, Trashigang, Samdrup Jongkhar), or India?",
   "Did not heal on antibiotics?",
   "Pale patches or bumps on the face after kala-azar? Skin leishmaniasis after kala-azar.",
   "Fever for weeks, splenomegaly? Kala-azar."
  ],
  "exam": ["general", "rash", "nodes", "abdomen"],
  "tests": [
   {"test": "slit-skin-smear", "supports": "From the edge of the sore", "against": ""},
   {"test": "skin-biopsy", "supports": "When the smear is negative", "against": ""},
   {"test": "cbc", "supports": "Low counts: kala-azar", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "The programme confirms it and gives the treatment: refer, and notify the DHO and the vector-borne disease programme. Clean and cover. Sleep under a treated net, plaster cracks in the walls, animals away from the house.",
  "sources": ["leish-bhutan", "guide", "stg2024"],
  "short": "Cutaneous leishmaniasis",
  "weights": {"rash-itch": 0.2},
  "signs": ["leishmaniasis", "leishmania", "kala azar", "pkdl", "oriental sore", "ld bodies"],
  "look": [
   {"sys": "skin", "text": "Painless, raised edge, volcano shape"},
   {"sys": "abdomen", "text": "Spleen"}
  ],
  "first": [
   {"test": "slit-skin-smear", "when": "suspected"}
  ],
  "avoid": null,
  "finds": [
   ["umbil-ulcer", 3],
   ["spleen", 1]
  ]
 }
});
