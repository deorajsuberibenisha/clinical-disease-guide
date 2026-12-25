/* Clinical Quest cases, set 549 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "ten-minutes-to-go-15m",
   "chapter": "sports-concussion",
   "chapterTitle": "Concussion in sport and daily life",
   "title": "Ten minutes to go",
   "teaser": "Header, collision, he's down, he's up again. 'I'm fine!' The score is 1–1, he's the striker, the coach is looking at you. He knows his name. But when you ask who scored the goal, he says: 'Which goal?' He scored it himself, eight minutes ago.",
   "specialty": "Sports medicine / Emergency medicine",
   "hue": 96,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "If in Doubt, Out",
   "diagnosis": "Concussion in a school football match",
   "patient": "Boy, 15 years, 54 kg",
   "setting": "School football ground, then district hospital",
   "vitals": {
    "Pulse": "92",
    "BP": "116/70",
    "RR": "16",
    "SpO2": "98%",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A second blow today, on a brain that's still reeling, can be far worse than the first. The coach decides on the match. You decide on the head."
   },
   "objectives": [
    {
     "t": "Recognise it without loss of consciousness",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know who needs a scan",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Bring him back step by step: first school, then sport",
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
   "intro": "<p><b>Clash of heads in the 80th minute.</b> <b>Not unconscious.</b> He <b>looks dazed</b>, holds his head, and <b>wants to play on</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ASK HIM: which half, who scored, whom did we play last?; headache, dizzy, sick, blurred or DOUBLE vision, light; NECK pain, tingling in arms or legs; what he remembers before and after; vomited: how often; fit; WITNESSES: how did he fall, was he out?; earlier concussions; blood thinner, bleeding illness; medicines",
       "a": "<b>Doesn't remember his own goal; headache, light hurts; no neck pain; once sick, not vomited; a similar knock five weeks ago that he kept quiet about.</b>",
       "k": "key",
       "min": 1,
       "why": "Two in five weeks: that makes everything slower and more careful.",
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
       "t": "NECK first: tender, movement; GCS; pupils; arms and legs; walk heel-to-toe, stand on one leg; words to remember; skull: dent, bruise behind the ear, clear fluid from nose or ear; again every 15–30 minutes",
       "a": "<b>Neck free; GCS 15; pupils equal; sways walking heel-to-toe; remembers two of five words; skull smooth.</b>",
       "k": "key",
       "min": 1,
       "why": "GCS 15 doesn't mean 'nothing's wrong'. It only means 'awake'.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the head",
       "tier": 3,
       "tat": 20,
       "a": "<b>Not needed at present.</b>",
       "k": "key",
       "why": "Only with warning signs. It shows bleeding, never concussion itself.",
       "sec": "invest"
      },
      {
       "t": "Observation with written checks",
       "tier": 1,
       "tat": 20,
       "a": "<b>Four hours: better, GCS 15, no vomiting.</b>",
       "k": "key",
       "why": "The best test for a slow bleed is a person who looks again.",
       "sec": "invest"
      },
      {
       "t": "Concussion test (SCAT6, from 13 years) within 72 hours",
       "tier": 1,
       "tat": 15,
       "a": "<b>Clearly below normal for memory and balance.</b>",
       "k": "key",
       "why": "The starting value one measures recovery against.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'I'm fine!'",
     "q": "Ten minutes to go, 1–1. The coach: 'He wasn't even unconscious. Can he go back on?' What do you say?",
     "sec": "glance",
     "teach": "CONCUSSION: loss of consciousness NOT needed. One sign is enough: dazed, memory gap, headache, dizzy, unsteady, unlike himself. OUT, no return the SAME day. Not left alone; no driving, bike or motorbike. If in doubt, sit them out.",
     "options": [
      {
       "t": "'No. He's forgotten his own goal. He's not playing any more today, whatever the score'",
       "ok": true,
       "why": "The coach swallows, and sends on number fourteen.",
       "ref": "Sports concussion chapter, glance, presentation, manage and scenarios"
      },
      {
       "t": "'Yes, if he can run straight'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He'd run straight into the second blow."
      },
      {
       "t": "'Yes, for the last five minutes'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A brain doesn't count in minutes of play."
      },
      {
       "t": "'Ask him, he's old enough'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It's just his judgement that's been hit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who needs a scan",
     "q": "What would send him for a CT of the head at once?",
     "sec": "ddx",
     "teach": "CT: GCS < 15 at 2 h or falling; vomiting repeatedly; fit; worsening/severe headache; restless, aggressive; double vision, weakness, tingling; skull fracture signs (clear fluid, bruise behind ear); BLOOD THINNER; dangerous fall. NECK pain: hold still first. Otherwise: watch ≥ 4 h, not scan.",
     "options": [
      {
       "t": "Vomiting again and again, a headache that keeps growing, a fit, getting drowsy, or fluid from nose or ear",
       "ok": true,
       "why": "One of these is enough, at any hour.",
       "ref": "Sports concussion chapter, ddx (red flags) and invest; observation hours STANDARD"
      },
      {
       "t": "That he's forgotten the goal",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "That belongs to concussion, and alone it isn't a reason."
      },
      {
       "t": "Every knock on the head in sport",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Radiation for thousands, for nothing."
      },
      {
       "t": "That his father insists on it",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Explain and observe helps his father more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first two days",
     "q": "He goes home. 'A week in a dark room, wake him every hour?' asks his mother. What do you say?",
     "sec": "pearls",
     "teach": "24–48 h RELATIVE rest: quiet, walk, little screen, normal sleep. Then light activity daily: helps recovery. NOT days in the dark. Paracetamol 15 mg/kg ≈ 800 mg up to × 4 (not daily for weeks); no ibuprofen/aspirin in first day(s); no sleeping pill, alcohol. An adult with him 24 h.",
     "options": [
      {
       "t": "'No. One or two quiet days, short walks, little phone, sleep as usual, somebody with him tonight. Then a bit more each day'",
       "ok": true,
       "why": "Too much rest makes one ill as well.",
       "ref": "Sports concussion chapter, glance, manage, drugs and pearls (prolonged strict rest); paracetamol dose STANDARD"
      },
      {
       "t": "'Yes, dark room until the headache's gone'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It delays recovery, and makes him sad on top."
      },
      {
       "t": "'A sleeping tablet, so that he rests'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Then nobody notices when he's getting drowsy."
      },
      {
       "t": "'Ibuprofen and off to training tomorrow'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Both too early, one because of bleeding."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Back again",
     "q": "Day 5: he feels 'nearly normal' and wants to train. What comes first?",
     "sec": "manage",
     "teach": "SCHOOL before SPORT: shorter days, breaks, no exam at first (~8 days on average). SPORT 6 steps, each ≥ 24 h: 1 daily life, 2 light cycling/walking, 3 running alone, 4 training drills no contact, 5 contact after DOCTOR'S ok, 6 match (~20 days on average). Slight, short worsening ok in 1–3; from 4 on: symptom-free.",
     "options": [
      {
       "t": "First whole school days without trouble, then six steps back to sport. No header and no contact before a doctor's agreed",
       "ok": true,
       "why": "On day 23 he scores again, and remembers it.",
       "ref": "Sports concussion chapter, glance and manage (graded return); step details STANDARD"
      },
      {
       "t": "Straight into the match on Saturday, it's the final",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "There'll be another final. Not another brain."
      },
      {
       "t": "Three months without sport in any case",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Without a reason that's a punishment."
      },
      {
       "t": "Sport first, school when he feels like it",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It's the other way round: school comes first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Not over",
     "multi": true,
     "q": "What do you arrange so that he and his team stay safe? Select all.",
     "sec": "scenarios",
     "teach": "> 4 weeks (child): headache, sleep, neck, balance, mood: treat each: physio for neck/balance, sleep, step-by-step load, anxiety. TWO in 5 weeks: slower, ask a specialist. COURSE for coaches: card with signs. OLD people/blood thinner: bleed even after a light knock, weeks later. Reported = praised.",
     "options": [
      {
       "t": "See him again in one to two weeks, and if anything's left after four weeks have it treated specifically",
       "ok": true,
       "why": "Neck, sleep and balance can each be put right.",
       "ref": "Sports concussion chapter, scenarios (persistent symptoms); review times STANDARD"
      },
      {
       "t": "Give the coach a card with the signs, and one rule: if in doubt, sit them out",
       "ok": true,
       "why": "Next time you mightn't be standing at the touchline.",
       "ref": "Sports concussion chapter, glance; coach card STANDARD"
      },
      {
       "t": "Because it's the second one in five weeks: take each step more slowly",
       "ok": true,
       "why": "The first one he kept to himself. Tell him that speaking up is strong.",
       "ref": "Sports concussion chapter, populations (children: more conservative); repeat injury STANDARD"
      },
      {
       "t": "A helmet for football, then he can go straight on",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It protects the skull, not the brain that's shaken inside."
      },
      {
       "t": "Forbid him football for ever",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "For now no reason. One takes the joy from him."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Dazed, memory gap, unsteady after a blow: concussion, also without loss of consciousness. Out for today.</b></li><li>CT with repeated vomiting, growing headache, a fit, drowsiness, weakness, blood thinner.</li><li>One or two quiet days, then a little more each day.</li><li>School first, then sport in six steps.</li></ul>"
  });

  add({
   "id": "the-leg-he-cannot-lift-58m",
   "chapter": "knee-extensor-mechanism-injuries",
   "chapterTitle": "Knee extensor mechanism injuries: quadriceps and patellar tendon rupture, patella fracture",
   "title": "The leg that won't lift",
   "teaser": "Slipped on the temple steps, a bang like a snapping rope. The X-ray's clean: 'Sprain, bandage, two weeks.' He can stand, he can even walk, leaning, stiffly. There's a test that needs no machine and takes three seconds: 'Lie down and lift your leg with a straight knee.'",
   "specialty": "Orthopaedics",
   "hue": 34,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Three-Second Test",
   "diagnosis": "Complete tear of the quadriceps tendon",
   "patient": "Man, 58 years, 74 kg",
   "setting": "District hospital emergency",
   "vitals": {
    "BP": "146/88",
    "Pulse": "84",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In the first weeks it's sewn within an hour. After two months the ends have pulled apart, and from an hour it becomes a big reconstruction, or a leg that buckles for life."
   },
   "objectives": [
    {
     "t": "Test the leg, not just the picture",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find what made the tendon weak",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Hand him over in days, not weeks",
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
   "intro": "<p><b>Missed a step yesterday and caught himself with his leg bent.</b> Bang, pain above the knee, <b>knee gives way on stairs</b>. <b>X-ray: no fracture.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "How: bent knee with the foot planted?; bang; could he lift it afterwards; stairs; before: pain in the tendon; both sides?; KIDNEY disease, dialysis, DIABETES, gout, thyroid, rheumatism; STEROID (tablet, injection), CIPROFLOXACIN/levofloxacin lately; cholesterol; back, numb leg; blood thinner",
       "a": "<b>Bang above the kneecap; can't climb a step; diabetes for ten years; ciprofloxacin for a urine infection until last week; prednisolone twice this winter for his chest.</b>",
       "k": "key",
       "min": 1,
       "why": "Three helpers of the tear: sugar, steroid, ciprofloxacin.",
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
       "t": "Lying: LIFT the straight leg; sitting: stretch the knee; feel ABOVE and BELOW the kneecap for a gap; height of the kneecap compared with the other side; swelling; feeling, foot pulses; the other leg; Lachman, sides",
       "a": "<b>Can't lift it at all; a gap of two fingers above the kneecap; kneecap sits low; feeling and pulses normal; right side good.</b>",
       "k": "key",
       "min": 1,
       "why": "Gap above = thigh tendon. Gap below, kneecap high = kneecap tendon.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray from the side, looked at once more",
       "tier": 1,
       "tat": 10,
       "a": "<b>No fracture; the kneecap sits lower than on the other side.</b>",
       "k": "key",
       "why": "It wasn't clean. Nobody had looked at the height.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the tendon",
       "tier": 1,
       "tat": 15,
       "a": "<b>Torn right through, ends 3 cm apart.</b>",
       "k": "key",
       "why": "Quick, cheap, and separates partial from complete.",
       "sec": "invest"
      },
      {
       "t": "HbA1c, creatinine, calcium, parathormone if the kidney's weak",
       "tier": 1,
       "tat": 10,
       "a": "<b>8.9%; 1.1; normal.</b>",
       "k": "key",
       "why": "A healthy tendon hardly ever tears on a step.",
       "sec": "invest"
      },
      {
       "t": "MRI",
       "tier": 3,
       "tat": 40,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Only if ultrasound leaves it open.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three seconds",
     "q": "The X-ray shows no fracture. Which test do you do before the word 'sprain' is spoken?",
     "sec": "glance",
     "teach": "STRAIGHT LEG RAISE lying down. Can't = extensor chain broken: quadriceps tendon (> 40 y), patella, patellar tendon (< 40 y). DD femoral nerve: numb front thigh, no gap. Pain too strong: drain/numb the joint, test again.",
     "options": [
      {
       "t": "'Lift your leg with the knee straight.' If he can't, the pull of the thigh is broken until disproved",
       "ok": true,
       "why": "He looks at his leg as if it belonged to somebody else.",
       "ref": "Knee extensor chapter, glance, ddx and pearls; age pattern STANDARD"
      },
      {
       "t": "Bend the knee with force to see how far it goes",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It'd tear what's still holding."
      },
      {
       "t": "None, the X-ray's enough",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "X-rays don't show tendons."
      },
      {
       "t": "Let him walk up and down",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "With a stiff leg he can. That's what deceived the first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Nearly able",
     "q": "Another patient lifts the leg, but the knee drops by 20 degrees, and you feel a gap. What does that mean?",
     "sec": "pearls",
     "teach": "EXTENSOR LAG + gap: side bands (retinacula) still hold: can hide a complete tear. ULTRASOUND within days. Partial, lifts fully: straight brace 4–6 weeks, then physio. Complete: operation.",
     "options": [
      {
       "t": "It may still be torn right through, with only the side bands holding. Ultrasound within days",
       "ok": true,
       "why": "The side bands are good liars.",
       "ref": "Knee extensor chapter, scenarios and pearls (partial raise); brace weeks STANDARD"
      },
      {
       "t": "He can lift it, so it's whole",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's just how the late ones come about."
      },
      {
       "t": "He isn't trying hard enough",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The gap under your finger isn't laziness."
      },
      {
       "t": "A slipped disc",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The gap's at the knee, not in the back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How soon",
     "q": "Torn right through, ends 3 cm apart. What happens, and when?",
     "sec": "manage",
     "teach": "REPAIR early: within ~2 (–3) weeks: stitched to the bone. Until then: STRAIGHT splint, crutches, weight on the straight leg allowed, ice. Sugar down (HbA1c 8.9%: don't delay for months, aim 140–180 around operation). > 6 weeks: tendon graft, worse result.",
     "options": [
      {
       "t": "Straight splint and crutches, and to the orthopaedic surgeon for repair within one to two weeks",
       "ok": true,
       "why": "He gets the date before he leaves the building.",
       "ref": "Knee extensor chapter, glance, manage, scenarios (missed at 6 weeks); timing STANDARD"
      },
      {
       "t": "Bandage and physiotherapy, look again in two months",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In two months one can no longer simply sew."
      },
      {
       "t": "Plaster for six weeks, it'll grow together",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With 3 cm between them the ends won't meet."
      },
      {
       "t": "First HbA1c under 7, then operate",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "That takes three months. The tendon has three weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drug",
     "q": "His urine burns again. The BHU still has ciprofloxacin. What do you write?",
     "sec": "populations",
     "teach": "FLUOROQUINOLONE: tendon tear for months after, more with steroid, > 60 y, kidney. NEVER again for him. Instead: culture; nitrofurantoin 100 mg × 2 for 7 days (fever or prostate suspected: not nitrofurantoin → co-trimoxazole 960 mg × 2 for 14 days if the culture fits, then review). NO steroid injection INTO a tendon. Prednisolone: shortest.",
     "options": [
      {
       "t": "No ciprofloxacin or levofloxacin again, with a red note in his book. Culture, and another drug",
       "ok": true,
       "why": "One tendon's gone. He's got several big ones left to lose.",
       "ref": "Knee extensor chapter, populations (steroids, fluoroquinolones); alternatives STANDARD"
      },
      {
       "t": "Ciprofloxacin for three days only",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The tendon doesn't count the days."
      },
      {
       "t": "A cortisone injection into the tendon for the pain",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It softens what's to be sewn next week."
      },
      {
       "t": "Levofloxacin, that's a different one",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The same family, the same tendon."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six months",
     "multi": true,
     "q": "The repair went well. What does he need to know? Select all.",
     "sec": "manage",
     "teach": "Brace straight ~6 weeks (weight allowed by surgeon), bend by steps; strengthen 3–6 months. CLOT: enoxaparin 40 mg/day while immobile by risk; calf hard, breathless: come. Wound + diabetes: red, wet, fever: come. Stairs rail, stick on the OTHER side. HbA1c, stop smoking. New bang, can't lift: same day.",
     "options": [
      {
       "t": "The knee's bent only in steps, as the surgeon allows, and training lasts three to six months",
       "ok": true,
       "why": "Whoever wants to be quick sews twice.",
       "ref": "Knee extensor chapter, manage (rehabilitation 3–6 months); stages STANDARD"
      },
      {
       "t": "Calf swollen or breathless, wound red or wet: come at once",
       "ok": true,
       "why": "A leg that's lying still makes clots.",
       "ref": "Knee extensor chapter, drugs (enoxaparin when immobilised); alarm signs STANDARD"
      },
      {
       "t": "Bring the sugar down: it's the weak spot in his other tendons too",
       "ok": true,
       "why": "The right knee has lived with the same sugar.",
       "ref": "Knee extensor chapter, glance, populations; diabetes link STANDARD"
      },
      {
       "t": "From the second day bend it as far as it'll go",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The stitches would be the first to notice."
      },
      {
       "t": "Never climb stairs again",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He'll be going up to the temple in spring."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Knee injury, X-ray clean: let him lift the straight leg. If he can't, the tendon's torn until disproved.</b></li><li>Feel for the gap. A partial lift can deceive: ultrasound.</li><li>Repair within two or so weeks.</li><li>Ask about steroid, ciprofloxacin, diabetes, kidney.</li></ul>"
  });

  add({
   "id": "the-thigh-that-hurts-on-standing-63f",
   "chapter": "bone-metastases",
   "chapterTitle": "Bone metastases and skeletal-related events",
   "title": "The thigh that hurts on standing",
   "teaser": "In bed she has no pain. As soon as she puts her foot down it shoots into her thigh. 'That's the cancer,' she says calmly, 'give me more morphine.' More morphine would help her for two days. Then the bone would break, while she's turning round at the stove.",
   "specialty": "Oncology / Orthopaedics",
   "hue": 220,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Before It Breaks",
   "diagnosis": "Thigh bone about to break from breast cancer metastasis",
   "patient": "Woman, 63 years, 52 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "124/76",
    "Pulse": "88",
    "Temp": "36.7 °C",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A bone that hurts under weight is telling you it's about to give way. Fixed before the break she's walking after three days. Fixed after the break, perhaps never again."
   },
   "objectives": [
    {
     "t": "Hear the difference between resting and weight pain",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Count the danger of breaking",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Look for the other bone emergencies: spinal cord and calcium",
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
   "intro": "<p><b>Breast cancer six years ago, in the bones since last year.</b> <b>For three weeks pain in the right thigh on every step</b>, none at rest. Morphine <b>doubled twice, it hardly helps when walking</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain: at rest/night or on STANDING; where; since when; fall; other bones, BACK pain, legs weak, bladder, stool; thirst, constipation, confused, much urine (calcium); drugs, doses, stool; which cancer treatment; teeth, jaw; how far does she walk; who's at home; what matters to her",
       "a": "<b>Only on standing; no back pain, legs strong; no thirst; morphine 60 mg a day; not been to the dentist for years; 'I want to be able to cook for my grandson'.</b>",
       "k": "key",
       "min": 1,
       "why": "'Cook for my grandson': standing. That's the aim of the treatment.",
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
       "t": "Don't twist the leg! Lying: press, gentle tap; shortened, turned outward?; feeling, pulses; SPINE tap, leg strength, bladder; other painful bones: arm, ribs; awake; mouth, teeth",
       "a": "<b>Deep pain below the groin on standing on one leg; not shortened; spine free; a loose, festering tooth.</b>",
       "k": "key",
       "min": 1,
       "why": "The tooth matters: the bone drugs come only after the dentist.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray of the WHOLE thigh bone in two planes",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hole just below the neck of the femur, more than two thirds of the width, thinned cortex; rest free.</b>",
       "k": "key",
       "why": "The whole bone: a second hole lower down would change the operation.",
       "sec": "invest"
      },
      {
       "t": "Calcium (corrected), creatinine, blood count, ALP",
       "tier": 1,
       "tat": 10,
       "a": "<b>2.48 mmol/L; 0.8; Hb 10.6; high.</b>",
       "k": "key",
       "why": "High calcium would be the second emergency.",
       "sec": "invest"
      },
      {
       "t": "CT of chest/abdomen/pelvis or bone scan",
       "tier": 2,
       "tat": 40,
       "a": "<b>Pelvis and two ribs as well; no danger of breaking there.</b>",
       "k": "key",
       "why": "Where's the next one? Before surgery one wants to know.",
       "sec": "invest"
      },
      {
       "t": "MRI of the whole spine",
       "tier": 3,
       "tat": 40,
       "a": "<b>Not needed now.</b>",
       "k": "key",
       "why": "With back pain + weak legs: within 24 hours.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What the pain says",
     "q": "No pain lying, strong pain at every step. What does that mean?",
     "sec": "presentation",
     "teach": "FUNCTIONAL (weight) pain = bone about to BREAK. Rest/night pain = tumour in the bone: radiation, drugs. Until clarified: NO weight on it, crutches/bed, X-ray of the WHOLE bone in two planes TODAY.",
     "options": [
      {
       "t": "The bone's about to give way. No weight on it from now on, X-ray of the whole thigh today",
       "ok": true,
       "why": "The wheelchair comes before the morphine.",
       "ref": "Bone metastases chapter, glance and presentation (functional pain predicts fracture); offloading STANDARD"
      },
      {
       "t": "She needs a higher dose of morphine",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Then she'd stop feeling the warning."
      },
      {
       "t": "Arthritis of the hip, exercise",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Exercise would be the last step of this bone."
      },
      {
       "t": "She's fearful of the cancer",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She's pointing to one spot with one finger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Counting",
     "q": "Hole just below the neck of the femur, bone dissolved, more than two thirds of the width, hurts on walking. How do you count the danger?",
     "sec": "glance",
     "teach": "MIRELS (1–3 each): SITE arm 1, leg 2, around the trochanter 3; PAIN mild 1, moderate 2, on loading 3; KIND bone-forming 1, mixed 2, dissolving 3; SIZE < 1/3 1, 1/3–2/3 2, > 2/3 3. Here 3+3+3+3 = 12. ≥ 9: FIX; 8: weigh up; ≤ 7: radiation.",
     "options": [
      {
       "t": "Twelve of twelve points on the Mirels score. From nine on it's fixed before it breaks",
       "ok": true,
       "why": "It can't be higher than that.",
       "ref": "Bone metastases chapter, glance and scenarios (Mirels ≥ 9); score table STANDARD"
      },
      {
       "t": "Four points: radiation is enough",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The site alone already gives three points."
      },
      {
       "t": "It only counts once it's broken",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The score exists precisely for the time before."
      },
      {
       "t": "One can't know with cancer",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "One can: four questions, one X-ray."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The order",
     "q": "Operation, radiation, bone drug, dentist. What comes in which order?",
     "sec": "manage",
     "teach": "1 NAIL through the whole bone within days (blood ready: vascular tumours: thyroid, KIDNEY: block vessels first); 2 RADIATION ~2–4 weeks after, when healed: 8 Gy × 1 for pain (post-op often 20 Gy/5); 3 DENTIST, vitamin D + calcium, THEN zoledronic acid 4 mg IV every 4–12 weeks (kidney!) or denosumab 120 mg/4 weeks. Unsure of origin: sample first.",
     "options": [
      {
       "t": "First fix it with a nail within days, radiation after the wound's healed, the tooth treated, then the bone-strengthening drug",
       "ok": true,
       "why": "Radiation alone doesn't hold anybody upright.",
       "ref": "Bone metastases chapter, glance, manage, pearls (dental check); intervals and doses STANDARD"
      },
      {
       "t": "Radiate first, look again in three months",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "After radiation the bone's weaker at first."
      },
      {
       "t": "Zoledronic acid today, the tooth can wait",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The jaw bone can die at that spot."
      },
      {
       "t": "Not operate, she's got metastases",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With that one lives for years, and stands on two legs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three others",
     "q": "Three others with cancer in the bone. Who can't wait until tomorrow?",
     "sec": "scenarios",
     "teach": "A BACK pain + weak legs since this morning, can't pass urine: CORD: dexamethasone 16 mg, MRI whole spine now (≤ 24 h), surgery/radiation. B thirsty, confused, calcium 3.6: saline 3–4 L/24 h by heart, zoledronic acid 4 mg/pamidronate, today too. C rib pain at night: 8 Gy this week. D jaw pain on denosumab: dentist.",
     "options": [
      {
       "t": "The man with back pain whose legs have been weak since this morning and who can't pass water",
       "ok": true,
       "why": "Whoever's still walking now will walk later. Whoever isn't, mostly not.",
       "ref": "Bone metastases chapter, scenarios, pearls (paralysis); dexamethasone dose STANDARD"
      },
      {
       "t": "The woman with rib pain at night",
       "ok": false,
       "harm": 65,
       "pit": "delay",
       "why": "One radiation, 8 Gy, this week."
      },
      {
       "t": "The man with jaw pain on denosumab",
       "ok": false,
       "harm": 65,
       "pit": "delay",
       "why": "Dentist and stop it, in the next few days."
      },
      {
       "t": "The woman whose bone scan 'lights up' without pain",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Treatment by plan, no emergency."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At the stove",
     "multi": true,
     "q": "After three days she's walking. What makes sure she'll be cooking? Select all.",
     "sec": "manage",
     "teach": "PAIN: paracetamol 1 g × 3 (52 kg) + morphine by need (60 mg/day → breakthrough 1/6 = 10 mg), after the nail LESS: reduce by steps. LAXATIVE always. Ibuprofen by kidney/stomach. CANCER drugs changed? Fall check, stool at the stove, rail. OTHER leg/arm: new weight pain = X-ray. Goals talk, palliative team early, clots: enoxaparin.",
     "options": [
      {
       "t": "Come down slowly with the morphine now, with a laxative as long as she takes it",
       "ok": true,
       "why": "The nail's the stronger painkiller.",
       "ref": "Bone metastases chapter, manage (analgesia), drugs; tapering and laxative STANDARD"
      },
      {
       "t": "New pain on standing or lifting, in any bone: X-ray in the same week",
       "ok": true,
       "why": "She now knows this language.",
       "ref": "Bone metastases chapter, presentation; safety net STANDARD"
      },
      {
       "t": "A stool at the stove, a rail, and carpets away",
       "ok": true,
       "why": "A fall would hit the next bone.",
       "ref": "Bone metastases chapter, manage; fall prevention STANDARD"
      },
      {
       "t": "Lie down as much as possible from now on",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Muscles and bones melt away in bed."
      },
      {
       "t": "Denosumab for a year without looking at calcium",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Calcium can fall dangerously low."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Cancer + pain on standing: the bone's about to break. No weight, X-ray of the whole bone today.</b></li><li>Mirels 9 or more: fix it before it breaks. Then radiation.</li><li>Dentist before zoledronic acid or denosumab.</li><li>Back pain with weak legs: MRI today. Thirsty and confused: measure calcium.</li></ul>"
  });

  add({
   "id": "the-eleventh-ecg-33m",
   "chapter": "health-anxiety",
   "chapterTitle": "Health anxiety (illness anxiety disorder and hypochondriasis)",
   "title": "The eleventh ECG",
   "teaser": "His folder's as thick as a brick: eleven ECGs, three heart scans, two CTs. All normal. Each helps for four days. 'You must've overlooked something.' You could order the twelfth. You could say 'you've got nothing'. Both make him iller. There's a third sentence.",
   "specialty": "Mental health / General medicine",
   "hue": 180,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Third Sentence",
   "diagnosis": "Health anxiety after the father's sudden death",
   "patient": "Man, 33 years, 68 kg",
   "setting": "District hospital outpatient clinic",
   "vitals": {
    "BP": "128/78",
    "Pulse": "88",
    "SpO2": "98%",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Each further test teaches his brain: 'It was right to be afraid.' But whoever no longer listens to him at all will one day overlook the real thing."
   },
   "objectives": [
    {
     "t": "Do one proper assessment, then stop",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Explain the circle",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Remain alert for something new",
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
   "intro": "<p><b>Convinced for a year of having a heart disease that's been missed.</b> <b>Feels his pulse fifty times a day.</b> Searches the internet for hours. <b>Father died of a heart attack at 61.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What exactly does he fear?; what does he feel, when, on EXERTION?; what does he do then (pulse, internet, asks his wife, hospital), how long does relief last?; what does he avoid; since when, what happened then; family: who died of what, at what AGE; smoking, cholesterol; drugs, coffee, tablets; mood, sleep, wish to die; panic; compulsions; what's NEW today",
       "a": "<b>Sting on the left for seconds, never on exertion: he carries rice sacks; relief for four days; no longer plays with his son 'because of the heart'; since the funeral; nothing new.</b>",
       "k": "key",
       "min": 1,
       "why": "He carries sacks without pain and is afraid of playing. That's the story.",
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
       "t": "One full examination, with explanation aloud: heart, vessels, lungs, thyroid, chest wall; blood pressure",
       "a": "<b>All normal; it can be set off by pressing on the third rib.</b>",
       "k": "key",
       "min": 1,
       "why": "'Look, here I can press on it.' That says more than a printout.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "The 11 ECGs and 3 heart scans, looked at together",
       "tier": 1,
       "tat": 10,
       "a": "<b>All normal, the latest three weeks old.</b>",
       "k": "key",
       "why": "Going through them WITH him is an examination too.",
       "sec": "invest"
      },
      {
       "t": "Blood count, TSH, cholesterol, sugar: once",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal; LDL 118.</b>",
       "k": "key",
       "why": "The risk calculation is honest and does him good.",
       "sec": "invest"
      },
      {
       "t": "ECG number twelve, CT of the coronary arteries",
       "tier": 3,
       "tat": 30,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "No new question, so no new test.",
       "sec": "invest"
      },
      {
       "t": "Questions: PHQ-9, GAD-7, health anxiety",
       "tier": 2,
       "tat": 10,
       "a": "<b>8; 15; high.</b>",
       "k": "key",
       "why": "Shows how big it is, and later whether it's getting smaller.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The twelfth",
     "q": "'One more ECG, just to be sure!' What do you say?",
     "sec": "pearls",
     "teach": "ONE proportionate check-up → then agreement: no repeat without NEW signs. Don't say 'you've got nothing', don't order. 'The pain is real, the danger isn't. The tests have become part of the illness.'",
     "options": [
      {
       "t": "'I believe that it stings. I've examined you and looked at everything: your heart is healthy. A twelfth ECG would calm you for four days and feed the fear. Let's treat the fear'",
       "ok": true,
       "why": "He's silent. 'Four days. Yes. Every time.'",
       "ref": "Health anxiety chapter, glance, scenarios and pearls; wording STANDARD"
      },
      {
       "t": "'All right, one last one'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The eleventh was called that too."
      },
      {
       "t": "'There's nothing wrong with you, go home'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "There is: a year without playing with his son."
      },
      {
       "t": "A CT with contrast to be quite sure",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It finds a small shadow somewhere, and a new year begins."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The circle",
     "q": "How do you draw him what's going on inside him?",
     "sec": "glance",
     "teach": "CIRCLE: sting → 'heart attack!' → fear → pulse up, muscles tense → more stings → CHECK (pulse, internet, doctor) → RELIEF short → doubt → next. What keeps it going is the CHECKING. Father's death is where it starts: grief.",
     "options": [
      {
       "t": "Sting, fright, racing heart, checking, brief relief, new doubt. It's the checking that keeps the wheel turning",
       "ok": true,
       "why": "He takes the pen and draws in the internet himself.",
       "ref": "Health anxiety chapter, glance (check → relief → doubt); diagram STANDARD"
      },
      {
       "t": "He's imagining the pain",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "He isn't. You've just set it off with your finger."
      },
      {
       "t": "His heart's weak from worry",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The next fear, given out by a doctor."
      },
      {
       "t": "It's a punishment for something",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Grief's looking for guilt. Don't help it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What helps",
     "q": "What do you treat it with?",
     "sec": "manage",
     "teach": "CBT (also internet-based): list, reduce CHECKING by steps (pulse 50 → 20 → 5 → 0; internet 15 min → 0), experiments: running WITH a pounding heart, playing. Moderate–severe/no CBT: SSRI: sertraline 50 → 100–200 mg or fluoxetine 20 → 60 mg: 8–12 weeks; first 1–2 weeks MORE palpitations: warn!",
     "options": [
      {
       "t": "Therapy in which he checks less step by step and runs with a pounding heart. If need be sertraline, begun low, with a warning about the first two weeks",
       "ok": true,
       "why": "In week five he plays football, and forgets to feel his pulse.",
       "ref": "Health anxiety chapter, glance, manage and drugs; steps and titration STANDARD"
      },
      {
       "t": "Diazepam whenever it stings",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "He'd be checking the packet instead of his pulse."
      },
      {
       "t": "Propranolol for life, for his heart",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It'd tell him he has a sick heart after all."
      },
      {
       "t": "Aspirin as a precaution",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It could make him bleed, for nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Appointments",
     "q": "He comes to the emergency room twice a week. How do you arrange it?",
     "sec": "manage",
     "teach": "ONE doctor, FIXED dates (every 2–4 weeks, 15 min), independent of complaints, slowly further apart. Examine briefly what's NEW, no tests by reflex. ER gets a note: plan + when tests ARE needed. Wife: not reassure 20 × a day: 'What did we agree?'",
     "options": [
      {
       "t": "Fixed appointments every two to four weeks with the same doctor, whether it stings or not",
       "ok": true,
       "why": "He no longer has to be ill in order to be seen.",
       "ref": "Health anxiety chapter, glance, manage (scheduled care); intervals STANDARD"
      },
      {
       "t": "Come whenever it stings",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then stinging would be rewarded."
      },
      {
       "t": "A different specialist each time",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Eleven doctors, eleven doubts."
      },
      {
       "t": "Bar him from the emergency room",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "On the day of a real infarction he'd stay at home."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The wolf",
     "multi": true,
     "q": "In March he comes outside the schedule. What would make you examine him afresh, objectively? Select all.",
     "sec": "scenarios",
     "teach": "ANXIOUS people fall ill too. NEW + objective: pressure ON EXERTION, spreading, sweat; fainting; weight loss; fever; blood; a measured finding. Then: one targeted check, as for anyone. Family: father 61: not early (< 55 men): risk factors: pressure, LDL, no smoking, every 1–5 years.",
     "options": [
      {
       "t": "Pressure in the chest when carrying sacks that goes away at rest",
       "ok": true,
       "why": "That's another sentence than all the ones before.",
       "ref": "Health anxiety chapter, scenarios, pearls (missing real disease); angina features STANDARD"
      },
      {
       "t": "Five kilos lighter without wanting to",
       "ok": true,
       "why": "That's measured. Scales aren't afraid.",
       "ref": "Health anxiety chapter, scenarios (new weight loss)"
      },
      {
       "t": "He's fainted while running",
       "ok": true,
       "why": "Fainting on exertion always gets a new ECG.",
       "ref": "Health anxiety chapter, pearls (assess new symptoms); syncope rule STANDARD"
      },
      {
       "t": "The same sting in the same place",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "You know that rib by now."
      },
      {
       "t": "He's read something new on the internet",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "That's the wheel, not the heart."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>One good assessment, then no more tests for reassurance. 'The pain's real, the danger isn't.'</b></li><li>It's the checking that keeps the fear going.</li><li>Fixed appointments with one doctor, therapy, an SSRI if need be.</li><li>Something new and objective: examine as for anyone else.</li></ul>"
  });

  add({
   "id": "a-forest-in-the-ear-29f",
   "chapter": "otomycosis",
   "chapterTitle": "Otomycosis (fungal otitis externa)",
   "title": "A forest in the ear",
   "teaser": "Three weeks of antibiotic drops, the third kind already, and it itches worse and worse. 'Resistant germs,' it says. Shine a light in: the ear's full of wet blotting paper, with small black dots on it like poppy seeds, on thin stalks. Every drop you gave has been watering it.",
   "specialty": "Ear, nose and throat / Primary care",
   "hue": 66,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Stop Watering It",
   "diagnosis": "Fungal infection of the ear canal after antibiotic drops",
   "patient": "Woman, 29 years, 55 kg",
   "setting": "Basic health unit in the south, monsoon",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "76"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "It looks harmless, and mostly is. But with diabetes and pain at night, there may be something behind the same picture that's eating into the skull. One must know which ear one's looking into."
   },
   "objectives": [
    {
     "t": "Recognise fungus by itch and by sight",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Clean first, then drops, and long enough",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Not overlook the dangerous ear",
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
   "intro": "<p><b>Right ear itches like mad, feels blocked, hears dully.</b> <b>Ciprofloxacin drops, then gentamicin, then ones with steroid.</b> She <b>cleans it with cotton buds every evening</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ITCH or pain, night pain?; discharge, smell; hearing; which drops, how long; water, swimming, humid work, headphones; cotton buds, oil; eczema; DIABETES, HIV, steroid; hole in the eardrum, operation; dizzy; face crooked; other ear",
       "a": "<b>Itch far worse than pain; sleeps through; oil and cotton buds; not diabetic as far as she knows; no hole known.</b>",
       "k": "key",
       "min": 1,
       "why": "Itch says fungus. Night pain would say: be careful.",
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
       "t": "Outer ear, pull and press on the tragus; look inside: debris: white fluff, grey 'blotting paper', BLACK dots; skin; eardrum after cleaning: whole?; tuning fork; face movement; nodes; other ear",
       "a": "<b>Grey-white mat with black heads; skin red; after cleaning the drum's whole; tuning fork louder on the right; face normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Louder on the blocked side: a plug, not a nerve.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Look at the debris under the microscope (KOH)",
       "tier": 2,
       "tat": 10,
       "a": "<b>Threads with little black heads: Aspergillus.</b>",
       "k": "key",
       "why": "A minute, if there's a microscope. Otherwise the eye's enough.",
       "sec": "invest"
      },
      {
       "t": "Sugar from the finger",
       "tier": 1,
       "tat": 3,
       "a": "<b>94.</b>",
       "k": "key",
       "why": "Everyone with a fungus in the ear that returns gets one.",
       "sec": "invest"
      },
      {
       "t": "Culture",
       "tier": 3,
       "tat": 20,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Only if two proper courses fail.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What's growing",
     "q": "Itch, dull hearing, grey mat with black dots after three weeks of antibiotic drops. What is it?",
     "sec": "glance",
     "teach": "OTOMYCOSIS: Aspergillus (black/grey, heads), Candida (white, creamy). Antibiotic drops + humidity + buds = favourable. BACTERIAL: pain, pus, tragus hurts. Eczema: dry scales. Both possible.",
     "options": [
      {
       "t": "A fungus. The antibiotic drops cleared away its rivals and kept it nicely moist",
       "ok": true,
       "why": "A small garden, well tended for three weeks.",
       "ref": "Otomycosis chapter, glance, ddx and pearls; appearance details STANDARD"
      },
      {
       "t": "A resistant bacterium: the fourth antibiotic",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Fresh water for the garden."
      },
      {
       "t": "Ear wax, rinse with force",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Partly it looks so, but wax has no black heads."
      },
      {
       "t": "A brain infection beginning",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "She's well, awake and annoyed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In which order",
     "q": "What do you do first, before any drop goes in?",
     "sec": "pearls",
     "teach": "1 STOP antibiotic/steroid drops. 2 CLEAN completely: suction or dry cotton on a probe under view (no syringe with a hole/unknown drum); repeat every 2–7 days. 3 then clotrimazole. Drops onto the mat don't reach the skin. No bud by herself.",
     "options": [
      {
       "t": "Stop the old drops, and clean the canal thoroughly under light, until skin and drum can be seen",
       "ok": true,
       "why": "'I can hear again!' She calls it out far too loudly.",
       "ref": "Otomycosis chapter, glance, manage and pearls (aural toilet); repeat interval STANDARD"
      },
      {
       "t": "Drops straight away, cleaning's not necessary",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "They'd lie on the lawn, not on the roots."
      },
      {
       "t": "Syringe it out with cold water",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Cold makes her dizzy, water feeds the fungus."
      },
      {
       "t": "Hot oil in the evening",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "That's how it was already being fed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drops",
     "q": "Clean, eardrum whole. What do you prescribe?",
     "sec": "drugs",
     "teach": "CLOTRIMAZOLE 1% solution/drops: 3–4 drops × 2–3 daily, 2–3 weeks = 1–2 weeks beyond the itch; (or cream laid in once by the ENT). HOLE in the drum: ENT, no alcohol/acid/gentian violet. Fluconazole orally: only resistant Candida/weak defence; useless against Aspergillus.",
     "options": [
      {
       "t": "Clotrimazole 1% drops two to three times daily for two to three weeks, also when it stops itching",
       "ok": true,
       "why": "After five days the itch has gone. The roots haven't.",
       "ref": "Otomycosis chapter, glance, drugs and pearls (full course); drop count STANDARD"
      },
      {
       "t": "Fluconazole tablet once",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It does nothing against this black fungus."
      },
      {
       "t": "Clotrimazole for three days",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Long enough for it to rest."
      },
      {
       "t": "Vinegar and spirit, also with a hole in the drum",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It'd burn right into the middle ear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other ear",
     "q": "The next patient: man, 68, diabetic, ear drops for five weeks, PAIN that wakes him at night, granulation tissue in the canal, smiles a bit crookedly. What do you do?",
     "sec": "scenarios",
     "teach": "MALIGNANT OTITIS EXTERNA: skull base infection (Pseudomonas, also Aspergillus): diabetic + night pain + granulation ± facial nerve. ADMIT today: ENT, CT/MRI, ESR, sample (culture + histology: cancer?), antipseudomonal 6+ weeks (piperacillin-tazobactam/ceftazidime + ciprofloxacin), sugar.",
     "options": [
      {
       "t": "Admit him today: the infection's probably eating into the skull. ENT, picture, sample, antibiotic by vein",
       "ok": true,
       "why": "He came for drops, and stays for six weeks, alive.",
       "ref": "Otomycosis chapter, glance, ddx, populations and scenarios (necrotising otitis); regimen STANDARD"
      },
      {
       "t": "Clotrimazole drops too, come in three weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In three weeks other nerves would be gone."
      },
      {
       "t": "Stronger painkillers for the night",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "They'd put the alarm to sleep."
      },
      {
       "t": "A stroke: aspirin and physiotherapy",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The stroke doesn't sit in the ear canal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dry",
     "multi": true,
     "q": "What does she do so that it doesn't come back? Select all.",
     "sec": "manage",
     "teach": "DRY: head tilted after washing, hairdryer cool at arm's length 30 s; cotton with vaseline while washing hair; NO buds ('nothing smaller than an elbow'), no oil. 2 weeks no swimming. See again at 1–2 weeks: clean again. Returns: sugar, HIV, other ear, pillowcase/headphones. Doctors: itch + drops > 1–2 weeks: LOOK.",
     "options": [
      {
       "t": "Nothing into the ear any more, neither buds nor oil",
       "ok": true,
       "why": "The ear cleans itself, if one lets it.",
       "ref": "Otomycosis chapter, scenarios (stop cotton buds); self-cleaning advice STANDARD"
      },
      {
       "t": "Keep it dry: cotton with vaseline when washing her hair, afterwards the hairdryer on cool",
       "ok": true,
       "why": "In the monsoon that's half the treatment.",
       "ref": "Otomycosis chapter, glance, manage (keep dry); method STANDARD"
      },
      {
       "t": "Come back in one to two weeks to have it cleaned again",
       "ok": true,
       "why": "What's growing back is small then.",
       "ref": "Otomycosis chapter, manage; follow-up STANDARD"
      },
      {
       "t": "Keep the old drops for next time",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The next garden would be watered with them."
      },
      {
       "t": "Plug it tightly with cotton day and night",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Warm, dark and damp: just as it likes it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Itch + antibiotic drops for weeks + mat with black dots: fungus. Stop the antibiotic drops.</b></li><li>Clean first, then clotrimazole for 2–3 weeks.</li><li>Fluconazole doesn't help against Aspergillus.</li><li>Diabetic, night pain, granulation, crooked face: skull base, admit today.</li></ul>"
  });
})();
