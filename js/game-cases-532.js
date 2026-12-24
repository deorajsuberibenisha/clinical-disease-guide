/* Clinical Quest cases, set 532 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: listen, look, then decide.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-happy-baby-who-spits-7w",
   "chapter": "infant-reflux",
   "chapterTitle": "Reflux and regurgitation in infants",
   "title": "The happy baby who spits",
   "teaser": "Three doctors, three medicines: an acid blocker, drops for the stomach, a syrup. Seven weeks old. He spits after each meal, smiles, and gets fatter. The sick one in this room is his mother: she hasn't slept for four weeks.",
   "specialty": "Paediatrics",
   "hue": 44,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look at the Growth Curve",
   "diagnosis": "Normal regurgitation of infancy (overfed)",
   "patient": "Boy, 7 weeks old, 5.0 kg",
   "setting": "District hospital clinic",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "138",
    "RR": "38",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "With most, nothing is wrong. With one in many hundreds, it's the bowel twisting. Whoever knows the colour of danger can calm all the others."
   },
   "objectives": [
    {
     "t": "Separate spitting from vomiting",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Calculate how much he drinks",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Take away what is harmful",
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
   "intro": "<p><b>After every bottle milk runs out of his mouth, without effort.</b> His mother is <b>afraid he will starve or choke</b>. She has been told to <b>lay him on his belly</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Effortless or in a jet?; COLOUR: white, yellow, GREEN, blood; since when, hungry afterwards?; weight; amount per day, how mixed; crying, arching, refusing; cough, breathing pauses; stool blood, eczema; fever, limp; how does he sleep; how is SHE?",
       "a": "<b>White, runs out; 6 × 160 mL; no crying; stool good; the mother cries 'when nobody sees it'.</b>",
       "k": "key",
       "min": 1,
       "why": "6 × 160 = 960 mL ÷ 5.0 kg = 192 mL/kg/day. Enough is about 150.",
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
       "t": "Naked: weigh, length, head, curve; fontanelle; belly during a feed; hernia; tone; skin",
       "a": "<b>+240 g per week; soft belly; fontanelle flat; lively, smiles.</b>",
       "k": "key",
       "min": 1,
       "why": "Whoever gains 240 g a week isn't losing any food worth mentioning.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Growth curve with all weights",
       "tier": 1,
       "tat": 3,
       "a": "<b>From the 50th to the 75th line.</b>",
       "k": "key",
       "why": "The most important test, and it's in the mother's handbook.",
       "sec": "invest"
      },
      {
       "t": "Urine, only with poor growth, fever or illness",
       "tier": 2,
       "tat": 10,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "A test without a question only brings worry.",
       "sec": "invest"
      },
      {
       "t": "Mother: ten questions on mood (EPDS)",
       "tier": 1,
       "tat": 5,
       "a": "<b>15 of 30; no thoughts of harming herself.</b>",
       "k": "key",
       "why": "From 13: probably depression. She too is a patient today.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which red flags",
     "q": "What would turn this harmless spitting into an emergency?",
     "sec": "ddx",
     "teach": "GREEN: twisted bowel: surgeon NOW. Jet + hungry, 2–8 weeks: pyloric stenosis. Blood. Fever, limp, bulging fontanelle: meningitis. Swollen belly. Loses weight. Starts after 6 months/lasts over 1 year.",
     "options": [
      {
       "t": "Green vomit, a jet, blood, fever or limpness, a swollen belly, or no weight gain",
       "ok": true,
       "why": "Green means theatre, not tomorrow's clinic.",
       "ref": "Infant reflux chapter, glance, ddx and pearls"
      },
      {
       "t": "Milk that looks curdled",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "This is only milk that has met stomach acid."
      },
      {
       "t": "Spitting after every meal",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Half of all babies do that."
      },
      {
       "t": "Hiccups",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "Hiccups belong to every baby."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His three medicines",
     "q": "He gets omeprazole, domperidone and a syrup. What do you do?",
     "sec": "glance",
     "teach": "Stop all. PPI in happy spitters: no benefit, more chest/bowel infections, fractures. Domperidone/metoclopramide: heart rhythm, cramps. Only with distress/poor growth after feeding changes: alginate 1–2 weeks, then 4-week trial.",
     "options": [
      {
       "t": "Stop all three: he has no illness for which they would help",
       "ok": true,
       "why": "The best prescription today is a line through the old one.",
       "ref": "Infant reflux chapter, glance, manage, drugs and pearls"
      },
      {
       "t": "Double omeprazole",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "He spits milk, the drug only takes the acid out of it."
      },
      {
       "t": "Change to metoclopramide",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It can bring on cramps in babies."
      },
      {
       "t": "Continue, it does no harm",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "More infections are harm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bottle",
     "q": "He drinks 192 mL per kg a day. What do you advise?",
     "sec": "scenarios",
     "teach": "150 mL/kg × 5 = 750 mL: 8 × ~95 mL. Pause to burp, hold upright 20–30 min. If breastfed: position, no weaning! If still bothering: thickened milk, then alginate. Mix exactly: 1 scoop per 30 mL.",
     "options": [
      {
       "t": "Smaller and more often: about 750 mL a day in 7 to 8 meals, hold him upright afterwards",
       "ok": true,
       "why": "A full glass spills over.",
       "ref": "Infant reflux chapter, manage and scenarios"
      },
      {
       "t": "Dilute the milk with more water",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "So one makes him thin, and his sodium fall."
      },
      {
       "t": "Rice porridge at seven weeks into the bottle",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He can choke on it, and it's too early."
      },
      {
       "t": "No milk for one day",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A baby doesn't manage without it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "On his belly?",
     "q": "'Someone told me he chokes on his back.' How should he sleep?",
     "sec": "pearls",
     "teach": "ALWAYS on the back, flat, firm, own place, no cushions, no smoke: sudden infant death. On the back the windpipe lies ABOVE the gullet: milk doesn't run uphill. Belly: only awake, watched.",
     "options": [
      {
       "t": "On his back, always. Lying so, the windpipe is above, and milk doesn't run uphill",
       "ok": true,
       "why": "The belly multiplies the risk of sudden death.",
       "ref": "Infant reflux chapter, manage and pearls; anatomy STANDARD"
      },
      {
       "t": "On his belly, his spitting is less",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Less spitting, more dead children."
      },
      {
       "t": "On his side with a pillow",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He rolls onto his belly from it."
      },
      {
       "t": "Sitting in a car seat all night",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "His head falls forward and closes his airway."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His mother",
     "multi": true,
     "q": "What do you do for her, and when should they come back? Select all.",
     "sec": "manage",
     "teach": "Say: 'You're doing well: look at the curve.' Course: peak at 4 months, 90% good before 1 year. EPDS ≥ 13: talk, help at home, look again in 1–2 weeks; thoughts of harm: today. Sheet: green, blood, jet, limp, wet nappies < 4.",
     "options": [
      {
       "t": "Show her the curve: 'This is your work.' And say that nine in ten stop before their first birthday",
       "ok": true,
       "why": "One line on paper calms better than three drugs.",
       "ref": "Infant reflux chapter, glance and manage"
      },
      {
       "t": "Take her score of 15 seriously: talk, involve the family, see her again within two weeks",
       "ok": true,
       "why": "A baby thrives in his mother's arms, so hold her.",
       "ref": "Infant reflux chapter; maternal mood STANDARD"
      },
      {
       "t": "A sheet: green, blood, jet, limp, no weight gain = come at once",
       "ok": true,
       "why": "Whoever knows the danger can sleep.",
       "ref": "Infant reflux chapter, ddx and pearls"
      },
      {
       "t": "Tell her not to make such a fuss",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Then she won't come when it's green."
      },
      {
       "t": "Barium X-ray, to calm her",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It shows reflux in healthy babies, and calms nobody."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Spits, smiles, grows: healthy. Stop the acid blocker.</b></li><li>Green vomit: surgeon now. A jet at 2–8 weeks: pylorus.</li><li>Calculate: about 150 mL/kg a day, small and often.</li><li>Always sleep on the back. Ask about the mother too.</li></ul>"
  });

  add({
   "id": "the-lump-nobody-can-see-43f",
   "chapter": "globus-sensation",
   "chapterTitle": "Globus sensation (lump in the throat)",
   "title": "The lump nobody can see",
   "teaser": "'There's something stuck in my throat.' Four courses of antibiotics. She goes to the mirror with a torch every evening. While eating, of all times, it's gone. Her aunt died of throat cancer in spring. She only says so when she's already standing at the door.",
   "specialty": "Ear, nose and throat / General practice",
   "hue": 280,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Gone While Eating",
   "diagnosis": "Globus sensation",
   "patient": "Woman, 43 years, 58 kg",
   "setting": "District hospital clinic",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "80",
    "BP": "122/76"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If you test too much, you feed her fear. If you test too little, you miss the one woman in whom it really is growing."
   },
   "objectives": [
    {
     "t": "Find the answer with one question about eating",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know the signs of a real lump",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Explain so that it heals",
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
   "intro": "<p><b>For four months a lump in the throat, worst in the evening and when she swallows her saliva.</b> <b>Eats momos without any trouble.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Does FOOD get stuck? solid, liquid; pain on swallowing, one-sided, to the ear; hoarse over 3 weeks; weight; blood; lump outside; smoke, alcohol, DOMA; heartburn; clearing the throat; fear, sadness, what happened four months ago; what do you fear it is?",
       "a": "<b>Nothing gets stuck; no pain; not hoarse; weight steady; no smoking, chews no doma; clears her throat all day; since her aunt's death.</b>",
       "k": "key",
       "min": 1,
       "why": "'What are you afraid of?' is the most effective question here.",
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
       "t": "Mouth under the tongue, tonsils (feel them with a finger), neck: nodes, thyroid, on swallowing; voice; mirror or thin camera if in doubt",
       "a": "<b>All normal; throat muscles tense.</b>",
       "k": "key",
       "min": 1,
       "why": "A thorough examination IS part of the treatment: she must feel that someone has looked.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Thyroid values, only with a palpable goitre",
       "tier": 2,
       "tat": 10,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "A thyroid that isn't enlarged doesn't press.",
       "sec": "invest"
      },
      {
       "t": "Camera through the nose: smoker/doma, over about 50 and new, one side, hoarse, in doubt",
       "tier": 2,
       "tat": 10,
       "a": "<b>Done once: calm vocal cords, no lump.</b>",
       "k": "key",
       "why": "One look is worth more than the tenth swallow X-ray.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One question",
     "q": "Which question separates her from a real obstruction?",
     "sec": "presentation",
     "teach": "GLOBUS: lump BETWEEN meals, better on eating, middle, comes and goes, saliva yes – food no. TRUE dysphagia: food sticks: → gastroscopy. Pain, one-sided, ear, hoarse, weight: ENT soon.",
     "options": [
      {
       "t": "'Does food get stuck?' With her it doesn't. It's even better when she eats",
       "ok": true,
       "why": "What is stuck doesn't make way for a momo.",
       "ref": "Globus chapter, glance, presentation and pearls"
      },
      {
       "t": "'How big is the lump?'",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A throat lump always feels huge."
      },
      {
       "t": "'Which antibiotic helped best?'",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "No antibiotic could have helped."
      },
      {
       "t": "'Do you have a fever?'",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "A useful question, but it does not decide here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Whom to send",
     "q": "Which of these must see an ear, nose and throat doctor within days?",
     "sec": "scenarios",
     "teach": "Hoarse > 3 weeks, one-sided pain into the ear, food sticks, neck node, blood, weight; smoker/alcohol/DOMA + new. Child or sudden after eating: foreign body: today.",
     "options": [
      {
       "t": "A man of 56 who chews doma, with a lump on one side, pain into the ear, and hoarse for four weeks",
       "ok": true,
       "why": "In him it is really growing.",
       "ref": "Globus chapter, glance, populations and scenarios"
      },
      {
       "t": "A student before the exam, lump comes and goes, eats well",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Here listening and talking suffice."
      },
      {
       "t": "Our patient, a second time",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "She has been looked at once properly."
      },
      {
       "t": "Everyone with a lump in the throat",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "About every other person has it once in life."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Explain",
     "q": "How do you explain it to her?",
     "sec": "manage",
     "teach": "'It's real, not imagined: throat muscles cramp like a tense neck. Grief, clearing the throat and acid keep it going. It isn't cancer, I've looked. The more you test, the tighter.' Say what you FOUND, not only 'nothing'.",
     "options": [
      {
       "t": "'What you feel is real: the ring muscle in your throat is cramped, like a tense neck. I looked carefully: there is no cancer'",
       "ok": true,
       "why": "She breathes out, for the first time in four months.",
       "ref": "Globus chapter, manage and pearls; wording STANDARD"
      },
      {
       "t": "'There is nothing wrong with you'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "But she feels it. So she goes to the next doctor."
      },
      {
       "t": "'It's all in your head'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is in her throat, and she's ashamed."
      },
      {
       "t": "'We'll do a few more tests to be on the safe side'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The fear hears: he is not sure either."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What helps",
     "q": "What do you advise her to do?",
     "sec": "manage",
     "teach": "Instead of clearing/dry swallowing: sip of water, YAWN, hum, drop the shoulders; speech therapist. Heartburn too: evening meal early, PPI 8-week trial, stop if useless. Persistent: amitriptyline 10 mg at night. No antibiotic. Leave the mirror.",
     "options": [
      {
       "t": "A sip of water instead of clearing her throat, yawn and hum to loosen, and put away torch and mirror",
       "ok": true,
       "why": "Every clearing of the throat rubs it sore again.",
       "ref": "Globus chapter, manage and drugs; exercises and dose STANDARD"
      },
      {
       "t": "A fifth antibiotic",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Four have not found a germ."
      },
      {
       "t": "Swallow hard bread so that it goes down",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "There's nothing there to go down."
      },
      {
       "t": "Diazepam three times daily",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It relaxes for weeks, and binds for years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The aunt",
     "multi": true,
     "q": "She says at the door: 'My aunt died of it.' What do you do now? Select all.",
     "sec": "manage",
     "teach": "Sit down again: the most important sentence comes at the door. Name fear, room for grief; screen for depression/anxiety. FIXED appointment in 4–6 weeks (not 'if necessary'). Sheet: sticks, hoarse, one-sided, weight → earlier.",
     "options": [
      {
       "t": "Sit down again and let her tell about her aunt",
       "ok": true,
       "why": "That is where the lump comes from.",
       "ref": "Globus chapter, manage and pearls; grief STANDARD"
      },
      {
       "t": "Ask about sadness, sleep and fear, and treat them if they are there",
       "ok": true,
       "why": "The throat is often the mouth of the soul.",
       "ref": "Globus chapter, manage (treat anxiety and depression)"
      },
      {
       "t": "Fix an appointment in four to six weeks, and name the signs with which she should come sooner",
       "ok": true,
       "why": "Safety is an appointment, not a phrase.",
       "ref": "Globus chapter, glance and pearls; interval STANDARD"
      },
      {
       "t": "'Then don't think about it any more'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then she thinks of nothing else."
      },
      {
       "t": "CT of the whole body, because of the aunt",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Chance findings would only be new lumps."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Lump between meals, gone on eating, no pain: globus.</b></li><li>Food sticks, hoarse over 3 weeks, one side, ear, weight: ENT soon.</li><li>Examine properly once, explain what you found, no antibiotics.</li><li>Ask: what are you afraid it is?</li></ul>"
  });

  add({
   "id": "the-house-with-the-closed-shutters-76m",
   "chapter": "self-neglect",
   "chapterTitle": "Self-neglect and Diogenes syndrome",
   "title": "The house with the closed shutters",
   "teaser": "A retired headmaster. The neighbours complain about the smell. He opens the door a crack: 'I need nobody.' It is his right to live so. Is it? That depends on a question which no one has asked him yet.",
   "specialty": "Older people / Ethics",
   "hue": 78,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "A Crack in the Door",
   "diagnosis": "Self-neglect caused by frontotemporal dementia, deafness and low vitamin B12",
   "patient": "Man, 76 years, 47 kg",
   "setting": "Home visit, small town",
   "vitals": {
    "BP": "102/60",
    "Pulse": "92",
    "Temp": "36.0 °C",
    "SpO2": "95%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "People in this state die almost twice as often. But whoever breaks down the door may lose him for ever."
   },
   "objectives": [
    {
     "t": "Look for an illness behind 'his way of life'",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Test the ability to decide, for ONE question",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Help in small steps if he may refuse",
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
   "intro": "<p><b>Rubbish up to the window, no water, mouldy food, wounds on the shins.</b> He is <b>polite, talks well, and sends everyone away</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "From him, and with his consent from others: since when different?; character, empathy, sweet cravings; memory, money, lost his way; drink; mood, losses; voices; seeing, hearing; falls, heating, fire; who has a key, who takes his money (abuse!)",
       "a": "<b>For two years since his wife's death; before that very tidy; now eats only biscuits, laughs at funerals; no alcohol; niece lives two hours away; pension untouched.</b>",
       "k": "key",
       "min": 1,
       "why": "The change of a person's nature is an illness until disproved.",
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
       "t": "At his pace, tea first: weight, mouth, feet, skin, wounds, lice; pressure lying/standing; heart; EARS; eyes; gait; memory test, naming, planning; mood",
       "a": "<b>BMI 17; ears full of wax; feet numb; test 23/30: memory good, planning and tact bad; not sad.</b>",
       "k": "key",
       "min": 1,
       "why": "He understands half of what is said, and hides it with politeness.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, B12, TSH, sodium, calcium, sugar, kidney; syphilis, HIV offered",
       "tier": 1,
       "tat": 15,
       "a": "<b>Hb 9.4, MCV 118; B12 88 pg/mL; the rest normal.</b>",
       "k": "key",
       "why": "One thing which can be cured, in the middle of it all.",
       "sec": "invest"
      },
      {
       "t": "Brain scan, once he agrees",
       "tier": 2,
       "tat": 30,
       "a": "<b>Forehead and temple lobes shrunken.</b>",
       "k": "key",
       "why": "It explains tact, sweets and the closed shutters.",
       "sec": "invest"
      },
      {
       "t": "The home: heating, gas, wiring, water, rats, medicines",
       "tier": 1,
       "tat": 10,
       "a": "<b>Open electric ring beside paper.</b>",
       "k": "key",
       "why": "The greatest danger to life here is not in his body.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "His way of life",
     "q": "'He has chosen it so,' says the office. What do you answer?",
     "sec": "pearls",
     "teach": "Self-neglect = a symptom until disproved: dementia (forehead!), depression, psychosis, alcohol, delirium, deaf/blind, pain, poverty, abuse. Look for each one. Mortality × 1.7.",
     "options": [
      {
       "t": "Perhaps. But first we look for dementia, depression, psychosis, alcohol, and whether he can hear and see at all",
       "ok": true,
       "why": "A choice needs a healthy judgement.",
       "ref": "Self-neglect chapter, glance, ddx, invest and pearls"
      },
      {
       "t": "Right, leave him in peace",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "In winter one would find him dead."
      },
      {
       "t": "He's lazy",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He led a school for thirty years."
      },
      {
       "t": "Admit him to psychiatry by force today",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Without examination, danger and law it is not permitted."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Can he decide",
     "q": "How do you test whether he may refuse the help?",
     "sec": "glance",
     "teach": "For EACH question separately, after wax out/hearing aid: UNDERSTAND – RETAIN – WEIGH UP – EXPRESS. Forehead dementia: talks well, but can't USE it: ask what he does in reality ('What if it burns?'). Unwise ≠ incapable.",
     "options": [
      {
       "t": "For each single question: does he understand it, retain it, weigh it up, and say his decision? First take the wax out of his ears",
       "ok": true,
       "why": "One can choose biscuits, and yet not grasp a fire.",
       "ref": "Self-neglect chapter, glance and pearls; four-part test STANDARD"
      },
      {
       "t": "23 of 30 points: incapable",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "No score decides about a person."
      },
      {
       "t": "He talks so well: capable",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It's just this that forehead dementia deceives with."
      },
      {
       "t": "Ask his niece",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She knows him, but he's the one being tested."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two answers",
     "q": "He understands about the biscuits and the wounds, and refuses. With the electric ring he only says: 'Paper is paper.' What follows?",
     "sec": "scenarios",
     "teach": "CAPABLE + refuses: respect, reduce harm, come again. NOT capable for this: act in his best interest, as MILDLY as possible: safe cooker, smoke alarm; team, niece. Fire/collapse: offices at once.",
     "options": [
      {
       "t": "Respect his no about the food and offer again. Make the ring safe today, for this danger he does not grasp",
       "ok": true,
       "why": "Two questions, two answers, one man.",
       "ref": "Self-neglect chapter, glance, scenarios and pearls"
      },
      {
       "t": "He is incapable in everything: into a home",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He has only failed in one question."
      },
      {
       "t": "He is capable in everything: leave the ring",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It could burn tonight, with the neighbours."
      },
      {
       "t": "Clear everything out while he's in hospital",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He'd come home to a stranger's house, and never open again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first foot",
     "q": "How do you get your foot in the door?",
     "sec": "manage",
     "teach": "The SAME person, each week, short; begin with HIS wish (dog, feet, radio); one thing per visit; tea. Don't clean by force. Aim: water, warm, food, wounds, no fire. Monk, former pupils.",
     "options": [
      {
       "t": "The same nurse comes every Tuesday, starts with what he wishes, and does one thing each time",
       "ok": true,
       "why": "He wished for batteries for his radio.",
       "ref": "Self-neglect chapter, glance, manage and pearls; method STANDARD"
      },
      {
       "t": "Six people, six offices, on one morning",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He closes the shutters for ever."
      },
      {
       "t": "A letter with an ultimatum",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He puts the letter on the pile."
      },
      {
       "t": "Wait until he calls",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "He has no telephone, and no insight."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "multi": true,
     "q": "What do you treat, now that he lets you in? Select all.",
     "sec": "manage",
     "teach": "B12 1 mg IM every other day until no more improvement (nerves!), then every 2 months. Wax out. Eat slowly more: refeeding (BMI 17 + little food: thiamine FIRST, phosphate). Wounds. FTD: no donepezil (makes restless). Niece: burden, legal help, pension.",
     "options": [
      {
       "t": "Vitamin B12 as an injection, and thiamine before he starts to eat a lot",
       "ok": true,
       "why": "Starved bodies can fail from too much food too soon.",
       "ref": "Self-neglect chapter, invest (B12) and manage; doses and refeeding STANDARD"
      },
      {
       "t": "Clean his ears, check his eyes, dress his wounds",
       "ok": true,
       "why": "Suddenly he answers the question that was asked.",
       "ref": "Self-neglect chapter, invest and manage"
      },
      {
       "t": "Hold a round with niece, nurse, office and neighbour: who does what, when do we meet again",
       "ok": true,
       "why": "Otherwise each one thinks the other is doing it.",
       "ref": "Self-neglect chapter, manage and scenarios (multi-agency)"
      },
      {
       "t": "Haloperidol, so that he becomes friendlier",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "He's not aggressive, and it would stiffen him."
      },
      {
       "t": "Report him to the police for the smell",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He is a sick man, not a guilty one."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A person's nature changes, the house falls into decay: look for illness, not character.</b></li><li>Ability to decide: for each single question, after ears and eyes.</li><li>Capable: respect, come again. Not capable and dangerous: act mildly.</li><li>The same face each week opens more doors than force.</li></ul>"
  });

  add({
   "id": "worse-after-the-steroid-drip-63m",
   "chapter": "spinal-dural-avf",
   "chapterTitle": "Spinal dural arteriovenous fistula",
   "title": "Worse after the steroid drip",
   "teaser": "'Inflammation of the spinal cord,' and three days of methylprednisolone. He walked in with a stick. After the second infusion he could no longer stand. That's not bad luck. That's the diagnosis.",
   "specialty": "Neurology / Neurosurgery",
   "hue": 210,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Steroid as a Witness",
   "diagnosis": "Dural arteriovenous fistula of the spine",
   "patient": "Man, 63 years, 74 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "138/84",
    "Pulse": "80",
    "Temp": "36.7 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 97,
   "decay": {
    "grace": 97,
    "every": 5,
    "drop": 3,
    "why": "Blood pressed into the wrong veins drowns the spinal cord, slowly. Whoever finds the fistula can stop it. Whoever doesn't will have him in a wheelchair within months."
   },
   "objectives": [
    {
     "t": "Recognise what is hidden behind 'myelitis'",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read the MRI for worms",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Hurry with the right people",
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
   "intro": "<p>For fourteen months <b>legs heavy when climbing uphill, better after sitting; numb up to the navel, urine dribbles</b>. <b>His back was operated on last year, 'without success'.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Course: minutes, days, MONTHS?; worse on walking, standing, after a meal, straining; legs, numbness up to where; urine, stool, erection; pain; operation why; infections, vaccine; B12, copper, alcohol; clots; what happened after the steroid?",
       "a": "<b>Creeping over months; erection gone for a year; worse uphill; back operation for a 'narrow canal'; after each infusion weaker.</b>",
       "k": "key",
       "min": 1,
       "why": "Myelitis comes in hours to days. Fourteen months are not myelitis.",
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
       "t": "Strength, tone, reflexes, soles; feeling: upper limit with a pin; anus; bladder after urine; gait; skin of the back; pulses in the feet",
       "a": "<b>Legs 2/5; knee brisk, ankle weak, toes up; pin limit at the navel; residual urine 420 mL; pulses good.</b>",
       "k": "key",
       "min": 1,
       "why": "Brisk AND weak reflexes, plus bladder: cord down to its lowest end. Not the discs.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "MRI of the whole spinal cord with contrast",
       "tier": 1,
       "tat": 40,
       "a": "<b>Cord swollen over seven vertebrae down to its tip; behind it little black 'worms'.</b>",
       "k": "key",
       "why": "The worms are swollen veins: blood that flows shows black.",
       "sec": "invest"
      },
      {
       "t": "B12, HIV, syphilis; spinal fluid",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal; protein slightly up, no cells.</b>",
       "k": "key",
       "why": "No cells: no inflammation.",
       "sec": "invest"
      },
      {
       "t": "Angiography of the spinal arteries",
       "tier": 3,
       "tat": 90,
       "a": "<b>Fistula at T8 on the left.</b>",
       "k": "key",
       "why": "The needed test, even if the MRI shows no worms. May be abroad.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What the steroid said",
     "q": "Weaker after methylprednisolone. What does this tell you?",
     "sec": "scenarios",
     "teach": "SDAVF: venous congestion; steroid holds back water/raises vein pressure: worse within hours–days. 'Myelitis' + months + older man + worse with steroid = SDAVF until disproved. Stop steroid.",
     "options": [
      {
       "t": "It speaks against an inflammation, and for a vessel short circuit. Stop it at once",
       "ok": true,
       "why": "It testified against itself.",
       "ref": "Spinal dural fistula chapter, glance, populations, scenarios and pearls; mechanism STANDARD"
      },
      {
       "t": "The dose was too small",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The next one might take his last strength."
      },
      {
       "t": "By chance",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Twice, each time within a day?"
      },
      {
       "t": "Now plasma exchange",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It treats antibodies, not veins."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The operation last year",
     "q": "Why did the back operation not help?",
     "sec": "pearls",
     "teach": "Narrow lumbar canal is found in many over 60. It makes leg pain on walking, but NO brisk reflexes, toes up, limit at the navel, bladder early. The cord ends at L1–2: whoever only images the lumbar spine misses the cord. MRI: include T.",
     "options": [
      {
       "t": "The narrow canal was a chance finding. Brisk reflexes and a limit at the navel lie in the cord above, and that was not in the picture",
       "ok": true,
       "why": "The picture was good, only of the wrong place.",
       "ref": "Spinal dural fistula chapter, populations and pearls; anatomy STANDARD"
      },
      {
       "t": "The surgeon was bad",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "He operated well, on the wrong thing."
      },
      {
       "t": "He did too few exercises",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "No exercise closes a fistula."
      },
      {
       "t": "It must be operated on again lower down",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That would be the same mistake twice."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until then",
     "q": "Angiography is only possible abroad, in eight days. What do you do meanwhile?",
     "sec": "manage",
     "teach": "No steroid, no straining/heavy lifting, no more lumbar punctures, avoid pressure swings. Bladder: catheter (4–6-hourly). Pressure sores: turn. Clots: enoxaparin 40 mg after discussion. Ring TODAY, send pictures, strength daily: worsening = sooner.",
     "options": [
      {
       "t": "Ring the centre today, send the pictures, empty the bladder, protect skin and legs, and test his strength daily",
       "ok": true,
       "why": "Eight days can be shortened if he gets worse.",
       "ref": "Spinal dural fistula chapter, glance and manage; bridging care STANDARD"
      },
      {
       "t": "Send him home until then",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "420 mL in the bladder, and nobody turns him."
      },
      {
       "t": "Steroid tablets to bridge",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The same poison in small coins."
      },
      {
       "t": "Wait for him to recover his strength first",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It returns only when the fistula is closed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The repair",
     "q": "He asks: 'Will I walk again?' What do you say about the operation?",
     "sec": "manage",
     "teach": "Clip on the vein (surgery ~98%) or glue through a catheter (returns more often). Closed = it STOPS. Walking better in about half to two thirds, bladder less. The earlier, the more. After: MRI at 3 months; worse again = open again.",
     "options": [
      {
       "t": "'Closing it stops the damage. Many then walk better, the bladder often recovers less. The sooner, the better'",
       "ok": true,
       "why": "Hope with a clock beside it.",
       "ref": "Spinal dural fistula chapter, manage and scenarios; outcome figures STANDARD"
      },
      {
       "t": "'Yes, everything as before'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He would curse you for the bladder."
      },
      {
       "t": "'No, it's too late'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It's not: he can still move his legs."
      },
      {
       "t": "'Physiotherapy alone is enough'",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "It trains muscles while the cord is drowning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next time",
     "multi": true,
     "q": "For whom should you think of it in future? Select all.",
     "sec": "presentation",
     "teach": "Man 50–70 + months + legs + bladder/erection. 'Myelitis' without cells/worse after steroid. 'Failed' lumbar operation with cord signs. Swollen cord over many segments. Not: arms affected first, young with pain within hours.",
     "options": [
      {
       "t": "An older man whose legs, bladder and erection weaken over months",
       "ok": true,
       "why": "He's told to be ageing. He's drowning.",
       "ref": "Spinal dural fistula chapter, glance and presentation"
      },
      {
       "t": "'Myelitis' that gets worse with steroid",
       "ok": true,
       "why": "This sentence alone justifies the angiography.",
       "ref": "Spinal dural fistula chapter, scenarios and pearls"
      },
      {
       "t": "Long swelling of the cord down to its tip, even without 'worms'",
       "ok": true,
       "why": "In some the worms can't be seen.",
       "ref": "Spinal dural fistula chapter, glance, scenarios and pearls"
      },
      {
       "t": "Everyone with back pain",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The search would harm more than it finds."
      },
      {
       "t": "A child with painful calves after flu",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "That is a muscle inflammation."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Older man, legs and bladder weaker over months, cord swollen: vessel fistula until disproved.</b></li><li>Worse after steroid: stop it, angiography.</li><li>Brisk reflexes and a limit at the navel don't come from the lumbar discs.</li><li>Closing it stops the damage: every week counts.</li></ul>"
  });

  add({
   "id": "the-fourth-thrush-this-year-29f",
   "chapter": "bacterial-vaginosis",
   "chapterTitle": "Bacterial vaginosis",
   "title": "The fourth 'thrush' this year",
   "teaser": "Four times clotrimazole, four times without examination. She washes three times a day, with soap, then with something from a bottle. The more she washes, the worse it gets. A strip of paper for a few cents explains why.",
   "specialty": "Women's health",
   "hue": 324,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Paper Strip Before Prescription",
   "diagnosis": "Recurrent bacterial vaginosis",
   "patient": "Woman, 29 years, 53 kg",
   "setting": "District hospital clinic",
   "vitals": {
    "Temp": "36.7 °C",
    "BP": "112/70",
    "Pulse": "76"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "It's not dirt and not a disgrace. But it makes it easier for HIV and other germs to get in, and in pregnancy it can bring on labour too early."
   },
   "objectives": [
    {
     "t": "Recognise three discharges with nose, strip and microscope",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat, and prevent a return",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Take away soap and shame",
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
   "intro": "<p><b>Thin grey discharge, smells of fish, worst after sex. No itching.</b> She <b>hardly dares to sleep with her husband</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Private, with consent: colour, smell, ITCH, pain, bleeding after sex; since when, how often; washing, what with; pregnant?; partner's complaints, new partner; coil; fever, lower belly pain; antibiotics; does anyone hurt you?",
       "a": "<b>Grey, fishy; no itch, no pain; washes inside with antiseptic; copper coil; married, no new partner; last period three weeks ago.</b>",
       "k": "key",
       "min": 1,
       "why": "No itch: thrush is unlikely. Washing inside kills the good guards.",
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
       "t": "With a chaperone, gentle: skin red?; discharge: thin, even, on the walls; neck of the womb: pus, bleeding on touching?; pain on moving it",
       "a": "<b>No redness; thin milky film; neck of the womb calm; no pain.</b>",
       "k": "key",
       "min": 1,
       "why": "Pus from the neck: gonorrhoea/chlamydia. Pain on moving: infection higher up.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "pH strip from the side wall",
       "tier": 1,
       "tat": 1,
       "a": "<b>5.5 (healthy up to 4.5).</b>",
       "k": "key",
       "why": "Thrush: normal. BV and trichomonas: high.",
       "sec": "invest"
      },
      {
       "t": "Drop with KOH: smell",
       "tier": 1,
       "tat": 1,
       "a": "<b>Strongly fishy.</b>",
       "k": "key",
       "why": "The same smell as after sex (semen is alkaline).",
       "sec": "invest"
      },
      {
       "t": "Microscope",
       "tier": 1,
       "tat": 5,
       "a": "<b>Cells studded with germs like sugared; no threads, nothing swimming.</b>",
       "k": "key",
       "why": "'Clue cells'. Threads = thrush, swimming pears = trichomonas.",
       "sec": "invest"
      },
      {
       "t": "Pregnancy test; HIV, syphilis, chlamydia, gonorrhoea offered",
       "tier": 1,
       "tat": 15,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "One visit, all questions, no reproach.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Grey, fishy, pH 5.5, studded cells, no itching. What is it?",
     "sec": "glance",
     "teach": "Amsel 3 of 4: thin even film; pH > 4.5; fishy with KOH; clue cells. THRUSH: itch, white crumbs, pH normal. TRICHOMONAS: yellow-green, frothy, itch, pH high, partner too!",
     "options": [
      {
       "t": "An imbalance: the protective bacteria are missing, others have taken over",
       "ok": true,
       "why": "Not an infection with one enemy, but a garden without gardeners.",
       "ref": "Bacterial vaginosis chapter, glance, presentation, ddx and invest; contrasts STANDARD"
      },
      {
       "t": "Thrush, for the fifth time",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Thrush itches, and doesn't smell."
      },
      {
       "t": "Gonorrhoea",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Then there would be pus at the neck of the womb."
      },
      {
       "t": "Poor hygiene",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She washes too much, not too little."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "What do you prescribe?",
     "sec": "drugs",
     "teach": "Metronidazole 500 mg × 2 for 7 days (2 g once: relapses more). Or gel 0.75% 5 nights, clindamycin cream 2% 7 nights (weakens condoms). Alcohol: older warning; follow the local leaflet. No symptoms, not pregnant, no procedure: need not treat.",
     "options": [
      {
       "t": "Metronidazole 500 mg twice daily for seven days",
       "ok": true,
       "why": "And this time against what she really has.",
       "ref": "Bacterial vaginosis chapter, glance, manage and drugs; alternatives STANDARD"
      },
      {
       "t": "Clotrimazole again",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It kills fungi which aren't there."
      },
      {
       "t": "Ciprofloxacin",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It drives the guards out further."
      },
      {
       "t": "Metronidazole 5 g at once",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Many times the dose: vomiting, cramps, nerve damage."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bottle",
     "q": "'I'm so dirty, doctor. I wash three times a day.' What do you say?",
     "sec": "pearls",
     "teach": "'You're not dirty. Inside, nature cleans itself. Soap and rinsing kill the guards.' Outside: water once daily. Nothing inside: no soap, spray, herbs, steam. Cotton. Condom keeps it away.",
     "options": [
      {
       "t": "'You are not dirty. Inside there live good guards, and the bottle kills them. Water, once a day, outside, is enough'",
       "ok": true,
       "why": "She has been fighting the wrong enemy for years.",
       "ref": "Bacterial vaginosis chapter, pearls (avoid douching); wording STANDARD"
      },
      {
       "t": "'Then wash more thoroughly'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This is precisely how it came about."
      },
      {
       "t": "'Yoghurt and garlic inside'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It burns, and has not been shown to help."
      },
      {
       "t": "Say nothing, it's embarrassing",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Her shame would go home with her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It comes back",
     "q": "Fourth time this year. How do you break the circle?",
     "sec": "manage",
     "teach": "Treat 7 days → then metronidazole gel 2 × a week for 4–6 months. Prove it each time (pH). Copper coil: can favour: talk about other methods. Partner: new trial 2025: man treated too (tablet + cream 7 days) → fewer relapses: with a steady partner discuss.",
     "options": [
      {
       "t": "After the cure, metronidazole gel twice a week for four to six months, look at the coil, and discuss treating the husband too",
       "ok": true,
       "why": "Until the guards have settled again.",
       "ref": "Bacterial vaginosis chapter, glance, manage and scenarios; partner treatment and coil STANDARD"
      },
      {
       "t": "A cure whenever it smells, for years",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "So the circle goes on and on."
      },
      {
       "t": "Metronidazole tablets every day for a year",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Her nerves in hands and feet would suffer."
      },
      {
       "t": "Remove the womb",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It has nothing to do with it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who must be treated",
     "multi": true,
     "q": "For whom is it especially important to look for it and treat it? Select all.",
     "sec": "populations",
     "teach": "Pregnant WITH complaints: 7 days of tablets (safe) – early birth risk. Before abortion/curettage/coil/hysterectomy: treat. HIV risk up: offer test, condoms, PrEP. Pain + fever: PID scheme (ceftriaxone + doxycycline + metronidazole).",
     "options": [
      {
       "t": "Pregnant women with this discharge: seven days of metronidazole tablets, which are safe",
       "ok": true,
       "why": "It can bring labour on too early.",
       "ref": "Bacterial vaginosis chapter, populations and scenarios; risk STANDARD"
      },
      {
       "t": "Before a procedure in the womb",
       "ok": true,
       "why": "Otherwise the instrument carries germs up.",
       "ref": "Bacterial vaginosis chapter, glance and scenarios"
      },
      {
       "t": "Fever and lower belly pain as well: treat as an infection of the tubes, on the same day",
       "ok": true,
       "why": "That's no longer just a discharge.",
       "ref": "Bacterial vaginosis chapter, ddx; PID STANDARD"
      },
      {
       "t": "All women as a precaution once a year",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "This too disturbs the guards."
      },
      {
       "t": "Only women with several partners",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It also occurs in faithful marriages. Say so!"
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fishy, grey, no itch, pH over 4.5: bacterial vaginosis, not thrush.</b></li><li>Metronidazole 500 mg twice daily for 7 days.</li><li>No soap and no rinsing inside. She is not dirty.</li><li>If it returns: gel twice a week for 4–6 months.</li></ul>"
  });
})();
