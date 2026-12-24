/* Clinical Quest cases, set 489 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: people, food and home.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "please-do-not-tell-father-64m",
   "chapter": "breaking-bad-news",
   "chapterTitle": "Breaking Bad News (SPIKES)",
   "title": "Please don't tell Father",
   "teaser": "A 64-year-old man waits for his result. It is stomach cancer. In the corridor his son takes your arm: 'Please do not tell him. It would kill him.'",
   "specialty": "Palliative care / Communication",
   "hue": 210,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Before You Tell, Ask",
   "diagnosis": "Telling a serious diagnosis with care",
   "patient": "Man, 64 years, 53 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "80",
    "BP": "124/76",
    "Temp": "36.6 °C",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A few sentences will stay with this family for ever."
   },
   "objectives": [
    {
     "t": "Prepare the room and yourself",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask him before you tell him",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Say it plainly, and stay in the silence",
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
   "intro": "<p>The biopsy shows <b>stomach cancer that has spread</b>. He asks each morning: <b>'Has the paper come?'</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What he has been told, what he suspects, whom he wants with him, how much he wants to know, what matters to him",
       "a": "<b>'They say an ulcer. But I am losing weight, and my son does not look at me.' He wants his wife and son there. 'I want to know. I have fields to give away, and prayers to arrange.'</b>",
       "k": "key",
       "min": 1,
       "why": "He already suspects. And he has given you a clear order.",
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
       "t": "Is he in pain, clear in mind, hearing well, which language, tired?",
       "a": "<b>Little pain; clear; hears well; speaks Sharchokpa best; fresh in the morning.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain, tiredness or a foreign language would spoil the talk. Get a trained interpreter, not the son.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Check the report yourself: name, date, result, stage",
       "tier": 1,
       "tat": 5,
       "a": "<b>His name, his biopsy; cancer; spots in the liver on CT.</b>",
       "k": "key",
       "why": "Never tell a result that you have not read yourself.",
       "sec": "invest"
      },
      {
       "t": "Who can help: nurse, palliative team, lama",
       "tier": 1,
       "tat": 5,
       "a": "<b>Nurse is free at ten; the palliative team comes at two.</b>",
       "k": "key",
       "why": "He should not be left alone with the news.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The son",
     "q": "The son asks you to hide the truth. What do you answer?",
     "sec": "scenarios",
     "teach": "Explore the fear, do not fight it: 'What do you fear most?' Then: 'I will ask your father how much he wants to know, and will not lie if he asks.'",
     "options": [
      {
       "t": "'I see how you love him. What do you fear most? I will ask him how much he wants to know'",
       "ok": true,
       "why": "You take the son seriously, and leave the decision with the father.",
       "ref": "Breaking bad news chapter, scenarios and Bhutan note"
      },
      {
       "t": "'Good, we will say it is an ulcer'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He suspects, and would be alone with his fear."
      },
      {
       "t": "'It is the law: I will tell him now'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He loses the son, whom he needs."
      },
      {
       "t": "'Then you tell him'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It lays your task on the son."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The room",
     "multi": true,
     "q": "What do you prepare? Select all.",
     "sec": "manage",
     "teach": "Quiet room, all seated, wife and son there as he wishes, interpreter, telephone off, tissues, time without hurry.",
     "options": [
      {
       "t": "A quiet room with a closed door, and everyone sitting",
       "ok": true,
       "why": "He will remember the room all his life.",
       "ref": "Breaking bad news chapter, glance, manage and pearls"
      },
      {
       "t": "The people he chose, and a trained interpreter",
       "ok": true,
       "why": "He said whom he wants. A relative should not translate.",
       "ref": "Breaking bad news chapter, Bhutan note"
      },
      {
       "t": "Telephone off, and enough time",
       "ok": true,
       "why": "Looking at the clock hurts more than words.",
       "ref": "Breaking bad news chapter, glance"
      },
      {
       "t": "The bedside, during the round with ten people",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It takes his privacy and dignity."
      },
      {
       "t": "A calming injection beforehand",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It clouds the talk, and is not needed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The words",
     "q": "He wants to know everything. How do you begin?",
     "sec": "manage",
     "teach": "1) 'What have you been told?' 2) Warning: 'I am afraid it is serious.' 3) Plain: 'It is cancer. It has spread to the liver.' 4) Stop.",
     "options": [
      {
       "t": "'I am afraid the news is not good.' Pause. 'It is cancer, and it has spread to the liver'",
       "ok": true,
       "why": "A warning first, and then clear words.",
       "ref": "Breaking bad news chapter, manage and pearls"
      },
      {
       "t": "'We found a neoplastic lesion with secondaries'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He would nod, and understand nothing."
      },
      {
       "t": "'There is a small growth, nothing to worry about'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It is untrue, and he will find out."
      },
      {
       "t": "'You have cancer and will die in four months'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Without warning, and nobody can know the months so exactly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Silence",
     "q": "He says nothing. He looks at his hands. A minute passes. What do you do?",
     "sec": "ddx",
     "teach": "Stay, be silent, wait. Then name it: 'This is very hard to hear.' No facts now. He speaks first.",
     "options": [
      {
       "t": "Stay and wait. Then say softly, 'This is very hard to hear'",
       "ok": true,
       "why": "He cannot take in facts now. He notices that you stay.",
       "ref": "Breaking bad news chapter, ddx and pearls"
      },
      {
       "t": "Explain the chemotherapy at once",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He would not hear one word of it."
      },
      {
       "t": "Say, 'Others have it worse'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It closes the door between you."
      },
      {
       "t": "Leave the room, to give him peace",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "At the worst moment he would be alone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The plan",
     "q": "Then he asks, 'And now?' How do you end the talk?",
     "sec": "manage",
     "teach": "Small steps: pain and food treated, what is possible, home, rites, fields. When we meet again (tomorrow), whom to call. Ask: 'What have you understood?' Write it down.",
     "options": [
      {
       "t": "Agree on the next steps, ask what matters most to him, and fix a time to meet tomorrow",
       "ok": true,
       "why": "A plan and a promise that you will be there: that is hope.",
       "ref": "Breaking bad news chapter, manage and Bhutan note"
      },
      {
       "t": "'There is nothing more we can do'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "There is always something: pain, home, time."
      },
      {
       "t": "'Go home, and pray'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Prayer is his, but he also needs care."
      },
      {
       "t": "'Come if there is something'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He would not know when, or to whom."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Before you tell, ask: what do you know, how much do you want to know, who should be there?</b></li><li>A warning first. Then the word 'cancer'. Then silence.</li><li>The family's plea is fear: listen to it, but do not lie.</li><li>End with a plan and a time to meet.</li></ul>"
  });

  add({
   "id": "something-moves-in-the-wound-76m",
   "chapter": "myiasis",
   "chapterTitle": "Myiasis",
   "title": "Something moves in the wound",
   "teaser": "In the monsoon a 76-year-old man who lives alone is brought in. In his leg ulcer something is moving. The helpers step back. He is ashamed, and turns his face to the wall.",
   "specialty": "Surgery / Community care",
   "hue": 98,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Clean Wound, Clear Cause",
   "diagnosis": "Fly maggots in a wound (myiasis)",
   "patient": "Man, 76 years, 47 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "37.8 °C",
    "Pulse": "92",
    "BP": "128/74",
    "Glucose": "268 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The maggots are the message. The cause lies behind them."
   },
   "objectives": [
    {
     "t": "Remove all of them, with respect",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect against tetanus and infection",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Ask why it could come to this",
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
   "intro": "<p>An <b>ulcer on his shin has smelled for three weeks</b>. Today a neighbour saw <b>maggots in it</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when, pain, nose or ear, tetanus vaccine, diabetes, who helps him, food, water, ara, feeling in the feet, earlier wounds",
       "a": "<b>Ulcer for five months; little pain; nose and ears fine; tetanus vaccine unknown; no doctor for years; lives alone since his wife died; one meal a day.</b>",
       "k": "key",
       "min": 1,
       "why": "So little pain in such a wound: the nerves are damaged.",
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
       "t": "Wound: size, depth, bone, edge, maggots, red skin, crackling; pulses, feeling; nose, ears, whole skin, mouth",
       "a": "<b>7 cm, about thirty maggots, dead tissue; no bone; no crackling; raised hard edge on one side; pulses good; no feeling in the toes.</b>",
       "k": "key",
       "min": 1,
       "why": "A raised, hard edge in an old ulcer can be skin cancer.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose and HbA1c",
       "tier": 1,
       "tat": 20,
       "a": "<b>268 mg/dL; HbA1c 10.8%.</b>",
       "k": "key",
       "why": "Unknown diabetes: this is why it does not heal or hurt.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the leg",
       "tier": 1,
       "tat": 15,
       "a": "<b>Bone normal.</b>",
       "k": "key",
       "why": "It looks for bone infection and gas in the tissue.",
       "sec": "invest"
      },
      {
       "t": "Sample from the edge",
       "tier": 2,
       "tat": 30,
       "a": "<b>No cancer.</b>",
       "k": "key",
       "why": "Every ulcer of months with a strange edge needs one.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First words",
     "q": "He turns his face to the wall. What do you do first?",
     "sec": "populations",
     "teach": "Greet by name, sit, curtain closed: 'This happens in the monsoon. We can clean it. It is good that you came.' Send the onlookers away.",
     "options": [
      {
       "t": "Sit beside him, close the curtain, and say that it can be cleaned and is not his fault",
       "ok": true,
       "why": "Shame kept him at home for three weeks.",
       "ref": "Myiasis chapter, populations; wording STANDARD"
      },
      {
       "t": "Ask loudly how he could let it come so far",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He would never come again."
      },
      {
       "t": "Put him at the end of the corridor",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It confirms his shame, and hides the need."
      },
      {
       "t": "Call the students to take photos",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Not without his permission."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Remove",
     "q": "How do you treat the wound?",
     "sec": "manage",
     "teach": "Pain relief, rinse, pull out all larvae with forceps, cut dead tissue, look again EVERY day until none is left. Wash with salt water.",
     "options": [
      {
       "t": "Ease pain, wash, take out every maggot with forceps, remove dead tissue, and look again daily",
       "ok": true,
       "why": "One that is left goes on eating deeper.",
       "ref": "Myiasis chapter, manage and pearls"
      },
      {
       "t": "Cover it, and look in a week",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The maggots would go on eating his tissue."
      },
      {
       "t": "Pour kerosene into it",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It burns healthy tissue, and poisons him."
      },
      {
       "t": "Leave them, as they clean wounds",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Medical maggots are raised clean. These are not."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Medicine",
     "multi": true,
     "q": "What else does he get today? Select all.",
     "sec": "drugs",
     "teach": "Ivermectin 200 µg/kg = about 9 mg once (STANDARD) if many or deep. Tetanus vaccine + immunoglobulin (unknown vaccine, dirty wound). Antibiotic only with infected skin: here mild fever and pus: cloxacillin.",
     "options": [
      {
       "t": "Ivermectin about 9 mg by mouth, once",
       "ok": true,
       "why": "It kills the hidden ones. 0.2 × 47 = 9.4 mg.",
       "ref": "Myiasis chapter, manage and drugs; dose STANDARD"
      },
      {
       "t": "Tetanus vaccine and immunoglobulin",
       "ok": true,
       "why": "A dirty wound, and nobody knows of any vaccine.",
       "ref": "Myiasis chapter, glance and manage"
      },
      {
       "t": "Treatment for his diabetes",
       "ok": true,
       "why": "With 268 mg/dL no wound closes.",
       "ref": "Myiasis chapter, invest; treatment STANDARD"
      },
      {
       "t": "Ivermectin 94 mg",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Ten times the dose can harm the brain."
      },
      {
       "t": "Three antibiotics for a month",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Maggots are not bacteria."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Nose",
     "q": "In the next bed: a bedridden woman, blood and maggots from the NOSE, with pain between the eyes. What is different?",
     "sec": "scenarios",
     "teach": "Nose, ear, eye: larvae go towards brain and eye. ENT/eye doctor today, CT, ivermectin, removal under sight.",
     "options": [
      {
       "t": "It is urgent: ENT doctor and CT today, with ivermectin",
       "ok": true,
       "why": "They can eat their way to the eye and brain.",
       "ref": "Myiasis chapter, glance and scenarios"
      },
      {
       "t": "Rinse it at home for a week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It could cost her sight or life."
      },
      {
       "t": "Pull out the ones you see, and discharge",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Most sit deep, out of sight."
      },
      {
       "t": "It is a nosebleed: ice",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Maggots do not come from a nosebleed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cause",
     "q": "The wound is clean after four days. What decides whether it stays so?",
     "sec": "glance",
     "teach": "Diabetes, food, help at home, health worker for dressings every 2–3 days, closed dressing, nets and clean yard, foot care, company.",
     "options": [
      {
       "t": "Someone who looks after him: dressings by the health worker, food, diabetes care, and contact with neighbours",
       "ok": true,
       "why": "The maggots came because nobody came.",
       "ref": "Myiasis chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "Discharge with a bottle of iodine",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The same would happen by the next monsoon."
      },
      {
       "t": "Amputate, to be safe",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The leg is healthy underneath."
      },
      {
       "t": "Keep him in hospital for ever",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He wants to live at home, and can with help."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Maggots: remove all, look daily, tetanus, and ivermectin if many.</b></li><li>Nose, ear or eye: same day to the specialist.</li><li>Look for diabetes, dead nerves, cancer.</li><li>Ask kindly why nobody was there.</li></ul>"
  });

  add({
   "id": "three-hours-after-the-puja-lunch-34m",
   "chapter": "food-poisoning-approach",
   "chapterTitle": "Acute food poisoning: approach by incubation period",
   "title": "Everyone ate the rice",
   "teaser": "Three hours after a puja lunch 41 guests are vomiting. A nurse prepares antibiotic drips for all. One guest, though, has other signs, and he is in the wrong queue.",
   "specialty": "Emergency / Public health",
   "hue": 42,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Clock Names the Germ",
   "diagnosis": "Toxin in cooked rice, in a mass outbreak",
   "patient": "Man, 34 years, 62 kg, first of 41 guests",
   "setting": "District hospital",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "104",
    "BP": "112/70",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Among the forty who will be well tonight, one could die."
   },
   "objectives": [
    {
     "t": "Use the time from food to illness",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Sort forty-one people",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the one who is different",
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
   "intro": "<p><b>Three hours after eating</b> he began to <b>vomit again and again</b>. Many others lie beside him.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Who ate what and when, first sign, diarrhoea, fever, how food was stored, fish, mushrooms, home-preserved food, pregnant, babies, old people",
       "a": "<b>Lunch at 12, vomiting from 3; rice was cooked last evening, and stood warm in big pots; no fish; little diarrhoea, no fever. One man ate wild mushrooms at home yesterday evening.</b>",
       "k": "key",
       "min": 1,
       "why": "1–6 hours with vomiting: a toxin was already in the food. Warm rice is its favourite place.",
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
       "t": "Each person: mouth, pulse, refill, awareness, belly, eyelids, speech",
       "a": "<b>He is mildly dry, belly soft. 36 are the same. Three old people are very dry. One child is sleepy. One man says, 'My sickness began at 8 this morning'.</b>",
       "k": "key",
       "min": 1,
       "why": "The one who fell ill BEFORE the lunch does not belong to the outbreak.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose and sodium only for the very ill",
       "tier": 1,
       "tat": 10,
       "a": "<b>Child: glucose 48 mg/dL.</b>",
       "k": "key",
       "why": "The other forty need no blood test.",
       "sec": "invest"
      },
      {
       "t": "Samples: rice, vomit; list of guests",
       "tier": 1,
       "tat": 15,
       "a": "<b>Rice kept in the fridge for the national laboratory.</b>",
       "k": "key",
       "why": "Ask before the pots are washed.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The clock",
     "q": "Vomiting three hours after food, without fever. What is the most likely cause?",
     "sec": "glance",
     "teach": "Under 1 h + red face after fish: histamine. 1–6 h vomiting: toxin (rice, cream, meat). 6–24 h cramps, diarrhoea: Clostridium. Over 1 day, fever: true infection.",
     "options": [
      {
       "t": "A toxin that was already in the rice",
       "ok": true,
       "why": "It works in hours. A germ would need a day or more.",
       "ref": "Food poisoning chapter, glance"
      },
      {
       "t": "Typhoid",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It needs one to three weeks."
      },
      {
       "t": "Cholera, certainly",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It gives rice-water stools, and hardly begins after 3 hours."
      },
      {
       "t": "An evil eye",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The rice stood warm for the whole night."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotics",
     "q": "The nurse has 41 antibiotic drips ready. What do you say?",
     "sec": "manage",
     "teach": "No antibiotic: a toxin is not alive. ORS in small sips, ondansetron if needed, drip only for those who are very dry or cannot drink.",
     "options": [
      {
       "t": "None: give sips of oral rehydration solution, and drips only to the very dry",
       "ok": true,
       "why": "The toxin leaves by itself within a day.",
       "ref": "Food poisoning chapter, manage and drugs"
      },
      {
       "t": "Yes, for all 41",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "No use, side effects, and veins and hands are missing for the ill."
      },
      {
       "t": "Yes, but only for the men",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "There is no reason for this."
      },
      {
       "t": "Loperamide for all",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It helps nobody who vomits, and is dangerous for children."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sort",
     "q": "Who comes first?",
     "sec": "manage",
     "teach": "First: sleepy child with glucose 48 (10% glucose 2 mL/kg, STANDARD), three very dry old people. Then: pregnant, babies. The others: sips, bucket, look again hourly.",
     "options": [
      {
       "t": "The sleepy child, and then the three very dry old people",
       "ok": true,
       "why": "They have the least reserve.",
       "ref": "Food poisoning chapter, manage; triage STANDARD"
      },
      {
       "t": "Those who shout loudest",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Who shouts still has strength."
      },
      {
       "t": "In the order of arrival",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The child came last, and is the most ill."
      },
      {
       "t": "The host of the ceremony",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Rank does not dry out faster."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The different one",
     "q": "The man whose vomiting began at 8 in the morning ate wild mushrooms 12 hours before. What does it mean?",
     "sec": "scenarios",
     "teach": "Mushroom + vomiting after MORE than 6 hours = death cap until proved otherwise. He may feel better, then the liver fails on days 2–4. Admit, charcoal, liver tests, INR, call the referral hospital.",
     "options": [
      {
       "t": "Possible death-cap poisoning: admit him, check liver and clotting, and call the referral hospital now",
       "ok": true,
       "why": "Late vomiting is the deadly kind, even if he gets better today.",
       "ref": "Food poisoning chapter, scenarios and pearls"
      },
      {
       "t": "The same as the others: home tonight",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "His liver could fail in three days."
      },
      {
       "t": "Harmless, as he is improving",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The false recovery is typical."
      },
      {
       "t": "Antibiotics for him",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "They do not act on the poison itself."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tomorrow",
     "multi": true,
     "q": "What belongs to this outbreak besides treating the ill? Select all.",
     "sec": "pearls",
     "teach": "Report the same day, keep food samples, list of guests with times, no blame. Rule: rice cooled fast, in the fridge, or hotter than 60 °C (STANDARD). Reheating does not destroy this toxin.",
     "options": [
      {
       "t": "Report to the district health office today",
       "ok": true,
       "why": "Others may still eat from the same pots.",
       "ref": "Food poisoning chapter, Bhutan note and pearls"
      },
      {
       "t": "Keep samples of the food",
       "ok": true,
       "why": "Only then can the laboratory prove it.",
       "ref": "Food poisoning chapter, Bhutan note"
      },
      {
       "t": "Teach: cooked rice must be cooled quickly, or kept very hot",
       "ok": true,
       "why": "Reheating kills germs, but not this toxin.",
       "ref": "Food poisoning chapter; STANDARD"
      },
      {
       "t": "Heat the rest of the rice, and serve it again",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The toxin survives heating."
      },
      {
       "t": "Punish the cook in front of everyone",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Next time nobody would report it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Time from food to illness: 1–6 h toxin, 6–24 h Clostridium, over a day infection.</b></li><li>Sips, not antibiotics.</li><li>Mushrooms + vomiting after more than 6 hours: admit.</li><li>Report, keep samples, cool the rice fast.</li></ul>"
  });

  add({
   "id": "dormitory-buckets-14f",
   "chapter": "norovirus-infection",
   "chapterTitle": "Norovirus gastroenteritis and outbreak control",
   "title": "By evening there were thirty",
   "teaser": "On Monday four girls in a boarding school vomited. By Wednesday evening there are thirty, and two cooks. The school has hand gel everywhere, and wants to send all pupils home.",
   "specialty": "Public health",
   "hue": 160,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Soap Beats Gel",
   "diagnosis": "Norovirus outbreak in a boarding school",
   "patient": "Girl, 14 years, 44 kg, one of thirty",
   "setting": "Boarding school with a BHU nearby",
   "vitals": {
    "Temp": "37.6 °C",
    "Pulse": "98",
    "BP": "106/64",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "It passes in three days, but in a village with old people it can kill."
   },
   "objectives": [
    {
     "t": "Recognise the pattern",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Break the chain in the right places",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the weak",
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
   "intro": "<p>She <b>suddenly vomited in a wide arc</b> in the dining hall. Now she has <b>watery stools and aching limbs</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Order of the cases, rooms, tables, food, time from contact to illness, blood, fever, how long it lasts, staff, water, what is used for cleaning",
       "a": "<b>First a girl from room 3, then the room, then the table; 24–36 hours apart; no blood; well again after two days; two cooks vomited and cooked on; gel at each door; floors wiped with water.</b>",
       "k": "key",
       "min": 1,
       "why": "From person to person in waves: a virus, not one bad meal.",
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
       "t": "Mouth, tears, pulse, belly, awareness",
       "a": "<b>Mildly dry; belly soft; alert.</b>",
       "k": "key",
       "min": 1,
       "why": "Three signs would make you look further: blood, high fever, strong pain.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Stool of a few girls for the national laboratory",
       "tier": 1,
       "tat": 20,
       "a": "<b>Norovirus in 5 of 6.</b>",
       "k": "key",
       "why": "Not from all thirty: a handful is enough for the name.",
       "sec": "invest"
      },
      {
       "t": "Water of the school",
       "tier": 1,
       "tat": 20,
       "a": "<b>Clean.</b>",
       "k": "key",
       "why": "It must be checked in every such outbreak.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Sudden vomiting, waves 24–36 hours apart, over in two days. What is it?",
     "sec": "glance",
     "teach": "Norovirus: starts 12–48 h after contact, lasts 1–3 days. Treatment: drink. Antibiotics: no.",
     "options": [
      {
       "t": "Norovirus",
       "ok": true,
       "why": "Speed, vomiting and short course are typical.",
       "ref": "Norovirus chapter, glance"
      },
      {
       "t": "Typhoid: antibiotics for all",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Typhoid begins slowly, with weeks of fever."
      },
      {
       "t": "Mass fear",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The virus was found in the stool."
      },
      {
       "t": "Food poisoning by one meal",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then all would fall ill on the same day."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hands",
     "q": "Gel hangs at each door. Why does it go on spreading?",
     "sec": "pearls",
     "teach": "Alcohol gel hardly kills this virus. Soap and running water, 20–30 seconds, after the toilet and before food.",
     "options": [
      {
       "t": "This virus survives gel: they must wash with soap and water",
       "ok": true,
       "why": "Soap washes it off, gel leaves it on.",
       "ref": "Norovirus chapter, glance and pearls"
      },
      {
       "t": "Too little gel was used",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "More gel would not change it."
      },
      {
       "t": "Hands play no part",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Hands are the main road for this virus."
      },
      {
       "t": "The water is too cold",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Rubbing with soap counts, not the warmth."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Floor",
     "q": "A girl vomits in the corridor. What do you clean it with?",
     "sec": "glance",
     "teach": "Gloves, mask, others at a distance. Paper over it, chlorine 1,000–5,000 ppm for 10 minutes (STANDARD), then wash. Handles, taps, toilets twice a day.",
     "options": [
      {
       "t": "Bleach solution, with gloves and mask, left for some minutes, and handles and taps as well",
       "ok": true,
       "why": "Water only spreads the virus.",
       "ref": "Norovirus chapter, glance and Bhutan note; strength STANDARD"
      },
      {
       "t": "A wet mop",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It carries the virus into the next room."
      },
      {
       "t": "Perfume",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It hides the smell, and not the virus."
      },
      {
       "t": "The girl cleans it herself",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She is ill, and spreads it further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cooks",
     "multi": true,
     "q": "What do you decide today? Select all.",
     "sec": "glance",
     "teach": "Ill staff off until 48 h after the last sign. Ill girls in separate rooms with their own toilet. No mixing. Report. ORS station. No visitors.",
     "options": [
      {
       "t": "The two cooks stay away until 48 hours after their last vomiting or diarrhoea",
       "ok": true,
       "why": "One cook can infect the whole school.",
       "ref": "Norovirus chapter, glance, scenarios and pearls"
      },
      {
       "t": "Ill girls in their own rooms, with their own toilet",
       "ok": true,
       "why": "It cuts the chain within the dormitory.",
       "ref": "Norovirus chapter, scenarios"
      },
      {
       "t": "Report to the health office, and set up a corner with ORS",
       "ok": true,
       "why": "Help comes, and nobody dries out.",
       "ref": "Norovirus chapter, Bhutan note and drugs"
      },
      {
       "t": "The cooks work on, with gloves",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The virus also spreads through the air and handles."
      },
      {
       "t": "Antibiotics for the whole school",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They do nothing against a virus."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Send them home?",
     "q": "The headteacher wants to send all 400 pupils home tonight. What do you advise?",
     "sec": "pearls",
     "teach": "No: carries it into every village, to babies and grandparents. Keep them, separate, clean, 2–3 days without new cases. Who is weak: early drip and hold kidney-harming tablets.",
     "options": [
      {
       "t": "Keep them here, separate ill and well, and wait until no new case has come for two to three days",
       "ok": true,
       "why": "At home are grandparents, for whom it is dangerous.",
       "ref": "Norovirus chapter, pearls and glance; end rule STANDARD"
      },
      {
       "t": "Yes, all, tonight, in full buses",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would be in forty villages by tomorrow."
      },
      {
       "t": "Send only the ill ones home",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "They carry most of the virus."
      },
      {
       "t": "Do nothing, as it passes",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It passes, but it goes on spreading first."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Vomiting in waves, 1–2 days apart, over in three days: norovirus.</b></li><li>Soap and water, not gel. Bleach, not only water.</li><li>Ill staff off for 48 hours after the last sign.</li><li>Do not carry it into the villages.</li></ul>"
  });

  add({
   "id": "white-ribbon-in-the-stool-31f",
   "chapter": "taeniasis",
   "chapterTitle": "Taeniasis (intestinal tapeworm)",
   "title": "A white ribbon that moves",
   "teaser": "A 31-year-old mother found white, moving pieces in her stool. A worm tablet is on the table. But one question must be asked first, and it is about her head.",
   "specialty": "Infectious disease / One Health",
   "hue": 78,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask About Fits First",
   "diagnosis": "Tapeworm from pork",
   "patient": "Woman, 31 years, 52 kg",
   "setting": "BHU, and then district hospital",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "76",
    "BP": "116/72",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The worm in her bowel is mild. Its eggs in a brain are not."
   },
   "objectives": [
    {
     "t": "Ask one question before the tablet",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect the family from the eggs",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Go to the root: pig, latrine, kitchen",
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
   "intro": "<p>For two months she has seen <b>flat white pieces</b> in her stool. She <b>feels well</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pieces, raw or dried pork, fits, headache, lumps under the skin, sight, family with fits, pregnancy, who cooks, latrine, pigs",
       "a": "<b>Eats half-dried pork; TWO FITS last year, never examined; no lumps; her daughter of six has headaches; she cooks for all; no latrine; pigs roam freely; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "Two fits: perhaps she also carries the young worms in her brain.",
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
       "t": "Skin lumps, eyes, back of the eye, nerves, walk",
       "a": "<b>No lumps; eyes and nerves normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Normal findings do not exclude worms in the brain.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Stool on three days, and the piece in a glass",
       "tier": 1,
       "tat": 20,
       "a": "<b>Eggs of Taenia; piece with 9 side branches on each side.</b>",
       "k": "key",
       "why": "Under about 13 branches: pork worm (numbers STANDARD). Only this one endangers the brain.",
       "sec": "invest"
      },
      {
       "t": "CT of the head, as she had fits",
       "tier": 1,
       "tat": 30,
       "a": "<b>Two small cysts, one with a bright dot (the worm's head).</b>",
       "k": "key",
       "why": "Found BEFORE a drug that kills them all at once.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "Praziquantel lies on the table. Which question must come first?",
     "sec": "pearls",
     "teach": "'Have you ever had a fit or strong headaches?' Praziquantel kills hidden brain cysts too: swelling, fits.",
     "options": [
      {
       "t": "'Have you ever had a fit, or strong headaches?'",
       "ok": true,
       "why": "The drug could set off swelling and fits in her brain.",
       "ref": "Taeniasis chapter, glance and pearls"
      },
      {
       "t": "'Do you like pork?'",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It is useful later, but does not protect her now."
      },
      {
       "t": "'How long was the piece?'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It changes nothing in the treatment."
      },
      {
       "t": "None: it is harmless",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "For her it could be dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drug",
     "q": "She has cysts in the brain. Which drug against the worm in her bowel?",
     "sec": "scenarios",
     "teach": "Niclosamide 2 g once, chewed (STANDARD): it stays in the bowel. Brain cysts: separately, with steroid first and epilepsy medicine, in hospital.",
     "options": [
      {
       "t": "Niclosamide 2 g once, as it is not absorbed",
       "ok": true,
       "why": "It kills the worm, and does not reach the brain.",
       "ref": "Taeniasis chapter, scenarios and drugs; dose STANDARD"
      },
      {
       "t": "Praziquantel, now, at the BHU",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Swelling and fits could follow far from help."
      },
      {
       "t": "Albendazole now, without steroid",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It too can make brain cysts swell."
      },
      {
       "t": "Nothing, as she feels well",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She sheds eggs over the family's food every day."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The brain",
     "q": "Two cysts and two fits. How do they get treated?",
     "sec": "scenarios",
     "teach": "In hospital: epilepsy medicine, dexamethasone/prednisolone BEFORE albendazole 15 mg/kg/day (780 mg: 400 mg twice daily) for 10–14 days. Eyes checked first (STANDARD).",
     "options": [
      {
       "t": "In hospital: a drug against fits, steroid first, and then albendazole",
       "ok": true,
       "why": "Steroid holds back the swelling when they die.",
       "ref": "Taeniasis chapter, scenarios; regimen STANDARD"
      },
      {
       "t": "Surgery at once",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Small cysts in the tissue seldom need it."
      },
      {
       "t": "Only pain tablets",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The next fit could come on a steep path."
      },
      {
       "t": "A blessing only",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It may go along with treatment, not replace it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The family",
     "multi": true,
     "q": "What do you do for the family? Select all.",
     "sec": "glance",
     "teach": "Eggs go from her hands to their mouths. Stool of all, treat carriers. Daughter with headaches: examine, scan. Hands after the toilet and before cooking.",
     "options": [
      {
       "t": "Check the stool of everyone in the house, and treat carriers",
       "ok": true,
       "why": "One carrier can infect a whole household.",
       "ref": "Taeniasis chapter, glance, scenarios and Bhutan note"
      },
      {
       "t": "Examine the daughter, and think of a scan because of her headaches",
       "ok": true,
       "why": "She may have swallowed eggs.",
       "ref": "Taeniasis chapter, Bhutan note; scan STANDARD"
      },
      {
       "t": "Hands with soap after the toilet, and before cooking",
       "ok": true,
       "why": "This is exactly how the eggs travel.",
       "ref": "Taeniasis chapter, glance; STANDARD"
      },
      {
       "t": "Tell them that only pork eaters can get brain cysts",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Wrong: vegetarians get them from a carrier's hands."
      },
      {
       "t": "Send her away from the house",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "One tablet ends the danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The root",
     "q": "How do you know that she is cured, and how does the village stay free?",
     "sec": "glance",
     "teach": "Stool again after 1 and 3 months (STANDARD). Pork cooked through, latrines, pigs in pens, meat inspection, together with the livestock department.",
     "options": [
      {
       "t": "Stool tests again after some months, pork cooked through, latrines, and pigs kept in pens",
       "ok": true,
       "why": "The worm needs human, pig and dirt. Break any link.",
       "ref": "Taeniasis chapter, glance, manage and Bhutan note"
      },
      {
       "t": "A tablet each week, for life",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It does not break the chain."
      },
      {
       "t": "Kill all pigs",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Closed pens and latrines are enough."
      },
      {
       "t": "No check: the piece has come out",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "If the head stays, the worm grows again."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Tapeworm: first ask about fits and headaches.</b></li><li>Fits or cysts: niclosamide, not praziquantel. Then hospital.</li><li>Stool test for the whole family. Soap before cooking.</li><li>Latrine, closed pens, pork cooked through.</li></ul>"
  });
})();
