/* Clinical Quest cases, set 561 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-ecg-says-cannot-be-read-67f",
   "chapter": "bundle-branch-block",
   "chapterTitle": "Bundle branch block (RBBB and LBBB): interpretation",
   "title": "'This ECG can't be read'",
   "teaser": "The machine prints 'wide QRS, no statement possible'. The young doctor puts the paper aside: with this kind of heartbeat you can't see a heart attack anyway. The woman presses her fist to her chest and is grey in the face.",
   "specialty": "Heart",
   "hue": 4,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Reads the Unreadable",
   "diagnosis": "Heart attack hidden in a left bundle branch block",
   "patient": "Woman, 67 years, 58 kg",
   "setting": "District hospital Trongsa, more than five hours by road from the Heart Centre",
   "vitals": {
    "Temp": "36.4 °C",
    "Pulse": "88",
    "BP": "136/82",
    "SpO2": "95%",
    "RR": "20"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In a left bundle branch block ST is always shifted. But it follows a rule: it points AWAY from the QRS. Whoever knows the rule sees the infarct in ten seconds."
   },
   "objectives": [
    {
     "t": "Know how ST must look in a left bundle block",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Apply the three Sgarbossa signs",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Dissolve the clot safely when the lab is too far away",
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
   "intro": "<p><b>Pressure in the chest for 90 minutes, sweating, sick.</b> <b>The ECG is broad and strange.</b> High pressure for years. In her folder lies an ECG from two years ago, also broad.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain: when exactly, spreading, sweat, like never before?; tearing into the back (aorta!); OLD ECG?; bleeding inside the head ever, stroke, operation or head injury lately, ulcer bleeding, blood thinners, very high pressure (reasons against clot-dissolving); allergies; tablets",
       "a": "<b>Since 05:40, into the left arm, never before; no tearing; no bleeding, no stroke, no operation, no blood thinners; amlodipine.</b>",
       "k": "key",
       "min": 1,
       "why": "You ask about bleeding now, while the ECG is still running. That saves ten minutes.",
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
       "t": "Pressure in BOTH arms, pulses, neck veins, lungs (crackles), new murmur, cold hands; signs of bleeding; pale lids; belly; weigh or estimate the weight",
       "a": "<b>136/82 and 134/80; pulses equal; lungs clear; no murmur; hands cool and wet; 58 kg on the scale.</b>",
       "k": "key",
       "min": 1,
       "why": "Equal arms and no tearing pain make a torn aorta unlikely.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG now, beside the old one from two years ago",
       "tier": 1,
       "tat": 8,
       "a": "<b>Both: broad QRS 150 ms, notched in I and V6, deep in V1. NEW today: ST raised 2 mm in V5 and V6, where the QRS points up.</b>",
       "k": "key",
       "why": "That isn't allowed in a plain left bundle block. ST has to point down there.",
       "sec": "invest"
      },
      {
       "t": "Troponin (rapid test)",
       "tier": 1,
       "tat": 15,
       "a": "<b>Weakly positive.</b>",
       "k": "key",
       "why": "It fits, but you may not wait for it. The ECG and the pain decide.",
       "sec": "invest"
      },
      {
       "t": "Haemoglobin, platelets, creatinine, potassium, sugar",
       "tier": 1,
       "tat": 30,
       "a": "<b>12.4; 210,000; 0.9; 4.2; 148.</b>",
       "k": "key",
       "why": "Wide beats can also come from high potassium. Here it's normal.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the heart by hand",
       "tier": 2,
       "tat": 10,
       "a": "<b>Side wall hardly moves; no fluid around the heart; aorta not wide.</b>",
       "k": "key",
       "why": "A new wall that stands still supports the infarct. Don't lose time over it.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>Mediastinum not wide, lungs clear.</b>",
       "k": "key",
       "why": "Only if it's instant and dissection is a real question.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The rule",
     "q": "ST is raised in V5 and V6, and the QRS there points up. Why is this alarming in a left bundle block?",
     "sec": "scenarios",
     "teach": "LEFT BUNDLE BLOCK, normal: ST points AWAY from the QRS. SGARBOSSA, one is enough: 1 ST UP ≥ 1 mm where the QRS is UP. 2 ST DOWN ≥ 1 mm in V1, V2 or V3 (QRS down). 3 ST far too HIGH opposite the QRS: ST ÷ depth of S over a quarter. None present: infarct still possible, repeat.",
     "options": [
      {
       "t": "Because ST must point away from the QRS here. In the same direction means: an artery is blocked",
       "ok": true,
       "why": "The first and strongest Sgarbossa sign.",
       "ref": "Bundle branch block chapter, subtitle (Sgarbossa criteria), scenarios"
      },
      {
       "t": "It isn't: in this block ST is always shifted",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Shifted yes, but in the opposite direction."
      },
      {
       "t": "Because the block itself is new",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The old ECG shows the same block. It's the ST that's new."
      },
      {
       "t": "It's too fast for the machine",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "88 a minute is a normal rate, so speed isn't the problem."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now what?",
     "q": "Pain for 90 minutes, Sgarbossa positive, the Heart Centre over five hours away. What do you decide?",
     "sec": "manage",
     "teach": "TREAT LIKE AN ST INFARCT. Artery open by WIRE if possible within 120 MIN of the diagnosis. FURTHER away: DISSOLVE the clot within 10 MIN, if pain < 12 h and nothing forbids it. THEN transfer at once, don't wait for success. Every 30 minutes cost muscle.",
     "options": [
      {
       "t": "Dissolve the clot now with tenecteplase, then transfer to the Heart Centre straight away",
       "ok": true,
       "why": "Five hours of waiting would cost her the heart muscle.",
       "ref": "ACS chapter, glance (tenecteplase if PCI not within 120 min); bundle branch block chapter, pearls"
      },
      {
       "t": "Drive to the Heart Centre without the injection, the wire is better",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Better only if it's fast. Five hours isn't."
      },
      {
       "t": "Wait for a second troponin in three hours",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In three hours that part of the heart muscle is dead."
      },
      {
       "t": "Painkiller and observe: the ECG can't be judged",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It can be judged, and you have just done it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The doses",
     "q": "58 kg, 67 years. What do you give, and how much?",
     "sec": "drugs",
     "teach": "TENECTEPLASE once by weight: < 60 kg 30 mg, 60–69 35, 70–79 40, 80–89 45, ≥ 90 50. HALF from 75 years. + ASPIRIN 300 mg chewed + CLOPIDOGREL 300 mg (over 75: only 75). + ENOXAPARIN 30 mg vein, then 1 mg/kg under the skin every 12 h = 58 mg ≈ 60 mg (over 75: no vein dose, 0.75 mg/kg). STANDARD.",
     "options": [
      {
       "t": "Tenecteplase 30 mg once, aspirin 300 mg, clopidogrel 300 mg, enoxaparin 30 mg into the vein, then 60 mg under the skin every 12 hours",
       "ok": true,
       "why": "58 kg is under 60: 30 mg. And 58 mg is rounded to 60.",
       "ref": "ACS chapter, glance, drugs; weight table STANDARD (ESC)"
      },
      {
       "t": "Tenecteplase 50 mg for everyone, it's simplest",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "At 58 kg far too much: bleeding in the brain."
      },
      {
       "t": "Tenecteplase 15 mg, she's over 65",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "The half dose begins at 75."
      },
      {
       "t": "Tenecteplase 30 mg as a drip over 24 hours",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It's a single injection within seconds."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "60 to 90 minutes later",
     "q": "The pain is gone, ST back to the old pattern. The family says, 'Then we can stay here.' What do you say?",
     "sec": "followup",
     "teach": "SUCCESS: pain gone, ST down by HALF or more after 60–90 min. Even then: ANGIOGRAM within 2–24 h, for the crack is still there. FAILED: wire at once. WATCH: pressure, consciousness (headache, vomiting = brain bleed: stop everything, CT), bleeding, fast rhythms. NO needles into muscle.",
     "options": [
      {
       "t": "'The clot has dissolved, but the crack in the artery is still there. We'll go today, with monitor and defibrillator'",
       "ok": true,
       "why": "It works in a stable state, and she arrives in time.",
       "ref": "ACS chapter, glance (then transfer), manage; angiography 2–24 h STANDARD"
      },
      {
       "t": "'Yes, then you're healthy again'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Without treating the narrowing the next infarct threatens."
      },
      {
       "t": "'A second tenecteplase to be safe'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It brings bleeding, not safety."
      },
      {
       "t": "'Come to a check-up in four weeks'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The most dangerous days are just beginning."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other wide beats",
     "multi": true,
     "q": "Three ECGs with wide beats from this month. Which decisions are right? Select all that apply.",
     "sec": "populations",
     "teach": "LEFT block, found by chance: almost always a sick heart: HEART ULTRASOUND. RIGHT block (RSR in V1), young, well: often harmless. RIGHT block NEW + fast + low oxygen: LUNG CLOT. LEFT block + weak heart (EF ≤ 35%, QRS ≥ 150) despite tablets: pacemaker for both sides. FAINT + two wires blocked: monitor.",
     "options": [
      {
       "t": "Left bundle block found by chance, breathless on stairs: ultrasound of the heart",
       "ok": true,
       "why": "Behind it there's often a weak heart or a narrow valve.",
       "ref": "Bundle branch block chapter, subtitle, manage"
      },
      {
       "t": "New right bundle block, pulse 120, oxygen 88%: look for a clot in the lungs",
       "ok": true,
       "why": "The right heart is under pressure.",
       "ref": "Bundle branch block chapter, scenarios (new RBBB, tachycardia, hypoxia)"
      },
      {
       "t": "Right bundle block in a healthy 25-year-old, normal examination: no more tests",
       "ok": true,
       "why": "It is common in healthy people and harmless on its own.",
       "ref": "Bundle branch block chapter, subtitle (isolated RBBB)"
      },
      {
       "t": "Every left bundle block with chest pain gets clot dissolved, whatever ST looks like",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "That was the old rule. Today ST and the condition decide."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Reads the unreadable.</b></li><li>In a left bundle block ST points away from the QRS. If it points the same way, an artery is blocked.</li><li>Wire within 120 minutes, otherwise dissolve within ten.</li><li>Tenecteplase by weight: under 60 kg 30 mg, half the dose from 75 years.</li><li>Then transfer the same day, even when the pain is gone.</li></ul>"
  });

  add({
   "id": "the-stairs-without-a-warning-74m",
   "chapter": "bradycardia-heart-block",
   "chapterTitle": "Bradycardia and heart block (AV block, sinus node dysfunction)",
   "title": "The stairs without a warning",
   "teaser": "He has no memory of falling. 'I was at the top, and then I was at the bottom.' It's the second time in three weeks. The daughter has taken away his alcohol. The ECG says 'right bundle branch block', and somebody has written 'old age' on it.",
   "specialty": "Heart",
   "hue": 210,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Last Wire",
   "diagnosis": "Intermittent complete heart block with two of three conduction paths already blocked",
   "patient": "Man, 74 years, 63 kg",
   "setting": "Regional referral hospital, Gelephu",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "66",
    "BP": "142/78",
    "SpO2": "96%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The heart has three wires to its lower chambers. In him two are already dead, and one normal ECG says nothing about the moment when the third gives out. The next fall can be the last."
   },
   "objectives": [
    {
     "t": "Tell a dangerous faint from a harmless one",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Read two blocked wires from the ECG",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Bridge a block safely until the pacemaker",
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
   "intro": "<p><b>Twice unconscious within three weeks, without any warning.</b> <b>Awake again at once, face cut open.</b> Feels completely healthy now. Pulse 66, regular.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Before: standing long, pain, hot, sick, cough, passing urine (harmless kind) or NOTHING, sitting, lying, on effort; witnesses: colour, jerks, how long, confused after?; tongue; injury; chest pain, palpitations; TABLETS: diltiazem, beta-blocker, digoxin, donepezil, eye drops (timolol!), water tablets; earlier infarct; family",
       "a": "<b>No warning, once while sitting; pale, then bright red; awake after 20 seconds and clear; no tablets that slow the heart; eye drops: only artificial tears.</b>",
       "k": "key",
       "min": 1,
       "why": "Pale, then red, clear at once: the heart had stopped and started again.",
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
       "t": "Head injury, neck, wrists, hip; pressure lying and after 1 and 3 minutes standing; pulse for a full minute; murmur at the neck (narrow aortic valve!); neck veins; nerves; feet",
       "a": "<b>Cut above the eye, stitched; 142/78 lying, 136/76 standing; no murmur; nerves normal.</b>",
       "k": "key",
       "min": 1,
       "why": "An injury to the face means he couldn't protect himself: no warning at all.",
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
       "a": "<b>Right bundle block, QRS 150 ms, axis far to the left (up in I, down in II and aVF), PR 215 ms.</b>",
       "k": "key",
       "why": "Right wire blocked, left front wire blocked. He's living on one wire.",
       "sec": "invest"
      },
      {
       "t": "Potassium, calcium, thyroid, troponin",
       "tier": 1,
       "tat": 60,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Reversible causes first. High potassium also blocks wires.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the heart",
       "tier": 2,
       "tat": 45,
       "a": "<b>Pumps normally, valves open well.</b>",
       "k": "key",
       "why": "No infarct scar, no narrow valve.",
       "sec": "invest"
      },
      {
       "t": "CT of the head",
       "tier": 2,
       "tat": 60,
       "a": "<b>No bleeding.</b>",
       "k": "key",
       "why": "Because of the head injury, not to explain the faint.",
       "sec": "invest"
      },
      {
       "t": "Continuous monitoring on the ward",
       "tier": 1,
       "tat": 10,
       "a": "<b>Running. No event so far.</b>",
       "k": "key",
       "why": "That's the most important examination now. It must not be interrupted.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Home or bed?",
     "q": "He feels healthy and wants to go home. The ECG 'only' shows a right bundle block. What do you decide?",
     "sec": "pearls",
     "teach": "DANGEROUS FAINT: NO warning, SITTING, LYING or on EFFORT, injury, heart disease, abnormal ECG, sudden death in the family. HARMLESS: long standing, pain, hot, sick beforehand, young. TWO WIRES blocked (right block + axis far LEFT or RIGHT) + faint = MONITOR now, no driving.",
     "options": [
      {
       "t": "Stay on the monitor: a faint without warning and two of three wires blocked",
       "ok": true,
       "why": "The next one can last longer than 20 seconds.",
       "ref": "Bundle branch block chapter, pearls (syncope + bifascicular); bradycardia chapter, flowchart"
      },
      {
       "t": "Home, 24-hour ECG in six weeks",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He could be dead by then."
      },
      {
       "t": "Home with compression stockings: circulation",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Pressure standing is fine. That isn't it."
      },
      {
       "t": "Valproate: it was a seizure",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "No confusion afterwards, tongue unhurt."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which wires?",
     "q": "QRS 150, RSR in V1. In I the beat points up, in II and aVF down. What do you read from that?",
     "sec": "patho",
     "teach": "THREE WIRES: RIGHT, LEFT FRONT, LEFT BACK. RIGHT gone: RSR in V1, wide S in I and V6. LEFT FRONT gone: up in I, DOWN in II and aVF. LEFT BACK gone: down in I, up in aVF. Two gone = BIFASCICULAR. Long PR as well: the third may be ailing. Right block one day and left the next: pacemaker at once.",
     "options": [
      {
       "t": "The right and the left front wire are blocked. Everything runs over the left back one",
       "ok": true,
       "why": "And PR 215 suggests that one is slow too.",
       "ref": "Bundle branch block chapter, subtitle (fascicular blocks); bradycardia chapter, patho"
      },
      {
       "t": "Only the right wire",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Then the beat would point up in II as well."
      },
      {
       "t": "A fresh infarct of the back wall",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "No ST rise, no Q waves, no pain, troponin normal."
      },
      {
       "t": "Extra pathway (WPW)",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "That has a short PR and a slurred start."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "02:40, the alarm",
     "q": "The monitor: P waves 78, broad beats 30 a minute, independent. He's pale, 78/40, dizzy. What do you do first?",
     "sec": "manage",
     "teach": "BLOCK BELOW THE NODE (broad beats): ATROPINE 500 µg may be tried but often FAILS, don't wait for it. PADS on the chest: PACE through the skin, with a little fentanyl or midazolam. BRIDGE: ADRENALINE 2–10 µg/min or isoprenaline. Rate 70, current up until every spike has a beat AND the pulse is felt. Then a wire through the vein.",
     "options": [
      {
       "t": "Pacing pads on, pace through the skin, atropine 500 µg meanwhile, adrenaline 2 to 10 µg a minute as a bridge",
       "ok": true,
       "why": "Don't wait for atropine: with broad beats it often fails.",
       "ref": "Bradycardia chapter, manage, pearls (relying on atropine in wide-QRS CHB)"
      },
      {
       "t": "Atropine 500 µg every five minutes until 3 mg are reached, then think again",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "That's 25 minutes at 78/40."
      },
      {
       "t": "Lidocaine, as the beats are broad",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would put out the last emergency rhythm: standstill."
      },
      {
       "t": "Metoprolol against the irregular beats",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That would slow what is hardly there."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Skin pacing",
     "q": "The machine shows spikes and a broad beat after each, 70 a minute. How do you know that the heart really pumps?",
     "sec": "scenarios",
     "teach": "ELECTRICAL capture (spike + broad beat) isn't MECHANICAL: muscles twitch and fool the ECG. FEEL the pulse in the GROIN (the neck twitches along) or look at the oxygen curve. Current 5–10 mA above the threshold. It HURTS: pain relief. It's a bridge for hours. STANDARD.",
     "options": [
      {
       "t": "Feel the pulse in the groin or look at the curve of the oxygen probe",
       "ok": true,
       "why": "Only the pulse proves that blood is flowing.",
       "ref": "Transcutaneous pacing: mechanical capture STANDARD; bradycardia chapter, manage"
      },
      {
       "t": "The spikes on the screen are enough",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A spike only shows that current was sent."
      },
      {
       "t": "Feel the neck",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The neck muscles twitch along with the current."
      },
      {
       "t": "Switch it off for a minute and look",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Without it he may have no beat at all."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "Pacemaker in place, he's going home tomorrow. What belongs to the talk and to the letter? Select all that apply.",
     "sec": "followup",
     "teach": "PACEMAKER for: Mobitz II, 2:1, high-grade and complete block without a reversible cause, two wires + proven block. AT HOME: CARD always with you; arm on that side not above the shoulder for 4–6 weeks; pocket red, warm, open: COME. Phone 15 cm away. DRIVING: ask at the check (usually about a week). CHECK after 4–12 weeks, then yearly.",
     "options": [
      {
       "t": "Always carry the device card, and tell every doctor about it",
       "ok": true,
       "why": "It matters before surgery, MRI and in emergencies.",
       "ref": "Bradycardia chapter, followup (pacemaker clinic); pacemaker chapter, bt note"
      },
      {
       "t": "Come at once if the pocket gets red, warm or open, or if you get dizzy",
       "ok": true,
       "why": "Infection or a slipped wire: both must be seen the same day.",
       "ref": "Pacemaker chapter, presentation, complications"
      },
      {
       "t": "First check after a few weeks, then regularly",
       "ok": true,
       "why": "Then the battery and the wires are measured.",
       "ref": "Pacemaker chapter, followup"
      },
      {
       "t": "Take digoxin to support the pacemaker",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It slows the heart and has no use here."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>The last wire.</b></li><li>A faint without warning, sitting or with injury to the face: the heart until disproved.</li><li>Right bundle block with a far-left axis: two of three wires are gone. Monitor, don't send home.</li><li>Broad slow beats: pace through the skin, adrenaline as a bridge. Atropine often fails.</li><li>Feel the pulse in the groin: a spike isn't a heartbeat yet.</li></ul>"
  });

  add({
   "id": "only-a-little-depression-55m",
   "chapter": "acs-adult",
   "chapterTitle": "Acute Coronary Syndromes — Adults",
   "title": "'Only a little depression'",
   "teaser": "The note says: 'No ST elevation. Heparin, bed, angiogram the day after tomorrow.' But the man has been lying there for two hours, chewing on his lip, and the pain isn't going away. Look at V1 to V3 again. Turn the sheet over if you like, and hold it to the light.",
   "specialty": "Heart",
   "hue": 350,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Mirror Reader",
   "diagnosis": "Heart attack of the back wall (posterior infarct)",
   "patient": "Man, 55 years, 70 kg",
   "setting": "Paro hospital, 75 minutes by road from the Heart Centre",
   "vitals": {
    "Temp": "36.5 °C",
    "Pulse": "92",
    "BP": "128/84",
    "SpO2": "96%",
    "RR": "18"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A closed artery on the back of the heart can't be seen on an ordinary ECG, because no lead looks from there. What you see is its mirror image. Read as 'only depression', he loses two days instead of two hours."
   },
   "objectives": [
    {
     "t": "Recognise the mirror image in V1 to V3",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove it with leads on the back",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose the fast way to an open artery",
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
   "intro": "<p><b>Pressure in the chest for two hours, into the jaw. No relief from two sprays.</b> <b>ECG: ST low in V1 to V3.</b> Smokes, chews tobacco. Father died of a heart attack at 58.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain: beginning, spreading, constant or in waves; spray helped?; blue tablets (sildenafil) in the last 48 h; tearing, back; bleeding, stroke, operation, blood thinners; allergies; kidneys; smoking, doma with tobacco; diabetes",
       "a": "<b>Constant since 13:10; no sildenafil; no tearing; no bleeding ever; no stroke; no allergies.</b>",
       "k": "key",
       "min": 1,
       "why": "Constant pain despite treatment is itself a reason to open the artery.",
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
       "t": "Pressure both arms; heart: new MURMUR at the apex (valve muscle at the back torn!); crackles; neck veins; cold hands; pulses in the groins and wrists",
       "a": "<b>128/84 and 126/82; no murmur; lungs clear; pulses strong.</b>",
       "k": "key",
       "min": 1,
       "why": "Listen for a new murmur several times today: in back-wall infarcts the mitral valve can fail.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG (12 leads)",
       "tier": 1,
       "tat": 8,
       "a": "<b>ST flat and 2 mm low in V1 to V3, R tall in V2, T upright. No ST elevation anywhere.</b>",
       "k": "key",
       "why": "Tall R, low flat ST, upright T: turned upside down that's Q, ST rise, T inversion.",
       "sec": "invest"
      },
      {
       "t": "Extra leads V7, V8, V9 on the back, under the left shoulder blade",
       "tier": 1,
       "tat": 5,
       "a": "<b>ST raised by 1 mm in V7 to V9.</b>",
       "k": "key",
       "why": "0.5 mm is enough here. The infarct is proven.",
       "sec": "invest"
      },
      {
       "t": "Troponin",
       "tier": 1,
       "tat": 20,
       "a": "<b>Clearly raised.</b>",
       "k": "key",
       "why": "Only confirms it. The decision was already made.",
       "sec": "invest"
      },
      {
       "t": "Haemoglobin, platelets, creatinine, potassium",
       "tier": 1,
       "tat": 30,
       "a": "<b>14.8; 240,000; 1.0; 4.1.</b>",
       "k": "key",
       "why": "For blood thinners and contrast dye.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the heart by hand",
       "tier": 2,
       "tat": 10,
       "a": "<b>Back wall doesn't move, mitral valve closes properly.</b>",
       "k": "key",
       "why": "Fits. And no fluid around the heart.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The mirror",
     "q": "ST low and flat in V1 to V3, tall R, upright T, constant pain. What do you think, and what do you do next?",
     "sec": "ddx",
     "teach": "ST LOW in V1–V3: 1 MIRROR of a BACK-WALL infarct: flat, R tall, T UP. 2 lack of blood at the front: T often down, also low in V4–V6. Prove it: V7 (back armpit line), V8 (tip of shoulder blade), V9 (beside the spine), same height as V6. ST ≥ 0.5 mm (men under 40: 1 mm) = INFARCT. Look for it in every inferior infarct too.",
     "options": [
      {
       "t": "Infarct on the back wall: three leads on the back, at once",
       "ok": true,
       "why": "It takes two minutes and changes two days.",
       "ref": "ACS chapter, overview (STEMI equivalent), invest; posterior leads STANDARD (ESC)"
      },
      {
       "t": "Infarct without ST elevation: heparin, angiogram the day after tomorrow",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The artery is closed now, not the day after tomorrow."
      },
      {
       "t": "Old changes, compare in three weeks",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He's in pain now, so the artery is closed now."
      },
      {
       "t": "Low potassium",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It's 4.1, and U waves are missing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The way",
     "q": "V7 to V9 raised. The Heart Centre is 75 minutes away, the lab there is ready. Dissolve the clot or drive?",
     "sec": "manage",
     "teach": "WIRE within 120 MIN of diagnosis = better than dissolving: opens more, less brain bleeding. ADD IT UP: getting ready + road + door to wire: 15 + 75 + 20 = 110 min. Fits, so GO, no tenecteplase. ROAD closed or > 120 min: dissolve NOW. CALL first; monitor + defibrillator on board.",
     "options": [
      {
       "t": "Drive now: 15 minutes to leave, 75 on the road, 20 in the lab make 110",
       "ok": true,
       "why": "Under 120, so the wire is the better way.",
       "ref": "ACS chapter, glance (primary PCI if within 120 min), bt note (Heart Centre)"
      },
      {
       "t": "Tenecteplase and stay here",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "The wire is reachable in time and safer."
      },
      {
       "t": "First tenecteplase, then straight to the wire",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Full dose followed at once by a wire: more bleeding, worse result."
      },
      {
       "t": "Tomorrow morning, in daylight",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then the muscle is dead."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before leaving",
     "q": "70 kg, no bleeding risk. Which tablets and injections now?",
     "sec": "drugs",
     "teach": "ASPIRIN 300 mg chewed + a SECOND: ticagrelor 180 mg or prasugrel 60 mg if there is some; otherwise CLOPIDOGREL 600 mg (for the wire; 300 with dissolving). HEPARIN 70–100 units/kg at the wire = 4,900–7,000: arrange with the lab. ATORVASTATIN 80 mg. OXYGEN only if < 90%. MORPHINE only for severe pain: slows the tablets.",
     "options": [
      {
       "t": "Aspirin 300 mg chewed, clopidogrel 600 mg, atorvastatin 80 mg, heparin as agreed with the lab. No oxygen at 96%",
       "ok": true,
       "why": "Ticagrelor isn't on the national list, so clopidogrel in the higher dose.",
       "ref": "ACS chapter, glance, bt note (ticagrelor not on NEML); PCI loading dose STANDARD"
      },
      {
       "t": "Aspirin 75 mg and clopidogrel 75 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "That's the later daily dose. It takes days to work."
      },
      {
       "t": "Oxygen 10 litres and three more sprays",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "At 96% oxygen brings nothing, and sprays don't open a closed artery."
      },
      {
       "t": "Ibuprofen 400 mg for the pain",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It hinders aspirin and harms the healing heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day three",
     "q": "The artery is open. Suddenly he's gasping, foam on his lips, 86/50, a new loud murmur at the apex. What is it?",
     "sec": "complications",
     "teach": "MECHANICAL BREAK, days 1–7: 1 PAPILLARY MUSCLE torn (back wall!): sudden lung water + murmur at the APEX (may be soft). 2 HOLE in the wall between chambers: murmur beside the BREASTBONE, thrill, less lung water. 3 WALL torn: collapse, tamponade. ULTRASOUND at once, breathing support, surgeon.",
     "options": [
      {
       "t": "A heart valve muscle has torn: ultrasound, breathing support, surgeon, all now",
       "ok": true,
       "why": "Tablets alone can't hold it.",
       "ref": "ACS chapter, glance (new murmur: mechanical complication), complications"
      },
      {
       "t": "Pneumonia: antibiotics",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Suddenly within minutes, with a new murmur?"
      },
      {
       "t": "Fear: diazepam",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "He's drowning. Diazepam stops his breathing."
      },
      {
       "t": "Two litres of fluid for the low pressure",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It goes straight into his lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For life",
     "multi": true,
     "q": "After three weeks he goes home. What belongs to the plan? Select all that apply.",
     "sec": "followup",
     "teach": "ASPIRIN for life + the SECOND for 12 MONTHS, never stop on your own (stent closes!). STATIN high. BETA-BLOCKER, above all if EF ≤ 40%. ACE inhibitor. TOBACCO and doma with tobacco: stop, the strongest single measure. Walking, rehabilitation. Pain > 5 min despite spray: CALL. Family: pressure, fats.",
     "options": [
      {
       "t": "Two platelet tablets for 12 months without a gap, then aspirin for life",
       "ok": true,
       "why": "A gap can close the stent within hours.",
       "ref": "ACS chapter, glance (two antiplatelets for 12 months)"
      },
      {
       "t": "Stop smoking and chewing tobacco, with help and nicotine replacement",
       "ok": true,
       "why": "That lowers his risk more than any tablet.",
       "ref": "ACS chapter, overview (tobacco), glance (no smoking)"
      },
      {
       "t": "Atorvastatin 80 mg, and an ACE inhibitor",
       "ok": true,
       "why": "They hold the cracked wall and protect the muscle.",
       "ref": "ACS chapter, glance, bt note (80 mg is eight tablets of 10 mg)"
      },
      {
       "t": "Complete rest for six months",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Walking and rehabilitation make him live longer."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Mirror reader.</b></li><li>ST flat and low in V1 to V3 with a tall R and upright T: the mirror image of a back-wall infarct.</li><li>Three leads on the back prove it. Half a millimetre is enough.</li><li>Under 120 minutes to the wire: drive. Otherwise dissolve now.</li><li>New murmur and lung water in the first week: a torn valve muscle. Surgeon.</li></ul>"
  });

  add({
   "id": "the-pain-is-gone-now-49m",
   "chapter": "chest-pain-adult-approach",
   "chapterTitle": "Chest pain — approach in adults",
   "title": "'The pain is gone now'",
   "teaser": "He's already putting on his jacket. 20 minutes of pressure on the way up to the monastery, then again this morning, and now nothing. The first troponin is fine. The colleague is filling in the form for the exercise test. Your eye catches on the T wave in V3.",
   "specialty": "Heart",
   "hue": 285,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "T Wave Whisperer",
   "diagnosis": "Critical narrowing of the front heart artery (Wellens pattern), then closing",
   "patient": "Man, 49 years, 74 kg",
   "setting": "Emergency room, JDWNRH, with a heart catheter lab",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "72",
    "BP": "138/86",
    "SpO2": "97%",
    "RR": "14"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "The most dangerous ECG in the emergency room is recorded when the patient feels fine. The artery was closed and has opened again by itself, by a hair. An exercise test now could kill him."
   },
   "objectives": [
    {
     "t": "Recognise the T wave that warns in the pain-free time",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know which test is now forbidden",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise when the artery closes without ST elevation",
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
   "intro": "<p><b>Three attacks of chest pressure in two days, the last three hours ago, 20 minutes.</b> <b>Now completely free of pain.</b> Smokes, blood pressure high, fats never measured.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Attacks: how long, how often, more often or with less effort?, at rest?, spreading, sweat; what helped; pain NOW 0–10; tearing, breathing pain, meals (others); risks: smoking, sugar, pressure, father, mother; cocaine, sildenafil; bleeding",
       "a": "<b>First while climbing, today at rest; 20 minutes each; into both arms with sweat; pain now 0; father bypass at 54; no sildenafil.</b>",
       "k": "key",
       "min": 1,
       "why": "From effort to rest within two days: that's unstable, whatever the blood says.",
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
       "t": "Pressure both arms; press on the chest; heart: murmur; lungs; legs; pulses; yellow lumps at the eyelids or on tendons",
       "a": "<b>All normal; yellow plaques on both upper lids.</b>",
       "k": "key",
       "min": 1,
       "why": "A normal examination is the rule here. It doesn't make the pain harmless.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "ECG now, without pain",
       "tier": 1,
       "tat": 8,
       "a": "<b>T waves deeply and evenly inverted in V2 to V4 (up to 8 mm). ST level. R waves kept, no Q.</b>",
       "k": "key",
       "why": "This pattern in the pain-free time belongs to a tight spot high in the front artery.",
       "sec": "invest"
      },
      {
       "t": "Troponin now and after 1 to 3 hours",
       "tier": 1,
       "tat": 120,
       "a": "<b>18, then 41 ng/L (normal up to 14).</b>",
       "k": "key",
       "why": "Hardly raised, but rising. In this pattern it can even be normal.",
       "sec": "invest"
      },
      {
       "t": "Fats, sugar, kidneys, blood count",
       "tier": 1,
       "tat": 60,
       "a": "<b>LDL 192 mg/dL; HbA1c 5.9%; creatinine 0.9; Hb 15.</b>",
       "k": "key",
       "why": "LDL over 190 and a father with a bypass at 54: think of an inherited cause.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the heart",
       "tier": 2,
       "tat": 30,
       "a": "<b>Front wall moves a little less, pumps well.</b>",
       "k": "key",
       "why": "The muscle is stunned but alive. There's a great deal to save.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "No wide mediastinum, no air.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The jacket",
     "q": "Free of pain, T deeply inverted in V2 to V4, troponin hardly raised. What do you say about the jacket?",
     "sec": "ddx",
     "teach": "WELLENS: chest pain BEFORE, now PAIN-FREE; T in V2–V3 deeply inverted (or first up, then down), ST level, no Q, troponin normal or little raised = TIGHT FRONT ARTERY. Without opening: large infarct often within days. OTHERS with T down: lung clot, brain bleed, thick heart, children.",
     "options": [
      {
       "t": "'Take it off again. This T wave means that your most important heart artery is almost closed'",
       "ok": true,
       "why": "He stays on the monitor, with angiography soon.",
       "ref": "Chest pain chapter, ddx clues, scenarios (don't discharge on one test); Wellens pattern STANDARD"
      },
      {
       "t": "'All fine, pain gone, blood fine'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The first troponin is not enough, and the ECG speaks."
      },
      {
       "t": "'Stomach: omeprazole, and home'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Pressure while climbing into both arms isn't the stomach."
      },
      {
       "t": "'Muscles: diclofenac'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would even raise his risk."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The form",
     "q": "The colleague hands over the form: 'Exercise test today, then we'll know for sure.' What do you do with it?",
     "sec": "manage",
     "teach": "EXERCISE TEST FORBIDDEN: attacks at rest, Wellens, fresh infarct, tight aortic valve with symptoms, inflamed heart. HERE straight to ANGIOGRAPHY, within 24 h; at ONCE if pain returns, pressure falls, lungs fill, dangerous rhythms. HEART SCORE is for UNCLEAR cases, not for this one.",
     "options": [
      {
       "t": "Throw it away. On effort the artery could close. Angiography within 24 hours, the lab is told now",
       "ok": true,
       "why": "Unstable patients are never exercised.",
       "ref": "Chest pain chapter, manage (high risk: admit, cardiology); exercise contraindication STANDARD"
      },
      {
       "t": "Do it, but only at half speed",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He had his last attack at rest."
      },
      {
       "t": "Chemical stress test instead",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That is stress for the same artery."
      },
      {
       "t": "CT of the arteries next week",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It only delays what's certain to be needed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The phone rings",
     "q": "23:10. Pressure 9 out of 10, wet with sweat. New ECG: ST starts low in V2 to V5 and climbs steeply into huge T waves. No ST elevation. What now?",
     "sec": "scenarios",
     "teach": "DE WINTER: ST at the start 1–3 mm LOW, climbs into TALL, symmetric T in V2–V5, aVR a little up = FRONT ARTERY CLOSED, though no ST elevation. TREAT AS AN ST INFARCT. TALL T also: potassium (narrow, tent-shaped, no ST depression). CAREFUL: T upright again WITH pain is no improvement: closing.",
     "options": [
      {
       "t": "The front artery is closed: catheter lab at once, as with ST elevation",
       "ok": true,
       "why": "Not in the morning. Now, by phone while you walk.",
       "ref": "Chest pain chapter, manage (STEMI: reperfusion now); de Winter pattern STANDARD"
      },
      {
       "t": "The T waves are upright again: improvement",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Upright with pain is the opposite."
      },
      {
       "t": "High potassium: calcium",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The tests were normal, and pain with low ST speaks against it."
      },
      {
       "t": "Third troponin in three hours",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By then the front wall is lost."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "On the way",
     "q": "74 kg. He has already had aspirin 300 mg. The lab needs 20 minutes. He's in pain, 142/88, 96%. What do you do in the meantime?",
     "sec": "drugs",
     "teach": "SECOND platelet tablet: clopidogrel 600 mg (or ticagrelor 180 mg). HEPARIN 70–100 units/kg: 74 × 70 = 5,180 → 5,000 units. DEFIBRILLATOR PADS on, go with him. SPRAY if upper pressure > 90, no sildenafil. MORPHINE 2–4 mg only for severe pain. NO beta-blocker by vein with shock or lung water. NO oxygen ≥ 90%.",
     "options": [
      {
       "t": "Clopidogrel 600 mg, heparin 5,000 units, spray, pads on the chest, and go along yourself",
       "ok": true,
       "why": "5,000 units are just under 70 per kilo. The pads, because the heart can fibrillate at any moment.",
       "ref": "Chest pain chapter, drugs; ACS chapter, glance; heparin dose STANDARD"
      },
      {
       "t": "Heparin 50,000 units",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times too much. Read ampoules aloud."
      },
      {
       "t": "Tenecteplase quickly, then the lab",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The lab is ready in 20 minutes."
      },
      {
       "t": "Diltiazem and wait for the pain to pass",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "It relaxes the vessel but doesn't open a clot."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why so young?",
     "multi": true,
     "q": "The stent is in, the front wall saved. LDL 192, father bypass at 54, yellow plaques on the lids. What belongs to this? Select all that apply.",
     "sec": "followup",
     "teach": "LDL ≥ 190 + early heart disease in the FAMILY = think of INHERITED high cholesterol: 1 in 250–300. CHILDREN and SIBLINGS tested (children from age 5–10). STATIN high + EZETIMIBE 10 mg if LDL not < 55 mg/dL. SMOKING. REPORT the T wave to colleagues.",
     "options": [
      {
       "t": "Test the fats of his children and siblings",
       "ok": true,
       "why": "Half of them may carry it, and early treatment prevents the infarct.",
       "ref": "Familial hypercholesterolaemia: cascade testing STANDARD; chest pain chapter, followup (risk factors)"
      },
      {
       "t": "Atorvastatin 80 mg, check LDL after 4 to 6 weeks, add ezetimibe if it isn't under 55",
       "ok": true,
       "why": "After an infarct lower is better.",
       "ref": "ACS chapter, glance (high-intensity statin); target STANDARD (ESC)"
      },
      {
       "t": "Show both ECGs at the morning meeting",
       "ok": true,
       "why": "The next one will also say that the pain is gone.",
       "ref": "Chest pain chapter, pearls (one normal troponin = discharge)"
      },
      {
       "t": "Vitamin E and garlic instead of a statin",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Neither prevents infarcts."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>The T wave whispers.</b></li><li>Pain gone, T deeply inverted in V2 and V3: the front artery is almost closed. No exercise test, angiography soon.</li><li>Pain back, ST low and climbing into tall T waves: closed, even without ST elevation.</li><li>A single normal troponin sends nobody home.</li><li>LDL over 190 with early heart disease in the family: test the relatives.</li></ul>"
  });

  add({
   "id": "a-spike-and-nothing-behind-it-71f",
   "chapter": "pacemaker-devices",
   "chapterTitle": "Pacemakers and Implanted Defibrillators — Practical Care",
   "title": "A spike and nothing behind it",
   "teaser": "'But she has a pacemaker,' says the husband, and holds out the little card. 'So it can't be the heart.' She sits bent over on the bench and can hardly lift her head. The monitor shows thin needles, one after another, exactly on time.",
   "specialty": "Heart",
   "hue": 52,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Capture Check",
   "diagnosis": "Pacemaker without effect: the wire has slipped in the first weeks",
   "patient": "Woman, 71 years, 55 kg",
   "setting": "Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "36.5 °C",
    "Pulse": "32",
    "BP": "82/48",
    "SpO2": "94%",
    "RR": "20"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The device is doing its job: it sends current. But the current isn't reaching the heart muscle. You must see that from the paper, and give her a heartbeat within minutes."
   },
   "objectives": [
    {
     "t": "Read a device fault from spikes and beats",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Bridge until the wire is fixed",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find the cause: wire, potassium, infarct, drugs",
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
   "intro": "<p><b>Pacemaker three weeks ago because of a very slow heartbeat.</b> <b>Dizzy since this morning, nearly fainted twice.</b> Pulse 32. Yesterday she hung up washing with both arms.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Card: type, date, reason, does she DEPEND on it?; arm lifted, fall, knock, twisting at the pocket; chest pain (infarct at the wire tip), breathless; twitching of belly or chest, hiccups; tablets: flecainide, amiodarone; vomiting, kidneys (potassium); fever, pocket",
       "a": "<b>One wire in the right chamber, 70 a minute, for slow atrial fibrillation; arm high above her head yesterday; hiccups since the evening; no chest pain; no fever.</b>",
       "k": "key",
       "min": 1,
       "why": "Hiccups: the slipped wire may be stimulating the diaphragm.",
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
       "t": "Awake?; pulse at wrist AND groin; pressure; neck veins (tamponade after a wire has gone through?), heart sounds quiet?; lungs, both sides; pocket: red, swollen, moved; hands cold",
       "a": "<b>Awake, slow; pulse 32 also in the groin; neck veins not full; sounds clear; breathing equal; pocket dry and calm; hands cold.</b>",
       "k": "key",
       "min": 1,
       "why": "No full neck veins and clear sounds: less likely that the wire has pierced the wall.",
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
       "tat": 5,
       "a": "<b>Spikes at exactly 70 a minute, no QRS after them. Independently broad beats at 32. No P waves, trembling baseline.</b>",
       "k": "key",
       "why": "The device senses badly and paces without capture. Her own emergency rhythm keeps her alive.",
       "sec": "invest"
      },
      {
       "t": "Potassium, calcium, acid, creatinine",
       "tier": 1,
       "tat": 15,
       "a": "<b>4.4; normal; 7.36; 1.1.</b>",
       "k": "key",
       "why": "High potassium or acid blood raise the current that's needed. Not here.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray from the front and the side, beside the old one",
       "tier": 1,
       "tat": 20,
       "a": "<b>Tip of the wire no longer at the bottom of the right chamber, but near the valve. No collapsed lung.</b>",
       "k": "key",
       "why": "Slipped. In the first six weeks the wire hasn't grown in yet.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the heart by hand",
       "tier": 1,
       "tat": 10,
       "a": "<b>No fluid around the heart.</b>",
       "k": "key",
       "why": "A pierced wall would show here.",
       "sec": "invest"
      },
      {
       "t": "Troponin",
       "tier": 1,
       "tat": 60,
       "a": "<b>Barely raised, stays the same.</b>",
       "k": "key",
       "why": "No infarct. The slow pulse alone explains it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What the paper says",
     "q": "Spikes on time at 70, no beat after them, broad beats of her own at 32. What is broken?",
     "sec": "ddx",
     "teach": "THREE FAULTS: 1 spike, NO beat = NO CAPTURE: wire slipped, broken, potassium, infarct at the tip, flecainide, battery low. 2 pause, NO spike = NO OUTPUT or it's hearing things that aren't there (muscle, diathermy). 3 spikes in the wrong place, on her own beats = it senses too LITTLE. First WEEKS: usually the WIRE. YEARS: battery, break.",
     "options": [
      {
       "t": "The current comes but doesn't seize the heart muscle: loss of capture",
       "ok": true,
       "why": "Three weeks after the operation usually a slipped wire.",
       "ref": "Pacemaker chapter, ddx (failure to capture), qbank"
      },
      {
       "t": "The battery is empty",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Then the spikes would be missing or slower."
      },
      {
       "t": "Nothing: spikes prove that it works",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A spike is only current, not a heartbeat."
      },
      {
       "t": "Ventricular tachycardia",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "At 32 a minute it can't be."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "82/48",
     "q": "She's getting drowsy. What do you do in the next minutes?",
     "sec": "manage",
     "teach": "PADS: front left + BACK, about 8–10 cm AWAY from the device. PACE through the skin at 70, current up until spike + broad beat + PULSE in the groin. Small dose of fentanyl 25–50 µg. MEANWHILE: ADRENALINE 2–10 µg/min or isoprenaline; atropine rarely helps with broad beats. LIE on the LEFT or back as before: the tip may touch again.",
     "options": [
      {
       "t": "Pace through the skin with pads on front and back, away from the device, and adrenaline 2 to 10 µg a minute as a bridge",
       "ok": true,
       "why": "A heartbeat first, the cause afterwards.",
       "ref": "Pacemaker chapter, scenarios (spikes with no QRS: transcutaneous pacing), manage; pad position STANDARD"
      },
      {
       "t": "Magnet on the device",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It makes it pace at a fixed rate. That still won't seize the muscle."
      },
      {
       "t": "Send her to Thimphu first, nothing can be done here",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She may not survive the road at 32."
      },
      {
       "t": "Two litres of fluid",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The pump is slow, not empty."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The road",
     "q": "Pads work: 70 beats, 108/64. The wire can only be fixed at the referral hospital. How does she travel?",
     "sec": "scenarios",
     "teach": "PADS are a bridge for HOURS: hurt, burn, slip. For a long road: TEMPORARY WIRE through the vein (jugular, groin) if someone can do it, or air transfer. WITH HER: doctor, spare pads, battery, adrenaline pump, bag. CHECK every 15 min: pulse, skin under the pads. CALL: card, old X-ray, ECGs. HEPARIN not needed.",
     "options": [
      {
       "t": "Temporary wire through the vein if there's someone who can, otherwise by air with pads, adrenaline and an escort. Call first and send the ECG",
       "ok": true,
       "why": "The time on the pads should be as short as possible.",
       "ref": "Pacemaker chapter, bt note (interrogation and implantation at the national referral hospital), manage"
      },
      {
       "t": "In the family car, now that she's better",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "If the pads slip, she's dead."
      },
      {
       "t": "Wait here until the wire grows back on",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It won't do that by itself."
      },
      {
       "t": "Switch off the pads now and then to spare the battery",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Without them only 32 are left, or nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next one",
     "q": "Another patient, dependent on the device, is to have her gallbladder out with diathermy. The surgeon asks, 'Magnet on and go?'",
     "sec": "conflicts",
     "teach": "BEFORE surgery: CARD, last check, DEPENDENT?, device team. Diathermy current is mistaken for heartbeats: the device PAUSES. SO: BIPOLAR or short bursts, return plate so that the current doesn't cross the device. MAGNET: PACEMAKER usually fixed pace; ICD: usually only shocks OFF, no fixed pace! Differs by maker. AFTERWARDS: check.",
     "options": [
      {
       "t": "First the card and the device team, bipolar or short bursts, plate far from the device, oxygen curve watched, check afterwards",
       "ok": true,
       "why": "A magnet does different things in different devices.",
       "ref": "Pacemaker chapter, manage (before surgery, in theatre), conflicts, pearls (magnet)"
      },
      {
       "t": "Yes, a magnet always helps",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "In an ICD it only switches off the shocks."
      },
      {
       "t": "Never operate on people with a pacemaker",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "With a plan the operation is safe for almost all of them."
      },
      {
       "t": "Unplug the diathermy and do without any",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "The bleeding would be the greater danger. Bipolar is possible."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Back home",
     "multi": true,
     "q": "The wire is back in place. What do you tell her and her husband? Select all that apply.",
     "sec": "followup",
     "teach": "4–6 WEEKS: elbow on that side not above the SHOULDER, nothing heavy; but MOVE the arm gently (stiff shoulder). COUNT the PULSE every morning for a minute: under the set rate = COME. Dizzy, faint, HICCUPS, twitching, red pocket: come. CARD. MRI only with the device team.",
     "options": [
      {
       "t": "'Don't lift the arm above the shoulder for six weeks, but move it gently every day'",
       "ok": true,
       "why": "The wire grows in, and the shoulder doesn't stiffen.",
       "ref": "Pacemaker chapter, presentation (lead displacement after implantation); arm advice STANDARD"
      },
      {
       "t": "'Count your pulse every morning. If it's under 70, come the same day'",
       "ok": true,
       "why": "Her device is set to 70. Less means it isn't seizing.",
       "ref": "Pacemaker chapter, presentation (slow pulse), followup"
      },
      {
       "t": "'Hiccups, twitching in the belly or dizziness: come at once'",
       "ok": true,
       "why": "These can be the first signs of a slipped wire.",
       "ref": "Pacemaker chapter, presentation; diaphragm stimulation STANDARD"
      },
      {
       "t": "'Never use a mobile phone again'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "15 cm distance from the device is enough."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Capture check.</b></li><li>A spike without a beat is current without effect. A pacemaker doesn't exclude a heart problem.</li><li>In the first weeks it's usually the slipped wire. Then potassium, infarct, drugs.</li><li>Pads on front and back, away from the device. Adrenaline as a bridge. Feel the pulse in the groin.</li><li>A magnet isn't a cure-all: in an ICD it only switches off the shocks.</li></ul>"
  });
})();
