/* Clinical Quest cases, set 541 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: before you act, one more question.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-gas-bubble-and-the-pass-67f",
   "chapter": "macular-hole-epiretinal-membrane",
   "chapterTitle": "Macular hole and epiretinal membrane",
   "title": "The gas bubble and the pass",
   "teaser": "The operation on her eye went well. A gas bubble presses the tiny hole shut. Now her son wants to drive her home, over a pass of 3,100 metres. Up there every bubble grows. Even the one inside an eye that can't give way.",
   "specialty": "Eye medicine",
   "hue": 206,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "No Pass with a Bubble",
   "diagnosis": "Macular hole, operated on with gas in the eye",
   "patient": "Woman, 67 years, 55 kg",
   "setting": "National referral hospital eye ward",
   "vitals": {
    "BP": "134/78",
    "Pulse": "72",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The bubble that heals her can blind her in one hour on a mountain road. Nobody on the ward has mentioned it, for the road isn't in the operation note."
   },
   "objectives": [
    {
     "t": "Recognise the middle that is missing",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Think of height, flight and anaesthesia when gas is in the eye",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Act right when it hurts at the pass",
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
   "intro": "<p><b>For two months the middle of the right eye was missing, and door frames were crooked.</b> <b>Operated on yesterday, gas in the eye.</b> Home is <b>a day's drive away over a pass</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ONE eye at a time! crooked lines, hole in the middle, since when; sudden/creeping; other eye; diabetes, injury, earlier operation; flashes, curtain; which gas, when, how much; how home, how high, how long; is an operation planned (laughing gas!); lie face down: possible? neck, breath; glaucoma; blood thinner",
       "a": "<b>Noticed when she covered the left eye by chance; sulfur hexafluoride (SF₆) yesterday; bus tomorrow; no glaucoma.</b>",
       "k": "key",
       "min": 1,
       "why": "As long as both eyes are open the good one hides the hole.",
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
       "t": "Each eye: vision, Amsler grid; now: pain, redness, pressure in the eye, bubble (level line), cornea clear?",
       "a": "<b>Before the operation 6/60 right, 6/9 left; today: hand movements (normal with gas), no pain, pressure 18.</b>",
       "k": "key",
       "min": 1,
       "why": "With gas everything is blurred. Pain isn't part of it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Amsler grid at home and in clinic",
       "tier": 1,
       "tat": 3,
       "a": "<b>Lines bend towards the middle, a gap in the centre.</b>",
       "k": "key",
       "why": "One sheet of paper on the fridge finds the second eye early.",
       "sec": "invest"
      },
      {
       "t": "OCT (layer picture)",
       "tier": 1,
       "tat": 15,
       "a": "<b>Before: hole through the whole thickness, 380 µm.</b>",
       "k": "key",
       "why": "Tells hole, thin skin and wet macular degeneration apart.",
       "sec": "invest"
      },
      {
       "t": "Eye pressure, daily at first",
       "tier": 1,
       "tat": 5,
       "a": "<b>18 mmHg.</b>",
       "k": "key",
       "why": "Gas, steroid drops and height all push it up.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What was it",
     "q": "Lines bend, and the middle is missing in ONE eye. What does it need?",
     "sec": "glance",
     "teach": "Within days to eye clinic, OCT: HOLE (operate, 80–90% close; the sooner the better), SKIN on the retina (watch if mild), WET macular degeneration (injection within days!), diabetes, vein. Don't guess 'age'. Test each eye by itself.",
     "options": [
      {
       "t": "An OCT picture soon: a macular hole can be closed, and wet macular degeneration needs an injection within days",
       "ok": true,
       "why": "'Crooked' always means the middle of the retina.",
       "ref": "Macular hole chapter, glance, ddx, invest and pearls; urgency STANDARD"
      },
      {
       "t": "New glasses",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "No glass fills a hole in the retina."
      },
      {
       "t": "Cataract, wait",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It blurs, but doesn't bend door frames."
      },
      {
       "t": "Eye vitamins, come in a year",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "A year makes a small hole a large one."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bus tomorrow",
     "q": "Tomorrow the bus goes over the pass at 3,100 m. What do you say?",
     "sec": "populations",
     "teach": "NO climb with gas: outside pressure falls → bubble grows → eye pressure shoots up → artery closed → blind. SF₆ ~2–3 weeks, C₃F₈ ~6–8 weeks until gone; doctor looks and releases her. No flight (Paro–Bangkok!). Stay in town: guest house, relative. Oil in the eye: no such ban.",
     "options": [
      {
       "t": "No. Only when the bubble has gone, and the eye clinic has confirmed it: about two to three weeks with this gas",
       "ok": true,
       "why": "The ward finds her a room near the hospital.",
       "ref": "Macular hole chapter, populations, scenarios and pearls; gas duration STANDARD"
      },
      {
       "t": "Yes, if she lies face down in the bus",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The bubble grows, whichever way she lies."
      },
      {
       "t": "Yes, but by plane, that's quicker",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "There too the pressure falls."
      },
      {
       "t": "Yes, with sunglasses",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Light isn't the danger, height is."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The telephone",
     "q": "Another patient went after all. He rings from the pass: terrible pain in the operated eye, he's vomiting, everything black. What do you say?",
     "sec": "pearls",
     "teach": "DOWN at once, the way that descends FASTEST, however long; sit; acetazolamide 500 mg (if there, no sulfa anaphylaxis/kidney failure) + timolol drops; ring the eye surgeon: let out gas. Minutes count (retina ~90 min). No rest up there.",
     "options": [
      {
       "t": "'Turn round and go down at once, don't wait.' And inform the eye surgeon that the pressure must be let out",
       "ok": true,
       "why": "Every hundred metres down makes the bubble smaller.",
       "ref": "Macular hole chapter, scenarios and pearls (pain, IOP spike); emergency steps STANDARD"
      },
      {
       "t": "'Rest up there until the pain goes'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Up there it won't go, but his sight will."
      },
      {
       "t": "'Paracetamol, and drive on'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It takes the pain, not the pressure."
      },
      {
       "t": "'Laughing gas is available in the health unit'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It'd blow up the bubble even further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bracelet",
     "q": "In five days she's to have a tooth or gallbladder operation under anaesthesia. What must the anaesthetist know?",
     "sec": "populations",
     "teach": "NITROUS OXIDE (laughing gas) goes into the bubble → pressure ×: blind. WRISTBAND: 'Gas in the eye until …, no altitude, no flight, no nitrous oxide.' Keep on until the clinic removes it. Steroid drops: pressure check. Face down 3–7 days as told, drops.",
     "options": [
      {
       "t": "Gas in the eye: no laughing gas. And she wears a bracelet with it until the bubble is gone",
       "ok": true,
       "why": "In an accident she can't tell him herself.",
       "ref": "Macular hole chapter, populations (nitrous oxide); wristband STANDARD"
      },
      {
       "t": "Nothing, it's a different organ",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The gas finds every hollow space."
      },
      {
       "t": "That she has a cataract",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It's coming, but it doesn't change the anaesthesia."
      },
      {
       "t": "Only that she's 67",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "What he needs to know isn't on her birth certificate."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "What do you give her for the next months? Select all.",
     "sec": "manage",
     "teach": "Bubble: dark line that sinks, breaks into small ones, gone. AT ONCE: pain, red, worse, flashes, curtain, pus. Sight: 3–6 months improves, mostly not 6/6. CATARACT follows in 1–2 years: operable. Other eye: Amsler weekly (~10% too). No driving with gas/one eye.",
     "options": [
      {
       "t": "Pain, redness, flashes or a curtain: at once, at night too",
       "ok": true,
       "why": "Pressure, infection, detachment: three thieves in a hurry.",
       "ref": "Macular hole chapter, manage, complications; alarm list STANDARD"
      },
      {
       "t": "Look at the grid every week with the OTHER eye",
       "ok": true,
       "why": "The second hole will be small when it's found.",
       "ref": "Macular hole chapter, invest (Amsler); fellow-eye checks STANDARD"
      },
      {
       "t": "Tell her that a cataract will probably follow, and can be operated on",
       "ok": true,
       "why": "Otherwise she'll think the operation failed.",
       "ref": "Macular hole chapter, manage"
      },
      {
       "t": "Rub the eye when it itches",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The wound isn't healed yet."
      },
      {
       "t": "If she sees well after a week she may stop the drops",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "The drops guard against what one can't see."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Crooked lines or a missing middle in one eye: eye clinic within days, OCT.</b></li><li>Gas in the eye: no pass, no flight, no laughing gas, until the clinic says so.</li><li>Pain at altitude: go down at once.</li><li>Cover one eye at a time: that's how one finds it early.</li></ul>"
  });

  add({
   "id": "three-harmless-tablets-81f",
   "chapter": "anticholinergic-burden",
   "chapterTitle": "Anticholinergic burden and drug-induced cognitive harm",
   "title": "Three harmless tablets",
   "teaser": "One for sleep. One for the bladder. One for the runny nose. Each harmless, each from a different doctor. For two weeks she's been calling her daughter by her dead sister's name. 'Dementia,' says the family. Count before you believe it.",
   "specialty": "Older people",
   "hue": 286,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Add Them Up",
   "diagnosis": "Confusion from the sum of anticholinergic medicines",
   "patient": "Woman, 81 years, 44 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "102",
    "BP": "138/80",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If the word 'dementia' is written today, a fourth tablet will follow tomorrow. Then nobody will ever again look for the three."
   },
   "objectives": [
    {
     "t": "Ask since when, before giving a name",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Count the load, and look at the bladder",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop in the right order",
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
   "intro": "<p><b>Confused for two weeks, worst in the evening, fell twice, hasn't had a stool for eight days.</b> Takes <b>amitriptyline, oxybutynin and chlorphenamine</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since WHEN, how quickly, good and bad hours; how was she a month ago (cooked, counted money?); ALL boxes on the table, also cold remedies, sleeping aids; newest tablet; stool, urine, dry mouth, sight; falls, head; fever, cough; pain; alcohol; mood; stiff, sees figures",
       "a": "<b>A month ago she ran the shop; amitriptyline 50 mg for a year; oxybutynin for five weeks; chlorphenamine × 3 for three weeks.</b>",
       "k": "key",
       "min": 1,
       "why": "From shopkeeper to confused in two weeks: that's delirium, not dementia.",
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
       "t": "4AT: awake, place, months backwards, fluctuating; tongue, armpits (dry?), pupils, bowel sounds; BLADDER: tap, scan; rectum; heart; pressure lying/standing; head, hip; stiffness",
       "a": "<b>4AT 7; tongue like leather, pupils wide; dull up to the navel; rectum full; falls by 24 mmHg on standing.</b>",
       "k": "key",
       "min": 1,
       "why": "Dry, wide, fast, full, muddled: five from one sentence.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bladder scan",
       "tier": 1,
       "tat": 5,
       "a": "<b>820 mL.</b>",
       "k": "key",
       "why": "A full bladder alone can muddle an 81-year-old.",
       "sec": "invest"
      },
      {
       "t": "Sugar, sodium, creatinine, calcium, blood count, TSH, urine",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sodium 134; creatinine 1.5 (0.8 before); the rest normal.</b>",
       "k": "key",
       "why": "The dammed-up bladder presses on her kidneys.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>104, QRS 96, QTc 455.</b>",
       "k": "key",
       "why": "QRS under 100: no poisoning by amitriptyline. Good before each change.",
       "sec": "invest"
      },
      {
       "t": "Head CT: blood thinner, head injury, one side weak, or not better",
       "tier": 2,
       "tat": 20,
       "a": "<b>Not needed today.</b>",
       "k": "key",
       "why": "If she isn't better in days: yes.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dementia or not",
     "q": "The family says 'dementia'. What speaks against it?",
     "sec": "presentation",
     "teach": "DELIRIUM: days–weeks, fluctuates, attention gone, body signs, reversible. DEMENTIA: months–years, awake. Test for dementia not in delirium: earliest ~4–8 weeks after. Load causes: confusion, falls, constipation, retention, blurred sight.",
     "options": [
      {
       "t": "Two weeks ago she ran a shop. So quick, varying through the day, with a dry mouth and a full bladder: that's delirium from a cause",
       "ok": true,
       "why": "The cause lies on the kitchen table, in three boxes.",
       "ref": "Anticholinergic burden chapter, glance, presentation and ddx; delirium contrast STANDARD"
      },
      {
       "t": "Nothing, she's 81",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Age does it in years, not in two weeks."
      },
      {
       "t": "That she knows her name",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Many with dementia do too."
      },
      {
       "t": "That she's cheerful",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A cheerful mood proves neither of them."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Count",
     "q": "Amitriptyline, oxybutynin, chlorphenamine. How do you count the load?",
     "sec": "glance",
     "teach": "ACB score: each strong one = 3: 3 + 3 + 3 = 9. From 3 it matters. Also: promethazine, hyoscine, trihexyphenidyl, paroxetine, olanzapine/clozapine (3); weak 1: codeine, furosemide, digoxin... Cetirizine 1. Every new sign in an old person: a tablet until disproved.",
     "options": [
      {
       "t": "Three points each, altogether nine. From three it already matters",
       "ok": true,
       "why": "None alone was the culprit. All three were.",
       "ref": "Anticholinergic burden chapter, glance; scoring examples STANDARD"
      },
      {
       "t": "Each is within the normal dose, so all is well",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Normal times three isn't normal."
      },
      {
       "t": "Only amitriptyline counts",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The bladder tablet and the cold tablet count just the same."
      },
      {
       "t": "One counts only from five drugs",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Three were enough to cloud her mind."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "820 mL in the bladder, stool for eight days, muddled. What do you do today?",
     "sec": "manage",
     "teach": "Catheter: empty (record mL; watch for lots of urine after), 24–72 h, then trial without. Enema/macrogol. Fluids. STOP oxybutynin + chlorphenamine TODAY; amitriptyline 50 → 25 → 10 → 0 over ~2–4 weeks (abrupt: sleepless, nausea). Glasses, hearing aid, daughter, light. No haloperidol by routine.",
     "options": [
      {
       "t": "Empty the bladder with a catheter, clear the bowel, stop oxybutynin and chlorphenamine today, reduce amitriptyline in steps",
       "ok": true,
       "why": "After three days she calls her daughter by her name.",
       "ref": "Anticholinergic burden chapter, manage, scenarios and pearls; catheter and taper times STANDARD"
      },
      {
       "t": "Diazepam, so she sleeps",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It'd put a fourth veil over three."
      },
      {
       "t": "Stop amitriptyline at once as well",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "After a year the body reacts with nausea and sleepless nights."
      },
      {
       "t": "Donepezil against dementia",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It pulls on the same rope from the other side."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What instead",
     "q": "'But she can't sleep, her bladder leaks, her nose runs!' What do you offer instead?",
     "sec": "drugs",
     "teach": "SLEEP: get up at the same time, light, no nap > 30 min, CBT-I. BLADDER: toilet by the clock, pads, constipation solved, vaginal oestrogen, mirabegron 25–50 mg (pressure!). NOSE: salt water, steroid spray; cetirizine 5 mg (kidney). NERVE PAIN: gel/gabapentin low. Mood: sertraline.",
     "options": [
      {
       "t": "Fixed times and daylight for sleep, toilet by the clock (mirabegron if need be), salt water and a nasal spray",
       "ok": true,
       "why": "Each complaint gets an answer, none a fog.",
       "ref": "Anticholinergic burden chapter, glance, manage, drugs and scenarios; doses STANDARD"
      },
      {
       "t": "Promethazine instead of chlorphenamine",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The same veil in another colour."
      },
      {
       "t": "Solifenacin instead of oxybutynin",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "A cousin. The load remains."
      },
      {
       "t": "Nothing, she must put up with it",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then in a week the boxes will be back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "So that it stays",
     "multi": true,
     "q": "How do you prevent the next one? Select all.",
     "sec": "pearls",
     "teach": "ONE list, one doctor; stop date on each new drug; show every box, also from the shop. Memory test after 6–8 weeks. Falls, bones. CASCADE: donepezil → leaks → oxybutynin. Letter with 'no anticholinergics'. Kidney value in 1 week.",
     "options": [
      {
       "t": "One list of all medicines, seen by one doctor, with a reason and an end date for each",
       "ok": true,
       "why": "Three doctors never saw the same table.",
       "ref": "Anticholinergic burden chapter, manage and pearls; single list STANDARD"
      },
      {
       "t": "Also ask about cold and sleep remedies from the shop",
       "ok": true,
       "why": "Nobody calls them 'medicine'.",
       "ref": "Anticholinergic burden chapter, invest and pearls (OTC)"
      },
      {
       "t": "Test her memory in six to eight weeks, when the fog has lifted",
       "ok": true,
       "why": "Only then does one see what lay underneath.",
       "ref": "Anticholinergic burden chapter, ddx; retest timing STANDARD"
      },
      {
       "t": "Write 'dementia' in the file now",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "This word is never deleted again."
      },
      {
       "t": "Keep the tablets in the house for bad nights",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "The first bad night would come soon."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Old and suddenly confused, dry, constipated, full bladder: add up the medicines.</b></li><li>Amitriptyline, oxybutynin, chlorphenamine, promethazine: 3 points each. From 3 it matters.</li><li>Empty bladder, clear bowel, stop. Amitriptyline in steps.</li><li>Judge memory only weeks later.</li></ul>"
  });

  add({
   "id": "the-knife-in-the-drawer-24f",
   "chapter": "perinatal-anxiety",
   "chapterTitle": "Perinatal anxiety, tokophobia and birth trauma",
   "title": "The knife in the drawer",
   "teaser": "She's locked all the knives away and no longer carries her baby down the stairs. She only whispers it at the third visit: 'I keep seeing myself throwing him down.' Now you decide in a second: police, psychiatry, or a hand on her arm.",
   "specialty": "Mental health / Obstetrics",
   "hue": 324,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "A Thought Is Not a Wish",
   "diagnosis": "Obsessive-compulsive disorder after birth, with intrusive thoughts",
   "patient": "Woman, 24 years, 52 kg, five weeks after birth",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "112/70",
    "Pulse": "92",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If you take fright, she'll never tell anyone again. If you overlook the other illness, which looks similar from afar, both could be dead tomorrow."
   },
   "objectives": [
    {
     "t": "Ask so that she can answer",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell a tormenting thought from a real danger",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat without taking her milk or her child away",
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
   "intro": "<p><b>Hardly sleeps, checks his breath twenty times a night, no longer bathes him alone.</b> The baby is <b>clean, loved and gaining weight</b>. Her husband thinks <b>she doesn't want the child</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alone, calm: 'Many mothers have frightening thoughts. You too?' What; does it FRIGHTEN her, does she fight it?; what does she do so it doesn't happen; ever wanted to?; VOICES, commands, beliefs about the baby, little sleep without tiredness, racing (psychosis!); suicide; mood; birth: how was it, flashbacks; earlier OCD/bipolar; family; violence at home; alcohol",
       "a": "<b>Images horrify her, she'd rather die than hurt him; hides knives; no voices; no wish to die; hardly sleeps because she checks; counted steps even as a girl.</b>",
       "k": "key",
       "min": 1,
       "why": "Horror + avoiding = OCD. Calm conviction = danger.",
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
       "t": "Mother with the baby: look, hold, feed; is she oriented, quick, dishevelled, suspicious; thyroid, pulse, tremor; pale; baby: weight, skin, awake",
       "a": "<b>Tender, only shy of the stairs; clear in her mind; baby +210 g a week.</b>",
       "k": "key",
       "min": 1,
       "why": "The baby's weight curve is a witness.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "GAD-7, EPDS (question 10: self-harm!)",
       "tier": 1,
       "tat": 10,
       "a": "<b>17 of 21; 14; question 10: never.</b>",
       "k": "key",
       "why": "High anxiety. Always read question 10 aloud.",
       "sec": "invest"
      },
      {
       "t": "TSH, Hb, ferritin",
       "tier": 1,
       "tat": 10,
       "a": "<b>2.0; 10.9; 18.</b>",
       "k": "key",
       "why": "A racing thyroid or iron deficiency can do part of it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which is it",
     "q": "She sees images of throwing him down, is horrified, and avoids the stairs. How dangerous is it?",
     "sec": "glance",
     "teach": "INTRUSIVE THOUGHTS: ~half of all new mothers know them; OCD: tormenting + rituals/avoiding. They're AGAINST her will: no increased danger to the child. ~1 in 5 women has a perinatal anxiety disorder.",
     "options": [
      {
       "t": "She has obsessive thoughts. They horrify her because she loves him. She isn't a danger to him",
       "ok": true,
       "why": "A thought that frightens her isn't a wish.",
       "ref": "Perinatal anxiety chapter, glance, presentation; frequency STANDARD"
      },
      {
       "t": "Very: take the child away today",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It'd confirm her worst fear, and harm both."
      },
      {
       "t": "She's a bad mother",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A bad one doesn't lock the knives away."
      },
      {
       "t": "It's a spirit, no illness",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A ritual may help too, but treatment works."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other one",
     "q": "Room two: ten days after birth, hasn't slept for three nights and isn't tired, talks without pause, and says calmly: 'The baby isn't mine, it's been exchanged. I must send it back.' What now?",
     "sec": "ddx",
     "teach": "POSTPARTUM PSYCHOSIS (1–2/1,000, mostly within 2 weeks, bipolar): EMERGENCY: never alone, never alone with the baby; ward TODAY; exclude infection, thyroid, eclampsia, clot in the brain; antipsychotic (olanzapine 5–10 mg), lithium by specialist. Suicide + child at risk. Prognosis good.",
     "options": [
      {
       "t": "Emergency: don't leave her alone, the baby with a relative, psychiatry today",
       "ok": true,
       "why": "Here the belief is calm and certain. That's precisely the danger.",
       "ref": "Perinatal anxiety chapter, ddx (psychosis); emergency care STANDARD"
      },
      {
       "t": "The same: hand on her arm and an appointment",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By tomorrow it could be too late."
      },
      {
       "t": "A sleeping tablet and home",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She'd be alone there with him."
      },
      {
       "t": "Leave her in peace, she's tired",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She isn't tired. That's the sign."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Your sentence",
     "q": "What do you say to our patient, in the first ten seconds?",
     "sec": "manage",
     "teach": "Calm, no shock: 'Thank you for telling me. Many mothers have such images. It's called OCD. It's treatable. You won't lose your child.' Don't ask to 'promise'; no knives ban: avoiding feeds it. With husband, if she agrees.",
     "options": [
      {
       "t": "'Thank you for telling me. Many mothers know such images. It's an illness, it can be treated, and nobody will take your child away'",
       "ok": true,
       "why": "She breathes out for the first time in five weeks.",
       "ref": "Perinatal anxiety chapter, glance (reassure, thoughts ≠ intent); wording STANDARD"
      },
      {
       "t": "'I must report this'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She'd never speak again, and nothing's happened."
      },
      {
       "t": "'Just don't think about it'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Try not to think of a blue elephant."
      },
      {
       "t": "'Then don't hold him alone any more'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "This is how the illness grows."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treatment",
     "q": "She's breastfeeding. How do you treat her?",
     "sec": "drugs",
     "teach": "CBT with EXPOSURE (ERP): approach stairs + knives step by step, WITHOUT ritual; fast-track. SERTRALINE 50 mg in the morning → 100–200 (OCD needs more, 6–12 weeks); goes into milk only in traces. First 2 weeks restless: call. No diazepam as routine. Iron.",
     "options": [
      {
       "t": "Therapy in which she goes down the stairs again step by step with him, and sertraline 50 mg. She may go on breastfeeding",
       "ok": true,
       "why": "In week eight she bathes him alone, and sings.",
       "ref": "Perinatal anxiety chapter, glance, manage and drugs; dose and time course STANDARD"
      },
      {
       "t": "Wean him so she can take tablets",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Sertraline gets into the milk hardly at all."
      },
      {
       "t": "Diazepam three times a day",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Mother and child would be drowsy, and the fear stays."
      },
      {
       "t": "Take leave of it by herself, it passes",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "For many it doesn't pass by itself."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The house",
     "multi": true,
     "q": "What do you do for the family? Select all.",
     "sec": "populations",
     "teach": "Husband: explain; HE sleeps in the other room/gives one bottle or brings the child: 4–5 h block of sleep. No checking FOR her. Fathers ill too: ask. Next pregnancy: plan, continue tablet. Birth trauma/stillbirth: PTSD: own therapy. Appointment in 1–2 weeks. Emergency number + signs: voices, no sleep need, wish to die.",
     "options": [
      {
       "t": "Explain it to her husband, if she agrees: it's fear for the child, not a lack of love",
       "ok": true,
       "why": "He's thought the opposite for five weeks.",
       "ref": "Perinatal anxiety chapter, populations (partners); family talk STANDARD"
      },
      {
       "t": "Secure her four to five hours of sleep at a stretch",
       "ok": true,
       "why": "Every fear is twice as big at four in the morning.",
       "ref": "Perinatal anxiety chapter, manage (stepped care); sleep protection STANDARD"
      },
      {
       "t": "See her again in one to two weeks, and say when she must come at once: voices, no need of sleep, wish to die",
       "ok": true,
       "why": "One illness doesn't protect against another.",
       "ref": "Perinatal anxiety chapter, ddx; safety net STANDARD"
      },
      {
       "t": "Mother-in-law takes over the baby completely",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She'd lose him, although he's not in danger."
      },
      {
       "t": "Never another child",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "With a plan the next time is often much easier."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Horrifying images of harming the baby, which she fights: OCD, not intent. Don't take the child away.</b></li><li>Calm conviction, voices, no need of sleep: psychosis, emergency today.</li><li>Exposure therapy and sertraline. Breastfeeding continues.</li><li>Ask every mother. They don't tell you by themselves.</li></ul>"
  });

  add({
   "id": "a-shadow-next-to-the-stone-56m",
   "chapter": "adrenal-incidentaloma",
   "chapterTitle": "Adrenal incidentaloma",
   "title": "A shadow next to the stone",
   "teaser": "The CT was for his kidney stone. The stone has long passed. In the report stands a sentence nobody told him about: '2.3 cm mass in the left adrenal gland.' Two questions decide everything: does it make hormones, and is it malignant? And one mistake could kill him: the needle.",
   "specialty": "Hormones",
   "hue": 244,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Two Questions, No Needle",
   "diagnosis": "Benign adrenal adenoma found by chance",
   "patient": "Man, 56 years, 72 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "148/92",
    "Pulse": "76",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Most of them are harmless, and one is allowed to forget them. But now and then one makes adrenaline, and whoever pricks it sets off a storm."
   },
   "objectives": [
    {
     "t": "Ask the two questions in the right order",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read density and size",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "End the follow-up when it may end",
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
   "intro": "<p><b>Feels well, stone passed three weeks ago.</b> <b>High blood pressure for six years, two tablets.</b> Reads the report <b>and hasn't slept since</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Attacks: headache + sweat + racing heart, pale; pressure since when, how many tablets, potassium; bruises, weight on the belly, thin legs, broken bones, sugar; cancer ever, smoking, weight; TB; family: thyroid, tumours; drugs: steroid, antidepressants, carbamazepine, rifampicin; night shifts, alcohol",
       "a": "<b>No attacks; no steroid; no cancer; TB never; no other drugs.</b>",
       "k": "key",
       "min": 1,
       "why": "Whoever's asked first need test less.",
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
       "t": "Pressure both arms, lying/standing; face, neck, skin, purple stripes, strength in the thighs; brown gums (Addison); nodes, liver",
       "a": "<b>148/92, no fall; no Cushing signs; gums pink.</b>",
       "k": "key",
       "min": 1,
       "why": "Purple broad stripes and weak thighs would be loud cortisol.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Look at the CT again: size, DENSITY without contrast, border, both sides",
       "tier": 1,
       "tat": 10,
       "a": "<b>2.3 cm, 4 HU, even, only left.</b>",
       "k": "key",
       "why": "Up to 10 HU: full of fat, benign. This number ends half the worry.",
       "sec": "invest"
      },
      {
       "t": "1 mg dexamethasone at 23:00, cortisol at 8–9:00",
       "tier": 1,
       "tat": 20,
       "a": "<b>33 nmol/L (1.2 µg/dL).</b>",
       "k": "key",
       "why": "Up to 50 (1.8): the brake works. Above: quiet cortisol.",
       "sec": "invest"
      },
      {
       "t": "Metanephrines in plasma or 24-h urine",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "BEFORE any needle, anaesthesia or operation.",
       "sec": "invest"
      },
      {
       "t": "Aldosterone/renin and potassium, because of his pressure",
       "tier": 1,
       "tat": 20,
       "a": "<b>Ratio low; 4.2.</b>",
       "k": "key",
       "why": "High pressure + adrenal lump: always ask about aldosterone.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two questions",
     "q": "A lump in the adrenal, found by chance. What do you ask first?",
     "sec": "glance",
     "teach": "1 HORMONES: dexamethasone 1 mg (all), metanephrines, aldosterone/renin (pressure/low potassium). 2 MALIGNANT: size, HU, known cancer. In ~3–5(–10)% of CTs; ~80% harmless. Under 40: more often serious. Both sides + low pressure + TB: ADDISON.",
     "options": [
      {
       "t": "Does it make hormones, and does it look malignant? One night with dexamethasone, metanephrines, and the density on the CT",
       "ok": true,
       "why": "He's had the second answer on his disk for three weeks.",
       "ref": "Adrenal incidentaloma chapter, glance, presentation and invest; frequency STANDARD"
      },
      {
       "t": "Where can it be biopsied?",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "If it's full of adrenaline, the needle sets off a storm."
      },
      {
       "t": "Does it hurt?",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "They hardly ever do, not even the bad ones."
      },
      {
       "t": "Whether the kidney stone was made by it",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Neighbours, nothing more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The needle",
     "q": "The colleague suggests: 'A quick biopsy, then we know.' What do you say?",
     "sec": "pearls",
     "teach": "NEVER before metanephrines: phaeochromocytoma → crisis: pressure 260, bleeding in the brain. Biopsy hardly ever useful: only with known other cancer, if it changes treatment. Pathologist can't tell adenoma from carcinoma by needle. Also dangerous: metoclopramide, steroid, beta-blocker ALONE.",
     "options": [
      {
       "t": "No: a hidden phaeochromocytoma could kill him with the needle, and the needle wouldn't tell benign from malignant anyway",
       "ok": true,
       "why": "It's a test with much risk and no answer.",
       "ref": "Adrenal incidentaloma chapter, drugs and pearls; crisis and yield STANDARD"
      },
      {
       "t": "Yes, then he'll have certainty",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He might have a stroke on the table."
      },
      {
       "t": "Yes, but with a beta-blocker first",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Beta alone makes the storm worse."
      },
      {
       "t": "Take it out, then it's gone",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A healthy operation for a harmless lump."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "All normal",
     "q": "2.3 cm, 4 HU, 33 nmol/L, metanephrines normal. What does he hear?",
     "sec": "manage",
     "teach": "BENIGN, silent: NO more scans, NO more hormone tests. Letter with the values. His pressure: treat by itself. Grey: cortisol 51+: MACS: sugar, pressure, bones, vertebrae; operation case by case. 11–20 HU: MRI/again in 12 months.",
     "options": [
      {
       "t": "'It's a harmless little fat lump. You need no further scans.' And his pressure is treated properly",
       "ok": true,
       "why": "He'll sleep tonight for the first time.",
       "ref": "Adrenal incidentaloma chapter, glance, manage, scenarios and pearls; intermediate range STANDARD"
      },
      {
       "t": "A CT every six months for life",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Radiation for a lump that doesn't change."
      },
      {
       "t": "'Probably benign, but one never knows'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "This sentence would cost him years of sleep."
      },
      {
       "t": "Dexamethasone every evening",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It was a test, not a treatment."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three others",
     "q": "Three more reports. Which one needs an operation centre quickly?",
     "sec": "scenarios",
     "teach": "A 5 cm, 35 HU, uneven: CARCINOMA suspected: chest CT, hormones, open operation at an expert centre within weeks, no biopsy. B both sides, 88/54, brown, TB: ADDISON: hydrocortisone 100 mg NOW. C attacks, metanephrines ×5: alpha-blocker 10–14 days, then operation. D macroscopic fat: myelolipoma: leave.",
     "options": [
      {
       "t": "The one with 5 cm, 35 HU and an uneven border, once hormones have been measured",
       "ok": true,
       "why": "Size, density and edge speak the same language here.",
       "ref": "Adrenal incidentaloma chapter, glance, ddx, manage and scenarios; workup detail STANDARD"
      },
      {
       "t": "The one with visible fat inside, 3 cm",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "That's a myelolipoma, it may stay."
      },
      {
       "t": "The one with lumps on both sides, 88/54 and earlier TB",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He needs hydrocortisone in this hour, not a knife."
      },
      {
       "t": "The one with attacks and high metanephrines, tomorrow",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "First ten to fourteen days of alpha-blocker."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Chance findings",
     "multi": true,
     "q": "What do you learn from it for each report? Select all.",
     "sec": "pearls",
     "teach": "Read the WHOLE report, tell the patient, write who'll deal with it. Known cancer: metastasis (lung, breast, kidney) in up to a third or more. Dexamethasone false: rifampicin, carbamazepine, the pill, forgotten, night shift. Pressure: goal, salt. Copy for him.",
     "options": [
      {
       "t": "Read the whole report, tell the patient about it, and write down who's following it up",
       "ok": true,
       "why": "He found it himself, at night, on paper.",
       "ref": "Adrenal incidentaloma chapter, glance; communication STANDARD"
      },
      {
       "t": "Ask before the dexamethasone test about rifampicin, carbamazepine, the pill and night shifts",
       "ok": true,
       "why": "They make a false alarm out of a healthy brake.",
       "ref": "Adrenal incidentaloma chapter, invest; interference STANDARD"
      },
      {
       "t": "With known cancer the lump is judged quite differently",
       "ok": true,
       "why": "Then the harmless one becomes the exception.",
       "ref": "Adrenal incidentaloma chapter, presentation (metastasis)"
      },
      {
       "t": "Don't tell him, so he doesn't worry",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He knows it, and thinks you overlooked it."
      },
      {
       "t": "A CT for every healthy person, to find such things early",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It'd find a thousand harmless ones and a thousand fears."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Adrenal lump by chance: hormones? malignant? Dexamethasone 1 mg, metanephrines, density.</b></li><li>Up to 10 HU, even, silent: benign, no further scans.</li><li>Never a needle before metanephrines.</li><li>Over 4 cm and dense: expert centre. Both sides + TB + low pressure: Addison.</li></ul>"
  });

  add({
   "id": "eight-millimetres-48f",
   "chapter": "gallbladder-polyps",
   "chapterTitle": "Gallbladder polyps",
   "title": "Eight millimetres",
   "teaser": "'A little polyp, nothing at all,' it says. Eight millimetres, sitting broadly on the wall. In Norway one would have measured again in six months. She comes from Wangdue. In this part of the world gallbladder cancer is commoner, and the same number means something else.",
   "specialty": "Surgery",
   "hue": 88,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Same Number, Elsewhere",
   "diagnosis": "Gallbladder polyp with risk factors",
   "patient": "Woman, 48 years, 58 kg",
   "setting": "Regional hospital",
   "vitals": {
    "BP": "122/76",
    "Pulse": "72",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Gallbladder cancer is seldom found in time. This one here is perhaps its beginning, or a cholesterol crumb. One must neither frighten her nor reassure her cheaply."
   },
   "objectives": [
    {
     "t": "Read size, base and origin together",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Not mistake a stone for a polyp",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Explain an operation for something that doesn't hurt",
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
   "intro": "<p><b>Ultrasound because of heartburn, which is gone.</b> <b>8 mm polyp in the gallbladder, with a broad base.</b> No stones, <b>no complaints</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain after fat, yellow, fever; weight; family: gallbladder/bile duct cancer; PSC, bowel inflammation; earlier pictures!; age; origin; stones; how fit, earlier operations, blood thinner; pregnancy; what did the doctor say, what does she fear",
       "a": "<b>No pain; father died 'of the liver, quite yellow' at 61; no earlier ultrasound; fit.</b>",
       "k": "key",
       "min": 1,
       "why": "'Of the liver, quite yellow' might have been the gallbladder.",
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
       "t": "Eyes, belly right upper, lump, scar, nodes; fit for anaesthesia: heart, lungs",
       "a": "<b>All normal.</b>",
       "k": "key",
       "min": 1,
       "why": "If one could feel it, it'd be late.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound again, fasting, turning from side to side",
       "tier": 1,
       "tat": 15,
       "a": "<b>8 mm, sessile, single; doesn't roll, casts no shadow; wall beneath 4 mm.</b>",
       "k": "key",
       "why": "Rolls + shadow = stone. Sessile + thick wall = alarm.",
       "sec": "invest"
      },
      {
       "t": "Liver values",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Raised: look at the ducts as well.",
       "sec": "invest"
      },
      {
       "t": "Endoscopic ultrasound or CT, only when unclear or large",
       "tier": 3,
       "tat": 40,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Over 15–20 mm: first a CT for staging.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Polyp or stone",
     "q": "How do you make sure that it's a polyp?",
     "sec": "ddx",
     "teach": "STONE: rolls when she turns, dark shadow. SLUDGE: runs. POLYP: fixed, no shadow. Fasting 6–8 h. Most (> 90%) are cholesterol crumbs: small, several, on a stalk. Adenoma: single, broad, > 10. Repeat by an experienced person.",
     "options": [
      {
       "t": "Repeat fasting, and turn her on her side: a stone rolls and casts a shadow, a polyp stays",
       "ok": true,
       "why": "Two minutes that spare many an operation.",
       "ref": "Gallbladder polyps chapter, ddx, invest and pearls; proportions STANDARD"
      },
      {
       "t": "CT for everyone",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It sees small ones worse than ultrasound does."
      },
      {
       "t": "Needle biopsy",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "One doesn't prick a gallbladder: bile and cells leak out."
      },
      {
       "t": "Blood test for polyps",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "There isn't a blood test for polyps."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What it means here",
     "q": "8 mm, broad base, 48 years, Bhutanese, wall 4 mm. What do the guidelines say?",
     "sec": "glance",
     "teach": "EUROPE 2022: ≥ 10 mm: out. 6–9 + ONE risk (> 60 y, PSC, ASIAN, sessile incl. wall > 4 mm): out. 6–9 without/≤ 5 with risk: ultrasound at 6 months, 1, 2 years. ≤ 5 without: nothing. She: Asian + sessile = 2.",
     "options": [
      {
       "t": "Take the gallbladder out: between 6 and 9 mm one risk factor is enough, and she has two",
       "ok": true,
       "why": "Not because it's cancer, but so it won't become one.",
       "ref": "Gallbladder polyps chapter, glance, manage, scenarios and pearls; wall threshold STANDARD"
      },
      {
       "t": "Under 10 mm nothing's ever done",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That rule only holds without risk factors."
      },
      {
       "t": "Emergency operation tonight",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It isn't urgent: weeks are soon enough."
      },
      {
       "t": "Tablets to dissolve it",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "There's no tablet which shrinks polyps."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Explain it",
     "q": "She asks: 'It doesn't hurt. Why should I be operated on?' What do you say?",
     "sec": "manage",
     "teach": "Honest: most (~9 of 10 operated) are harmless in the end; can't be told before; cancer once seen is mostly late. Operation: keyhole, 1–2 days, risk bile duct ~0.3–0.5%, bleeding, infection, loose stools for some. Alternative: ultrasound 6, 12, 24 months. SHE decides.",
     "options": [
      {
       "t": "'It's probably harmless, but it can't be proven from outside. Here this cancer is commoner. The operation is small, though not without risk. You may also choose controls'",
       "ok": true,
       "why": "She asks for two days, then says yes.",
       "ref": "Gallbladder polyps chapter, glance, manage (if fit and accepts); risk figures STANDARD"
      },
      {
       "t": "'You have cancer'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Untrue, and she wouldn't sleep again."
      },
      {
       "t": "'It must be done, sign here'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She has the right to know why."
      },
      {
       "t": "'Do as you like'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "That leaves her alone, it's no advice at all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The others",
     "q": "Four further polyps on your desk. Which one gets NO further controls?",
     "sec": "scenarios",
     "teach": "4 mm, 35 y, no risk: finished. 6 → 9 mm in a year: ≥ 2 mm in 2 y: surgeon/MDT. PSC, 5 mm: controls, low threshold. 18 mm: CT, cancer surgery (open, not keyhole; don't spill), histology. Pain + polyp: operation.",
     "options": [
      {
       "t": "4 mm, 35 years, without any risk factor",
       "ok": true,
       "why": "For him the best control is none.",
       "ref": "Gallbladder polyps chapter, glance, manage and scenarios"
      },
      {
       "t": "It has grown from 6 to 9 mm within a year",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Growth is precisely what one looks for."
      },
      {
       "t": "18 mm with a thickened wall",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "It needs CT and an experienced cancer surgeon."
      },
      {
       "t": "5 mm in a man with PSC",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With PSC even small ones are dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After the operation",
     "multi": true,
     "q": "What mustn't be missing? Select all.",
     "sec": "manage",
     "teach": "Take out in a BAG, whole, no spilling; PATHOLOGY: result within 2–3 weeks, SOMEONE rings. Cancer T1b+: second, larger operation. Adenoma/cholesterol: healed, no further controls. Fever, yellow, more pain, bile: at once. Eats normally. Family with cancer: ultrasound? talk.",
     "options": [
      {
       "t": "The gallbladder goes to the pathologist, and somebody rings her with the result",
       "ok": true,
       "why": "An unread report is the same as none.",
       "ref": "Gallbladder polyps chapter, manage; histology follow-through STANDARD"
      },
      {
       "t": "Yellow eyes, fever or increasing pain in the days afterwards: at once",
       "ok": true,
       "why": "A leak in the bile duct announces itself like that.",
       "ref": "Gallbladder polyps chapter, complications; warning signs STANDARD"
      },
      {
       "t": "If it was benign, it's over: no further controls, and a normal life",
       "ok": true,
       "why": "She needs this sentence in writing.",
       "ref": "Gallbladder polyps chapter, glance; closure STANDARD"
      },
      {
       "t": "Lifelong diet",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The liver goes on making bile."
      },
      {
       "t": "CT every year",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "For something that's no longer there."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Gallbladder polyp: 10 mm or more out. 6–9 mm out with ONE risk: over 60, PSC, Asian, broad base.</b></li><li>Rolls and casts a shadow: stone.</li><li>Under 6 mm without risk: no controls.</li><li>Always read the pathology report.</li></ul>"
  });
})();
