/* Clinical Quest cases, set 584 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-boy-who-whispers-3m",
   "chapter": "recurrent-respiratory-papillomatosis",
   "chapterTitle": "Recurrent respiratory papillomatosis (RRP)",
   "title": "The boy who whispers",
   "teaser": "He's never shouted. 'Such a quiet child,' the grandmother says proudly. Since the summer he's been whistling when he breathes in, and he's got an inhaler, a blue one and an orange one. He's playing with a car on the floor and says 'brrrm'. You bend down, because you can hardly hear it. It sounds like paper.",
   "specialty": "Children and throat",
   "hue": 172,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Hears the Paper Voice",
   "diagnosis": "Warts in the voice box (recurrent respiratory papillomatosis)",
   "patient": "Boy, 3 years, 13 kg",
   "setting": "Children's clinic, JDWNRH",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "122",
    "BP": "92/56",
    "SpO2": "95%",
    "RR": "34"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A child's voice is an instrument, and hoarseness is a finding, not a character. Children who shout themselves hoarse are hoarse for a week. Whoever's been whispering for a year has something sitting on the strings. In this case it's a wart, the same virus as elsewhere, caught at birth. It isn't cancer, but it's growing in the narrowest tube of the body."
   },
   "objectives": [
    {
     "t": "Separate noise when breathing in from noise when breathing out",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Never let a hoarse child go without a look at the voice box",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Keep the airway open again and again, without a hole in the neck",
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
   "intro": "<p><b>Hoarse for a year and a half, noise when breathing IN for three months.</b> <b>'Asthma' and four times 'croup'; inhalers without effect.</b> Snores, wakes at night.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "HOARSE since when, always or sometimes?; WHISTLE breathing IN or OUT?; worse asleep/crying/lying; pauses in breathing; croup: with cold + fever? how often (> 2–3 = look!); choked (peanut!); swallowing, feeding, weight; tube in intensive care earlier (scar); MOTHER: genital WARTS in the pregnancy? first child, vaginal birth (ask her alone, without blame); inhaler effect; HPV vaccination",
       "a": "<b>Always hoarse; IN; worse when asleep; four 'croups' without fever; never choked, never a tube; first child; mother had 'little lumps down there' that went away.</b>",
       "k": "key",
       "min": 1,
       "why": "Croup without a cold, four times in a year: that isn't croup.",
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
       "t": "FROM A DISTANCE, on mother's lap: noise IN/OUT, hollow above the breastbone/ribs, nostrils; voice, cry; oxygen; blue; listen to the NECK, then the lungs; throat only gently; ears; skin: brown spots, red lump (haemangioma); weight; neck: lump; DON'T force him to lie down",
       "a": "<b>High noise breathing in, slight hollow above the breastbone; lungs clear, no whistling breathing out; voice toneless; weight on the 5th line.</b>",
       "k": "key",
       "min": 1,
       "why": "Lungs clear + noise in: the place is above the breastbone, not in the chest.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Thin camera through the nose, awake, on mother's lap",
       "tier": 2,
       "tat": 10,
       "a": "<b>Pale-pink cauliflowers on both vocal cords, gap one third open.</b>",
       "k": "key",
       "why": "A minute that would've been possible a year and a half ago.",
       "sec": "invest"
      },
      {
       "t": "Camera in anaesthetic with sample",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Wart, HPV 11, no cancer.</b>",
       "k": "key",
       "why": "Type 11 often runs a wilder course than 6. The sample rules out worse.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Clear.</b>",
       "k": "key",
       "why": "If they wander down into the lung: holes, nodules. Look once, and on complaints.",
       "sec": "invest"
      },
      {
       "t": "Oxygen while asleep",
       "tier": 1,
       "tat": 480,
       "a": "<b>Falls to 88%.</b>",
       "k": "key",
       "why": "At night the muscles go limp and the gap gets even smaller. This decides how soon.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In or out?",
     "q": "'Asthma' for a year, but he whistles when breathing in and whispers. What do you do?",
     "sec": "glance",
     "teach": "OUT = small airways (asthma). IN = THROAT/voice box. BOTH = windpipe. HOARSE in a CHILD > 3–4 WEEKS or + noise = VOICE BOX looked at, ALWAYS. CAUSES: papilloma, nodules (shouts), scar after tube, cyst, cord paralysis, foreign body, haemangioma (< 6 months). 'CROUP' without fever/> 3 × = look. INHALER without effect: doubt it.",
     "options": [
      {
       "t": "This isn't asthma: he needs a camera down the nose to look at the voice box, this week",
       "ok": true,
       "why": "The paper voice was the finding.",
       "ref": "Respiratory papillomatosis chapter, glance (hoarseness and later stridor, often treated as asthma or croup: laryngoscopy), scenarios"
      },
      {
       "t": "A stronger inhaler",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The spray flies straight past the warts."
      },
      {
       "t": "Speech therapy",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "Good later. First the strings must be free."
      },
      {
       "t": "Wait, boys speak late",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "He's speaking. Nobody hears him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "In the queue for theatre (tomorrow 8:00) he catches a cold. At night: loud noise, hollows between the ribs, 90%, frightened. What do you do?",
     "sec": "complications",
     "teach": "CALM: mother holds him SITTING, nobody pulls him, no tongue spatula, no lying down, no blood taking first. OXYGEN held in front. NEBULISED ADRENALINE 0.5 ml/kg of 1:1,000 (max 5 ml): 13 kg: 5 ml (swells down for 1–2 h). DEXAMETHASONE 0.6 mg/kg = 7.8 mg. CALL senior anaesthetist + ENT NOW: theatre at night. NO sedative. Helium if there.",
     "options": [
      {
       "t": "Leave him on his mother's lap, oxygen in front of him, nebulised adrenaline 5 ml, dexamethasone 7.8 mg, and wake the best anaesthetist and the ENT surgeon",
       "ok": true,
       "why": "Eight o'clock had just moved to three.",
       "ref": "Respiratory papillomatosis chapter, complications (airway obstruction); acute upper airway care STANDARD (APLS)"
      },
      {
       "t": "Give him midazolam, he's restless",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He's restless because he's getting no air."
      },
      {
       "t": "Lay him down and put in a tube on the ward",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "In a gap like that, with warts that bleed."
      },
      {
       "t": "Salbutamol every 20 minutes",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It isn't the lungs that are narrow."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In theatre",
     "multi": true,
     "q": "What applies to this operation, and those after it? Select all that apply.",
     "sec": "manage",
     "teach": "ONLY thin off with the shaver/laser; DON'T aim for zero: SCAR = narrow for ever; NEVER both cords in front at the same time (they grow together). ANAESTHETIC: breathing by himself, no tube through the warts. NO hole in the NECK (spreads down) unless he'd die. EXPECT: again in weeks–months, ~4–5 ×/year at first, often quiet by puberty. LASER smoke: masks N95.",
     "options": [
      {
       "t": "Remove enough to breathe, don't damage the cords underneath",
       "ok": true,
       "why": "The virus sits in healthy skin too. You can't cut it out.",
       "ref": "Respiratory papillomatosis chapter, glance (repeated airway-preserving debulking)"
      },
      {
       "t": "Avoid a hole in the neck as long as possible",
       "ok": true,
       "why": "It carries the warts down into the windpipe.",
       "ref": "Respiratory papillomatosis chapter, glance (avoid tracheostomy where possible)"
      },
      {
       "t": "Tell the parents today: 'It'll come back. We'll do it again. For many it stops later'",
       "ok": true,
       "why": "The second operation is no failure, if somebody said so before the first.",
       "ref": "Respiratory papillomatosis chapter, patho (latent virus: recurrence), overview; STANDARD"
      },
      {
       "t": "Scrape everything down to the cartilage, once and for all",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Then the voice is gone, and the wart still comes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Every five weeks",
     "q": "Half a year later he's in theatre every five weeks. What can you add?",
     "sec": "drugs",
     "teach": "MORE than 4 ×/YEAR, spreading down, quickly growing: ADD: BEVACIZUMAB (against new vessels): into the vein 5–10 mg/kg = 65–130 mg every 3–4 weeks, then wider apart: dramatic in most; pressure, protein in the urine, wound healing. HPV VACCINE (9-/4-valent) also as treatment aid: helps some. REFLUX. NO interferon any more. ABROAD: referral.",
     "options": [
      {
       "t": "Bevacizumab through a specialist centre, and the HPV vaccination",
       "ok": true,
       "why": "From every five weeks to once a year. His voice came back in the third month.",
       "ref": "Respiratory papillomatosis chapter, glance (bevacizumab for frequent recurrence; HPV vaccination), scenarios"
      },
      {
       "t": "Radiation",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Years later it makes cancer out of warts."
      },
      {
       "t": "Prednisolone daily",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It feeds the virus and slows growth."
      },
      {
       "t": "Aciclovir",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It works on herpes, not on this virus."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The mother",
     "q": "She's understood where the virus comes from. She's crying: 'So it was me.' What do you say?",
     "sec": "populations",
     "teach": "HPV: 8 out of 10 people get it; NOBODY notices. CHILDREN of mothers with warts: ONLY ~1 in 150–400 get it. CAESAREAN doesn't reliably protect: not her fault. NEXT child: risk tiny. VACCINE girls + BOYS (6, 11, 16, 18): where it's done, the illness is disappearing (Australia almost zero). HER: cervix screening. SIBLINGS: vaccinate. 'You heard that something wasn't right.'",
     "options": [
      {
       "t": "'Almost everybody carries this virus once. Nobody could've known. You didn't do anything wrong, and you brought him here'",
       "ok": true,
       "why": "Then you talk about vaccination for his sister.",
       "ref": "Respiratory papillomatosis chapter, populations (caesarean not routinely protective), bt note (HPV vaccination in the national programme)"
      },
      {
       "t": "'Yes, unfortunately, through the birth'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It's true, and it feels like a slap."
      },
      {
       "t": "'With a caesarean that wouldn't have happened'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It isn't proven, and it's cruel."
      },
      {
       "t": "Say nothing about it",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She's alone with it tonight."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Hears the paper voice.</b></li><li>A child hoarse for more than three to four weeks: look at the voice box. Always.</li><li>Noise breathing in isn't asthma. 'Croup' without a cold several times isn't croup.</li><li>Warts from HPV: remove just enough, again and again, spare the cords, no hole in the neck.</li><li>The HPV vaccine makes this illness disappear. And no mother is to blame.</li></ul>"
  });

  add({
   "id": "fits-that-only-mother-sees-6f",
   "chapter": "fabricated-induced-illness",
   "chapterTitle": "Fabricated or induced illness (FII) and perplexing presentations in children",
   "title": "Fits that only one person sees",
   "teaser": "Three medicines for epilepsy, two hospitals, a folder as thick as a brick. The girl sits in a wheelchair and draws a horse. 'She had four fits yesterday,' the mother says without looking up, and knows the milligrams by heart. When a balloon flies past outside, the girl jumps up and runs to the window. Nobody in the room says anything.",
   "specialty": "Children and protection",
   "hue": 250,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Counts Who Saw It",
   "diagnosis": "Perplexing illness story: signs of an illness reported but not seen by others",
   "patient": "Girl, 6 years, 19 kg",
   "setting": "Children's ward, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "92",
    "BP": "98/60",
    "SpO2": "99%",
    "RR": "20"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "Most parents who worry too much are simply worried, and right more often than doctors think. That's why this path begins with humility: could I have missed something? But sometimes the story and the child come apart, further each month, and in between lie medicines, tubes and a lost childhood. Then the child needs someone who doesn't accuse, but counts: who saw what, when, with their own eyes?"
   },
   "objectives": [
    {
     "t": "First look honestly for a real illness",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Gather the facts without accusing anyone",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the child, in the right order and never alone",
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
   "intro": "<p><b>'Daily fits' for three years despite three medicines.</b> <b>Six EEGs normal, no fit ever seen by staff or school.</b> Hasn't been at school for a year; the mother's asking for a feeding tube.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ONE table: date, what REPORTED, by whom, WHO ELSE SAW it?, what found; SCHOOL, grandparents, father (separately); videos; CHILD herself alone, in simple words; growth, development before; medicines: who gives, how much used up?; other hospitals; siblings: ill/dead?; MOTHER: how's she doing, own illnesses, childhood, money, alone, fear?; what does she hope for/fear?",
       "a": "<b>214 fits reported, none seen by anyone else, not even the grandmother in the same room; teacher: 'She was the fastest at running.' Child: 'Mama says I'm ill in the head.' Brother died at five months, 'suddenly'.</b>",
       "k": "key",
       "min": 1,
       "why": "The dead brother can explain two things: a mother in terror, or something worse. Both must be thought.",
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
       "t": "CHILD alone with a nurse: walk, run, play; nerves complete; weight, height curve; drowsy from medicines (too many)?; skin, bruises, injection marks; teeth; behaviour WITH and WITHOUT mother; speech; how does she eat on the ward?",
       "a": "<b>Runs, climbs, laughs; nerves normal; slightly wobbly from the medicines; eats two plates when the nurse sits beside her.</b>",
       "k": "key",
       "min": 1,
       "why": "Two plates. The feeding tube had already been ordered.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Video EEG for 5 days, day and night",
       "tier": 2,
       "tat": 7200,
       "a": "<b>Mother reports 11 fits: on the video the child's drawing or asleep; EEG normal each time.</b>",
       "k": "key",
       "why": "The fairest test there is: it can prove the mother right as well.",
       "sec": "invest"
      },
      {
       "t": "Levels of the three medicines",
       "tier": 1,
       "tat": 1440,
       "a": "<b>One far too high, one not measurable.</b>",
       "k": "key",
       "why": "Not everything's being given that's said, and one too much.",
       "sec": "invest"
      },
      {
       "t": "Sugar, salts, blood count, liver, ECG with QT",
       "tier": 1,
       "tat": 60,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Long QT makes 'fits' and dead siblings! It must be ruled out, here above all.",
       "sec": "invest"
      },
      {
       "t": "Letters from both hospitals and the school (with the reasons written down)",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Each only knew half. Nobody the whole.</b>",
       "k": "key",
       "why": "The thick folder had never been read as a whole.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First the other way round",
     "q": "Before you think of the mother at all: what do you owe the two of them?",
     "sec": "ddx",
     "teach": "FIRST: could it be REAL? Rare epilepsy, long QT (ECG!, dead sibling), faints, tics, daydreaming, movement illness, sugar low, medicines' side effects. FEAR after a DEAD child: sees danger everywhere: help, not accusation. MISUNDERSTANDING: a doctor once said 'epilepsy'. ONLY THEN: discrepancies: reported ≠ seen; everywhere the same person. TELLING signs aren't proof.",
     "options": [
      {
       "t": "An honest check whether you've missed something: video EEG, ECG because of the dead brother, medicine levels",
       "ok": true,
       "why": "If the mother's right, you'll be the first to say so.",
       "ref": "Fabricated illness chapter, subtitle (alerting signs are not proof; discrepancies), glance"
      },
      {
       "t": "Tell her to her face that she's lying",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "If you're wrong, terrible. If you're right, dangerous."
      },
      {
       "t": "A fourth medicine",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Against fits nobody's seen."
      },
      {
       "t": "The feeding tube, since the mother's asking for it",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She's just eaten two plates."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The table",
     "q": "Now you've got the video, the levels and two letters. What do you do with it?",
     "sec": "manage",
     "teach": "ONE responsible CHILDREN's doctor. CHRONICLE: date | reported by | seen by | finding. FACTS, no adjectives; quotes in quotation marks; NOT 'Munchausen' in the parents' file; confidential part protected. MEETING of everybody: ward, school, GP, nurse, SENIOR + child protection: 'What does the child really have? What does she need?' NOT alone, NOT hallway talk.",
     "options": [
      {
       "t": "Write a chronicle, who reported and who saw what, and discuss it with the senior paediatrician and child protection before anyone talks to the family",
       "ok": true,
       "why": "Eleven rows, and suddenly everybody was silent.",
       "ref": "Fabricated illness chapter, glance (one responsible paediatrician, multi-agency chronology), bt note (senior paediatrician at JDWNRH and NCWC)"
      },
      {
       "t": "Write 'Munchausen by proxy' on the front of the folder",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Mother reads it tonight and vanishes with the child."
      },
      {
       "t": "Discuss it at lunch in the canteen",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The aunt is working in the kitchen."
      },
      {
       "t": "Discharge her and hope",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The next hospital starts from the beginning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today or slowly?",
     "q": "When does the child have to be protected this very hour, without a preliminary talk with the mother?",
     "sec": "glance",
     "teach": "NOW (without warning the carer): suspicion of POISON, SUFFOCATION, tampering with drip/samples; unexplained pauses in breathing/collapse ONLY with one person; threat to leave/harm: child protection + police, 1:1 nurse at the bed, keep SAMPLES (blood, urine, drip, bottle), siblings too. OTHERWISE: slowly, planned, together. HERE: tablets too high: nurse gives ALL medicines from today.",
     "options": [
      {
       "t": "If somebody might be poisoning or suffocating her, or running away with her. Here: the nurses give all medicines from today, and someone's always in the room",
       "ok": true,
       "why": "Protection that needs no accusation.",
       "ref": "Fabricated illness chapter, subtitle (immediate serious risk: child protection procedures at once), glance"
      },
      {
       "t": "Never, one must always speak with the parents first",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Where there's poison, that sentence kills."
      },
      {
       "t": "Always, at every worry",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then nobody would ever bring their child again."
      },
      {
       "t": "When the mother cries",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She's crying because she's afraid. Listen."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The conversation",
     "q": "The team agrees: no epilepsy, no direct danger. How do you tell the parents?",
     "sec": "followup",
     "teach": "TWO people, father too, quiet; child outside with someone she likes. START with the GOOD: 'Your daughter's healthy. We've seen it day and night.' NO accusing. PLAN: 1. Medicines out one after the other over WEEKS (never abruptly: real fits!). 2. No wheelchair, no tube. 3. SCHOOL on a fixed date. 4. ONE doctor, fixed appointments. 5. HELP for the mother (dead son!). REFUSES/child in danger: child protection.",
     "options": [
      {
       "t": "'We've good news: she has no epilepsy. We'll take the medicines away step by step, she'll go to school on Monday week, and we'd like to talk with you about your son'",
       "ok": true,
       "why": "At the word 'son' she put down the folder.",
       "ref": "Fabricated illness chapter, glance (rehabilitation plan), subtitle (consensus formulation; Health and Education Rehabilitation Plan)"
      },
      {
       "t": "'You've made your child ill'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Perhaps true. The door would be shut, with the child behind it."
      },
      {
       "t": "'All three medicines stop today'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Stopped abruptly they make real fits."
      },
      {
       "t": "'We've found nothing, go home'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "'Nothing found' is the ticket to the next hospital."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Half a year later",
     "multi": true,
     "q": "How do you see whether it's going well? Select all that apply.",
     "sec": "complications",
     "teach": "GOOD: SCHOOL days counted, weight, medicines zero, no emergency visits, child LAUGHS, mother in treatment. BAD: new illness reported, new hospital, appointments cancelled, back in the wheelchair, moved: child protection AT ONCE. SIBLINGS looked at. CHILD: someone of her own to talk to: 'You're healthy.' TEAM: debrief. LONG: 3-monthly for 2 years+.",
     "options": [
      {
       "t": "Attendance list of the school",
       "ok": true,
       "why": "84 of 90 days. The best laboratory value of the year.",
       "ref": "Fabricated illness chapter, manage (rehabilitation plan), followup"
      },
      {
       "t": "Agreement with the other hospitals: they ring before they start tests",
       "ok": true,
       "why": "One phone call against folder number two.",
       "ref": "Fabricated illness chapter, subtitle (collate information from all professionals; one responsible paediatrician)"
      },
      {
       "t": "Fixed talks for the mother, about the dead boy too",
       "ok": true,
       "why": "For three years nobody had asked about him.",
       "ref": "Fabricated illness chapter, patho (carer's needs); bereavement care STANDARD"
      },
      {
       "t": "A new EEG every month to reassure the mother",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Each test says: 'Perhaps after all.'"
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Counts who saw it.</b></li><li>If story and child come apart: first check honestly whether you've missed something real, also with an ECG.</li><li>One doctor, one table: reported by whom, seen by whom. Facts, no labels, never alone.</li><li>Danger of poison or suffocation: protect at once, without warning. Otherwise a planned conversation.</li><li>Good news first: 'She's healthy.' Medicines out slowly, school, and help for the mother.</li></ul>"
  });

  add({
   "id": "the-room-with-the-open-window-58f",
   "chapter": "malignant-fungating-wounds",
   "chapterTitle": "Malignant fungating wounds",
   "title": "The room with the open window",
   "teaser": "In January the window's open. The daughter apologises before you've said anything. Inside lies a woman who's been eating alone for four months, because she can't bear her grandchildren to smell her. Everyone has talked about the cancer. Nobody about the smell.",
   "specialty": "Palliative care",
   "hue": 336,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Closes the Window",
   "diagnosis": "Open breast cancer wound with odour, discharge and bleeding",
   "patient": "Woman, 58 years, 49 kg",
   "setting": "Home visit, Trashi Yangtse",
   "vitals": {
    "Temp": "37.1 °C",
    "Pulse": "90",
    "BP": "106/64",
    "SpO2": "96%",
    "RR": "18"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "This wound won't heal. That's precisely why it can be treated so well: once healing's off the table, the way's free for what matters to her: smell, wetness, blood, pain, and a grandchild on her lap. For the worst of these there's a tablet that costs almost nothing. It's lying in every BHU. One only has to ask what's worst."
   },
   "objectives": [
    {
     "t": "Ask what's worst, and treat that first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Change a dressing without pain and blood",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Plan for a big bleed before it comes",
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
   "intro": "<p><b>Wound of 12 cm on the left breast from an advanced cancer; smells, runs, bleeds when the dressing's changed.</b> <b>Pain above all when it's changed.</b> Doesn't let anyone into the room.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "'WHAT's the worst for you?'; smell, wet clothes, blood, pain (constant/on changing), itching; sleep, food, company, shame; how is it dressed, how often, with what, who?; fever, redness; bled how much; cancer: treatment so far, hormone tablet?, what does she KNOW, what does she want?; short of breath, back pain, confused; medicines, blood thinner; ara (metronidazole!); prayers, wishes",
       "a": "<b>'The smell. I'd like to hold my grandson.' Dry gauze sticks, is torn off daily; has taken no cancer tablets since August, thought it no longer made sense.</b>",
       "k": "key",
       "min": 1,
       "why": "She said 'smell', not 'cancer'. So the plan begins with the smell.",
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
       "t": "Breathe in quietly, NO face; sit at her level; wound: size, dead tissue (yellow/black), wet, BLEEDING points, big VESSEL near (neck, armpit)?; skin around raw; spreading redness, warm = infection; maggots; arm swollen; pain 0–10; lungs, back, nerves; mood",
       "a": "<b>Grey-yellow coating, wet, three bleeding points, skin around raw; no spreading redness; arm slightly thick; 8/10 at the change, otherwise 3; no large vessel exposed.</b>",
       "k": "key",
       "min": 1,
       "why": "Coating + wet + smell = germs that live without air. That's their trademark.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Haemoglobin",
       "tier": 1,
       "tat": 20,
       "a": "<b>8.2.</b>",
       "k": "key",
       "why": "Small bleeds add up. Iron, and stop the tearing.",
       "sec": "invest"
      },
      {
       "t": "Old sample: hormone receptors?",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hormone receptor positive (letter from 2024).</b>",
       "k": "key",
       "why": "Worth gold: a tablet could make the cancer smaller even now.",
       "sec": "invest"
      },
      {
       "t": "Calcium, kidney",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "High calcium makes tired, confused, constipated and is treatable.",
       "sec": "invest"
      },
      {
       "t": "Swab of the wound",
       "tier": 2,
       "tat": 2880,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "It always grows something. Only useful when the skin around is infected.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The worst first",
     "q": "'The smell.' What do you do about it today?",
     "sec": "glance",
     "teach": "SMELL = germs without air in dead tissue. 1. RINSE: lukewarm shower/salt water (1 teaspoon/500 ml boiled) daily. 2. METRONIDAZOLE: tablet 200 mg CRUSHED on to the wound/gel 0.75% daily, 7–14 days; OR 400 mg × 2–3 by mouth (no ara; nausea). 3. HONEY/CHARCOAL layer. 4. WET dressings changed in time, bin bag outside. ROOM: air, coffee, juniper: NO perfume on top.",
     "options": [
      {
       "t": "Rinse it, sprinkle crushed metronidazole on it daily, a layer of charcoal over it, and air the room",
       "ok": true,
       "why": "On the fourth day the daughter closed the window. Because it was cold.",
       "ref": "Fungating wounds chapter, glance (odour: cleanse, metronidazole topical/oral, charcoal dressings)"
      },
      {
       "t": "Room spray and incense",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Roses over it: even worse."
      },
      {
       "t": "Cut the dead tissue out deeply",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It bleeds and never closes."
      },
      {
       "t": "Ceftriaxone for ten days",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It doesn't reach these germs well, and there's no infection of the skin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "8 out of 10",
     "multi": true,
     "q": "How do you change the dressing tomorrow so that she isn't afraid of it any more? Select all that apply.",
     "sec": "manage",
     "teach": "30–45 MIN before: MORPHINE by mouth 2.5–5 mg (or her break-through dose = 1/6 of the day's). SOAK it off: warm salt water, 10 min, NEVER tear. NON-STICK: fatty gauze/silicone, over it absorbent (nappy/pad cut to size!). SKIN: zinc/vaseline/barrier. HOLD: soft vest/net, no plasters on raw skin. SHE sets the pace, 'stop' counts. MORPHINE gel on the wound. LAXATIVE.",
     "options": [
      {
       "t": "Morphine syrup 5 mg half an hour before",
       "ok": true,
       "why": "It has to work before, not afterwards.",
       "ref": "Fungating wounds chapter, glance (pre-dressing analgesia), subtitle (short-acting opioid); start dose STANDARD (WHO)"
      },
      {
       "t": "Soak it off with warm salt water, never tear it off",
       "ok": true,
       "why": "Every torn thread was a small wound.",
       "ref": "Fungating wounds chapter, subtitle (non-adherent dressings, moisten before removal)"
      },
      {
       "t": "Greasy gauze underneath, a cut-up nappy on top, and a soft vest instead of plasters",
       "ok": true,
       "why": "It costs little and holds a whole night.",
       "ref": "Fungating wounds chapter, glance (exudate: absorbent dressings, skin barrier); low-cost alternatives STANDARD"
      },
      {
       "t": "Hydrogen peroxide, until it foams",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It burns and harms what's still healthy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "It's bleeding",
     "q": "On changing it a spot is oozing without stopping. What do you do, and what do you plan for a big bleed?",
     "sec": "complications",
     "teach": "OOZING: soft PRESSURE 10–15 min by the clock; GAUZE soaked with TRANEXAMIC ACID (500 mg/5 ml) or ADRENALINE 1:1,000 (short, 10 min); alginate; SUCRALFATE paste. TRANEXAMIC ACID 1 g × 3 by mouth (not with clots). RADIATION: 1–5 sessions: best. BIG bleed (large vessel): PLAN: DARK towels, STAY with her, MIDAZOLAM 5–10 mg under the skin/nose, don't run for the phone. Family KNOWS.",
     "options": [
      {
       "t": "Press for ten minutes with gauze soaked in tranexamic acid; for the big one: dark towels, a midazolam dose in the drawer, and somebody holds her hand",
       "ok": true,
       "why": "The daughter was shown everything. She slept better for it.",
       "ref": "Fungating wounds chapter, glance (tranexamic or adrenaline-soaked gauze; catastrophic-bleed plan), subtitle (dark towels, midazolam, stay)"
      },
      {
       "t": "Burn it with silver nitrate all over",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "A point perhaps, never the surface."
      },
      {
       "t": "Drive to hospital with the blue light, 5 hours",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She'd die on the road instead of in her bed."
      },
      {
       "t": "Not tell the family, so as not to frighten them",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then they're alone with it at three in the morning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Is there anything against the cancer?",
     "q": "Receptor positive, tablets given up in August. Is it worthwhile starting again?",
     "sec": "drugs",
     "teach": "YES: aim: SMALLER, drier, less blood; NOT healing. HORMONE positive: LETROZOLE 2.5 mg daily (after the menopause) or TAMOXIFEN 20 mg (clots!): works in 4–12 weeks. RADIATION short: blood, pain, wet: 1–5 times. CHEMO only if it suits her + goal. ASK: 'What would you like, what not?' BISPHOSPHONATE for bone pain. HONEST on time.",
     "options": [
      {
       "t": "Yes: letrozole 2.5 mg daily, one tablet with few complaints, and ask about a short radiation",
       "ok": true,
       "why": "In spring the wound was half as big. Not healed. Half.",
       "ref": "Fungating wounds chapter, subtitle (hormone therapy, palliative radiotherapy), glance; endocrine dose STANDARD (ESMO)"
      },
      {
       "t": "No, it doesn't make sense any more",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does: for the vest, the lap, the spring."
      },
      {
       "t": "A big operation with a skin flap",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "At this stage it rarely closes, and she'd spend her weeks in the ward."
      },
      {
       "t": "Strong chemotherapy, now or never",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Ask what she'd like to live for first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The grandson",
     "q": "The wound doesn't smell any more. But she still eats alone. What's missing now?",
     "sec": "overview",
     "teach": "SHAME stays longer than the smell. SAY it: 'There's nothing to smell now. I'm sitting right beside you.' TOUCH (hand). CLOTHES: she chooses, dark, loose, scarf. ONE person first, then two. CHILDREN: explain: 'Grandma has a sore, it isn't catching.' MOOD: depression treatable (mirtazapine 15 mg at night). LAMA, rituals. DAUGHTER: hours off. PLAN: where would she like to die?",
     "options": [
      {
       "t": "Sit down beside her for tea, invite the daughter and the little boy in, and explain to him that it isn't catching",
       "ok": true,
       "why": "He asked if he could see it. Then he told her about his dog.",
       "ref": "Fungating wounds chapter, glance (address the psychological burden), subtitle (body image, isolation, shame)"
      },
      {
       "t": "Leave her in peace, she wants it that way",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "She wants it because she was ashamed."
      },
      {
       "t": "Amitriptyline 100 mg at night",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Not at the start, and it doesn't replace a cup of tea."
      },
      {
       "t": "Tell the family to come only with masks",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That'd be a sentence without words."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Closes the window.</b></li><li>First ask: 'What's the worst?' Then treat exactly that.</li><li>Smell: rinse, metronidazole on the wound, charcoal. It works within days.</li><li>Painkiller half an hour before, soak it off, non-stick, absorbent. Tranexamic gauze against oozing.</li><li>Plan the big bleed with the family. And bring the grandson back into the room.</li></ul>"
  });

  add({
   "id": "my-hand-does-what-it-likes-65m",
   "chapter": "corticobasal-syndrome",
   "chapterTitle": "Corticobasal syndrome (CBS)",
   "title": "My hand does what it likes",
   "teaser": "His left hand undoes the button that the right one's just done up. He looks at it like at a badly behaved child. 'It isn't mine,' he says calmly. 'It was swapped.' The Parkinson tablets don't do anything. You put a coin in the hand, he closes his eyes, and he doesn't know what he's holding. In the other hand he recognises it at once.",
   "specialty": "Nerves",
   "hue": 236,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Puts a Coin in the Hand",
   "diagnosis": "Corticobasal syndrome",
   "patient": "Man, 65 years, 66 kg",
   "setting": "Neurology clinic, JDWNRH",
   "vitals": {
    "Temp": "36.5 °C",
    "Pulse": "72",
    "BP": "132/78",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Moving a hand takes more than strength. It needs a plan, a feeling for what it's touching, and the certainty that it's mine. All of that's drawn in the cortex, on one side for one hand. If this map's crumbling there, the hand's strong and yet useless. This illness can't be stopped. But it can be given its name, and then an awful lot changes: tablets that don't help disappear, and what helps appears."
   },
   "objectives": [
    {
     "t": "Test plan, touch and strangeness of a hand in three minutes",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Rule out the treatable twins on that one side",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Turn a diagnosis without a cure into a good plan",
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
   "intro": "<p><b>Left hand stiff, clumsy and jerky for two years; now the left leg too.</b> <b>Levodopa 600 mg a day for five months: no effect.</b> Retired mask carver.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ONE side or both?; sudden (stroke) or creeping?; what can't the hand do: button, spoon, tools (though strong)?; does it do things BY ITSELF?; jerks (on touch?); falls when?; EYES, going downstairs (PSP); levodopa: how much, how long, effect?; memory, words, behaviour; swallowing; sleep: shouts in dreams; WEEKS instead of years (prion!)?; metoclopramide, haloperidol; family; mood; job",
       "a": "<b>Creeping; can't carve, can't tie the knot, spoon misses; hand 'wanders off' and grabs his collar; jerks when touched; words sometimes missing; no dream shouting.</b>",
       "k": "key",
       "min": 1,
       "why": "Forty years of masks, and the hand's forgotten the knife. Strong, but without a plan.",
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
       "t": "PLAN: 'Show how you comb your hair, wave, hammer'; copy finger shapes; TOUCH with eyes shut: coin, key; number written on the palm; both sides touched at once: feels both?; stiff, slow; JERKS on tapping; hand rises/grabs by itself?; EYES up/down; pull test; reflexes; strength; speech; draw a clock",
       "a": "<b>Left: can't wave or comb, coin not recognised, touched on both sides feels only the right; stiff, jerks; strength full; eyes free; hand rises by itself.</b>",
       "k": "key",
       "min": 1,
       "why": "Strong, but without plan, feeling and master: that's the cortex on the right.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "MRI of the head",
       "tier": 2,
       "tat": 60,
       "a": "<b>Right parietal lobe clearly shrunken, no stroke, no tumour, no water.</b>",
       "k": "key",
       "why": "Tumour, bleeding under the skull and stroke would look just the same at the bedside. That's why the picture comes first.",
       "sec": "invest"
      },
      {
       "t": "B12, TSH, syphilis, HIV, copper (young), salts, kidney",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Rarely the cause, but healed cheaply.",
       "sec": "invest"
      },
      {
       "t": "Levodopa test, properly: up to 900–1,000 mg/day for 4–8 weeks",
       "tier": 1,
       "tat": 40320,
       "a": "<b>No change.</b>",
       "k": "key",
       "why": "Only after enough of it does 'doesn't work' count.",
       "sec": "invest"
      },
      {
       "t": "Memory and speech test",
       "tier": 1,
       "tat": 40,
       "a": "<b>Slow, words missing, memory fair.</b>",
       "k": "key",
       "why": "The starting measure. In some there's Alzheimer behind it.",
       "sec": "invest"
      },
      {
       "t": "Alzheimer markers in the nerve water (abroad)",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Not done, he decided against it.</b>",
       "k": "key",
       "why": "In about one in eight this is the reason. Discuss what it'd change.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Whose hand?",
     "q": "Strong but clumsy, a coin not recognised, does things by itself, one-sided, levodopa without effect. What are you thinking of?",
     "sec": "glance",
     "teach": "PARKINSON: tremor at rest, one-sided BUT levodopa HELPS, plan + feeling kept. CBS: ONE side, no PLAN (apraxia), touch without NAME, FOREIGN hand, jerks, stiff/bent, levodopa no. PSP: eyes down + falls backwards early. MSA: pressure, bladder. STROKE: sudden. TUMOUR/subdural: MRI. PRION: weeks. DON'T think: 'mad'/'pretending'.",
     "options": [
      {
       "t": "Corticobasal syndrome, after an MRI has ruled out tumour, bleeding and stroke",
       "ok": true,
       "why": "The map of the hand's crumbling, not the hand.",
       "ref": "Corticobasal chapter, glance (markedly asymmetric, levodopa-unresponsive, apraxia, cortical sensory loss, alien limb)"
      },
      {
       "t": "Parkinson: levodopa up to 2,000 mg",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Five months and enough of it have answered."
      },
      {
       "t": "Mental illness: 'the hand's been swapped'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He's describing precisely what he feels."
      },
      {
       "t": "Carpal tunnel syndrome",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It makes numb, not foreign."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablets away, tablets in",
     "q": "What do you do with the medicines?",
     "sec": "drugs",
     "teach": "LEVODOPA without effect after 900–1,000 mg/8 weeks: DOWN slowly over 2–3 weeks. JERKS: LEVETIRACETAM 250 mg × 2 up, or CLONAZEPAM 0.25–0.5 mg at night (falls!). BENT, painful hand: BOTULINUM; BACLOFEN 5 mg × 3 careful. MOOD: SERTRALINE/mirtazapine. PAIN: paracetamol, gabapentin. AWAY: haloperidol, METOCLOPRAMIDE, anticholinergics.",
     "options": [
      {
       "t": "Reduce levodopa slowly, levetiracetam against the jerks, and see to the bent hand with a splint and botulinum",
       "ok": true,
       "why": "One tablet fewer, one that does something.",
       "ref": "Corticobasal chapter, subtitle (poor levodopa response; clonazepam or levetiracetam for myoclonus; botulinum toxin for dystonia)"
      },
      {
       "t": "Haloperidol against the foreign hand",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It'd make him stiff as a board."
      },
      {
       "t": "Trihexyphenidyl",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Confused, constipated, no benefit."
      },
      {
       "t": "Everything stays, you never know",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Side effects without a use."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tricks for a foreign hand",
     "multi": true,
     "q": "What helps him and his wife in everyday life? Select all that apply.",
     "sec": "manage",
     "teach": "HAND: give it something to HOLD (ball, stick, cloth): then it's quiet; say aloud what it's to do; LOOK at it; hold it with the other. HEAVY cutlery, velcro, sliding shoes, bowl with a rim; ONE step at a time. FALLS: rail, no carpets. SPLINT at night, skin of the palm dry, nails short. SWALLOWING training early. SPEECH: picture cards EARLY. WIFE: not on purpose!",
     "options": [
      {
       "t": "Give the hand a wooden ball to hold: then it stops undoing buttons",
       "ok": true,
       "why": "He turned the ball himself, with the right one.",
       "ref": "Alien limb strategies STANDARD (occupational therapy); Corticobasal chapter, manage"
      },
      {
       "t": "Velcro, heavy spoon, bowl with a rim, one step at a time",
       "ok": true,
       "why": "Dignity's sometimes a question of the button.",
       "ref": "Corticobasal chapter, subtitle (physio, OT, SLT)"
      },
      {
       "t": "Explain to his wife: he isn't doing it on purpose",
       "ok": true,
       "why": "She'd slapped the hand for half a year, and been ashamed of it.",
       "ref": "Corticobasal chapter, bt note (family support); caregiver education STANDARD"
      },
      {
       "t": "Tie the hand down",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It'd get stiff, and he'd fall."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long?",
     "q": "The wife asks outside the door: 'What's coming?' He's sitting inside and can hear you. What do you do?",
     "sec": "followup",
     "teach": "BACK in, with HIM: 'How much would you like to know?' HONEST: can't be stopped, 6–8 years from the start on average, slowly; second side, falls, swallowing, speech. WHILE he can still speak: WISHES: tube?, machine?, where?, who decides?; WRITE it down. PALLIATIVE care now, not at the end. MONEY, house, field. JOY: what's still possible? VISITS every 3 months.",
     "options": [
      {
       "t": "Go back in with her, ask him how much he'd like to know, and then speak honestly with both, about his wishes too",
       "ok": true,
       "why": "He said: 'No tube. And I want to teach my grandson one more mask.'",
       "ref": "Corticobasal chapter, subtitle (palliative planning; median survival 6–8 years), bt note"
      },
      {
       "t": "Tell her in the corridor in whispers",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He's got one bad hand, but two good ears."
      },
      {
       "t": "'It'll be all right'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In a year she'd know you were lying."
      },
      {
       "t": "'We'll talk about it when the time comes'",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Then he'll no longer be able to speak."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Weeks, not years",
     "q": "The next patient: man, 61, the same foreign hand and jerks, but since FIVE WEEKS, and already confused. What's different?",
     "sec": "ddx",
     "teach": "WEEKS + jerks + confused: PRION (CJD): MRI (diffusion: bright cortex ribbon), EEG, nerve water RT-QuIC. BUT FIRST the TREATABLE: ANTIBODY brain inflammation (LGI1: sodium low, face/arm twitches), infection, HASHIMOTO, B12, medicines (lithium), non-convulsive FITS (EEG!), bleeding under the skull, tumour. CORTISONE trial if unclear. PRION: instruments, no blood donation, family.",
     "options": [
      {
       "t": "That's too fast: MRI, EEG and nerve water this week, and look above all for treatable things such as antibody inflammation",
       "ok": true,
       "why": "Speed is a finding of its own.",
       "ref": "Rapidly progressive dementia work-up STANDARD; Corticobasal chapter, ddx (CJD, tumour, stroke)"
      },
      {
       "t": "The same illness, only faster",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Then a treatable one could die undetected."
      },
      {
       "t": "Appointment in three months",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In three months he may no longer be alive."
      },
      {
       "t": "Levodopa",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Five weeks aren't Parkinson."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Puts a coin in the hand.</b></li><li>A hand that's strong but has no plan, recognises nothing and acts by itself, one-sided: corticobasal syndrome.</li><li>MRI first: tumour, bleeding and stroke can look the same.</li><li>If levodopa doesn't help despite enough of it: stop it slowly. Something in the hand calms it.</li><li>Talk about wishes while he can still speak. And if it takes weeks instead of years: hurry, something treatable may be behind it.</li></ul>"
  });

  add({
   "id": "nails-the-colour-of-old-ivory-57f",
   "chapter": "yellow-nail-syndrome",
   "chapterTitle": "Yellow nail syndrome",
   "title": "Nails the colour of old ivory",
   "teaser": "For two years she's been painting a tincture against fungus on her nails, morning and evening, like a prayer. They've stayed yellow, thick, and hardly need cutting any more: 'The last time was at Losar.' She's coming today because of something else: breathless, for the second time, water at the lung. TB, it said last time.",
   "specialty": "Lung and skin",
   "hue": 50,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Looks at the Nails Twice",
   "diagnosis": "Yellow nail syndrome with fluid on the lung",
   "patient": "Woman, 57 years, 62 kg",
   "setting": "Medical outpatient, Eastern Regional Referral Hospital, Mongar",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "88",
    "BP": "124/76",
    "SpO2": "93%",
    "RR": "24"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "In the body there's a second network besides the blood: fine channels that carry off water. If they become sluggish everywhere, the water stays standing in three places: under the nails, in the ankles, at the lung. Then three doctors treat three illnesses: a fungus, bad veins, a TB. Whoever looks at the hands while listening to the lungs sees one."
   },
   "objectives": [
    {
     "t": "Connect three findings into one illness",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Doubt a fungus and a TB nobody's proved",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Drain, clear and compress, and look for a cancer behind it",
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
   "intro": "<p><b>Breathless for six weeks; fluid on the right again.</b> <b>TB tablets for six months last year although no germ was ever found.</b> Always a blocked nose, morning phlegm, thick ankles.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "NAILS: since when, ALL twenty?, grow slowly, cuticle gone, fall off?; fungus ever PROVED?; ANKLES: evening, denting, one-sided?; COUGH, morning phlegm, infections, SINUS; fluid: analysed? germ? clear/MILKY?; TB contact, sweat, weight; SMOKING; CANCER signs: breast, bleeding, weight; joints, dry mouth; thyroid; medicines (penicillamine, bucillamine); dental/joint titanium; family",
       "a": "<b>All twenty; never tested for fungus; phlegm every morning for years; the first fluid 'yellow, many lymphocytes, no germ'; weight steady; no TB contact.</b>",
       "k": "key",
       "min": 1,
       "why": "All twenty nails at the same time: a fungus is never that tidy.",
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
       "t": "NAILS from the side: thick, arched both ways, yellow-green, NO cuticle, no half moon, loose; skin between the toes (fungus?); LEGS: back of the foot swollen, skin fold on the 2nd toe can't be lifted (lymph!); face; lungs: dull, crackles below; nose; breasts, nodes, belly; neck veins, liver; thyroid",
       "a": "<b>All nails like ivory, no cuticle; back of the feet swollen, the toe fold can't be lifted; right side dull to the middle; crackles on the left; neck veins flat; breasts normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Toe fold can't be lifted: lymph, not heart. Neck veins flat: the same verdict.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Nail clipping for fungus",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Nothing found.</b>",
       "k": "key",
       "why": "Ten minutes that make two years of tincture superfluous.",
       "sec": "invest"
      },
      {
       "t": "Fluid from the chest, with ultrasound",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Protein 4.6 (blood 7.0), LDH 210; 86% lymphocytes; ADA 14; GeneXpert empty; triglycerides 60; no tumour cells.</b>",
       "k": "key",
       "why": "Inflamed-looking, lymphocytes, but ADA 14: TB is unlikely. Not milky.",
       "sec": "invest"
      },
      {
       "t": "CT of the chest",
       "tier": 2,
       "tat": 60,
       "a": "<b>Widened airways at the bottom on both sides; fluid; no lump, no nodes.</b>",
       "k": "key",
       "why": "Widened airways: that's where the morning phlegm comes from.",
       "sec": "invest"
      },
      {
       "t": "Breast X-ray, blood count, protein electrophoresis, TSH, rheumatoid factor",
       "tier": 2,
       "tat": 10080,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Sometimes a cancer or a rheumatic illness is behind it. Look once, properly.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound, albumin, urine",
       "tier": 1,
       "tat": 60,
       "a": "<b>Normal; 4.1; no protein.</b>",
       "k": "key",
       "why": "Heart, liver and kidney: the three usual makers of water are innocent.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One or three?",
     "q": "Yellow nails, thick feet, fluid at the lung, sinus. Three specialists' names are already on her card. What do you think?",
     "sec": "glance",
     "teach": "TRIAD: YELLOW slow nails + LYMPH swelling + LUNG (fluid, widened airways, cough) ± SINUS. Nails + ONE more is enough; all three only in ~half. FUNGUS: single nails, crumbly, skin too, PROVE it before tablets. PSORIASIS: pits. SMOKER: only 2 fingers yellow. GREEN: pseudomonas. FLUID, both/again, lymphocytes, ADA LOW: not TB.",
     "options": [
      {
       "t": "Yellow nail syndrome: one illness of the lymph channels that shows itself in three places",
       "ok": true,
       "why": "The card had three names. Now one.",
       "ref": "Yellow nail syndrome chapter, glance (nails with leg swelling, chronic cough or effusion), subtitle"
      },
      {
       "t": "Fungus, vein weakness and TB",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Three diagnoses, none of them proved."
      },
      {
       "t": "Heart failure: water tablets",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Neck veins flat, heart normal."
      },
      {
       "t": "Liver illness",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "With an albumin of 4.1 that's unlikely."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "TB again?",
     "q": "The houseman: 'Lymphocytes in the fluid: here that's TB. Tablets for another six months, to be safe.' What do you say?",
     "sec": "pearls",
     "teach": "BHUTAN: TB is the most common cause of lymphocyte fluid: right to think of. HERE against: ADA 14 (< 40: mostly rules it out), GeneXpert empty, 6 months of tablets without effect, no fever/weight, other explanation. IF in doubt: PLEURA sample (camera/needle): 80–90%. OTHER lymphocyte fluids: LYMPHOMA, cancer, rheumatic, after bypass, chyle. HEPATITIS from tablets: harm.",
     "options": [
      {
       "t": "'A good thought, but ADA 14, no germ, and six months have changed nothing. If a doubt remains we'll take a sample of the pleura, not tablets'",
       "ok": true,
       "why": "'To be safe' can also be unsafe: the liver has to go along with it.",
       "ref": "Yellow nail syndrome chapter, bt note (TB effusion must still be excluded), invest; ADA STANDARD"
      },
      {
       "t": "'All right, better too much than too little'",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Better right than too much."
      },
      {
       "t": "'TB doesn't exist here any more'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does. That's why we looked."
      },
      {
       "t": "'Then moxifloxacin on its own'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "That would breed resistant TB if it was TB after all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What helps her?",
     "multi": true,
     "q": "No tablet heals the channels. What do you do for lung, legs and nose? Select all that apply.",
     "sec": "manage",
     "teach": "FLUID: drain when short of breath (≤ 1–1.5 L); AGAIN AND AGAIN: stick the lung on (TALC) or a permanent thin drain. WIDE airways: phlegm out daily 2 × 15 min (positions, blow bottle), HYPERTONIC salt; antibiotic 14 days when it flares up; ≥ 3/year: AZITHROMYCIN 250 mg × 3/week (first: ECG, TB-like germs excluded). LEGS: compression, exercise, skin care, no cracks. NOSE: salt rinse. VACCINES.",
     "options": [
      {
       "t": "Drain the fluid now, and if it keeps coming back, stick the lung to the chest wall",
       "ok": true,
       "why": "The second time was a warning, the third gets a plan.",
       "ref": "Yellow nail syndrome chapter, subtitle (pleural drainage; pleurodesis for recurrent effusions)"
      },
      {
       "t": "Show her how to bring up the phlegm for fifteen minutes in the morning and evening",
       "ok": true,
       "why": "A bottle, a tube, a little water.",
       "ref": "Yellow nail syndrome chapter, subtitle (airway clearance), glance (treat bronchiectasis)"
      },
      {
       "t": "Compression stockings, skin care, rinse the nose with salt water",
       "ok": true,
       "why": "Three small things for one sluggish system.",
       "ref": "Yellow nail syndrome chapter, glance (compression for lymphoedema; treat sinusitis)"
      },
      {
       "t": "Furosemide 80 mg daily",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Lymph isn't salt water. It doesn't obey the kidney."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And the nails?",
     "q": "'Can one do anything about it? People think I'm dirty.' What do you say honestly?",
     "sec": "conflicts",
     "teach": "HONEST: weak evidence. VITAMIN E 1,000–1,200 units daily for 6 months (bleeding with warfarin!) helps some; ± FLUCONAZOLE pulses (cases only). IMPROVES in up to 1 of 2–3 BY ITSELF or when the lung's better. KEEP short, file, moisturise; POLISH is allowed. TINCTURE stop. NOT terbinafine 'on suspicion' (liver). 'It isn't dirt and isn't catching.'",
     "options": [
      {
       "t": "'It isn't dirt and it isn't catching. Vitamin E helps some people; it's worth a try for half a year. You may stop the tincture, and polish is allowed'",
       "ok": true,
       "why": "Next time she came with ten red nails.",
       "ref": "Yellow nail syndrome chapter, subtitle (vitamin E may improve nails, case-level evidence; can resolve spontaneously), drugs"
      },
      {
       "t": "'Terbinafine for a year'",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Against a fungus that isn't there."
      },
      {
       "t": "'We'll pull them all out'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "They'd only grow back just as yellow."
      },
      {
       "t": "'Nails aren't important'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "They are to her. She said so."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Keep looking",
     "q": "What do you write in her follow-up plan, and what would change everything?",
     "sec": "followup",
     "teach": "CANCER can be behind it, sometimes months later: breast, lung, lymphoma, gallbladder: history + examination every 6 months, age-appropriate screening. ALARM: weight, blood, node, fluid BLOODY, one-sided growing: CT + sample. LUNG: blow test yearly, phlegm culture. FLUID: phone if breathless. FILE: 'Fluid known: yellow nail syndrome, ADA 14, no TB'. LEG red + hot: ERYSIPELAS: antibiotic same day.",
     "options": [
      {
       "t": "Check-ups every half year with an eye on cancer, a clear note 'no TB, known cause', and come at once with weight loss, blood or a red hot leg",
       "ok": true,
       "why": "So that nobody begins the third round of TB tablets.",
       "ref": "Yellow nail syndrome chapter, glance (exclude underlying cancer), subtitle (associations: malignancy, autoimmune disease)"
      },
      {
       "t": "Discharge her, it's harmless",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Mostly. Mostly isn't always."
      },
      {
       "t": "A CT every month",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "That's radiation as a remedy for fear."
      },
      {
       "t": "Preventive TB tablets for ever",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Against an illness she hasn't got."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Looks at the nails twice.</b></li><li>All nails yellow, thick, without cuticles and hardly growing, with thick feet, cough or fluid at the lung: one illness.</li><li>Prove a fungus before treating it. And a TB too: ADA low and no germ argue against it.</li><li>Drain, clear the phlegm, compress, rinse the nose. If the fluid keeps coming: stick the lung on.</li><li>Look for a cancer behind it, and write the cause clearly on the card.</li></ul>"
  });
})();
