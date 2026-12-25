/* Clinical Quest cases, set 505 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: hidden in plain sight.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "a-corner-shines-through-the-skin-72m",
   "chapter": "cied-infection",
   "chapterTitle": "Cardiac implantable electronic device (CIED) infection",
   "title": "A corner shines through",
   "teaser": "Below a 72-year-old man's collarbone something grey glints through a tiny hole in the skin. It does not hurt. Twice he has had tablets for it. 'We will just stick it with a needle to see.'",
   "specialty": "Cardiology / Infectious disease",
   "hue": 16,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "All of It, Out",
   "diagnosis": "Infected pacemaker",
   "patient": "Man, 72 years, 58 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "37.9 °C",
    "Pulse": "60, paced",
    "BP": "124/70",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Along the leads germs travel straight into the heart."
   },
   "objectives": [
    {
     "t": "Do not put a needle into the pocket",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Search the blood and the heart",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Heal it for good, without his heart stopping",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>He got a <b>pacemaker three years ago</b>. For two months the <b>skin above it has been red</b>, and now it <b>is open</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Why a pacemaker, what happens without it; battery changed, bleeding then; redness, pus, fever, chills; antibiotics: which, last dose; warfarin; back pain, cough, spots; diabetes, dialysis",
       "a": "<b>Heart block with fainting; battery changed four months ago with a large bruise; fever at night for two weeks; cefalexin twice, last ten days ago; new cough.</b>",
       "k": "key",
       "min": 1,
       "why": "A bruise after the change is the best soil for germs. New cough: germs in the lung?",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Skin over the device, leads under the skin, heart, lungs, nails, back, arm swelling",
       "a": "<b>Hole of 3 mm, metal visible, little pus; heart quiet; some crackles on the right; spine not tender.</b>",
       "k": "key",
       "min": 1,
       "why": "Metal visible: infected by definition, even if it looks clean.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Three blood cultures, before any antibiotic",
       "tier": 1,
       "tat": 10,
       "a": "<b>Staphylococcus aureus in all three.</b>",
       "k": "key",
       "why": "From now on a matter of life and death.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound through the gullet",
       "tier": 1,
       "tat": 30,
       "a": "<b>Growth of 9 mm on the lead, valves free.</b>",
       "k": "key",
       "why": "From the chest wall it is often missed.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray or CT",
       "tier": 1,
       "tat": 20,
       "a": "<b>Two small round shadows on the right.</b>",
       "k": "key",
       "why": "Bits from the lead have flown into the lungs.",
       "sec": "invest"
      },
      {
       "t": "What does his own heart do when the pacemaker is slowed?",
       "tier": 1,
       "tat": 10,
       "a": "<b>28 beats a minute, dizzy.</b>",
       "k": "key",
       "why": "He cannot be without it, not even for an hour.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The needle",
     "q": "A colleague wants to puncture the pocket for a sample. What do you say?",
     "sec": "glance",
     "teach": "NEVER puncture the pocket: brings germs in, damages leads. Swab little use. Blood cultures × 3.",
     "options": [
      {
       "t": "No: blood cultures instead. A needle carries germs into the pocket",
       "ok": true,
       "why": "The blood tells more, and harms nobody.",
       "ref": "Device infection chapter, glance and pearls"
      },
      {
       "t": "Yes, under ultrasound",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Even so it brings germs in."
      },
      {
       "t": "Yes, and rinse it with antibiotic",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The film on the metal does not mind."
      },
      {
       "t": "Sew the hole shut",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Germs would be locked in."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A third time?",
     "q": "Two courses of tablets have failed. What heals him?",
     "sec": "glance",
     "teach": "Everything out: device AND all leads. Alone antibiotics: comes back, more deaths. Leads over 1 year old have grown in: special centre with heart surgeon (abroad).",
     "options": [
      {
       "t": "Take out the device and all leads, in a special centre",
       "ok": true,
       "why": "Germs live in a film on the metal, where no drug reaches.",
       "ref": "Device infection chapter, glance, Bhutan note, manage and pearls"
      },
      {
       "t": "A third, longer course",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would be the third failure."
      },
      {
       "t": "Take out only the device",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The growth sits on the lead."
      },
      {
       "t": "Pull the leads out by hand on the ward",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "After three years they have grown into the heart: it could tear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until then",
     "q": "Which antibiotic do you begin after the cultures? He weighs 58 kg.",
     "sec": "drugs",
     "teach": "Vancomycin 25 mg/kg first = 1,450, so 1,500 mg over 2 h, then by level. Sensitive staph: cefazolin 2 g × 3 (STANDARD). After removal: pocket 10–14 days, blood/growth 4–6 weeks.",
     "options": [
      {
       "t": "Vancomycin by weight, slowly, and change to cefazolin if the germ is sensitive",
       "ok": true,
       "why": "For sensitive germs cefazolin is stronger and gentler.",
       "ref": "Device infection chapter, glance, Bhutan note and drugs; doses STANDARD"
      },
      {
       "t": "Vancomycin 1.5 g pushed in five minutes",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Red, low pressure, collapse."
      },
      {
       "t": "Cefalexin again",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The same tablet has already failed twice."
      },
      {
       "t": "None before the operation",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Germs are in his blood, and spreading."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Without it",
     "q": "Without a pacemaker his heart beats 28 times. How does he live through the days without one?",
     "sec": "populations",
     "teach": "Lead through the neck vein with a device OUTSIDE the skin, for days to weeks. New one: only with clean blood for 72 h (STANDARD), on the OTHER side, or none if not needed.",
     "options": [
      {
       "t": "A temporary lead with a device outside, and later a new one on the OTHER side, when the blood is clean",
       "ok": true,
       "why": "The same side would be infected again.",
       "ref": "Device infection chapter, glance, populations and pearls; time STANDARD"
      },
      {
       "t": "The new one into the same pocket on the same day",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would be infected before the skin heals."
      },
      {
       "t": "Boil the old one, and put it in again",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It cannot be cleaned like this."
      },
      {
       "t": "Atropine for two weeks",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It hardly helps in this block, and confuses him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "multi": true,
     "q": "What keeps the next device clean? Select all.",
     "sec": "drugs",
     "teach": "Cefazolin 2 g within 60 minutes before the cut. No heparin bridge: bruise. Warfarin may go on. No temporary lead or fever at the time. Every device person: redness, pain, hole = come.",
     "options": [
      {
       "t": "Cefazolin in the hour before the operation",
       "ok": true,
       "why": "At the cut the drug must already be in the tissue.",
       "ref": "Device infection chapter, drugs; time STANDARD"
      },
      {
       "t": "No heparin bridging, as it causes bruises",
       "ok": true,
       "why": "A bruise multiplies the danger.",
       "ref": "Device infection chapter; STANDARD"
      },
      {
       "t": "'Redness, pain or a hole: come at once, no tablets on your own'",
       "ok": true,
       "why": "Two months would have been saved.",
       "ref": "Device infection chapter, glance and presentation"
      },
      {
       "t": "Antibiotic tablets for a year afterwards",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It breeds resistant germs, and does not protect."
      },
      {
       "t": "Rub the skin with cow butter",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "A closed skin needs nothing."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Red, sore or open skin over a pacemaker: infected until proved otherwise.</b></li><li>No needle. Three blood cultures.</li><li>Everything out, then antibiotics for 2 to 6 weeks.</li><li>New device on the other side, when the blood is clean.</li></ul>"
  });

  add({
   "id": "belly-pain-the-ct-did-not-see-44m",
   "chapter": "mesenteric-venous-thrombosis",
   "chapterTitle": "Mesenteric venous thrombosis (MVT)",
   "title": "The scan was normal. The man was not.",
   "teaser": "For six days a 44-year-old man's belly has hurt, more each day, though it is soft. The CT was 'normal'. No one noticed that the picture was taken twenty seconds too early.",
   "specialty": "Surgery / Haematology",
   "hue": 260,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Second Phase",
   "diagnosis": "Clot in the vein of the bowel",
   "patient": "Man, 44 years, 64 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "112",
    "BP": "108/70",
    "Temp": "37.8 °C",
    "RR": "22"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Blood flows into the bowel, but not out. It swells until it dies."
   },
   "objectives": [
    {
     "t": "Believe the pain",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask for the right picture",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Thin the blood today, and find the reason",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>He <b>bends over with pain</b>, but whoever presses finds <b>hardly anything</b>. He <b>has watery stool, a little bloody today</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain: beginning, eating; stool, vomiting; clots before, family; liver, alcohol, pancreas; spleen; itching after washing, red face; tablets, steroid",
       "a": "<b>Crept up over six days, worse after food; mother had a leg clot; no alcohol; no earlier surgery; itching after hot baths for a year; headaches.</b>",
       "k": "key",
       "min": 1,
       "why": "Itching after a bath: his marrow could be making too much blood.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Face, eyes, belly: soft, hard, sounds, spleen; rectum; heart rhythm; legs",
       "a": "<b>Dark red face; belly soft, hardly sore; spleen just felt; dark blood on the glove; pulse REGULAR; legs slim.</b>",
       "k": "key",
       "min": 1,
       "why": "Regular pulse and slow start: against a flying clot in the artery.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT with contrast, VEIN phase (about 70 seconds)",
       "tier": 1,
       "tat": 20,
       "a": "<b>Clot in the upper bowel vein up to the portal vein; wall of the small bowel thick, but supplied with blood.</b>",
       "k": "key",
       "why": "The first one had shown only the arteries.",
       "sec": "invest"
      },
      {
       "t": "Blood count",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hb 19.2, white cells 14, platelets 610.</b>",
       "k": "key",
       "why": "All three high: blood disease.",
       "sec": "invest"
      },
      {
       "t": "Lactate, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>1.7; normal.</b>",
       "k": "key",
       "why": "Normal lactate does NOT exclude it: it rises late.",
       "sec": "invest"
      },
      {
       "t": "JAK2",
       "tier": 2,
       "tat": 20,
       "a": "<b>Positive.</b>",
       "k": "key",
       "why": "It explains the itching, the red face and the clot.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Much pain, little to find",
     "q": "Severe pain, soft belly, normal CT. What do you think?",
     "sec": "glance",
     "teach": "Pain out of proportion = blood supply. Sudden + irregular pulse = artery. Days + clotting risk = vein. Ask: in which phase was the CT?",
     "options": [
      {
       "t": "The blood vessels of the bowel: ask for the CT again in the vein phase",
       "ok": true,
       "why": "The picture answered another question.",
       "ref": "Mesenteric vein chapter, glance, ddx and pearls"
      },
      {
       "t": "He exaggerates",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "This word stands in the file of many who died."
      },
      {
       "t": "Stomach flu",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not make six days of growing pain."
      },
      {
       "t": "Come back in a week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then the bowel could be dead."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bloody stool",
     "q": "Clot found, belly soft, some blood in the stool. Heparin?",
     "sec": "manage",
     "teach": "YES at once: heparin 80 units/kg = 5,120, then 18 units/kg/h = 1,150 (STANDARD) (or enoxaparin 60 mg × 2). Little blood comes from congestion. Nothing to eat, fluid, antibiotics.",
     "options": [
      {
       "t": "Yes, at once: the bleeding comes from congestion, and heparin opens the way out",
       "ok": true,
       "why": "In the vein this drug saves most from surgery.",
       "ref": "Mesenteric vein chapter, glance, manage and pearls; doses STANDARD"
      },
      {
       "t": "No, because of the blood",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The clot would grow, and the bowel die."
      },
      {
       "t": "Tranexamic acid",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would strengthen the clot."
      },
      {
       "t": "Aspirin",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is too weak for a clot in a vein."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When to cut",
     "q": "When does the surgeon have to operate?",
     "sec": "scenarios",
     "teach": "Belly hard, shock, air, rising lactate, CT without blood in the wall. Take out only what is dead, look again after 24–48 h (STANDARD). Worse without this: dissolve/remove clot by catheter.",
     "options": [
      {
       "t": "When the belly gets hard, he goes into shock, or the CT shows dead bowel",
       "ok": true,
       "why": "Look at him every few hours, always the same person.",
       "ref": "Mesenteric vein chapter, glance, manage and scenarios; second look STANDARD"
      },
      {
       "t": "In every case today",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Most patients need only heparin."
      },
      {
       "t": "Never",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Dead bowel kills in hours."
      },
      {
       "t": "Only when the pain stops",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It can stop because the bowel has died."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hb 19",
     "q": "Hb 19.2, platelets 610, itching, JAK2 positive. What does he need besides the blood thinner?",
     "sec": "pearls",
     "teach": "Polycythaemia vera: bleed 400–500 mL until haematocrit under 45%, hydroxycarbamide after a clot, haematologist. Itching stops too (STANDARD).",
     "options": [
      {
       "t": "Blood-letting until the haematocrit is under 45%, and a drug that calms the marrow",
       "ok": true,
       "why": "Otherwise the next clot comes in spite of the thinner.",
       "ref": "Mesenteric vein chapter, glance, invest and pearls; treatment STANDARD"
      },
      {
       "t": "Iron tablets",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Iron tablets feed this disease."
      },
      {
       "t": "Drink more, that is enough",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He is not dry, his marrow makes too much."
      },
      {
       "t": "Nothing: highlanders have that",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Not together with high platelets, itching and a clot."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "multi": true,
     "q": "What do you plan for the time afterwards? Select all.",
     "sec": "glance",
     "teach": "Cause gone: 3–6 months. Lasting cause (JAK2, cirrhosis...): for life. Camera of the gullet: burst veins from portal pressure. Weight loss, pain after food: narrowing of the bowel.",
     "options": [
      {
       "t": "Blood thinner for life, as his reason stays",
       "ok": true,
       "why": "With a passing reason three to six months would be enough.",
       "ref": "Mesenteric vein chapter, glance; lifelong STANDARD"
      },
      {
       "t": "Look into the gullet for widened veins",
       "ok": true,
       "why": "The clot dams the blood of the portal vein.",
       "ref": "Mesenteric vein chapter, populations"
      },
      {
       "t": "Tell his doctor and his family: JAK2, blood thinner, haematologist",
       "ok": true,
       "why": "So nobody stops it by mistake.",
       "ref": "Mesenteric vein chapter, Bhutan note; STANDARD"
      },
      {
       "t": "Stop as soon as the pain has gone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The reason is still in his marrow."
      },
      {
       "t": "A steroid cure",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It does not help, and brings clots."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Great pain, soft belly, over days: clot in the bowel vein.</b></li><li>CT in the VEIN phase. Normal lactate deceives.</li><li>Heparin at once, even with a little blood in the stool.</li><li>Search for JAK2. Hard belly: surgeon.</li></ul>"
  });

  add({
   "id": "both-kidneys-at-the-same-time-57m",
   "chapter": "retroperitoneal-fibrosis",
   "chapterTitle": "Retroperitoneal fibrosis",
   "title": "Both at once",
   "teaser": "A 57-year-old man has had dull back pain for months. 'From sitting,' they said. Now he passes hardly any urine. Both kidneys are blocked, and there is not a stone anywhere.",
   "specialty": "Nephrology / Urology",
   "hue": 176,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "No Stone in Sight",
   "diagnosis": "Scar tissue around the ureters (retroperitoneal fibrosis)",
   "patient": "Man, 57 years, 66 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "178/104",
    "Pulse": "90",
    "Temp": "37.4 °C",
    "SpO2": "95%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If kidneys stay blocked for weeks they do not return."
   },
   "objectives": [
    {
     "t": "Free the kidneys first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask what else it could be before steroid",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do not forget the tubes",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>He is <b>tired and has lost 6 kg</b>. For three days he has passed <b>only a cupful of urine</b>, his legs are swollen.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain: where, at night, when lying; urine, blood; fever, sweat, weight, nodes; TB; tablets: migraine drugs with ergotamine, methysergide, beta-blocker; cancer, radiation; dry mouth, swollen glands; smoking",
       "a": "<b>Dull, deep, day and night; night sweats at times; no TB contact; ergotamine tablets for migraine for twelve years, almost daily; swollen glands under the jaw for a year; smokes.</b>",
       "k": "key",
       "min": 1,
       "why": "Ergotamine can cause it. Swollen salivary glands point to IgG4 disease.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Belly, aorta, nodes, scrotum, legs, salivary glands, prostate, bladder, lungs",
       "a": "<b>Both glands under the jaw thick, painless; no other nodes; water around the left testicle; bladder EMPTY; prostate small.</b>",
       "k": "key",
       "min": 1,
       "why": "Empty bladder: the block sits higher up.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 10,
       "a": "<b>Both kidneys dammed, bladder empty.</b>",
       "k": "key",
       "why": "No stone, no large prostate.",
       "sec": "invest"
      },
      {
       "t": "Potassium, creatinine, ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Potassium 6.4 with pointed waves; creatinine 7.9.</b>",
       "k": "key",
       "why": "This kills first. Calcium at once.",
       "sec": "invest"
      },
      {
       "t": "CT",
       "tier": 1,
       "tat": 30,
       "a": "<b>A sheath around the aorta below the kidney arteries, ureters pulled to the MIDDLE; no nodes.</b>",
       "k": "key",
       "why": "Cancer usually pushes the ureters outwards, and lifts the aorta.",
       "sec": "invest"
      },
      {
       "t": "ESR, CRP, IgG4",
       "tier": 2,
       "tat": 20,
       "a": "<b>ESR 88; CRP 54; IgG4 four times normal.</b>",
       "k": "key",
       "why": "They measure the activity, and show the kind.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "Potassium 6.4, creatinine 7.9, both kidneys dammed. What is the order?",
     "sec": "manage",
     "teach": "1) Calcium gluconate 10% 30 mL over 10 min (the ECG has changed), insulin 10 units + glucose 25 g. 2) Drain tonight: tubes through the back or stents. 3) Then CT and cause. After: urine flood, watch salts.",
     "options": [
      {
       "t": "Protect the heart with calcium, lower the potassium, and drain the kidneys tonight",
       "ok": true,
       "why": "Dialysis alone would not open the way.",
       "ref": "Retroperitoneal chapter, glance, Bhutan note and manage; potassium STANDARD"
      },
      {
       "t": "Steroid first, and wait for urine",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It takes weeks, and his heart may stop tonight."
      },
      {
       "t": "Furosemide in a high dose",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Behind a closed door water tablets do nothing."
      },
      {
       "t": "A catheter into the bladder is enough",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The bladder is empty: the block sits higher."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What else",
     "q": "Before you give steroid: what must be excluded?",
     "sec": "pearls",
     "teach": "Lymphoma, cancer, TB. Sample when: above the kidney arteries, nodes, pushes the aorta forward, no response. Steroid hides lymphoma and wakes TB.",
     "options": [
      {
       "t": "Lymphoma, cancer and TB, if in doubt by a tissue sample",
       "ok": true,
       "why": "Steroid would shrink a lymphoma for a while, and hide it.",
       "ref": "Retroperitoneal chapter, glance, Bhutan note, ddx, scenarios and pearls"
      },
      {
       "t": "Nothing: the CT is clear",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is a diagnosis of what remains."
      },
      {
       "t": "Kidney stones",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "They would have been seen."
      },
      {
       "t": "An allergy",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not make a sheath around the aorta."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "Lymphoma and TB are excluded. What is the treatment?",
     "sec": "manage",
     "teach": "Prednisolone 1 mg/kg, at most 60 = 60 mg for 4 weeks, then down over 6–12 months. STOP ergotamine. Bones, sugar, stomach. Relapse/IgG4: mycophenolate or rituximab.",
     "options": [
      {
       "t": "Prednisolone 60 mg, lowered over 6 to 12 months, and no more ergotamine",
       "ok": true,
       "why": "The sheath melts in weeks, if it is caught early.",
       "ref": "Retroperitoneal chapter, glance, manage and scenarios"
      },
      {
       "t": "Prednisolone 600 mg a day",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is ten times the highest dose."
      },
      {
       "t": "Prednisolone for one week",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It would come back at once."
      },
      {
       "t": "Steroid, and ergotamine for the migraine",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The cause would go on acting."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two tubes",
     "q": "He goes home with two stents in his ureters. What must not be forgotten?",
     "sec": "pearls",
     "teach": "Change every 3–6 months (STANDARD); forgotten: grown over with stone, infection, kidney lost. A LIST in the hospital with date + phone.",
     "options": [
      {
       "t": "A date in a list: change or remove them within three to six months",
       "ok": true,
       "why": "Forgotten stents turn to stone, and cost the kidney.",
       "ref": "Retroperitoneal chapter, pearls; interval STANDARD"
      },
      {
       "t": "They may stay in for ever",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "They would be overgrown with stone."
      },
      {
       "t": "They dissolve",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "They are made of plastic."
      },
      {
       "t": "He will notice when they are due",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Mostly he will feel nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Years",
     "multi": true,
     "q": "How do you follow him? Select all.",
     "sec": "pearls",
     "teach": "Every 3 months then every 6–12: ESR/CRP, creatinine, ultrasound; CT after 3–4 months. Relapse in up to a third or more, often silent. Migraine: another drug. Stop smoking.",
     "options": [
      {
       "t": "Creatinine, ESR and ultrasound regularly for years",
       "ok": true,
       "why": "The sheath often returns silently.",
       "ref": "Retroperitoneal chapter, pearls; intervals STANDARD"
      },
      {
       "t": "Protect bones and check sugar while he takes steroid",
       "ok": true,
       "why": "A year of steroid leaves traces.",
       "ref": "Retroperitoneal chapter, populations"
      },
      {
       "t": "Another treatment for his migraine",
       "ok": true,
       "why": "Otherwise he will buy the old tablets again.",
       "ref": "Retroperitoneal chapter, manage; STANDARD"
      },
      {
       "t": "Come only when he has pain",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Last time it was almost too late by then."
      },
      {
       "t": "Ibuprofen for the back",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "His kidneys are only just recovering."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Both kidneys dammed, bladder empty, no stone, back pain, high ESR: scar around the ureters.</b></li><li>First potassium and drainage. Tonight.</li><li>Exclude lymphoma, cancer and TB before steroid.</li><li>Stents belong in a list with a date.</li></ul>"
  });

  add({
   "id": "the-leg-that-gave-way-on-heparin-78f",
   "chapter": "spontaneous-retroperitoneal-haemorrhage",
   "chapterTitle": "Spontaneous retroperitoneal and rectus sheath haemorrhage",
   "title": "Something pulls in the groin",
   "teaser": "A 78-year-old woman is getting injections for a clot in her lung. On day five her groin pulls, and her knee gives way. 'From lying,' says the round, and orders a rub.",
   "specialty": "General medicine",
   "hue": 356,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Hidden Two Litres",
   "diagnosis": "Bleeding behind the belly on blood thinners",
   "patient": "Woman, 78 years, 42 kg",
   "setting": "Regional hospital ward",
   "vitals": {
    "BP": "92/54",
    "Pulse": "104",
    "SpO2": "96%",
    "Temp": "36.5 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Behind the belly there is room for litres, and from outside one sees nothing."
   },
   "objectives": [
    {
     "t": "Do not blame the mattress",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop, turn back, replace",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find out why it happened",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>She has <b>pain in the left groin and side since morning</b>. When she stood up, <b>her knee buckled</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which thinner, dose, last injection; weight measured?; kidneys; aspirin, ibuprofen; fall; pain, leg, stool, urine; metoprolol; clot: when",
       "a": "<b>Enoxaparin 60 mg twice a day, last one at 6 am; weight was 'estimated at 60 kg'; creatinine 1.4; diclofenac for her knee; takes metoprolol; clot five days ago.</b>",
       "k": "key",
       "min": 1,
       "why": "Real weight 42 kg, weak kidneys, diclofenac: three errors in one syringe.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Belly, sides, groin, skin; hip: how is the leg lying; knee stretching, feeling at the front of the thigh, knee reflex; pulses",
       "a": "<b>Left side full and sore, no bruise yet; keeps the hip bent; cannot stretch the knee; numb at the front of the thigh; reflex gone; pulses good.</b>",
       "k": "key",
       "min": 1,
       "why": "The bruise presses on the nerve of the thigh. The skin turns blue only after a day or more.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, compared with yesterday",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hb 7.1 (yesterday 11.6).</b>",
       "k": "key",
       "why": "Four and a half less: about two litres.",
       "sec": "invest"
      },
      {
       "t": "CT with contrast",
       "tier": 1,
       "tat": 20,
       "a": "<b>Bleed of 13 cm in the left hip muscle, with a small jet of contrast.</b>",
       "k": "key",
       "why": "The jet: it is bleeding now.",
       "sec": "invest"
      },
      {
       "t": "Clotting, creatinine, cross-match",
       "tier": 1,
       "tat": 15,
       "a": "<b>INR 1.1; creatinine 1.8, clearance about 17.</b>",
       "k": "key",
       "why": "Below 30 enoxaparin builds up. INR does not show enoxaparin.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A rub?",
     "q": "Groin pain, knee gives way, on enoxaparin. What do you think of?",
     "sec": "glance",
     "teach": "Thinner + new pain in side, groin, back, belly wall + faster pulse = Hb NOW, CT. Metoprolol hides the fast pulse.",
     "options": [
      {
       "t": "A bleed behind the belly: Hb at once, and CT",
       "ok": true,
       "why": "The rub would cost her two hours.",
       "ref": "Retroperitoneal bleed chapter, glance and pearls"
      },
      {
       "t": "Pain from lying: a rub",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "From lying Hb does not fall."
      },
      {
       "t": "A slipped disc: X-ray tomorrow",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "She has lost two litres, and cannot wait."
      },
      {
       "t": "The pulse is only 104, so not dangerous",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Metoprolol holds it down."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Turn back",
     "q": "Enoxaparin five hours ago. How do you reverse it?",
     "sec": "drugs",
     "teach": "Stop. Protamine: under 8 h 1 mg per 1 mg enoxaparin (max 50 mg), here 50 mg slowly over 10 min (STANDARD): turns back only about 60%. Red cells to Hb over 7–8. Warfarin: vitamin K + PCC.",
     "options": [
      {
       "t": "Stop it, protamine 50 mg slowly into the vein, and red cells",
       "ok": true,
       "why": "It reverses only part, so call for help at the same time.",
       "ref": "Retroperitoneal bleed chapter, manage and scenarios; dose STANDARD"
      },
      {
       "t": "Vitamin K",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It works against warfarin, not enoxaparin."
      },
      {
       "t": "Protamine 500 mg quickly",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Too much itself causes bleeding and shock."
      },
      {
       "t": "Halve the next dose",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She is bleeding now: each dose adds to it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It goes on",
     "q": "After three units Hb is 7.0 again, pressure 84. What now?",
     "sec": "scenarios",
     "teach": "Jet in the CT + unstable = close the artery through the groin (embolisation). None: pressure by packing by a surgeon; cutting open lets off pressure and bleeds more. Intensive care.",
     "options": [
      {
       "t": "Close the bleeding artery by catheter, and if there is none call the surgeon and transfer her",
       "ok": true,
       "why": "The jet in the CT showed where it is.",
       "ref": "Retroperitoneal bleed chapter, glance, Bhutan note, manage and scenarios"
      },
      {
       "t": "Give only blood until it stops",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It runs out as fast as it goes in."
      },
      {
       "t": "A needle, to let the bruise out",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It takes away the pressure that is holding it."
      },
      {
       "t": "Wait for the blue skin",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The blue skin comes a day later or more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And the clot?",
     "q": "She has had a lung clot for five days, and must not be thinned now. What about the clot?",
     "sec": "manage",
     "teach": "Clot under 1 month + thinner impossible: filter in the vein (abroad?), otherwise stockings/pump, leg ultrasound. After about 5–7 days of rest: heparin by drip in low dose, with a stop button (STANDARD).",
     "options": [
      {
       "t": "Consider a filter in the great vein, and begin again carefully after some days with a drip that can be stopped",
       "ok": true,
       "why": "Both dangers must be weighed anew each day.",
       "ref": "Retroperitoneal bleed chapter, manage; plan STANDARD"
      },
      {
       "t": "Start again tonight in full dose",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "With a full dose tonight she would bleed again."
      },
      {
       "t": "Never again a blood thinner",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The next lung clot could kill her."
      },
      {
       "t": "Aspirin in its place",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It does not protect, and makes bleeding worse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three errors",
     "multi": true,
     "q": "What would have prevented it? Select all.",
     "sec": "presentation",
     "teach": "Real weight: 42 kg = 40 mg × 2; clearance (140−78)×42/(72×1.8)×0.85 = 17: 1 mg/kg ONCE daily = 40 mg, or heparin by drip. No NSAID. Hb every 2–3 days. The knee: physiotherapy, recovers in months.",
     "options": [
      {
       "t": "Weigh her, and do not guess",
       "ok": true,
       "why": "She weighs 42 and not 60 kilos.",
       "ref": "Retroperitoneal bleed chapter, glance; dosing rule STANDARD"
      },
      {
       "t": "Calculate the kidneys before each dose",
       "ok": true,
       "why": "At this clearance once a day would be right.",
       "ref": "Retroperitoneal bleed chapter; STANDARD"
      },
      {
       "t": "No diclofenac with a blood thinner",
       "ok": true,
       "why": "It attacks stomach, platelets and kidneys.",
       "ref": "Retroperitoneal bleed chapter; STANDARD"
      },
      {
       "t": "No blood thinner for anyone over 75",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Without it many would die of the clot."
      },
      {
       "t": "Vitamin K tablets for all",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "They do not help with enoxaparin."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>On a blood thinner: new pain in side or groin, weak knee: Hb and CT at once.</b></li><li>Stop, protamine or vitamin K, blood, catheter closure.</li><li>Weigh, calculate kidneys, no diclofenac.</li><li>The blue skin comes too late.</li></ul>"
  });

  add({
   "id": "red-spots-a-week-after-the-blood-48f",
   "chapter": "post-transfusion-purpura",
   "chapterTitle": "Post-transfusion purpura",
   "title": "A week after the good blood",
   "teaser": "Eight days after an operation with two units of blood a 48-year-old woman wakes with red spots and blood in her mouth. Platelets: 4,000. 'Quick, platelets!' That is just what does not help.",
   "specialty": "Haematology / Transfusion",
   "hue": 344,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Eighth Day",
   "diagnosis": "Post-transfusion purpura",
   "patient": "Woman, 48 years, 55 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "92",
    "BP": "126/78",
    "Temp": "36.9 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "With 4,000 platelets a bleed into the brain is possible at any hour."
   },
   "objectives": [
    {
     "t": "Count back the days",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give what works",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect her for the next time",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Her <b>womb was removed because of bleeding</b>. She got <b>two units of blood</b>. She <b>is otherwise well</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Blood: when, how much, earlier; children, miscarriages; heparin: when, which; new drugs; fever, headache, confusion; legs; stool, urine; platelets before",
       "a": "<b>Blood eight days ago, never before; FIVE children; heparin only two days; no new drugs; headache none; urine pink since this morning; platelets before 240,000.</b>",
       "k": "key",
       "min": 1,
       "why": "Five pregnancies taught her body to recognise foreign platelets. The blood woke this memory.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Skin, mouth, eyes: back of the eye, wound, belly, legs, spleen, nerves",
       "a": "<b>Red dots on both legs, blood blisters in the mouth; wound dry; legs slim; spleen not felt; nerves normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Blood blisters in the mouth: high risk of a dangerous bleed.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count and smear",
       "tier": 1,
       "tat": 10,
       "a": "<b>Platelets 4,000; Hb 10.8; NO broken red cells.</b>",
       "k": "key",
       "why": "Broken red cells would mean TTP: a different emergency.",
       "sec": "invest"
      },
      {
       "t": "Clotting, D-dimer",
       "tier": 1,
       "tat": 15,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "It excludes DIC and blood poisoning.",
       "sec": "invest"
      },
      {
       "t": "Heparin antibodies (HIT)",
       "tier": 1,
       "tat": 20,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "In HIT platelets seldom fall below 20,000, and it clots rather than bleeds.",
       "sec": "invest"
      },
      {
       "t": "Platelet antibodies (anti-HPA-1a), via the blood bank",
       "tier": 2,
       "tat": 10,
       "a": "<b>Positive, after five days.</b>",
       "k": "key",
       "why": "It proves it, but the treatment cannot wait for it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The day",
     "q": "From 240,000 to 4,000, eight days after blood. What fits best?",
     "sec": "glance",
     "teach": "5–10 days after transfusion + several pregnancies + under 10,000 = post-transfusion purpura. HIT: 5–10 days after heparin, usually 40–80,000, clots.",
     "options": [
      {
       "t": "Post-transfusion purpura: her antibodies destroy the platelets, even her own",
       "ok": true,
       "why": "The calendar is the key to the diagnosis.",
       "ref": "Post-transfusion purpura chapter, glance and ddx"
      },
      {
       "t": "The operation used them up",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "After eight days they should be higher than before."
      },
      {
       "t": "Heparin, for sure",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "So low, with bleeding, and a negative test: hardly."
      },
      {
       "t": "A laboratory error",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She has blood in her mouth."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Platelets, quick?",
     "q": "'Quick, four bags of platelets!' What do you say?",
     "sec": "pearls",
     "teach": "Random platelets are destroyed at once, and cause reactions. Only for life-threatening bleeding, together with IVIG, best HPA-1a-negative.",
     "options": [
      {
       "t": "They would be destroyed at once. Only if a life-threatening bleed begins, and with immunoglobulin",
       "ok": true,
       "why": "It is like pouring water into a sieve.",
       "ref": "Post-transfusion purpura chapter, glance, scenarios and pearls"
      },
      {
       "t": "Yes, and more tomorrow",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Reactions without effect."
      },
      {
       "t": "Yes, and a unit of red cells as well",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "At 10.8 she needs none, and it could wake more antibodies."
      },
      {
       "t": "Enoxaparin against clots",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With 4,000 platelets it could kill her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What works",
     "q": "What is the treatment, at 55 kg?",
     "sec": "manage",
     "teach": "IVIG 1 g/kg = 55 g on 2 days (total 2 g/kg = 110 g). Rises within 3–5 days. Methylprednisolone in addition. None: plasma exchange (doses STANDARD).",
     "options": [
      {
       "t": "Immunoglobulin 1 g per kg on two days, with steroid in addition",
       "ok": true,
       "why": "It blocks the destruction, and works in most within days.",
       "ref": "Post-transfusion purpura chapter, glance, manage and drugs; dose STANDARD"
      },
      {
       "t": "Take out the spleen today",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With 4,000 platelets surgery would be deadly."
      },
      {
       "t": "Wait: it passes by itself in weeks",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It does, but a brain bleed would come first."
      },
      {
       "t": "Immunoglobulin 5 g",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is less than a tenth of the dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until then",
     "multi": true,
     "q": "There are three days until the platelets rise. How do you protect her? Select all.",
     "sec": "drugs",
     "teach": "No injection into muscle, no ibuprofen/aspirin, soft toothbrush, laxative, pressure under 140, no falls. Tranexamic acid mouth rinse/tablet, NOT with blood in the urine (clots block the ureter). Headache = CT.",
     "options": [
      {
       "t": "No injections into the muscle, no aspirin or ibuprofen",
       "ok": true,
       "why": "Each prick can become a large bruise.",
       "ref": "Post-transfusion purpura chapter; STANDARD"
      },
      {
       "t": "Tranexamic acid as a mouth rinse for the bleeding mouth",
       "ok": true,
       "why": "It holds the small clots, without going through the whole body.",
       "ref": "Post-transfusion purpura chapter, drugs; rinse STANDARD"
      },
      {
       "t": "Every headache or drowsiness: CT at once",
       "ok": true,
       "why": "The brain is the greatest danger.",
       "ref": "Post-transfusion purpura chapter, presentation; STANDARD"
      },
      {
       "t": "Tranexamic acid by drip in high dose for the red urine",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Clots can block her ureters."
      },
      {
       "t": "Let her walk to the toilet alone at night",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A fall now could kill her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next time",
     "q": "On day six she has 190,000. What must happen before she leaves?",
     "sec": "populations",
     "teach": "Report to blood bank. Card: 'Anti-HPA-1a: only HPA-1a-negative or washed blood'. Daughters/sisters: baby with low platelets possible. The donor did nothing wrong.",
     "options": [
      {
       "t": "Report it to the blood bank, give her a card for special blood, and tell her sisters and daughters",
       "ok": true,
       "why": "Next time the blood must be chosen specially.",
       "ref": "Post-transfusion purpura chapter, Bhutan note, populations and pearls; family STANDARD"
      },
      {
       "t": "Nothing: she is healthy",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The next transfusion could begin it again."
      },
      {
       "t": "'Never accept blood again, not even to save your life'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "With chosen blood it is possible."
      },
      {
       "t": "Block the donor for ever",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "There was nothing wrong with the blood."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Platelets crash 5–10 days after blood, in a woman with several children: post-transfusion purpura.</b></li><li>Exclude heparin, broken red cells, DIC.</li><li>Immunoglobulin, not platelets.</li><li>Report, card, special blood next time.</li></ul>"
  });
})();
