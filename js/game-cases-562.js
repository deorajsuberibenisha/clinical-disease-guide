/* Clinical Quest cases, set 562 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "a-quarter-of-all-beats-38f",
   "chapter": "premature-ventricular-complexes",
   "chapterTitle": "Premature ventricular complexes (ectopic beats)",
   "title": "A quarter of all beats",
   "teaser": "She has been told four times that it's nerves. 'My heart stumbles, and then it thumps.' Your finger at her wrist counts 63. The monitor above her says 84. One of the two is right, and so is the other.",
   "specialty": "Heart",
   "hue": 264,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Counts the Burden",
   "diagnosis": "Very frequent extra beats of the lower chamber that have weakened the heart",
   "patient": "Woman, 38 years, 56 kg",
   "setting": "Medical clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "84",
    "BP": "112/70",
    "SpO2": "97%",
    "RR": "16"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "Almost everyone has extra beats, and almost always they're harmless. What matters is a number that nobody has measured in her: how many of 100 beats. Above ten the heart itself can suffer, and it can recover."
   },
   "objectives": [
    {
     "t": "Explain why wrist and monitor differ",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Measure the burden and look for a sick heart",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when a tablet isn't enough",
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
   "intro": "<p><b>Stumbling heart for two years, breathless on stairs for four months.</b> <b>Told four times: stress.</b> Has given up her dance group. Never fainted. Drinks six cups of suja and two cans of energy drink a day.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Stumbling: at rest or on EFFORT?, runs; FAINTED?; breathless, legs, lying flat; chest pain; SUDDEN DEATH or fainting in the family under 50; earlier infections with chest pain; caffeine, energy drinks, alcohol, doma, cold tablets, slimming tablets, thyroid; vomiting, laxatives, water tablets; pregnancy",
       "a": "<b>Mostly at rest, gone when she climbs fast; never fainted; nobody in the family died young; no slimming tablets; no children, wants one soon.</b>",
       "k": "key",
       "min": 1,
       "why": "Fewer on effort is reassuring. Extra beats that come WITH effort are the bad ones.",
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
       "t": "Count the pulse AND listen to the heart for a full minute; neck: jumping vein waves; pressure; murmur, 3rd sound; lungs, ankles, neck veins; thyroid, tremor; pale",
       "a": "<b>Wrist 63, ear 84: every fourth beat doesn't arrive; apex a little to the left; lungs clear; no swelling; thyroid normal.</b>",
       "k": "key",
       "min": 1,
       "why": "An early beat pumps an almost empty chamber. So it can't be felt at the wrist.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Every fourth beat early and broad (145 ms), no P before it, down in V1, up in II, III and aVF. All the same shape. In between normal, QT normal.</b>",
       "k": "key",
       "why": "One shape, down in V1, up below: from the outflow of the right chamber, the common, mostly good-natured place.",
       "sec": "invest"
      },
      {
       "t": "24-hour ECG",
       "tier": 2,
       "tat": 1440,
       "a": "<b>101,000 beats, 24,200 of them extra beats; no runs.</b>",
       "k": "key",
       "why": "24,200 ÷ 101,000 = 24%. That's the number that was missing.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the heart",
       "tier": 2,
       "tat": 45,
       "a": "<b>Left chamber slightly wide, pumping power (EF) 42% (normal over 55).</b>",
       "k": "key",
       "why": "So it's no longer a harmless matter of feeling.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium, thyroid, blood count",
       "tier": 1,
       "tat": 120,
       "a": "<b>3.4 mmol/L; 0.68 mmol/L; normal; Hb 12.6.</b>",
       "k": "key",
       "why": "Both minerals at or under the lower limit: they feed extra beats.",
       "sec": "invest"
      },
      {
       "t": "MRI of the heart",
       "tier": 3,
       "tat": 2880,
       "a": "<b>No scar, no inflammation, right chamber normal.</b>",
       "k": "key",
       "why": "Weak heart plus extra beats: always look for a scar once, if it can be done.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two numbers",
     "q": "Wrist 63, monitor 84. How do you explain that to her?",
     "sec": "presentation",
     "teach": "PULSE DEFICIT: ear/monitor minus wrist = beats that don't arrive. EXTRA BEATS: the chamber isn't filled yet; the NEXT beat after the pause is strong = the THUMP. Also in fast AF. FINGER PROBE counts too low as well: a 'slow pulse' may be extra beats. NO pacemaker for it!",
     "options": [
      {
       "t": "'Every fourth beat comes too early, before the heart is full. You don't feel it at the wrist, but you do feel the strong one after it'",
       "ok": true,
       "why": "That's the stumble and the thump. She isn't imagining it.",
       "ref": "PVC chapter, presentation (missed beat, thump, pulse deficit)"
      },
      {
       "t": "'The monitor is broken'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Both are right. The monitor counts current, the finger counts blood."
      },
      {
       "t": "'Your pulse is too slow, you need a pacemaker'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It's extra beats, not a slow heart."
      },
      {
       "t": "'That's nerves'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She has heard that four times. 24% is measured."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The number",
     "q": "24% and EF 42%, no scar in the MRI. What do you think?",
     "sec": "glance",
     "teach": "BURDEN = extra beats ÷ all beats. < 1–5%, normal heart: REASSURE. > 10%: ULTRASOUND, repeat every 6–12 months. > 16–24%: often WEAKENS the heart, and it RECOVERS when they're gone. DANGER: fainting, on EFFORT, several SHAPES, runs, family deaths, scar, long QT.",
     "options": [
      {
       "t": "The extra beats have probably made the heart weak. If they go, it can recover",
       "ok": true,
       "why": "In months it's often back to normal.",
       "ref": "PVC chapter, glance (burden and LV function), scenarios (22%, EF 40%)"
      },
      {
       "t": "Harmless: the outflow place is always good",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The place is good, the number isn't."
      },
      {
       "t": "She needs a new heart",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "First remove the cause, then measure again."
      },
      {
       "t": "A defibrillator today",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "No runs, no scar, no faint: first treat, then look again."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "multi": true,
     "q": "What do you begin in the clinic today? Select all that apply.",
     "sec": "manage",
     "teach": "TRIGGERS: energy drinks, a lot of caffeine, alcohol, nicotine, doma, cold tablets, little sleep. POTASSIUM up to 4.0–4.5, MAGNESIUM. BETA-BLOCKER: bisoprolol 1.25–2.5 mg, slowly up (weak heart!). + ACE inhibitor for EF < 50%, but STOP it BEFORE pregnancy. NO flecainide, NO verapamil/diltiazem with a weak heart.",
     "options": [
      {
       "t": "Leave out the energy drinks, less suja, sleep",
       "ok": true,
       "why": "Cheap, harmless and sometimes enough to halve them.",
       "ref": "PVC chapter, bt note (triggers), manage"
      },
      {
       "t": "Raise potassium and magnesium",
       "ok": true,
       "why": "3.4 is too little for an irritable heart.",
       "ref": "PVC chapter, manage (correct K and Mg), invest"
      },
      {
       "t": "Bisoprolol 2.5 mg daily, slowly upwards",
       "ok": true,
       "why": "It calms the beats and protects the weak heart.",
       "ref": "PVC chapter, drugs (bisoprolol); starting dose STANDARD (heart failure)"
      },
      {
       "t": "Flecainide 100 mg twice a day, it suppresses them best",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "With a weak heart it can cause deadly rhythms."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three months later",
     "q": "Bisoprolol 7.5 mg, energy drinks gone. Still 19%, EF 43%. What do you suggest?",
     "sec": "conflicts",
     "teach": "BURDEN stays high + weak heart: CATHETER ABLATION is the best way: groin vein, one place, about 8–9 of 10 gone with outflow beats; not available here: REFER. INSTEAD if impossible: AMIODARONE, but thyroid, lungs, liver, and PREGNANCY (harms the child). THEN Holter + ultrasound after 3–6 months.",
     "options": [
      {
       "t": "Refer for catheter ablation: she has one single place, a weak heart, and wants a child",
       "ok": true,
       "why": "Best chance of a cure without tablets for years.",
       "ref": "PVC chapter, glance (ablation preferred), bt note (referral abroad), qbank"
      },
      {
       "t": "Amiodarone for life, it's simplest",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "She's 38 and wants a child. It would harm both."
      },
      {
       "t": "Just carry on, she feels no worse",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "The heart stays weak and can get weaker."
      },
      {
       "t": "Double bisoprolol to 15 mg",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "112/70 won't tolerate that, and over 10 mg it hardly gains anything."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next four",
     "q": "Four people with extra beats. Which one mustn't go home without further examination?",
     "sec": "scenarios",
     "teach": "RED: fainted, on EFFORT, several shapes, runs; family deaths; scar. WHAT THEN: monitor, no sport, exercise ECG with a defibrillator ready, ultrasound, MRI. THINK of: CPVT (effort, child, normal ECG at rest), sick right chamber (T down V1–V3), narrow arteries, sarcoidosis.",
     "options": [
      {
       "t": "The 16-year-old with extra beats of different shapes on running, who fainted during a race",
       "ok": true,
       "why": "It can be an inherited illness that kills during sport.",
       "ref": "PVC chapter, scenarios (polymorphic PVCs with exercise + syncope: CPVT, ARVC), pearls"
      },
      {
       "t": "The 30-year-old with 2%, normal ultrasound, much stress",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Reassure, sleep, less caffeine."
      },
      {
       "t": "The pregnant woman with single stumbles, normal ECG and ultrasound",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Common in pregnancy and mostly harmless."
      },
      {
       "t": "The nurse after three night shifts and seven coffees",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Sleep first, then see whether anything is left of it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Counts the burden.</b></li><li>An extra beat doesn't reach the wrist, the next one thumps. It isn't imagined.</li><li>Extra beats ÷ all beats: from 10% ultrasound, from about 16% the heart itself can grow weak, and recover.</li><li>Triggers, potassium, magnesium, bisoprolol. No flecainide with a weak heart.</li><li>Weak heart despite tablets: ablation. Fainting on effort: never send home.</li></ul>"
  });

  add({
   "id": "eighty-four-pauses-in-one-night-72m",
   "chapter": "premature-atrial-complexes",
   "chapterTitle": "Premature atrial complexes (atrial ectopic beats)",
   "title": "Eighty-four pauses in one night",
   "teaser": "The referral says: 'Pauses on the 24-hour ECG. Please put in a pacemaker.' The man has already packed his bag and said goodbye to his buffaloes. You take the strip to the window. In the T wave before each pause there's a small bump.",
   "specialty": "Heart",
   "hue": 36,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Saved a Pacemaker",
   "diagnosis": "Blocked early beats of the upper chamber that look like heart pauses",
   "patient": "Man, 72 years, 60 kg",
   "setting": "Heart clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "72",
    "BP": "158/88",
    "SpO2": "96%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "A pause isn't always a heart that has stopped. Sometimes the next beat simply knocked too early and found the door closed. Whoever looks into the T wave spares the man an operation."
   },
   "objectives": [
    {
     "t": "Find the hidden P wave before a pause",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look for triggers instead of a pacemaker",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know what many early beats predict",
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
   "intro": "<p><b>Heart 'leaves out a beat', for months, mostly in the evening.</b> <b>84 pauses in 24 hours, the longest 1.4 seconds.</b> Never fainted, never dizzy. A water tablet for pressure, a nose spray for a blocked nose.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pause: with it dizzy, black before the eyes, fallen?; effort; tablets that slow the heart, eye drops; WATER TABLET, cramps; nose spray or cold tablets (stimulate); suja, tea, coffee, alcohol, doma, tobacco; snoring and tired (sleep apnoea); thyroid; earlier STROKE or minutes of weakness; cough, lungs",
       "a": "<b>Never dizzy; hydrochlorothiazide 25 mg; xylometazoline spray for a year; eight cups of suja, ara in the evening; snores loudly; no stroke.</b>",
       "k": "key",
       "min": 1,
       "why": "At least five triggers. Each one can be switched off.",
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
       "t": "Pulse for a full minute, compare with the ear; pressure both arms, standing; murmur (mitral valve); lungs; thyroid; neck size, throat; nerves",
       "a": "<b>Pulse 72 with short gaps; 158/88, standing 150/86; no murmur; neck 42 cm.</b>",
       "k": "key",
       "min": 1,
       "why": "High pressure and snoring: both widen the upper chamber and make early beats.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG and long strip",
       "tier": 1,
       "tat": 10,
       "a": "<b>At the moment, after every third or fourth beat a short pause of 1.3 seconds. Before EACH pause an early P wave in the T wave, without QRS after it.</b>",
       "k": "key",
       "why": "The hidden P is the proof. In real heart block P comes on TIME.",
       "sec": "invest"
      },
      {
       "t": "24-hour ECG read again",
       "tier": 2,
       "tat": 1440,
       "a": "<b>2,000 early upper-chamber beats, 84 of them blocked; no fibrillation; no pause over 1.5 seconds.</b>",
       "k": "key",
       "why": "Over about 500 a day counts as frequent.",
       "sec": "invest"
      },
      {
       "t": "Potassium, magnesium",
       "tier": 1,
       "tat": 60,
       "a": "<b>3.1 mmol/L; 0.66 mmol/L.</b>",
       "k": "key",
       "why": "The water tablet has washed both out.",
       "sec": "invest"
      },
      {
       "t": "Thyroid (TSH)",
       "tier": 1,
       "tat": 240,
       "a": "<b>1.8, normal.</b>",
       "k": "key",
       "why": "An overactive thyroid would do exactly this too.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the heart",
       "tier": 2,
       "tat": 45,
       "a": "<b>Left upper chamber slightly wide, valves good, pumps normally.</b>",
       "k": "key",
       "why": "The pressure of many years. That makes fibrillation more likely.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bump",
     "q": "Before each pause there's a bump in the T wave, then nothing for 1.3 seconds. What is it?",
     "sec": "ddx",
     "teach": "PAUSE? Look at the T WAVE BEFORE it. P too EARLY, no QRS = BLOCKED EARLY BEAT: harmless. P on TIME, no QRS = HEART BLOCK (Mobitz). NO P at all = SINUS PAUSE. Then baseline trembles = fibrillation. Compare with a T wave without a pause after it: is it smooth?",
     "options": [
      {
       "t": "An early beat of the upper chamber that found the node still asleep: harmless",
       "ok": true,
       "why": "The next beat starts a new count, so there's a small gap.",
       "ref": "PAC chapter, subtitle (blocked PAC), ddx, qbank"
      },
      {
       "t": "Mobitz II: pacemaker",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "There the P waves come on time."
      },
      {
       "t": "The sinus node stops",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then there would be no P wave."
      },
      {
       "t": "The electrode was loose",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "A loose electrode doesn't draw P waves."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The packed bag",
     "q": "He's got his bag with him, the theatre is booked. What do you say to him and to the colleague?",
     "sec": "pearls",
     "teach": "PACEMAKER only: complete block, Mobitz II, high-grade; pauses WITH symptoms. NOT: blocked early beats, Wenckebach at night, slow in sleep, trained heart. A pacemaker costs: infection, wires, change every 8–12 years. Say it kindly to the colleague: show the bump.",
     "options": [
      {
       "t": "'You don't need a pacemaker. Your heart isn't stopping, it's stumbling. We'll look for the reason'",
       "ok": true,
       "why": "And you show the colleague the bump on the strip.",
       "ref": "PAC chapter, pearls (pacing for blocked PACs), scenarios (pauses on Holter)"
      },
      {
       "t": "'It's booked now, it can't do any harm'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It can: infection and a slipped wire."
      },
      {
       "t": "'We'll test it with atropine for three weeks'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Dry mouth, retention and confusion for nothing."
      },
      {
       "t": "'You could die any moment'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Not true, and he won't sleep any more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The triggers",
     "multi": true,
     "q": "What do you change today? Select all that apply.",
     "sec": "manage",
     "teach": "POTASSIUM: thiazide washes it out: change to AMLODIPINE 5 mg, or add an ACE inhibitor; aim ≥ 4.0; magnesium too. NOSE SPRAY: at most 7 DAYS, otherwise the nose swells more; salt water, cortisone spray. SUJA, ara, tobacco less. SLEEP APNOEA: ask, test. BISOPROLOL only if it bothers him.",
     "options": [
      {
       "t": "Replace the water tablet, raise potassium and magnesium",
       "ok": true,
       "why": "3.1 makes every heart irritable.",
       "ref": "PAC chapter, subtitle (triggers: hypokalaemia), invest, bt note"
      },
      {
       "t": "Stop the nose spray, salt water instead",
       "ok": true,
       "why": "It stimulates the heart, and after a week it blocks the nose itself.",
       "ref": "PAC chapter, drugs (avoid stimulant decongestants)"
      },
      {
       "t": "Less suja and ara, and have the snoring looked into",
       "ok": true,
       "why": "Both widen and irritate the upper chamber.",
       "ref": "PAC chapter, bt note (suja, tea, doma, alcohol), subtitle (sleep apnoea)"
      },
      {
       "t": "Digoxin to strengthen the heart",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "With 3.1 potassium it's a poison here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The blood thinner",
     "q": "The colleague says, '2,000 early beats, 72 years, high pressure. Then he should have apixaban, shouldn't he?' What do you say?",
     "sec": "conflicts",
     "teach": "MANY early beats (> 500 a day) = higher risk of FIBRILLATION and stroke later, but thinner ONLY with PROVEN fibrillation on an ECG. NOW: control PRESSURE (< 130–140), look for fibrillation: feel the pulse, strips, Holter yearly. If found: 65–74 = 1, pressure = 1, together 2: YES, thinner.",
     "options": [
      {
       "t": "No, not without proven fibrillation. But look for it: teach him to feel his pulse, and repeat the 24-hour ECG every year",
       "ok": true,
       "why": "Bleeding would be certain, benefit unproven.",
       "ref": "PAC chapter, glance (don't anticoagulate without documented AF), pearls, followup"
      },
      {
       "t": "Yes, to be on the safe side",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Without fibrillation it brings more bleeding than protection."
      },
      {
       "t": "Aspirin instead, it's milder",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It bleeds too and hardly protects against clots from the heart."
      },
      {
       "t": "No, and no more checks either",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "He has a higher risk. You should look."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One winter later",
     "q": "He's back: 'For two days it's been stumbling all the time.' Pulse irregular, 96, no pattern. What do you do first?",
     "sec": "followup",
     "teach": "PULSE WITHOUT PATTERN = ECG. FIBRILLATION for more than 24 h (older rule 48 h) or unclear: don't shock or convert before 3 weeks of blood thinner. THINNER now: apixaban 5 mg twice daily; 2.5 mg only with TWO of: ≥ 80 years, ≤ 60 kg, creatinine ≥ 1.5. HE: 72 years, 60 kg, 1.0 = ONE: 5 mg. BISOPROLOL for the rate.",
     "options": [
      {
       "t": "ECG today. If it shows fibrillation: apixaban 5 mg twice daily and bisoprolol for the rate",
       "ok": true,
       "why": "He has only one of the three reasons for the smaller dose: 60 kg.",
       "ref": "PAC chapter, complications (AF); apixaban dose criteria STANDARD"
      },
      {
       "t": "Those are his old stumbles: go home",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Now there's no pattern any more. That's new."
      },
      {
       "t": "Shock it back to rhythm today",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "After two days a clot could already be sitting in the heart."
      },
      {
       "t": "Apixaban 2.5 mg twice daily, he's light",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "One reason isn't enough. Too little doesn't protect."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Saved a pacemaker.</b></li><li>Before every pause look into the T wave: an early P without a beat is harmless.</li><li>In heart block the P comes on time. That's the difference.</li><li>Potassium, nose spray, suja, ara, snoring: the triggers come first.</li><li>Many early beats predict fibrillation. Look for it, but no blood thinner before it's proven.</li></ul>"
  });

  add({
   "id": "forty-four-a-minute-22m",
   "chapter": "athletes-heart",
   "chapterTitle": "Athlete's heart (physiological cardiac remodelling)",
   "title": "Forty-four a minute",
   "teaser": "In four days the selection for the mountain bike race begins. The form needs a signature. The machine has printed three warnings under his ECG, and a colleague has written in red: 'Heart block! No sport!' The young man looks at you as if you were holding his life in your hands.",
   "specialty": "Heart",
   "hue": 128,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Fair Referee",
   "diagnosis": "Trained heart (normal adaptation to endurance sport)",
   "patient": "Man, 22 years, 62 kg",
   "setting": "Sports medical, Thimphu",
   "vitals": {
    "Temp": "36.4 °C",
    "Pulse": "44",
    "BP": "116/70",
    "SpO2": "97%",
    "RR": "12"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Two mistakes are possible: to destroy a healthy boy's dream, and to send a sick one to his death. The difference is in a few leads, in the family, and in two questions."
   },
   "objectives": [
    {
     "t": "Know which ECG signs belong to training",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know the ones that never do",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Ask the two questions that matter most",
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
   "intro": "<p><b>Rides 16 hours a week for five years, no complaints at all.</b> <b>Pulse 44, ECG with three warnings.</b> Fastest of his group on the climb to Dochu La.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "TWO questions: ever fainted or chest pain DURING sport? Anyone in the FAMILY suddenly dead under 50, drowned, defibrillator? Then: palpitations, performance dropped; hours per week; fever, infection recently (inflamed heart); drugs, energy drinks, doping, EPO",
       "a": "<b>Never fainted, no pain; family healthy, grandparents alive; performance rising; no fever; honest: no doping.</b>",
       "k": "key",
       "min": 1,
       "why": "These two questions find more than many a machine.",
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
       "t": "Pressure both arms and leg pulses; murmur lying, STANDING and squatting (louder on standing: thick heart muscle); tall, long fingers, chest (Marfan); then climb stairs fast: does the pulse go up?",
       "a": "<b>No murmur in any position; normal build; after 60 steps pulse 118, happy.</b>",
       "k": "key",
       "min": 1,
       "why": "A pulse that climbs at once: the wires are healthy, only the brake is strong.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Pulse 44, PR 220 ms, tall beats in V1 and V5, ST in V3 and V4 slightly up and curved upwards. T upright everywhere, also in V5 and V6. No Q, QT normal.</b>",
       "k": "key",
       "why": "Three warnings by the machine, all three belong to training.",
       "sec": "invest"
      },
      {
       "t": "24-hour ECG",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Asleep 36 a minute, some P waves without a beat, after PR had grown from beat to beat. Awake 1:1, up to 182 on the bike.</b>",
       "k": "key",
       "why": "Wenckebach in sleep is normal in trained people.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the heart",
       "tier": 2,
       "tat": 45,
       "a": "<b>Wall 11 mm all round, left chamber 58 mm wide, relaxes very well, EF 60%.</b>",
       "k": "key",
       "why": "Wide AND evenly slightly thick, relaxes well: trained. Sick would be thick, narrow and stiff.",
       "sec": "invest"
      },
      {
       "t": "Potassium, thyroid, blood count",
       "tier": 1,
       "tat": 60,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Not needed for the decision if everything else fits.",
       "sec": "invest"
      },
      {
       "t": "Gene test",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Without a suspicion it creates more questions than answers.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The three warnings",
     "q": "Pulse 44, PR 220, tall beats: 'heart block, thick heart'. What do you write on the form?",
     "sec": "glance",
     "teach": "NORMAL with training: pulse ≥ 30, PR up to 400, WENCKEBACH, tall beats ALONE, incomplete right block, ST up curved upwards in V3–V6, early beats: at most one in 10 seconds. No further test if no complaints and healthy family. Strong BRAKE nerve: disappears on effort.",
     "options": [
      {
       "t": "'Signs of training. Fit for sport'",
       "ok": true,
       "why": "International criteria, healthy family, no complaints.",
       "ref": "Athlete's heart chapter, glance (normal findings), scenarios (HR 38, asymptomatic)"
      },
      {
       "t": "'Heart block, no sport for life'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It disappears on the first climb. That's the brake, not an illness."
      },
      {
       "t": "'Pacemaker'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "At 44, without complaints, with 182 on the bike?"
      },
      {
       "t": "'Atropine tablets before each race'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "He'd lose sweat and cooling and win nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other one",
     "multi": true,
     "q": "His teammate, 24, also without complaints. Which findings would NOT belong to training? Select all that apply.",
     "sec": "ddx",
     "teach": "NEVER training: T DOWN in I, aVL, V5, V6 or below; ST LOW; deep Q; COMPLETE LEFT block, QRS ≥ 140; delta wave; QTc ≥ 470 (women 480); Brugada; pulse < 30; Mobitz II, complete block; ≥ 2 extra beats in 10 s. THEN: PAUSE sport, ultrasound, MRI, exercise test, family.",
     "options": [
      {
       "t": "T waves inverted in V5 and V6",
       "ok": true,
       "why": "The commonest sign of a sick, thick heart muscle, even with a normal ultrasound.",
       "ref": "Athlete's heart chapter, subtitle (abnormal findings), scenarios (lateral TWI: echo + MRI)"
      },
      {
       "t": "Complete left bundle branch block",
       "ok": true,
       "why": "Training never causes a complete left bundle block.",
       "ref": "Athlete's heart chapter, subtitle, glance"
      },
      {
       "t": "Short PR with a slurred start of the beat",
       "ok": true,
       "why": "An extra pathway: dangerous with fibrillation.",
       "ref": "Athlete's heart chapter, subtitle (ventricular pre-excitation)"
      },
      {
       "t": "Pulse 38 at rest",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Normal from 30 upwards, if he feels well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Wall fourteen",
     "q": "A rower, 27: wall 14 mm, between normal and sick. What helps you to decide?",
     "sec": "conflicts",
     "teach": "GREY ZONE 13–16 mm. TRAINED: chamber WIDE (> 55 mm), even, relaxes well, family healthy, oxygen intake > 50, MRI without scar. SICK: chamber NARROW (< 45), uneven, stiff, T down at the side, family. TEST: 2–3 MONTHS without training: trained heart gets thinner. No one likes it, but it answers.",
     "options": [
      {
       "t": "Width of the chamber, relaxation, family, MRI, and if still unclear two to three months without training",
       "ok": true,
       "why": "A trained heart shrinks back, a sick one doesn't.",
       "ref": "Athlete's heart chapter, subtitle (grey zone), qbank (detraining)"
      },
      {
       "t": "14 is over 12, so sick: ban for life",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "In large rowers it can be normal."
      },
      {
       "t": "14 is under 15, so healthy: carry on",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Exactly in this zone people die who were called healthy."
      },
      {
       "t": "Beta-blocker, to make the wall thinner",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It doesn't thin the wall and answers nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Race day",
     "q": "Kilometre 90. A 19-year-old collapses while riding. No answer, gasping. What do you do?",
     "sec": "complications",
     "teach": "COLLAPSED DURING effort = HEART STANDSTILL until disproved (heat, sugar, faint after the finish are others). Gasping isn't breathing. PRESS at once, DEFIBRILLATOR within 3 minutes: over half then survive. PLAN: devices every few km, trained helpers, radio. AFTERWARDS: cause, FAMILY.",
     "options": [
      {
       "t": "Press on the chest, fetch the defibrillator, shock within three minutes",
       "ok": true,
       "why": "Gasping is a sign of standstill, not of breathing.",
       "ref": "Athlete's heart chapter, complications (sudden death); resuscitation STANDARD"
      },
      {
       "t": "Legs up, water",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That's for a faint after the finish line."
      },
      {
       "t": "Recovery position, he's breathing",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Gasping carries no oxygen."
      },
      {
       "t": "Sugar in his mouth",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "He's unconscious and would choke."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fever before the race",
     "q": "He himself, two days before the start: 38.6 °C, limbs ache, resting pulse 74 instead of 44. 'I'll ride anyway.' What do you say?",
     "sec": "followup",
     "teach": "FEVER, aching limbs, resting pulse > 10 above normal: NO sport until 24–48 h without fever and pulse normal: danger of an INFLAMED HEART. After fever: CHEST PAIN, stumbling, breathless: ECG, troponin. Inflamed: 3–6 MONTHS no sport. Runny nose only, above the neck: easy training possible.",
     "options": [
      {
       "t": "'Not this one. With fever the germ can seize the heart. The next race is yours'",
       "ok": true,
       "why": "30 beats more at rest are his own warning lamp.",
       "ref": "Athlete's heart chapter, subtitle (myocarditis among overlaps); sport and fever STANDARD"
      },
      {
       "t": "'Paracetamol, then it'll be fine'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It lowers the number, not the danger."
      },
      {
       "t": "'Ride at half power'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Three hours of climbing aren't half power."
      },
      {
       "t": "'Antibiotics today, then ride on Saturday'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It's most likely a virus, and the heart stays in danger."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Fair referee.</b></li><li>Slow pulse, long PR, tall beats and Wenckebach in sleep belong to training.</li><li>T down in V5 and V6, left block, slurred start, long QT never do: pause and examine.</li><li>Two questions: fainted during sport? Sudden death in the family?</li><li>Collapse during effort: press and shock. With fever no race.</li></ul>"
  });

  add({
   "id": "one-spray-and-he-went-down-36m",
   "chapter": "hypertrophic-cardiomyopathy",
   "chapterTitle": "Hypertrophic cardiomyopathy",
   "title": "One spray, and he went down",
   "teaser": "Chest pain while carrying firewood, 36 years old. The ECG looked terrible, so he got what everyone gets: nitrate under the tongue. A minute later he was lying on the floor. The murmur that nobody could hear before is now loud.",
   "specialty": "Heart",
   "hue": 318,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "No Nitrate Here",
   "diagnosis": "Thick heart muscle that blocks its own way out, worsened by nitrate",
   "patient": "Man, 36 years, 64 kg",
   "setting": "Emergency room, district hospital Bumthang",
   "vitals": {
    "Temp": "36.5 °C",
    "Pulse": "118",
    "BP": "70/42",
    "SpO2": "95%",
    "RR": "22"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In him the exit of the heart is narrow. The fuller the heart, the wider the exit. Everything that empties the heart or whips it on closes the door: nitrate, diarrhoea, adrenaline. So the rescue is the opposite of what the reflex says."
   },
   "objectives": [
    {
     "t": "Recognise the obstruction from murmur, ECG and family",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Rescue with fluid, legs up and a vessel-tightener",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect him and his family for life",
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
   "intro": "<p><b>Chest pressure and breathless while carrying, for a year, again today.</b> <b>Two minutes after nitrate: pressure from 124 to 70, grey, hardly answers.</b> Since yesterday diarrhoea. His brother dropped dead at 24 playing archery.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain and breathless on effort; FAINTED on effort?; stumbling; brother: exactly how?; others dead young; high pressure, murmur known?; what has he had today: spray, water tablet, sildenafil; fluid losses: diarrhoea, heat, alcohol",
       "a": "<b>Fainted once last year on a steep path; never high pressure; one spray today; six watery stools; brother dead in seconds, never examined.</b>",
       "k": "key",
       "min": 1,
       "why": "Fainting on effort and a brother dead at 24: that's the diagnosis, before any machine.",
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
       "t": "Murmur left of the breastbone: louder on standing or pressing, softer on SQUATTING or legs up; pulse at the neck jerky, double; lungs; legs; dry?; pulses equal, tearing pain (aorta)",
       "a": "<b>Loud rough murmur left of the breastbone, clearly softer when the legs are raised; jerky pulse; dry tongue; lungs clear; pulses equal.</b>",
       "k": "key",
       "min": 1,
       "why": "Softer with legs up: more blood in the heart, wider door. A narrow valve does the opposite.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG",
       "tier": 1,
       "tat": 8,
       "a": "<b>Very tall beats, T waves inverted up to 10 mm deep in V3 to V6. No ST elevation. Fast, regular.</b>",
       "k": "key",
       "why": "At 36 without high pressure: thick heart muscle. It imitates an infarct.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the heart by hand",
       "tier": 1,
       "tat": 10,
       "a": "<b>Dividing wall 22 mm (normal up to 11), chamber small and almost empty, mitral valve is sucked into the exit.</b>",
       "k": "key",
       "why": "The door closes in every beat. Now you know what not to give.",
       "sec": "invest"
      },
      {
       "t": "Haemoglobin, potassium, sugar, lactate",
       "tier": 1,
       "tat": 20,
       "a": "<b>15; 3.7; 104; 3.4.</b>",
       "k": "key",
       "why": "Lactate shows the lack of blood flow.",
       "sec": "invest"
      },
      {
       "t": "Troponin",
       "tier": 1,
       "tat": 180,
       "a": "<b>Slightly raised, stays the same after 3 hours.</b>",
       "k": "key",
       "why": "Thick muscle under pressure. Not a closed artery.",
       "sec": "invest"
      },
      {
       "t": "Later, stable: full ultrasound, 24-hour ECG, MRI",
       "tier": 3,
       "tat": 4320,
       "a": "<b>Pressure difference at the exit 64 mmHg at rest; two short runs of ventricular tachycardia; scar in the dividing wall.</b>",
       "k": "key",
       "why": "Important for the question of a defibrillator.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "On the floor",
     "q": "70/42, pulse 118, lungs clear, small empty chamber, narrow exit. What do you do now?",
     "sec": "scenarios",
     "teach": "FILL + TIGHTEN + SLOW DOWN. Legs up, saline 250–500 ml quickly, repeat. PHENYLEPHRINE 50–100 µg into the vein (or noradrenaline drip) tightens vessels only. THEN slow: METOPROLOL 2.5–5 mg slowly if pressure is back. NEVER: nitrate, water tablets, ADRENALINE, DOBUTAMINE, digoxin. Doses STANDARD.",
     "options": [
      {
       "t": "Legs up, 500 ml of saline quickly, phenylephrine 50 to 100 µg into the vein, no more nitrate",
       "ok": true,
       "why": "More filling and more counter-pressure open the door.",
       "ref": "HCM chapter, scenarios (hypotensive after nitrates: fluids, phenylephrine, beta-blocker)"
      },
      {
       "t": "Dobutamine: the heart is too weak",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It isn't weak, it's far too strong. It would close the door entirely."
      },
      {
       "t": "Adrenaline 1 mg into the vein",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He has a pulse. It whips the heart and closes the exit."
      },
      {
       "t": "Furosemide 40 mg: breathless",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It empties an empty heart further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Infarct?",
     "q": "The colleague wants to dissolve a clot: 'T waves this deep, chest pain, troponin up.' What do you say?",
     "sec": "ddx",
     "teach": "T DEEPLY DOWN + TALL BEATS, young, no high pressure = THICK HEART until disproved. NO ST elevation = no clot-dissolving, ever. OTHERS: Wellens (T V2–V3, beats normal), brain bleed, narrow valve, high pressure, trained heart (T upright!), Fabry, amyloid (thick wall, SMALL beats).",
     "options": [
      {
       "t": "No. No ST elevation, 22 mm wall, brother dead at 24: it's the muscle, not a clot",
       "ok": true,
       "why": "Dissolving would only bring bleeding.",
       "ref": "HCM chapter, invest (LVH, deep T inversion), ddx, glance (wall ≥ 15 mm)"
      },
      {
       "t": "Yes, better safe than sorry",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Safe would only be the risk of a brain bleed."
      },
      {
       "t": "Torn aorta: morphine and wait",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Pulses equal, no tearing, ultrasound explains everything."
      },
      {
       "t": "Trained heart from carrying wood",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "No training makes 22 mm or inverted T waves."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next morning",
     "q": "114/70, pulse 88, well filled. Which tablet is right for the long run?",
     "sec": "drugs",
     "teach": "1 BETA-BLOCKER: bisoprolol 2.5–10 mg, slows, more filling. 2 or VERAPAMIL/DILTIAZEM (not at very high gradient with low pressure or lung water, not WITH a beta-blocker). 3 DISOPYRAMIDE, MAVACAMTEN: specialist. 4 still ≥ 50 mmHg + complaints: wall thinned by SURGERY or alcohol. AVOID: amlodipine, ACE inhibitors, nitrates, sildenafil, tamsulosin.",
     "options": [
      {
       "t": "Bisoprolol 2.5 mg, slowly upwards",
       "ok": true,
       "why": "Slower beat, longer filling, wider door.",
       "ref": "HCM chapter, glance (drug: beta-blocker), manage; starting dose STANDARD"
      },
      {
       "t": "Amlodipine 5 mg and enalapril",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Both widen the vessels: tomorrow he's lying on the floor again."
      },
      {
       "t": "Digoxin 250 µg",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It makes the heart beat harder: narrower."
      },
      {
       "t": "Isosorbide mononitrate against the pain",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That's the spray as a tablet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sudden death",
     "q": "Brother dead at 24, fainted himself, two runs of tachycardia, 22 mm. The calculator says about 20% in five years. What does that mean?",
     "sec": "manage",
     "teach": "HCM RISK-SCD (age, wall, upper chamber, gradient, family death, runs, faint): ≥ 6% DEFIBRILLATOR recommended; 4–6% can be considered; < 4% usually not; also scar, weak heart. ALREADY survived standstill: always. UNTIL THEN: no racing, no heavy carrying, never alone in water; family learns to press.",
     "options": [
      {
       "t": "Over 6%: he should get an implanted defibrillator, so refer him soon. Until then no heavy effort, and the family learns resuscitation",
       "ok": true,
       "why": "It doesn't prevent the attack, it ends it.",
       "ref": "HCM chapter, manage (≥ 6% ICD), glance, bt note (ICD needs referral)"
      },
      {
       "t": "Four out of five have no attack in five years: wait",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The line is 6, and he has all the warnings."
      },
      {
       "t": "Amiodarone instead, it protects just as well",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It calms runs but doesn't reliably prevent sudden death."
      },
      {
       "t": "A pacemaker is enough",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A pacemaker can't end a fast deadly rhythm with a shock."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The others",
     "multi": true,
     "q": "He has two children (6 and 11), a sister (30) and living parents. What do you arrange? Select all that apply.",
     "sec": "followup",
     "teach": "INHERITED: each child and sibling 50%. ECG + ULTRASOUND for all FIRST-degree relatives; children yearly to every 2 years, adults every 3–5, because it can appear LATER. RELATIVE: 13 mm is enough. GENE test in HIM first: then relatives without it can stop checks. FIBRILLATION: blood thinner whatever the score.",
     "options": [
      {
       "t": "ECG and ultrasound for children, sister and parents, and again every few years",
       "ok": true,
       "why": "A normal finding today doesn't exclude it for later.",
       "ref": "HCM chapter, bt note (screen first-degree relatives), followup (1–5 years)"
      },
      {
       "t": "If he ever gets fibrillation: blood thinner, whatever the score says",
       "ok": true,
       "why": "In this illness clots form particularly often.",
       "ref": "HCM chapter, manage (AF: anticoagulate regardless)"
      },
      {
       "t": "On hot days and with diarrhoea drink early, and show every doctor a note: 'No nitrate, no adrenaline drip for low pressure'",
       "ok": true,
       "why": "This note can save his life.",
       "ref": "HCM chapter, manage (avoid dehydration, vasodilators), pearls"
      },
      {
       "t": "Tell nobody, so as not to frighten the family",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "His brother didn't know either."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>No nitrate here.</b></li><li>Young, tall beats with deep T waves, murmur softer with legs up, sudden death in the family: thick heart muscle.</li><li>Low pressure: legs up, fluid, phenylephrine. No nitrate, no adrenaline, no dobutamine, no water tablets.</li><li>Bisoprolol for the long run. From 6% risk a defibrillator.</li><li>Every child, brother, sister and parent gets ECG and ultrasound, again and again.</li></ul>"
  });

  add({
   "id": "the-big-quiet-heart-52f",
   "chapter": "pericardial-effusion",
   "chapterTitle": "Pericardial effusion: approach",
   "title": "The big, quiet heart",
   "teaser": "The X-ray shows a heart like a water bag. The needle for draining is already lying on the tray, wrapped in blue. But she sits there calmly, in a thick jacket in July, says 'yes' very slowly, and her pressure is 118 over 86.",
   "specialty": "Heart and hormones",
   "hue": 198,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Needle Stays Wrapped",
   "diagnosis": "Large pericardial effusion from an underactive thyroid, without tamponade",
   "patient": "Woman, 52 years, 71 kg",
   "setting": "Regional referral hospital, Gelephu",
   "vitals": {
    "Temp": "35.7 °C",
    "Pulse": "56",
    "BP": "118/86",
    "SpO2": "95%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The size on the picture frightens everyone. But whether a needle is needed is decided by pressure, neck veins and breath, not by the size. And here a small tablet dries out the bag."
   },
   "objectives": [
    {
     "t": "Judge tamponade by the patient, not by the size",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the cause of a large, quiet effusion",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Start thyroxine gently and drain only with a reason",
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
   "intro": "<p><b>Tired, cold, hoarse for a year, 9 kg heavier. Slightly breathless on slopes.</b> <b>X-ray: heart enormous. Sent for draining.</b> Constipated, hair falls out.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Breathless lying flat, chest pain, faint; since when; FEVER, night sweat, weight loss, cough, TB in the house (in Bhutan the commonest cause!); cancer; joints, rash; kidneys; injury; tablets: amiodarone, lithium, minoxidil; THYROID: cold, constipation, voice, periods, skin, memory; operation, iodine",
       "a": "<b>Lies flat without trouble; no fever, no sweats, 9 kg MORE; no TB contact; after the last birth 'thyroid tablets for a while'.</b>",
       "k": "key",
       "min": 1,
       "why": "TB makes thin and feverish. She's getting heavier and colder.",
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
       "t": "Neck veins at 45°; pressure while breathing IN slowly: drop over 10?; heart sounds; pulse; liver, ankles; thyroid, scar; face, tongue, skin; ANKLE reflex: slow return; nodes; lungs",
       "a": "<b>Neck veins not full; drop of 6 on breathing in; sounds quiet; face puffy, skin dry and cool; ankle reflex returns very slowly; thyroid not felt.</b>",
       "k": "key",
       "min": 1,
       "why": "The slowly returning reflex tells you the diagnosis for free.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound of the heart",
       "tier": 1,
       "tat": 20,
       "a": "<b>Fluid all round, up to 24 mm (large is over 20). Right chambers DON'T collapse, big vein narrows on breathing in.</b>",
       "k": "key",
       "why": "Large, but the heart isn't being squeezed.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Pulse 56, all beats small, heights equal from beat to beat.</b>",
       "k": "key",
       "why": "Fluid and a slow thyroid both make small beats. Changing heights would warn of tamponade.",
       "sec": "invest"
      },
      {
       "t": "TSH and free T4",
       "tier": 2,
       "tat": 1440,
       "a": "<b>TSH 96 mIU/L (0.4–4); free T4 hardly measurable.</b>",
       "k": "key",
       "why": "This is the cause. The most useful test in a large, quiet effusion.",
       "sec": "invest"
      },
      {
       "t": "CRP, blood count, creatinine, HIV, sputum for TB",
       "tier": 1,
       "tat": 1440,
       "a": "<b>CRP 4; Hb 10.8; creatinine 1.1; negative; negative.</b>",
       "k": "key",
       "why": "TB and pus very unlikely, without proving it by needle.",
       "sec": "invest"
      },
      {
       "t": "Morning cortisol",
       "tier": 2,
       "tat": 1440,
       "a": "<b>16 µg/dL, normal.</b>",
       "k": "key",
       "why": "If the adrenal glands were failing too, thyroxine alone would trigger a crisis.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The needle",
     "q": "24 mm of fluid. The needle lies ready. She has 118/86, neck veins not full, the chambers don't collapse. What do you do?",
     "sec": "pearls",
     "teach": "TAMPONADE = PATIENT + ultrasound: low pressure, fast pulse, FULL neck veins, drop > 10 on breathing in, chambers collapse: NEEDLE NOW. SIZE deceives: 200 ml quickly kill, a litre slowly doesn't. NEEDLE also: suspected PUS, TB, cancer, or large + complaints despite treatment. RISKS: heart, liver, lung.",
     "options": [
      {
       "t": "Leave it wrapped: no tamponade, and the cause can be found in the blood",
       "ok": true,
       "why": "But look at her daily: it can change.",
       "ref": "Pericardial effusion chapter, subtitle (rate matters more than size), glance, pearls (relying on size alone)"
      },
      {
       "t": "Drain at once: over 20 mm is over 20 mm",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The number on the ultrasound isn't the patient."
      },
      {
       "t": "Furosemide until the bag is dry",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It doesn't dry the bag, but empties the heart."
      },
      {
       "t": "Heart failure: digoxin and home",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The heart pumps well. It's the bag that's full."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The slow one",
     "q": "Cold, hoarse, 9 kg heavier, reflex returns slowly, CRP 4. In Bhutan it's usually TB. Why not here?",
     "sec": "ddx",
     "teach": "LARGE EFFUSION: TB (weeks of fever, sweat, thinner, CRP up): the first thought in Bhutan. THYROID (cold, slow, heavier, CRP normal). CANCER (thinner, bloody, comes back). KIDNEYS (urea). LUPUS (joints, rash). After infarct/surgery. TORN AORTA (sudden). TSH belongs to EVERY unexplained large effusion.",
     "options": [
      {
       "t": "No fever, heavier instead of thinner, no inflammation, but every sign of a slow thyroid. TSH confirms it",
       "ok": true,
       "why": "You thought of TB, looked for it, and found something else.",
       "ref": "Pericardial effusion chapter, subtitle (causes), bt note (TB), invest"
      },
      {
       "t": "It is TB: six months of tablets to be sure",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Four drugs against an illness she doesn't have."
      },
      {
       "t": "Menopause",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It doesn't fill the heart bag."
      },
      {
       "t": "Cancer: tell the family",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Nothing points to it, and TSH 96 explains everything."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How much?",
     "q": "TSH 96, 71 kg, 52 years, heart bag full. How do you begin thyroxine?",
     "sec": "drugs",
     "teach": "FULL dose about 1.6 µg/kg: 71 × 1.6 = 114 µg. But OLD, SICK HEART, long underactive: START LOW: 25 µg, + 25 every 2–4 weeks. Too fast: chest pain, fibrillation, infarct. EMPTY stomach, 30–60 min before food and SUJA, 4 h apart from iron and calcium. TSH after 6–8 WEEKS. CORTISOL first if in doubt.",
     "options": [
      {
       "t": "25 µg in the morning on an empty stomach, 25 more every two to four weeks, towards about 100 to 125",
       "ok": true,
       "why": "A heart that has beaten slowly for a year wants to be woken gently.",
       "ref": "Pericardial effusion chapter, subtitle (thyroxine for hypothyroidism), drugs; dose STANDARD"
      },
      {
       "t": "115 µg from tomorrow, that's the calculated dose",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Correct as an aim, too fast as a start."
      },
      {
       "t": "500 µg into the vein",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "That's for coma. She's awake and stable."
      },
      {
       "t": "25 mg a day",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "A thousand times too much: µg, not mg."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day four",
     "q": "She's suddenly restless: pulse 112, 88/70, neck veins full, drop on breathing in 18. The nurse is bringing the propofol for the needle. What do you do?",
     "sec": "scenarios",
     "teach": "NOW IT'S TAMPONADE: drop > 10, full veins, fast, low. NEEDLE under ULTRASOUND, awake, SITTING up, LOCAL anaesthetic. BRIDGE: 250–500 ml saline. NEVER: propofol, breathing tube before draining (heart stops), water tablets, nitrate. OUT: the first 50 ml already save; the rest slowly by drain. SEND: ADA, Xpert, cells, culture.",
     "options": [
      {
       "t": "Awake, sitting up, local anaesthetic, 500 ml of saline running, needle under ultrasound at once",
       "ok": true,
       "why": "Propofol and a breathing tube could stop the heart now.",
       "ref": "Pericardial effusion chapter, subtitle (tamponade management), scenarios, manage"
      },
      {
       "t": "Propofol and tube first, so that she lies still",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The pressure in the chest then stops the filling."
      },
      {
       "t": "Furosemide 80 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It takes away the last filling."
      },
      {
       "t": "Thyroxine tenfold, it'll dry out faster",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "That takes months. She has minutes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In the autumn",
     "multi": true,
     "q": "She laughs again, TSH 5. What belongs to the follow-up? Select all that apply.",
     "sec": "followup",
     "teach": "BAG dries within 2–12 MONTHS as TSH falls: ultrasound every 1–3 months at first. TABLETS for LIFE, also when well; every pregnancy: more. ASK: suja, iron, calcium at the same time? If fluid stays despite normal TSH: look AGAIN for TB and cancer. Coming illness: don't stop thyroxine.",
     "options": [
      {
       "t": "Repeat the ultrasound until the bag is dry",
       "ok": true,
       "why": "It takes months, and she should know that.",
       "ref": "Pericardial effusion chapter, followup (echo surveillance)"
      },
      {
       "t": "Thyroxine for life, even when she feels healthy",
       "ok": true,
       "why": "She stopped it once before. That's how it began.",
       "ref": "Hypothyroidism: lifelong replacement STANDARD; pericardial effusion chapter, manage (cause-directed)"
      },
      {
       "t": "If fluid remains although TSH is normal: look for another cause",
       "ok": true,
       "why": "Someone can have two illnesses.",
       "ref": "Pericardial effusion chapter, subtitle (large chronic effusions), bt note"
      },
      {
       "t": "Now stop the tablet to see whether the thyroid works again",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "TSH was 96. It won't recover, and the bag would fill again."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>The needle stays wrapped.</b></li><li>Tamponade is decided by pressure, neck veins, breath and chambers, not by the size.</li><li>Large and quiet: TB first in Bhutan, but TSH belongs to every unexplained effusion.</li><li>Thyroxine gently: 25 µg, and up every few weeks. Micrograms, not milligrams.</li><li>If tamponade comes: awake, sitting up, fluid, needle. No propofol, no tube, no furosemide.</li></ul>"
  });
})();
