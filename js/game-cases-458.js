/* Clinical Quest cases, set 458 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: wounds, hands, burns and eyes.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "bearmaul-herder-face-eye-airway-late-18h",
   "chapter": "wild-animal-attacks",
   "chapterTitle": "Wild animal attacks (bear, leopard, wild boar, yak)",
   "title": "The bear took half his face",
   "teaser": "A 47-year-old yak herder from Laya was mauled by a Himalayan bear eighteen hours ago. He walked for a day, with a cloth on his face. His scalp and cheek hang down, and one eye is closed. He is sitting forward, spitting blood. The nurse asks him to lie flat for the dressing.",
   "specialty": "Trauma / Maxillofacial surgery",
   "hue": 25,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Let Him Sit",
   "diagnosis": "Bear mauling with facial, eye and hidden chest injury",
   "patient": "Man, 47 (62 kg)",
   "setting": "District hospital, Gasa",
   "vitals": {
    "BP": "94/60",
    "Pulse": "124",
    "SpO2": "90%",
    "RR": "30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If he lies flat, blood and loose bone can close his airway."
   },
   "objectives": [
    {
     "t": "Save his life before his face",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find what is hidden",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Repair, and prevent rabies and infection",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing a deep injury or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying sight-, limb- or life-saving care."
    }
   ],
   "intro": "<p>A torn face, <b>sitting forward</b>, and <b>SpO₂ 90%</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Breathing position, bites or claws, chest, belly, vision, double vision, vaccines, blood thinners, others hurt, last meal",
       "a": "<b>Breathes only when leaning forward; bitten and clawed; pain in the right chest; right eye sees light only; no tetanus or rabies vaccine ever; companion is safe.</b>",
       "k": "key",
       "min": 1,
       "why": "The position he chooses keeps his airway open; bear bites count for rabies; no vaccine means full protection is needed.",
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
       "t": "Airway, neck, whole body undressed, chest, scalp, eye without pressing, facial movements, hands, belly, back",
       "a": "<b>Loose jaw, blood in the mouth; right chest quiet with crackling skin; scalp torn to bone; right eye soft and pear-shaped pupil; cannot close the eye; three punctures on the back.</b>",
       "k": "key",
       "min": 1,
       "why": "Clothes hide wounds; a pear-shaped pupil in a soft eye is a burst eyeball.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest ultrasound or X-ray",
       "tier": 1,
       "tat": 5,
       "a": "<b>Right pneumothorax with a little blood.</b>",
       "k": "key",
       "why": "It explains the oxygen level.",
       "sec": "invest"
      },
      {
       "t": "Hb, cross-match, lactate",
       "tier": 1,
       "tat": 15,
       "a": "<b>Hb 8.0; lactate 4.6.</b>",
       "k": "key",
       "why": "Scalp wounds can bleed litres over a day's walk.",
       "sec": "invest"
      },
      {
       "t": "CT of head, face, neck and chest",
       "tier": 2,
       "tat": 40,
       "a": "<b>Broken jaw and orbit, small skull fracture under the scalp; no brain bleed.</b>",
       "k": "key",
       "why": "It is done once the airway and chest are safe.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Position",
     "q": "The nurse asks him to lie down. What do you say?",
     "sec": "presentation",
     "teach": "Facial trauma: let him sit or lean forward; suction; anaesthetist and surgical airway kit ready. Neck care by hand hold.",
     "options": [
      {
       "t": "Let him stay sitting and leaning forward, suction, and call the anaesthetist with a neck-airway set ready",
       "ok": true,
       "why": "Flat, his loose jaw and blood would close the airway.",
       "ref": "Wild animal chapter, primary survey; position STANDARD"
      },
      {
       "t": "Lie flat with a collar",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "He could suffocate within minutes."
      },
      {
       "t": "Tube through the nose",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "His facial and skull bones are broken."
      },
      {
       "t": "Sedate him so that he lies still",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It takes away his own airway."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hidden",
     "multi": true,
     "q": "What do you treat before the face? Select all.",
     "sec": "manage",
     "teach": "Primary survey: airway, chest drain, bleeding (scalp: pressure/whip stitch), blood, TXA only ≤ 3 h (now 18 h: no). Warm. Shield on the eye, no pressure.",
     "options": [
      {
       "t": "Chest drain on the right",
       "ok": true,
       "why": "His right lung has collapsed.",
       "ref": "Wild animal chapter, primary survey and differential"
      },
      {
       "t": "Quick stitches or firm pressure to stop scalp bleeding, and blood",
       "ok": true,
       "why": "A scalp can bleed to shock.",
       "ref": "Wild animal chapter, haemorrhage control"
      },
      {
       "t": "Rigid shield over the right eye, without touching it",
       "ok": true,
       "why": "Pressure would push the eye contents out.",
       "ref": "Wild animal chapter, differential; shield STANDARD"
      },
      {
       "t": "Tranexamic acid 1 g",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It helps within 3 hours only, and may harm at 18."
      },
      {
       "t": "Tight bandage over the eye",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It would destroy the eye."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Wounds",
     "q": "The wounds are 18 hours old and dirty. How do you manage them?",
     "sec": "manage",
     "teach": "Copious saline, minimal debridement of the face, early primary repair in theatre by facial surgeon after debridement; punctures and hand open. Ceftriaxone 2 g + metronidazole 500 mg IV. Transfer.",
     "options": [
      {
       "t": "Wash with litres of saline, trim only dead tissue, close the face early in theatre, leave punctures open; ceftriaxone with metronidazole",
       "ok": true,
       "why": "The face has rich blood supply, and every bit of skin counts.",
       "ref": "Wild animal chapter, manage"
      },
      {
       "t": "Close everything tightly in the ward",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It traps bear mouth germs."
      },
      {
       "t": "Cut away all loose skin",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Lost facial skin cannot be replaced."
      },
      {
       "t": "Leave the face open for 2 weeks",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "It scars and becomes infected."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Rabies",
     "q": "What about rabies and tetanus?",
     "sec": "manage",
     "teach": "Category III: vaccine day 0 + eRIG 40 IU/kg = 2,480 IU (skin test by policy), infiltrated in all wounds, diluted in saline if many (dose STANDARD). Never vaccinated: TIG 250 IU + Td.",
     "options": [
      {
       "t": "Rabies vaccine today and serum 2,480 IU put into and around all wounds, diluted if needed; tetanus vaccine and immunoglobulin",
       "ok": true,
       "why": "Bears are mammals and can carry rabies; 40 IU/kg × 62 kg.",
       "ref": "Wild animal chapter, rabies and tetanus; dose STANDARD"
      },
      {
       "t": "Not needed, as it was a bear",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Any mammal bite can pass rabies."
      },
      {
       "t": "Vaccine only",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Deep facial wounds need serum too."
      },
      {
       "t": "Serum into the buttock only",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It must be at the wounds."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Months later",
     "q": "He is healed but does not leave his hut, and dreams of the bear. What do you do?",
     "sec": "manage",
     "teach": "Screen for PTSD, depression; trauma-focused therapy; facial reconstruction stages, eye prosthesis; forestry compensation; meet another survivor.",
     "options": [
      {
       "t": "Ask about dreams, mood and suicide; arrange therapy, further facial surgery and the forestry support",
       "ok": true,
       "why": "His mind was hurt as well as his face.",
       "ref": "Wild animal chapter, support"
      },
      {
       "t": "Tell him to be grateful to be alive",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It closes the door on his pain."
      },
      {
       "t": "Diazepam each night for a year",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It brings dependence and does not heal."
      },
      {
       "t": "Nothing: the wounds are closed",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He may be close to suicide."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Torn face: let him sit forward. Airway first, beauty last.</b></li><li>Undress him: chest, back, belly hide wounds.</li><li>Soft eye with odd pupil: rigid shield, no pressure.</li><li>Rabies serum in every wound, tetanus, IV antibiotics, early face repair.</li></ul>"
  });

  add({
   "id": "fightbite-tooth-knuckle-24m-tendon-hidden",
   "chapter": "animal-bite-wounds",
   "chapterTitle": "Animal and human bite wounds",
   "title": "A small cut on the knuckle",
   "teaser": "A 24-year-old man in Phuentsholing has a 1 cm cut on his knuckle. 'I cut it on a tin,' he says, looking away. It was stitched two days ago. Now the hand is hot and swollen, and he cannot straighten the finger.",
   "specialty": "Hand surgery",
   "hue": 355,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Make a Fist",
   "diagnosis": "Infected human (fight) bite with joint infection",
   "patient": "Man, 24 (64 kg)",
   "setting": "Hospital, Phuentsholing",
   "vitals": {
    "Temp": "38.6 °C",
    "Pulse": "104",
    "Glucose": "98 mg/dL",
    "Hand": "dominant"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Mouth germs are eating the joint cartilage."
   },
   "objectives": [
    {
     "t": "Uncover the true story",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Open, wash and treat",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prevent the next infection",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing a deep injury or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying sight-, limb- or life-saving care."
    }
   ],
   "intro": "<p>A <b>stitched cut over the knuckle</b>, with a story that does not fit.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alone, kindly: did you hit someone in the mouth, when, which hand, tetanus, hepatitis B, HIV, allergy, work",
       "a": "<b>'Yes, I hit my friend in the teeth two nights ago'; right hand, a carpenter; tetanus 12 years ago; hepatitis B vaccine in infancy; no allergy.</b>",
       "k": "key",
       "min": 1,
       "why": "The honest answer changes everything: a tooth went into the joint, and was then stitched in.",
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
       "t": "Look with the hand made into a fist, joint pain on pressing along the finger, sheath signs, feeling, blood flow, armpit nodes, red lines",
       "a": "<b>With a fist, a cut in the tendon slides into view; severe pain when the finger is pushed towards the joint; pus at the stitches; tip normal; red line to the wrist.</b>",
       "k": "key",
       "min": 1,
       "why": "In a straight hand the tendon hides the hole; pain on pushing the joint means that it is infected.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of the hand",
       "tier": 1,
       "tat": 8,
       "a": "<b>Small chip in the knuckle bone, air in the joint, a piece of tooth.</b>",
       "k": "key",
       "why": "It finds tooth, chip and air.",
       "sec": "invest"
      },
      {
       "t": "CBC, CRP, pus culture; HIV and hepatitis B, C",
       "tier": 1,
       "tat": 30,
       "a": "<b>CRP 118; WBC 17,000; culture sent; blood tests sent.</b>",
       "k": "key",
       "why": "Culture guides treatment; blood tests are needed as mouths bleed.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What",
     "q": "What is this wound?",
     "sec": "presentation",
     "teach": "Fight bite: any wound over a knuckle is a human bite until proven otherwise. Examine in the fist position.",
     "options": [
      {
       "t": "A human bite into the joint, wrongly stitched",
       "ok": true,
       "why": "Tooth in the X-ray, and his honest story.",
       "ref": "Animal bite chapter, presentation"
      },
      {
       "t": "Simple cellulitis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The joint is painful on pressure, with air inside."
      },
      {
       "t": "Gout",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "He is 24, with a stitched wound."
      },
      {
       "t": "Allergy to the stitches",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It does not give fever and pus."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "multi": true,
     "q": "What do you do today? Select all.",
     "sec": "manage",
     "teach": "Admit; remove stitches; theatre: open joint, irrigate litres, debride, leave open; IV co-amoxiclav 1.2 g 8-hourly (or ceftriaxone 2 g + metronidazole); splint in safe position (wrist 20° up, knuckles bent 60–70°, fingers straight), elevate; review 24 h.",
     "options": [
      {
       "t": "Admit, take out the stitches, wash the joint in theatre, and leave it open",
       "ok": true,
       "why": "Pus inside a joint destroys it within days.",
       "ref": "Animal bite chapter, admit and hand; Hand chapter, bites"
      },
      {
       "t": "IV co-amoxiclav 1.2 g every 8 hours, or ceftriaxone with metronidazole",
       "ok": true,
       "why": "It must cover mouth germs, including Eikenella.",
       "ref": "Animal bite chapter, antibiotics; IV dose STANDARD"
      },
      {
       "t": "Splint with wrist up and knuckles bent, hand raised",
       "ok": true,
       "why": "This position keeps the hand useful.",
       "ref": "Hand chapter, bites"
      },
      {
       "t": "Cloxacillin tablets and home",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It misses mouth germs and leaves the pus."
      },
      {
       "t": "Fresh stitches after cleaning",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Human bites on the hand are left open."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tetanus",
     "q": "His last tetanus vaccine was 12 years ago. What does he need?",
     "sec": "manage",
     "teach": "Dirty wound, ≥ 3 doses, last > 5 years: one Td booster; no immunoglobulin. Rabies: human bite, no.",
     "options": [
      {
       "t": "One Td booster; no immunoglobulin, as he had his full childhood course",
       "ok": true,
       "why": "Dirty wound, last dose over 5 years ago.",
       "ref": "Animal bite chapter, tetanus; Tetanus chapter, wound rules"
      },
      {
       "t": "Nothing, as he was vaccinated",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "The booster is due after 5 years with a dirty wound."
      },
      {
       "t": "Rabies vaccine and serum",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "The biter was his healthy friend."
      },
      {
       "t": "Immunoglobulin into a vein",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It is never given by vein."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Blood",
     "q": "He worries about HIV. The friend's mouth was bleeding. What do you do?",
     "sec": "invest",
     "teach": "Low but real risk with blood: test both with consent; HIV PEP within 72 h if source positive/high-risk unknown; hepatitis B by vaccine status; repeat tests.",
     "options": [
      {
       "t": "Offer testing to both today; HIV prevention tablets within 72 hours if the friend is positive or at high risk",
       "ok": true,
       "why": "He is at 48 hours, so the window is still open.",
       "ref": "Animal bite chapter, tests; PEP rule STANDARD"
      },
      {
       "t": "No risk at all",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Blood in the mouth makes a small risk."
      },
      {
       "t": "Start lifelong HIV treatment",
       "ok": false,
       "harm": 40,
       "pit": "drug",
       "why": "There is no infection proved."
      },
      {
       "t": "Wait 6 months, then test",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "The prevention window would close."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A cat",
     "scene": "<p>Next: a <b>60-year-old</b> woman was bitten by a stray cat on the hand two hours ago: two tiny deep holes, no redness.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "Cat: deep puncture: wash 15 min, leave open, co-amoxiclav 625 mg TDS × 3 days (Pasteurella), rabies vaccine + serum (category III, stray), Td. Review 24–48 h.",
     "options": [
      {
       "t": "Wash 15 minutes, leave open, co-amoxiclav for 3 days, rabies vaccine and serum, tetanus check",
       "ok": true,
       "why": "Cat teeth are needles that carry germs to tendon and bone.",
       "ref": "Animal bite chapter, manage"
      },
      {
       "t": "Plaster and home",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Half of such bites become infected, and rabies is possible."
      },
      {
       "t": "Close with glue",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It traps the germs deep inside."
      },
      {
       "t": "Wait to see if the cat dies",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "It is a stray and may never be seen again."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Any cut over a knuckle: 'Did you hit someone in the mouth?'</b> Look again with a fist.</li><li>Never stitch a hand bite. X-ray for tooth and air.</li><li>Infected joint: theatre today, IV co-amoxiclav.</li><li>Cat bites are deep: antibiotics, rabies, tetanus.</li></ul>"
  });

  add({
   "id": "tenosynovitis-37f-thorn-four-signs-diabetes",
   "chapter": "hand-injuries",
   "chapterTitle": "Hand injuries and hand infections",
   "title": "The sausage finger",
   "teaser": "A 37-year-old weaver from Lhuentse pricked her finger with a thorn three days ago. It is swollen like a sausage. She was given cloxacillin tablets and told to return in a week. She holds the finger bent, and cannot sleep for pain.",
   "specialty": "Hand surgery",
   "hue": 310,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Four Signs",
   "diagnosis": "Pyogenic flexor tenosynovitis",
   "patient": "Woman, 37 (55 kg)",
   "setting": "District hospital",
   "vitals": {
    "Temp": "38.4 °C",
    "Pulse": "102",
    "Glucose": "268 mg/dL",
    "Finger": "right middle"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The tendon loses its blood supply and dies."
   },
   "objectives": [
    {
     "t": "Recognise the four signs",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Drain the same day",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Get the hand working again",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing a deep injury or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying sight-, limb- or life-saving care."
    }
   ],
   "intro": "<p>A <b>thorn</b>, then a <b>bent, sausage-like finger</b> with pain at night.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Injury, tablets kept, hand and work, diabetes, tetanus, allergy, other joints, discharge or sexual risk",
       "a": "<b>Rose thorn, 3 days; tablets kept; right-handed weaver; thirsty for months; tetanus unknown; no joint pains or discharge.</b>",
       "k": "key",
       "min": 1,
       "why": "Thirst suggests hidden diabetes, which lets infection spread; no discharge argues against gonorrhoea.",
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
       "t": "Posture, swelling, touch along the tendon, straighten gently, tip colour, palm, forearm, feeling",
       "a": "<b>Finger bent; evenly swollen; pain all along the tendon to the palm; screams at the smallest straightening; tip pink, palm not swollen yet.</b>",
       "k": "key",
       "min": 1,
       "why": "These are the four signs of Kanavel; pain on straightening is the earliest.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray and ultrasound",
       "tier": 1,
       "tat": 15,
       "a": "<b>No fracture; fluid around the tendon; 4 mm thorn piece.</b>",
       "k": "key",
       "why": "The thorn may stay behind, and a plant thorn is not seen on X-ray.",
       "sec": "invest"
      },
      {
       "t": "HbA1c, CBC, creatinine, CRP",
       "tier": 1,
       "tat": 30,
       "a": "<b>HbA1c 10.4%; CRP 144; creatinine 0.8.</b>",
       "k": "key",
       "why": "New diabetes must be treated at once to heal the infection.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What",
     "q": "What is it?",
     "sec": "presentation",
     "teach": "Kanavel: flexed posture, fusiform swelling, tenderness along the sheath, pain on passive extension. = flexor tenosynovitis: emergency.",
     "options": [
      {
       "t": "Infection of the tendon tunnel",
       "ok": true,
       "why": "All four signs are present.",
       "ref": "Hand chapter, presentation"
      },
      {
       "t": "Simple cellulitis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Cellulitis does not hurt along the tendon on straightening."
      },
      {
       "t": "Gout",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "There is a thorn, fever and sheath pain."
      },
      {
       "t": "Pus at the fingertip",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "The whole finger is involved, not the tip."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Do",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "Admit: elevate, splint, IV cefazolin 1–2 g 8-hourly (or cloxacillin 1–2 g), same-day drainage and irrigation, remove thorn. Only very early (< 24–48 h) mild cases may be watched for 12–24 h on IV.",
     "options": [
      {
       "t": "Admit, IV cefazolin 2 g every 8 hours, and wash out the tunnel in theatre today",
       "ok": true,
       "why": "At day 3 with pus, tablets cannot save the tendon.",
       "ref": "Hand chapter, infections and drugs"
      },
      {
       "t": "Tablets for another week",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The tendon would be dead."
      },
      {
       "t": "Hot water and massage",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It spreads the infection to the palm."
      },
      {
       "t": "Cut the finger off",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It can still be saved today."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "With it",
     "multi": true,
     "q": "What else is part of her treatment? Select all.",
     "sec": "populations",
     "teach": "Insulin for glucose 268 (basal 0.2 unit/kg = 11 units + correction), Td (± TIG), elevate, splint, foreign body removal, culture incl. fungus/mycobacteria if slow. (Insulin STANDARD)",
     "options": [
      {
       "t": "Insulin to control her new diabetes",
       "ok": true,
       "why": "High sugar feeds the infection.",
       "ref": "Hand chapter, populations; insulin STANDARD"
      },
      {
       "t": "Tetanus vaccine and immunoglobulin, as her history is unknown",
       "ok": true,
       "why": "A thorn wound with earth is high risk.",
       "ref": "Hand chapter, bites and wounds; Tetanus chapter, wound rules"
      },
      {
       "t": "Ring block with adrenaline into the swollen finger",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It spreads infection and raises pressure."
      },
      {
       "t": "Hang the arm down to drain",
       "ok": false,
       "harm": 35,
       "pit": "drug",
       "why": "It must be raised to reduce swelling."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stiff",
     "q": "Two days after the washout it is clean. When does she move the finger?",
     "sec": "complications",
     "teach": "Early: physiotherapy from 24–48 h; stiffness is the commonest harm. Oral antibiotics 7–14 days total.",
     "options": [
      {
       "t": "Start gentle movement now with a therapist, several times a day",
       "ok": true,
       "why": "Stiffness is what ends a weaver's work.",
       "ref": "Hand chapter, complications; timing STANDARD"
      },
      {
       "t": "Keep in plaster for 6 weeks",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "It would never bend again."
      },
      {
       "t": "Return to the loom tomorrow",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "The wound is still open and healing."
      },
      {
       "t": "Only when all pain has gone",
       "ok": false,
       "harm": 45,
       "pit": "delay",
       "why": "The tendon would be stuck by then."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Nail",
     "scene": "<p>Next: a kitchen worker has a red, throbbing swelling with <b>pus beside the nail</b> for 2 days. The finger moves without pain.</p>",
     "q": "Treatment?",
     "sec": "manage",
     "teach": "Acute paronychia: warm soaks, lift the nail fold to drain; antibiotic only with cellulitis; chronic: keep dry, gloves, antifungal/steroid.",
     "options": [
      {
       "t": "Lift the nail fold to let the pus out, warm soaks; no antibiotic unless redness spreads",
       "ok": true,
       "why": "Once the pus is out, the pain goes.",
       "ref": "Hand chapter, infections"
      },
      {
       "t": "Same operation as the weaver",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "The tendon is not involved."
      },
      {
       "t": "Remove the whole nail",
       "ok": false,
       "harm": 30,
       "pit": "drug",
       "why": "Removing the nail is rarely needed."
      },
      {
       "t": "IV antibiotics for a week",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "The problem is a small pocket of pus."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Bent, sausage, sore along the tendon, pain on straightening = theatre today.</b></li><li>IV cefazolin, raise, splint. Look for the thorn.</li><li>Check glucose in every bad hand infection.</li><li>Move early, or the hand stays stiff.</li></ul>"
  });

  add({
   "id": "scald-2y-6pct-day2-fever-rash-toxic-shock",
   "chapter": "burns-child",
   "chapterTitle": "Burns — Children",
   "title": "A small burn and a sick child",
   "teaser": "A 2-year-old girl from Paro pulled a cup of hot tea over her chest two days ago. The burn is only 6% and clean. Tonight she has fever, diarrhoea and a pink rash. 'A stomach virus,' says the doctor on call.",
   "specialty": "Paediatrics / Burns",
   "hue": 10,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Small Burn, Big Shock",
   "diagnosis": "Toxic shock syndrome after a small scald",
   "patient": "Girl, 2 (12 kg)",
   "setting": "Emergency department",
   "vitals": {
    "Temp": "40.0 °C",
    "Pulse": "186",
    "BP": "64/34",
    "Refill": "5 s"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A toxin from the clean-looking wound is killing her within hours."
   },
   "objectives": [
    {
     "t": "Recognise toxic shock",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat shock, wound and toxin",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Manage and prevent burns well",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing a deep injury or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying sight-, limb- or life-saving care."
    }
   ],
   "intro": "<p>Day <b>2</b> of a <b>6%</b> scald: <b>fever, rash, diarrhoea</b> and low pressure.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Burn story, time, first aid, dressings, fever start, stools, drinking, urine, vaccines, siblings ill, who was there",
       "a": "<b>Tea cup on the edge of a table, seen by her aunt; toothpaste put on it; dressing not changed; fever for 10 hours; no wet nappy since noon; nobody else is ill.</b>",
       "k": "key",
       "min": 1,
       "why": "The story fits the pattern; nobody else ill argues against a stomach virus.",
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
       "t": "Wound under the dressing, rash, eyes and mouth, mind, refill, belly, hands and soles, other injuries",
       "a": "<b>Wound pink, moist, no pus; sunburn-like rash all over; red eyes and tongue; drowsy; no other injury.</b>",
       "k": "key",
       "min": 1,
       "why": "The wound often looks clean; red eyes, tongue and rash are the toxin; no other injury is noted for safety.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, lactate, CBC, sodium, creatinine, culture, wound swab",
       "tier": 1,
       "tat": 20,
       "a": "<b>Glucose 52; lactate 6.3; WBC 1,900; platelets 74,000; Na 126; creatinine raised.</b>",
       "k": "key",
       "why": "Low white cells, sodium and platelets early are typical of toxic shock.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What",
     "q": "What is this?",
     "sec": "presentation",
     "teach": "Toxic shock: fever, rash, diarrhoea, low BP within days of a small burn (usually < 10%, day 2–4), clean-looking wound. S. aureus toxin.",
     "options": [
      {
       "t": "Toxic shock syndrome from the burn",
       "ok": true,
       "why": "Fever, rash, diarrhoea and shock on day 2.",
       "ref": "Burns child chapter, danger signs"
      },
      {
       "t": "Stomach virus",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not give a sunburn rash with shock beside a burn."
      },
      {
       "t": "Fluid loss from the burn",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "A 6% burn does not cause shock on day 2."
      },
      {
       "t": "Measles",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "There is no cough, and it is too fast."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "multi": true,
     "q": "What do you do now (12 kg)? Select all.",
     "sec": "complications",
     "teach": "RL 20 mL/kg = 240 mL fast, repeat; 10% dextrose 2–5 mL/kg = 24–60 mL; cloxacillin/ceftriaxone + clindamycin (stops toxin); IVIG or FFP for antitoxin; clean the wound; PICU. (STANDARD)",
     "options": [
      {
       "t": "Ringer's lactate 240 mL fast, repeated by reassessment; 10% dextrose for glucose 52",
       "ok": true,
       "why": "20 mL/kg × 12 kg; she is in shock with low sugar.",
       "ref": "Shock child chapter; Burns child chapter, glucose"
      },
      {
       "t": "Cloxacillin 600 mg IV with clindamycin 120 mg IV",
       "ok": true,
       "why": "50 and 10 mg/kg × 12 kg: one kills the germ, the other stops the toxin.",
       "ref": "STANDARD (not in chapter): toxic shock antibiotics"
      },
      {
       "t": "Open and wash the wound tonight; ask for immunoglobulin or plasma; PICU",
       "ok": true,
       "why": "The factory of toxin is under the dressing.",
       "ref": "STANDARD (not in chapter): toxic shock care"
      },
      {
       "t": "ORS and home",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She is in shock, and would die at home."
      },
      {
       "t": "Silver cream over the old dressing",
       "ok": false,
       "harm": 50,
       "pit": "delay",
       "why": "It leaves the toxin factory in place."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First aid",
     "q": "Toothpaste was put on the burn. What should have been done?",
     "sec": "manage",
     "teach": "Cool running water 20 min (useful up to 3 h), remove clothes, clean plastic film or cloth, keep child warm, no ice, paste, butter.",
     "options": [
      {
       "t": "Cool running water for 20 minutes, then clean film, keeping the rest of her warm",
       "ok": true,
       "why": "It lowers depth, pain and scars.",
       "ref": "Burns child chapter, cool, cover, keep warm; time STANDARD"
      },
      {
       "t": "Ice",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "It deepens the burn and chills her."
      },
      {
       "t": "Toothpaste is helpful",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Toothpaste traps heat and germs."
      },
      {
       "t": "Butter or mud",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "Butter and mud bring infection."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A larger burn",
     "scene": "<p>Next: an <b>18-month-old</b> (11 kg) fell on a bukhari one hour ago: <b>18% deep burns</b>.</p>",
     "q": "What fluid for the first 24 hours?",
     "sec": "manage",
     "teach": "≥ 10%: RL 3 mL/kg/% (ATLS) = 594 mL in 24 h, half (297) in the first 8 h from burn time; plus maintenance 1,050 mL/day (100×10 + 50×1) of 0.9% saline + 5% dextrose = 44 mL/h; urine 1 mL/kg/h = 11 mL/h. (Parkland 4: 792 mL.)",
     "options": [
      {
       "t": "Ringer's lactate about 600 mL in 24 hours, half in the first 8 hours from the burn, plus 44 mL/hour with glucose; aim for urine of 11 mL/hour",
       "ok": true,
       "why": "3 mL × 11 kg × 18%; small children need sugar with maintenance.",
       "ref": "Burns child chapter, fluids"
      },
      {
       "t": "6 litres of Ringer's lactate",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "This is ten times the volume."
      },
      {
       "t": "Ringer's lactate only, without glucose",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "Small children run out of sugar."
      },
      {
       "t": "Drinks only",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "An 18% burn needs IV fluid."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Glove",
     "scene": "<p>Next: a <b>3-year-old</b> has burns of both feet with a sharp line at the ankle and no splashes. 'He stepped into a bath,' says the stepfather, two days later.</p>",
     "q": "What do you do?",
     "sec": "presentation",
     "teach": "Stocking pattern, clear edge, no splash, delay = forced immersion until excluded: admit, senior, child protection, record.",
     "options": [
      {
       "t": "Admit, treat pain, call the senior and child-protection service, and record exact words and drawings",
       "ok": true,
       "why": "A child who steps in jumps out, and splashes.",
       "ref": "Burns child chapter, presentation"
      },
      {
       "t": "Dress and send home",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He would go back to danger."
      },
      {
       "t": "Accuse the stepfather loudly",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "The family may flee with the child."
      },
      {
       "t": "Believe it, as he seems calm",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Pattern and delay matter more than manner."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Small burn + fever + rash + diarrhoea on days 2–4 = toxic shock.</b></li><li>Fluids, sugar, cloxacillin + clindamycin, and wash the clean-looking wound.</li><li>Cool water for 20 minutes; never paste or ice.</li><li>Fluids from 10%, with glucose. Sharp lines without splash: protect the child.</li></ul>"
  });

  add({
   "id": "periorbital-6y-eye-pain-moving-vision-red-orbit",
   "chapter": "ssti-child",
   "chapterTitle": "Skin and Soft-Tissue Infections — Children",
   "title": "An insect bit his eyelid",
   "teaser": "A 6-year-old boy in Punakha has a swollen red eyelid. 'Insect bite,' says the clinic, and gives cefalexin syrup. Two days later the eye is pushed forward. He says that colours look 'washed', and he cannot look up without pain.",
   "specialty": "Paediatrics / Ophthalmology",
   "hue": 55,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Lift the Lid",
   "diagnosis": "Orbital cellulitis with abscess",
   "patient": "Boy, 6 (20 kg)",
   "setting": "District hospital",
   "vitals": {
    "Temp": "39.5 °C",
    "Pulse": "134",
    "Vision": "6/24 left",
    "GCS": "15"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "He can lose the eye in hours, and then his life."
   },
   "objectives": [
    {
     "t": "Separate skin from orbit",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat fast and scan",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the simple case",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing a deep injury or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug, dose or procedure."
    },
    {
     "id": "delay",
     "t": "Delaying sight-, limb- or life-saving care."
    }
   ],
   "intro": "<p>The eye is <b>pushed forward</b>, with <b>pain on moving</b> and dull colours.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, bite seen, cold or sinus, teeth, vision, headache, vomiting, drowsy, vaccines, tablets kept",
       "a": "<b>No bite seen; a cold for 10 days with green discharge; double vision since morning; headache; no vomiting; vaccines complete.</b>",
       "k": "key",
       "min": 1,
       "why": "Ten days of green discharge points to the sinus beside the eye, the usual source.",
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
       "t": "Lift the lid: eye position, movements, vision, red colour, pupils, other eye, neck, mind, nose",
       "a": "<b>Eye pushed forward and down; cannot look up; red looks brown on the left; left pupil slower; other eye normal; neck soft.</b>",
       "k": "key",
       "min": 1,
       "why": "Dull red and a slow pupil mean that the optic nerve is in danger; a normal other eye argues against a clot in the brain sinus.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of orbits, sinuses and head with contrast",
       "tier": 1,
       "tat": 20,
       "a": "<b>Pus 14 mm along the inner wall of the orbit; ethmoid sinus full; brain clear.</b>",
       "k": "key",
       "why": "Size and place decide surgery, and the brain must be seen.",
       "sec": "invest"
      },
      {
       "t": "CBC, CRP, blood culture",
       "tier": 1,
       "tat": 10,
       "a": "<b>WBC 23,000; CRP 168; culture sent.</b>",
       "k": "key",
       "why": "Culture before antibiotics, without delaying them.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which",
     "q": "Is it the eyelid or the orbit?",
     "sec": "manage",
     "teach": "Orbital red flags: proptosis, pain/limited movement, reduced vision or colour, pupil. Preseptal: eye moves fully and sees normally.",
     "options": [
      {
       "t": "The orbit: eye pushed out, painful movement, dull colours",
       "ok": true,
       "why": "These three never belong to a skin infection.",
       "ref": "SSTI child chapter, eye swelling"
      },
      {
       "t": "Eyelid only; change the syrup",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He could be blind by the time he returns."
      },
      {
       "t": "Allergy",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Allergy itches, and does not give 39.5 °C."
      },
      {
       "t": "Insect bite",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "A bite does not push the eye forward."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "multi": true,
     "q": "What do you do in the first hour (20 kg)? Select all.",
     "sec": "manage",
     "teach": "IV ceftriaxone 100 mg/kg = 2 g/day + metronidazole 7.5–10 mg/kg = 150–200 mg 8-hourly (add staph cover, STANDARD); CT; eye + ENT now; vision and colour check hourly.",
     "options": [
      {
       "t": "Ceftriaxone 2 g and metronidazole 150–200 mg IV",
       "ok": true,
       "why": "100 mg/kg × 20 kg; the sinus brings mixed germs.",
       "ref": "SSTI child chapter, orbital; metronidazole dose STANDARD"
      },
      {
       "t": "Eye surgeon and ENT now, with CT today",
       "ok": true,
       "why": "A nerve under pressure can die within 2 hours.",
       "ref": "SSTI child chapter, orbital"
      },
      {
       "t": "Test vision, red colour and pupil every hour",
       "ok": true,
       "why": "The change tells you when to operate at once.",
       "ref": "STANDARD (not in chapter): optic nerve monitoring"
      },
      {
       "t": "Steroid drops",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "They do nothing for pus behind the eye."
      },
      {
       "t": "Wait for the CT before antibiotics",
       "ok": false,
       "harm": 55,
       "pit": "delay",
       "why": "Each hour of delay can cost his sight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Operate?",
     "q": "The CT is done. His vision has dropped to 6/60. What now?",
     "sec": "complications",
     "teach": "Falling vision, large (> 10 mm) or non-medial abscess, age > 9, no better in 24–48 h: drain (ethmoidectomy/orbital). Vision falling = now.",
     "options": [
      {
       "t": "Drain the abscess and sinus in theatre now",
       "ok": true,
       "why": "Falling vision is the reason that cannot wait.",
       "ref": "SSTI child chapter, urgent referral; criteria STANDARD"
      },
      {
       "t": "Give antibiotics 48 hours",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "He would be blind in this eye."
      },
      {
       "t": "Needle through the lid in the ward",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "A blind needle can pierce the eye."
      },
      {
       "t": "Transfer next week",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "The nerve will be dead tomorrow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Warning",
     "q": "The next morning the OTHER eye swells, and he is drowsy. What is it?",
     "sec": "complications",
     "teach": "Cavernous sinus thrombosis: bilateral, cranial nerves, drowsy: MRI/CT venogram, high-dose antibiotics, neurosurgery, anticoagulation by specialist.",
     "options": [
      {
       "t": "Clot in the sinus behind both eyes: scan the veins now, ICU",
       "ok": true,
       "why": "Spread to the second eye with drowsiness is its classic sign.",
       "ref": "SSTI child chapter, complications"
      },
      {
       "t": "The infection is spreading in the skin",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Skin infection does not make him drowsy."
      },
      {
       "t": "He slept on that side",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This could cost his life."
      },
      {
       "t": "Reaction to ceftriaxone",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It gives a rash, not this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Simple lid",
     "scene": "<p>Next: a <b>4-year-old</b> has a red lid around an infected scratch. She is lively, the eye is white, moves fully, and sees well.</p>",
     "q": "What do you do?",
     "sec": "manage",
     "teach": "Preseptal: oral co-amoxiclav or cefalexin 25 mg/kg 12-hourly; review in 24 h; return for pain on movement, bulging, vision.",
     "options": [
      {
       "t": "Oral cefalexin or co-amoxiclav, check again in 24 hours, return at once for pain on moving or bulging",
       "ok": true,
       "why": "The eye itself is normal.",
       "ref": "SSTI child chapter, preseptal"
      },
      {
       "t": "CT for every red lid",
       "ok": false,
       "harm": 25,
       "pit": "drug",
       "why": "A normal eye examination makes it unnecessary."
      },
      {
       "t": "Theatre tonight",
       "ok": false,
       "harm": 45,
       "pit": "drug",
       "why": "There is no pus in the orbit."
      },
      {
       "t": "No review",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A lid infection can turn into the other within a day."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Red swollen lid: lift it.</b> Position, movement, vision, red colour, pupil.</li><li>Any one abnormal = orbit: IV ceftriaxone + metronidazole, CT, surgeon.</li><li>Falling vision = theatre now. Second eye + drowsy = brain vein clot.</li><li>Normal eye: tablets and a look tomorrow.</li></ul>"
  });
})();
