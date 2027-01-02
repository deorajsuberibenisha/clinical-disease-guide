/* Clinical Quest cases, set 547 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-fifth-nose-24m",
   "chapter": "body-dysmorphic-disorder",
   "chapterTitle": "Body dysmorphic disorder",
   "title": "The fifth nose",
   "teaser": "He's laid four photos on the desk, each with a ruler. 'Two millimetres to the left. You can see it, can't you?' You can't. Three surgeons have operated, each did good work, and after each he was worse. He's brought money for the fourth. What does he need, if not a new nose?",
   "specialty": "Mental health / Surgery",
   "hue": 276,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "What the Mirror Says",
   "diagnosis": "Body dysmorphic disorder",
   "patient": "Man, 24 years, 60 kg",
   "setting": "National referral hospital surgical clinic",
   "vitals": {
    "BP": "122/76",
    "Pulse": "92",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A fourth operation will make him worse, like the three before. And the most dangerous question isn't about his nose: a quarter of people with this illness try to take their own lives."
   },
   "objectives": [
    {
     "t": "Recognise the illness in the surgical clinic",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask about death, today",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the suffering, not the nose",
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
   "intro": "<p><b>Asks for a fourth nose operation.</b> The nose <b>looks normal</b>. He stands in front of the mirror <b>four hours a day</b>, has given up his studies, <b>goes out only with a mask on</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which part, how many hours a day; mirror, comparing, photos, picking, covering up; what does he avoid; studies, friends, love; operations, happier after?; how sure is he (100%?); mood, WISH TO DIE, plan, earlier attempts; eats, weight, fear of being fat?; muscles, steroids; voices; bullied; alcohol; family OCD",
       "a": "<b>Four hours a day; 'everyone stares'; sure at 90%; after each operation 'good' for two weeks; 'if you don't operate I don't know what I'll do'; bullied at 13.</b>",
       "k": "key",
       "min": 1,
       "why": "That sentence isn't blackmail. It's an answer to the question you must ask now.",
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
       "t": "Nose in good light, breathing through each side; scars; skin: picking; weight; mood, eye contact",
       "a": "<b>Nose straight, fine scars, breathes freely; he looks at the floor; fingertips sore from picking.</b>",
       "k": "key",
       "min": 1,
       "why": "If there WERE a visible defect, one would treat it. There's none.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Questions (BDDQ): worried about appearance? thinks about it a lot? disturbs life? more than 1 hour a day?",
       "tier": 1,
       "tat": 5,
       "a": "<b>Yes to all four.</b>",
       "k": "key",
       "why": "Two minutes. Belongs before every cosmetic operation.",
       "sec": "invest"
      },
      {
       "t": "PHQ-9 and suicide questions",
       "tier": 1,
       "tat": 10,
       "a": "<b>19; thinks of it daily, no plan, no means laid out.</b>",
       "k": "key",
       "why": "This is what counts today.",
       "sec": "invest"
      },
      {
       "t": "ECG, sodium",
       "tier": 2,
       "tat": 10,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Before high doses of clomipramine or (es)citalopram.",
       "sec": "invest"
      },
      {
       "t": "CT of the nose",
       "tier": 3,
       "tat": 20,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "It'd only give him 200 more pictures to measure.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The nose",
     "q": "'You can see it, can't you?' What do you answer?",
     "sec": "glance",
     "teach": "Don't argue ('nonsense'), don't confirm. HONEST + warm: 'I don't see it the way you do, but I see how much you suffer.' Surgery: no (benefit very rare; worse, new body part). Explain: filter in the brain.",
     "options": [
      {
       "t": "'I don't see what you see. But I do see that it takes four hours of every day from you, and I'd like to help with that'",
       "ok": true,
       "why": "He puts the ruler down, and listens.",
       "ref": "Body dysmorphic chapter, glance, scenarios and pearls; wording STANDARD"
      },
      {
       "t": "'Nonsense, your nose is great'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He's heard that a hundred times, and never believed it."
      },
      {
       "t": "'Yes, a little, we'll fix it'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "After the fourth comes the fifth."
      },
      {
       "t": "'You're vain'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It isn't vanity. He hates what he sees."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other question",
     "q": "'If you don't operate, I don't know what I'll do.' What next?",
     "sec": "pearls",
     "teach": "ASK straight: wish to die, plan, means, when, what holds you. Asking doesn't plant it. Today: safety plan (signs, what helps, whom to ring), family in with his consent, tablets/ropes/poison away, psychiatry the SAME day, plan/intent: admit. Give small packs.",
     "options": [
      {
       "t": "'Have you been thinking of taking your life?' Then listen, make a safety plan, and see psychiatry with him today",
       "ok": true,
       "why": "He's been waiting two years for somebody to ask.",
       "ref": "Body dysmorphic chapter, glance, scenarios and pearls (suicide risk); safety plan STANDARD"
      },
      {
       "t": "Not mention it, so as not to give him ideas",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He already has them, every day."
      },
      {
       "t": "Operate so he doesn't do it",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The disappointment afterwards would be the more dangerous."
      },
      {
       "t": "Send him out: 'Come back when you've calmed down'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Perhaps he wouldn't come back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The drug",
     "q": "Which drug helps, and how?",
     "sec": "pearls",
     "teach": "SSRI in OCD dose, long: FLUOXETINE 20 → by 20 every 2–4 weeks → 60(–80) mg; or sertraline 50 → 200 mg. Effect after 12–16 WEEKS. Under 25: first weeks more restless/suicidal thoughts: seen weekly. Also with 90–100% conviction: SSRI, not an antipsychotic. ≥ 1–2 years. Else clomipramine.",
     "options": [
      {
       "t": "Fluoxetine, raised step by step to 60 mg or so, and given at least 12 weeks. In the first weeks see him weekly",
       "ok": true,
       "why": "Twenty milligrams for four weeks isn't an attempt.",
       "ref": "Body dysmorphic chapter, glance, drugs and pearls (higher doses); titration STANDARD"
      },
      {
       "t": "Fluoxetine 20 mg, stop after three weeks if it does nothing",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It's never been given a chance."
      },
      {
       "t": "Haloperidol, because he's so convinced",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Against this conviction the SSRI works."
      },
      {
       "t": "Diazepam before looking into the mirror",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "He'd have two illnesses instead of one."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The talk",
     "q": "What do they do in the therapy?",
     "sec": "manage",
     "teach": "CBT for BDD, 12–22 sessions: understand the filter; MIRROR: whole person, arm's length, 2 min, no ruler; without a MASK in small steps (shop, class); don't ask 'do I look ok?'; no photo measuring; family stops reassuring; bullying worked through; back to study.",
     "options": [
      {
       "t": "Going out in small steps without a mask, the mirror only briefly and at arm's length, no measuring, no asking",
       "ok": true,
       "why": "In week three he buys bread, barefaced.",
       "ref": "Body dysmorphic chapter, glance, manage; therapy contents STANDARD"
      },
      {
       "t": "Breaking all mirrors at home",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The shop window's enough then."
      },
      {
       "t": "Being told every day by his mother how handsome he is",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It holds for ten minutes, and has to be repeated."
      },
      {
       "t": "Sport until he forgets it",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Good for the mood, but he won't forget."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Others",
     "multi": true,
     "q": "In whom else do you think of it? Select all.",
     "sec": "scenarios",
     "teach": "SKIN clinic: clear skin, demands isotretinoin; hair, teeth. MUSCLES: huge, feels puny: anabolic steroids: heart, liver, testicles small. TEENS: school refusal, hoodie. DD anorexia: weight; OCD; social anxiety; TRUE deformity: treat that. SURGEON: four questions to everyone.",
     "options": [
      {
       "t": "The bodybuilder who injects and feels puny",
       "ok": true,
       "why": "The same mirror, only with muscles.",
       "ref": "Body dysmorphic chapter, populations and scenarios (muscle dysmorphia)"
      },
      {
       "t": "The girl with clear skin who's asking for the third strong acne treatment",
       "ok": true,
       "why": "The skin doctor sees them before the psychiatrist does.",
       "ref": "Body dysmorphic chapter, glance (dermatology); example STANDARD"
      },
      {
       "t": "Everybody who wants a cosmetic operation: put the four questions first",
       "ok": true,
       "why": "A minute before saves a year after.",
       "ref": "Body dysmorphic chapter, glance (screen), pearls; universal screening STANDARD"
      },
      {
       "t": "Every boy who combs his hair for ten minutes",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He's fourteen, and that isn't an illness."
      },
      {
       "t": "A child with a cleft lip",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's a real defect: operate."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Suffers for hours over a flaw nobody sees: don't operate. Ask four questions first.</b></li><li>Always ask about suicide, the same day.</li><li>SSRI in a high dose for at least 12 weeks, plus special therapy.</li><li>Don't argue, don't confirm: see the suffering.</li></ul>"
  });

  add({
   "id": "the-lump-shaped-like-a-stomach-13f",
   "chapter": "trichotillomania-excoriation",
   "chapterTitle": "Trichotillomania and excoriation (skin-picking) disorder",
   "title": "A lump the shape of a stomach",
   "teaser": "For three months she's been full after four spoonfuls. Under her ribs lies something hard that can be pushed to and fro, smooth, curved like a stomach. The father whispers 'cancer'. You look at her cap. She hasn't taken it off once, in a warm room.",
   "specialty": "Child mental health / Surgery",
   "hue": 12,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Under the Cap",
   "diagnosis": "Hair ball in the stomach from hair-pulling and swallowing",
   "patient": "Girl, 13 years, 34 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "96",
    "BP": "100/62"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Her stomach is filled with something that can't be digested or vomited, and that can bore through the wall. But whoever only takes it out has treated the result: in a year it'd be back."
   },
   "objectives": [
    {
     "t": "Find the hair without shaming her",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Get the lump out completely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat what makes her pull",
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
   "intro": "<p><b>Vomits after meals, four kilos lighter, smells from the mouth.</b> <b>Hard, movable lump in the upper belly.</b> <b>Won't take her cap off.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ALONE, gently: 'Many girls pull at their hair when they're tense. You too?' since when, when (homework, bed), knows it?, what does she do with the hair; itch; pain, vomiting: blood, bile, stool; fever; mood, fear, bullied, blows, abuse; loss; eats soil, paper; iron; development; brothers and sisters",
       "a": "<b>For three years, evenings in bed, without noticing it; 'I eat the ends'; since her mother went abroad to work; nobody knows.</b>",
       "k": "key",
       "min": 1,
       "why": "'Nobody knows.' Now two of you know, and that's already treatment.",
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
       "t": "Cap off, she decides when: patches, hairs of DIFFERENT lengths, broken, skin healthy; brows, lashes; nails; belly: lump, tender/hard?; pale; teeth, gums; weight curve",
       "a": "<b>Patch on the crown, stubbly, skin smooth; lump 12 × 6 cm, not tender; pale.</b>",
       "k": "key",
       "min": 1,
       "why": "Alopecia areata: smooth like an egg. Fungus: scales. Here: stubble of every length.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, ferritin, albumin, electrolytes",
       "tier": 1,
       "tat": 10,
       "a": "<b>7.9; 4; 2.9; K 3.1.</b>",
       "k": "key",
       "why": "The lump eats along. Low iron also makes one want strange things.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound, then CT or endoscopy",
       "tier": 1,
       "tat": 30,
       "a": "<b>Stomach filled with a mass with air bubbles, tail into the small bowel; no free air.</b>",
       "k": "key",
       "why": "A tail as far as the bowel: 'Rapunzel'. The endoscope alone can't manage that.",
       "sec": "invest"
      },
      {
       "t": "Fungus from the scalp, magnifier",
       "tier": 2,
       "tat": 10,
       "a": "<b>Negative; broken hairs of different lengths.</b>",
       "k": "key",
       "why": "Without scales one can almost spare it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What the cap says",
     "q": "Lump, vomiting, stubbly patch. How do they belong together?",
     "sec": "scenarios",
     "teach": "TRICHOBEZOAR: pulls + swallows hair (a minority of pullers) → ball over years. Signs: full early, vomiting, lump moves, bad breath, iron ↓. DANGER: hole (hard belly, fever), blockage, bleeding. Every patchy hair + belly pain: think of it.",
     "options": [
      {
       "t": "She pulls hair out and swallows it. It has become a ball in her stomach",
       "ok": true,
       "why": "It isn't cancer. The father sits down.",
       "ref": "Trichotillomania chapter, scenarios; complications STANDARD"
      },
      {
       "t": "Cancer of the stomach",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "At thirteen practically never, and it wouldn't move like that."
      },
      {
       "t": "Worms and fungus on the head",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Two diagnoses, and both wrong."
      },
      {
       "t": "Anorexia, her weight's falling",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She'd like to eat. There's no room."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Getting it out",
     "q": "12 cm, with a tail into the small bowel. How does it come out?",
     "sec": "scenarios",
     "teach": "SURGERY: open stomach, take it out WHOLE with the tail; look through the small bowel for further pieces; (endoscope/cola: plant balls, small ones; hair doesn't dissolve). BEFORE: K up, transfuse/iron (Hb 7.9: 10–15 mL/kg = 340–510 mL slowly if Hb < 7–8 or before operation), refeeding phosphate/thiamine.",
     "options": [
      {
       "t": "By operation, in one piece with the tail, after potassium and blood are put right. Search the bowel for further pieces",
       "ok": true,
       "why": "It looks like a stomach made of felt.",
       "ref": "Trichotillomania chapter, scenarios (imaging, surgery); details STANDARD"
      },
      {
       "t": "Cola and pineapple juice for two weeks",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "That helps with plant balls. Hair doesn't dissolve."
      },
      {
       "t": "A strong laxative",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would push the ball into the bowel's narrow part."
      },
      {
       "t": "Break it up with the endoscope, whatever it takes",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Loose pieces block the bowel further down."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'Just stop it'",
     "q": "The father says: 'From now on you simply stop it, or else!' What do you say to him?",
     "sec": "pearls",
     "teach": "NOT a bad habit, not disobedience: a brain loop: tension → pull → relief; often AUTOMATIC. Shame feeds it. Father's job: notice kindly ('hands?'), no punishment, no shaving head. Mother: call daily.",
     "options": [
      {
       "t": "'She can't simply stop, any more than one can stop a hiccup. If you scold, she'll hide it better. She needs your help'",
       "ok": true,
       "why": "He asks: 'What can I do?' That's the right question.",
       "ref": "Trichotillomania chapter, glance, pearls ('just stop' → shame); image STANDARD"
      },
      {
       "t": "'Yes, strictness helps'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Strictness only helps her to hide it."
      },
      {
       "t": "'Shave her head'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That'd be a punishment, and she'd pull at her lashes."
      },
      {
       "t": "'It'll pass by itself'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "In toddlers often. In a girl of 13 after three years no."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The treatment",
     "q": "What does she learn?",
     "sec": "glance",
     "teach": "HABIT REVERSAL: 1 NOTICE (diary: where, when, feeling); 2 COUNTER-MOVE 1–3 min: fist, ball, knitting; 3 CHANGE things: gloves/plait/headscarf at night, light, no mirror/tweezers; 4 reward. + comfort, grief for mother. DRUG: N-acetylcysteine 1,200 → 2,400 mg/day (adults good, children uncertain); SSRI for anxiety/depression only.",
     "options": [
      {
       "t": "To notice when her hand moves, and to do something else with it: clench a fist, knead a ball, plait her hair at night",
       "ok": true,
       "why": "The knitted scarf is two metres long by spring.",
       "ref": "Trichotillomania chapter, glance, manage and drugs; steps STANDARD"
      },
      {
       "t": "Antifungal cream for the patch",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "There's no fungus there to be killed."
      },
      {
       "t": "Haloperidol",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "A strong drug for a small hand."
      },
      {
       "t": "Minoxidil on the patch",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "The hair grows by itself, once it's allowed to stay."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "What do you plan for the coming year? Select all.",
     "sec": "presentation",
     "teach": "IRON 60 mg elemental once a day = 1 tablet (severe anaemia: twice a day, never above 120 mg), 3 months after Hb normal; B12. ULTRASOUND at vomiting/early fullness; endoscopy/US once ~6 months. MOOD, bullied, safety at home. SCHOOL: cap allowed. RELAPSE is normal: come without shame. Skin: pickers same. Mother: visit/return? BFRB groups.",
     "options": [
      {
       "t": "Give iron until months after the blood is normal",
       "ok": true,
       "why": "At 7.9 one is tired of everything.",
       "ref": "Trichotillomania chapter, manage (comorbidity); iron dosing STANDARD"
      },
      {
       "t": "Ultrasound as soon as she's full quickly or vomits again",
       "ok": true,
       "why": "The second ball is found when it's small.",
       "ref": "Trichotillomania chapter, invest (bezoar imaging); trigger STANDARD"
      },
      {
       "t": "Speak with her about her mother, and arrange a call every evening",
       "ok": true,
       "why": "At exactly the hour when her hand used to move.",
       "ref": "Trichotillomania chapter, presentation (distress), manage; family step STANDARD"
      },
      {
       "t": "Tell the class so that nobody asks",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It's her secret. She decides."
      },
      {
       "t": "Operation done, case closed",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The surgeon took the ball. The reason's still lying in bed."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Patchy hair with stubble of different lengths plus early fullness or a movable lump: hair ball.</b></li><li>Operation, in one piece. Cola only helps with plant balls.</li><li>Never 'just stop'. Habit reversal: notice, counter-move, change things.</li><li>Look for iron, grief and fear. Relapse is no shame.</li></ul>"
  });

  add({
   "id": "the-knee-under-blisters-44m",
   "chapter": "tibial-plateau-fracture",
   "chapterTitle": "Tibial plateau fractures",
   "title": "The knee under the blisters",
   "teaser": "The motorbike fell on him. Knee like a football, blisters on it, X-ray shows the joint in pieces. The theatre's free, the surgeon's ready, the plate's sterile. 'Shall we?' One finger on the skin and one on the pulse decide that today only half may be done.",
   "specialty": "Orthopaedics",
   "hue": 206,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Half of It Today",
   "diagnosis": "High-energy tibial plateau fracture with swollen, blistered skin",
   "patient": "Man, 44 years, 65 kg",
   "setting": "National referral hospital emergency",
   "vitals": {
    "BP": "132/82",
    "Pulse": "104",
    "Temp": "36.9 °C",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Whoever cuts through this skin today finds an open plate in two weeks, and pus in the joint. And whoever doesn't feel for the pulse loses the leg before the bone's even a question."
   },
   "objectives": [
    {
     "t": "Artery and compartments first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Respect the skin",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Fix it when it wrinkles",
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
   "intro": "<p><b>Knee crushed under a motorbike eleven hours ago.</b> <b>Can't stand; knee swollen and crooked.</b> The foot was <b>cooler for a while</b>, he says.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time, force, direction; walked since?; foot cold/numb; pain increasing despite tablets; head, belly, hip; open wound; tetanus; smoking, diabetes, blood thinners, clots; ate; work, home, stairs",
       "a": "<b>11 hours; didn't stand up again; foot was cool for an hour; pain bearable; smokes; farmer.</b>",
       "k": "key",
       "min": 1,
       "why": "Cool for an hour: the artery behind the knee was perhaps kinked.",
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
       "t": "Whole person first (ABC). Leg: pulses foot + behind the ankle, both sides; ankle pressure index; toes: move, feel (big toe web, sole); calf: hard? pain when STRETCHING the toes; skin: blisters, folds, wound; knee: only gently; every hour again",
       "a": "<b>Pulses weaker than on the right, index 0.78; feels and moves; calf soft; clear and bloody blisters; skin tight.</b>",
       "k": "key",
       "min": 1,
       "why": "Under 0.9: an artery picture, even when a pulse can be felt.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "X-ray in two planes",
       "tier": 1,
       "tat": 10,
       "a": "<b>Inner and outer plateau broken, shaft separated.</b>",
       "k": "key",
       "why": "Inner side broken = great force: think of artery and nerve.",
       "sec": "invest"
      },
      {
       "t": "CT with contrast for the artery",
       "tier": 1,
       "tat": 20,
       "a": "<b>Artery pressed, no tear, flows; joint surface sunk by 9 mm.</b>",
       "k": "key",
       "why": "Plain X-ray overlooks one in seven, and shows the depth badly.",
       "sec": "invest"
      },
      {
       "t": "Blood count, creatinine, CK, group",
       "tier": 1,
       "tat": 10,
       "a": "<b>11.8; 0.9; 940; done.</b>",
       "k": "key",
       "why": "For the operation and for the muscle.",
       "sec": "invest"
      },
      {
       "t": "Compartment pressure if in doubt/unconscious",
       "tier": 2,
       "tat": 10,
       "a": "<b>Not needed: calf soft.</b>",
       "k": "key",
       "why": "Diastolic minus pressure under 30 = cut open.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First of all",
     "q": "Before anybody speaks of the plate: which two things threaten the leg this hour?",
     "sec": "glance",
     "teach": "1 ARTERY behind the knee: pulse, index < 0.9 → CT angio; absent: theatre (< 6 h!). 2 COMPARTMENT: pain out of proportion, on toe stretch, hard calf; pulse is still there! HOURLY for 24–48 h. + common peroneal nerve: lifts foot? Splint, raise to heart level.",
     "options": [
      {
       "t": "The artery behind the knee, and the pressure in the calf. Pulse, index and toe stretch, every hour",
       "ok": true,
       "why": "The bone can wait for ten days. Muscle lives six hours.",
       "ref": "Tibial plateau chapter, glance, invest, pearls; index and hours STANDARD"
      },
      {
       "t": "The meniscus and the cruciate ligament",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "They'll be looked at in the operation."
      },
      {
       "t": "Infection and tetanus",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Closed skin. Important, but not this hour."
      },
      {
       "t": "A felt pulse is enough: all's well",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "With 0.78 not everything's well."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'Shall we?'",
     "q": "The theatre's free, the skin's tight with blisters. What's done today?",
     "sec": "scenarios",
     "teach": "TODAY: EXTERNAL FRAME across the knee (pins far from the later plate), length + axis; leg up, ice, blisters left/dry dressing. PLATE when skin WRINKLES + blisters have grown over: 7–21 days. Early cut through swollen skin: wound death/infection up to a quarter or more. Open wound: wash today.",
     "options": [
      {
       "t": "Only a frame outside, bridging the knee. The plate comes when the skin throws folds, in one to three weeks",
       "ok": true,
       "why": "The best surgeons are those who can wait.",
       "ref": "Tibial plateau chapter, glance, scenarios and pearls (staged); timing STANDARD"
      },
      {
       "t": "Two plates now, while the theatre's free",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The skin would open again, and there'd be metal underneath."
      },
      {
       "t": "Plaster from hip to toe and home",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He'd have a hard calf overnight, and nobody would see it."
      },
      {
       "t": "Open all blisters and rub them with iodine",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A blister's the best dressing there is."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Night two",
     "q": "At 2 a.m.: 'It's unbearable', morphine doesn't help, he screams when you lift his toes. The pulse is palpable. What do you do?",
     "sec": "presentation",
     "teach": "COMPARTMENT SYNDROME: clinical: don't wait for lack of pulse/numbness (late!). Open every dressing, leg at HEART level (not high), oxygen, surgeon NOW: 4 compartments, two long cuts, within 6 h of starting. Wounds open, second look 48 h. K, urine colour, CK.",
     "options": [
      {
       "t": "Wake the surgeon: all four compartments must be opened now. Until then loosen dressings, leg at heart level",
       "ok": true,
       "why": "The pulse goes last. By then the muscle's long dead.",
       "ref": "Tibial plateau chapter, glance and manage (compartment monitoring); fasciotomy STANDARD"
      },
      {
       "t": "More morphine, look again in the morning",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In the morning there'd be nothing left to save."
      },
      {
       "t": "The pulse is there, so all's well",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The most expensive mistake in this branch."
      },
      {
       "t": "Raise the leg as high as possible",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That takes away the last bit of blood pressure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Clots",
     "q": "He'll be lying for weeks. What about clots?",
     "sec": "drugs",
     "teach": "ENOXAPARIN 40 mg SC daily from ~12–24 h after injury/operation when no bleeding (none before compartments are safe), until mobile (~4–6 weeks); pause 12 h before operations; kidney < 30: 30 mg/heparin. Foot pump exercises. Swollen thigh/breathless: ultrasound/CT. Cefazolin 2 g just before cut only.",
     "options": [
      {
       "t": "Enoxaparin 40 mg once daily when bleeding's controlled, paused before each operation, and exercises for the feet",
       "ok": true,
       "why": "A broken plateau brings along clots quite often.",
       "ref": "Tibial plateau chapter, drugs (enoxaparin); dose and timing STANDARD"
      },
      {
       "t": "Nothing, he's only 44",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Clots don't ask for his age."
      },
      {
       "t": "Warfarin from tonight",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Hard to stop before the second operation."
      },
      {
       "t": "Antibiotic for three weeks because of the frame",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "Pin care with clean water and gauze is enough."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Up to walking",
     "multi": true,
     "q": "Plate in on day 12. What decides whether he'll walk well? Select all.",
     "sec": "manage",
     "teach": "MOVE knee from day 1–2 (goal 90° by 4 weeks). NO full weight 6–12 weeks: toe touch (≈10 kg), then by X-ray. No smoking. Vitamin D, protein. Watch: wound, fever; foot drop. LATER: arthritis possible, knee replacement. Metal out only if it bothers. Work: farmer: 4–6 months; money, help with harvest.",
     "options": [
      {
       "t": "Bend the knee from the first days, but put no full weight on it for six to twelve weeks",
       "ok": true,
       "why": "Movement feeds the cartilage, weight crushes it.",
       "ref": "Tibial plateau chapter, manage (early motion, protected weight); goals STANDARD"
      },
      {
       "t": "Not smoke",
       "ok": true,
       "why": "Skin over the plate lives by the smallest vessels.",
       "ref": "Tibial plateau chapter, manage; wound healing STANDARD"
      },
      {
       "t": "Clarify who'll bring in the harvest and what they'll live on",
       "ok": true,
       "why": "Otherwise he'll stand on it in week three.",
       "ref": "Tibial plateau chapter, manage; social plan STANDARD"
      },
      {
       "t": "Plaster for eight weeks for safety",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The knee would be stiff for ever."
      },
      {
       "t": "Full weight from day three, plates hold everything",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "They hold the bone, not the man."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Crushed knee: artery and compartments first. Index under 0.9 = picture of the artery.</b></li><li>Skin tight or blistered: a frame today, the plate when it wrinkles.</li><li>Unbearable pain, worse on stretching the toes: open it up, even with a pulse.</li><li>Move early, weight late.</li></ul>"
  });

  add({
   "id": "purple-spots-under-the-tongue-31m",
   "chapter": "kaposi-sarcoma",
   "chapterTitle": "Kaposi sarcoma",
   "title": "Purple spots",
   "teaser": "Three purple spots on his shin that don't hurt. 'Bruises,' says the first, 'warts' the second. The third asks him to open his mouth: on the palate shines a fourth. From four small spots one reads a whole immune system.",
   "specialty": "Infectious diseases / Oncology",
   "hue": 288,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Open Your Mouth",
   "diagnosis": "Kaposi sarcoma as the first sign of HIV",
   "patient": "Man, 31 years, 54 kg",
   "setting": "National referral hospital skin clinic",
   "vitals": {
    "Temp": "37.6 °C",
    "RR": "20",
    "SpO2": "95%",
    "BP": "110/68",
    "Pulse": "94"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The spots themselves rarely kill. What kills is the empty defence behind them, or the spots in the lung that nobody looks for. And one tablet, given for something quite different, can make them explode."
   },
   "objectives": [
    {
     "t": "Look into the mouth, and test",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take a sample before chemotherapy",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Begin HIV treatment, and know what may come after",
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
   "intro": "<p><b>Purple, firm spots on the leg for three months, now nine.</b> <b>They don't itch or hurt, don't fade on pressing.</b> <b>Seven kilos lighter</b>, <b>left leg swollen</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "In private: since when, more; mouth, stool black, cough, blood, breath; leg; fever, night sweat, weight, diarrhoea, thrush; HIV test ever; sex, needles, transfusion, without judging; partner(s), children; transplant, STEROID/ciclosporin; TB contact; drugs; cat scratches",
       "a": "<b>Never tested; thrush for two months; coughs a little; no blood; partner of three years; got prednisolone two weeks ago 'for the leg': then five new ones.</b>",
       "k": "key",
       "min": 1,
       "why": "Five new ones after prednisolone: the steroid was water on this mill.",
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
       "t": "Undress completely: skin, soles, PALATE, gums, eyes, genitals; nodes; leg swelling; lungs; belly; nerves; eyes (background)",
       "a": "<b>Nine purple plaques; one flat on the palate; white coating; soft nodes; lungs clear.</b>",
       "k": "key",
       "min": 1,
       "why": "On the palate: think of stomach, bowel and lung too.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "HIV test (with consent), three tests by the national scheme",
       "tier": 1,
       "tat": 20,
       "a": "<b>Positive; CD4 84; viral load 312,000.</b>",
       "k": "key",
       "why": "The most important test of the day costs almost nothing.",
       "sec": "invest"
      },
      {
       "t": "Skin SAMPLE (punch), HHV-8 stain (LANA-1)",
       "tier": 1,
       "tat": 20,
       "a": "<b>Confirmed.</b>",
       "k": "key",
       "why": "By eye one in three or four is mistaken. Bacillary angiomatosis looks the same and only needs doxycycline.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray, Xpert, stool for blood, blood count",
       "tier": 1,
       "tat": 20,
       "a": "<b>Clear; negative; negative; Hb 10.4.</b>",
       "k": "key",
       "why": "Shadows + effusion + blood in the phlegm: into the bronchi.",
       "sec": "invest"
      },
      {
       "t": "Cryptococcal antigen, syphilis, hepatitis B/C, eye background, creatinine",
       "tier": 1,
       "tat": 20,
       "a": "<b>Negative; negative; negative; clear; 0.8.</b>",
       "k": "key",
       "why": "Under 200 one looks for the silent guests BEFORE treatment.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What are they",
     "q": "Purple, firm, painless, don't fade. How do you go on?",
     "sec": "pearls",
     "teach": "KS: HHV-8 + weak defence. Looks alike: bacillary angiomatosis (Bartonella: doxycycline), melanoma, haemangioma, lymphoma. SAMPLE always (23–42% wrong by eye). HIV test for each. Mouth, stool, lungs.",
     "options": [
      {
       "t": "Look in his mouth, offer an HIV test, and take a skin sample",
       "ok": true,
       "why": "Three steps, half an hour, everything's changed.",
       "ref": "Kaposi sarcoma chapter, invest, ddx and pearls"
      },
      {
       "t": "Freeze off the warts",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It'd take the messenger and leave the message."
      },
      {
       "t": "Chemotherapy straight away, the picture's clear",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It's wrong in up to four out of ten."
      },
      {
       "t": "Cream, come back in three months",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "In three months perhaps in the lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The prednisolone",
     "q": "The prednisolone for his leg: what happens to it?",
     "sec": "presentation",
     "teach": "STEROIDS make KS explode: stop/avoid (2 weeks: may stop at once; > 3–4 weeks: taper). Only when life demands it (severe Pneumocystis, IRIS TB meningitis...). Transplant: lower the immunosuppression, sirolimus. Leg swelling: compression, KS treatment.",
     "options": [
      {
       "t": "Stop it: it's feeding the spots. In future only when there's a really pressing reason",
       "ok": true,
       "why": "It'd been given against a swelling the spots themselves cause.",
       "ref": "Kaposi sarcoma chapter, glance and scenarios (steroids worsen); stopping rule STANDARD"
      },
      {
       "t": "Double it, the leg's still thick",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It'd be twenty in place of nine."
      },
      {
       "t": "Carry on for the itch",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "He has no itch, and it feeds the spots."
      },
      {
       "t": "Change to dexamethasone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "A stronger one of the same kind."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What first",
     "q": "CD4 84, nine spots, palate, swollen leg, lungs free. What's the treatment?",
     "sec": "manage",
     "teach": "ART NOW (within days): tenofovir + lamivudine + DOLUTEGRAVIR 50 mg (TLD) 1×/day. + COTRIMOXAZOLE 960 mg/day (CD4 < 200), TB prevention after exclusion, thrush: fluconazole. Few skin spots: ART alone. EXTENSIVE/oedema/mouth ulcerated/inner organs/worse: + PACLITAXEL 100 mg/m² every 2–3 weeks or liposomal doxorubicin 20 mg/m² every 3 weeks.",
     "options": [
      {
       "t": "Start HIV treatment this week, cotrimoxazole along with it, and because of the swollen leg discuss chemotherapy with the oncologist now",
       "ok": true,
       "why": "For many the tablet alone makes the spots pale.",
       "ref": "Kaposi sarcoma chapter, glance, manage and drugs; regimens STANDARD"
      },
      {
       "t": "First chemotherapy, HIV treatment in half a year",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Without defence the spots come back quicker than they go."
      },
      {
       "t": "Cut out all nine",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The tenth is on its way. It's not a disease of single spots."
      },
      {
       "t": "Wait for CD4 under 50",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "One treats HIV on the day it's found."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six weeks later",
     "q": "Virus nearly gone, CD4 190. And the spots: bigger, more, the leg thicker. 'The tablets are making me ill!' What do you say?",
     "sec": "scenarios",
     "teach": "KS-IRIS: defence wakes: 4–12 weeks after start. CONTINUE ART. Not steroid (dangerous here!). CHEMO now. Look for lung/bowel: X-ray, stool. Other reasons: resistance (virus not down), TB. Explain BEFOREHAND.",
     "options": [
      {
       "t": "'Your defence has woken up and is noticing the spots. Carry on with the tablets, never stop. Now we add the chemotherapy'",
       "ok": true,
       "why": "He'd been told that it could come, so he came instead of stopping.",
       "ref": "Kaposi sarcoma chapter, scenarios (KS-IRIS); explanation STANDARD"
      },
      {
       "t": "Stop the HIV treatment",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Everything gained in six weeks would be lost."
      },
      {
       "t": "Prednisolone against the reaction",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Exactly this drug makes this tumour explode."
      },
      {
       "t": "Change all tablets",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The virus is nearly gone. They work."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "More than skin",
     "multi": true,
     "q": "What else belongs to good treatment? Select all.",
     "sec": "glance",
     "teach": "PARTNER + children: test offered, voluntarily, confidentially; PrEP; condoms. U = U: virus undetectable ≥ 6 months = not passed on. TB prevention. Vaccines (hep B, pneumo, flu). Mood, stigma, a person who walks with him. ALARM: blood when coughing/black stool/breathless. Leg: compression, skin care. Every 4 weeks photos.",
     "options": [
      {
       "t": "Offer his partner a test, in confidence and without blame",
       "ok": true,
       "why": "Early known is a long life today.",
       "ref": "Kaposi sarcoma chapter, manage; partner services STANDARD"
      },
      {
       "t": "Tell him: 'If the virus can't be found any more, you don't pass it on'",
       "ok": true,
       "why": "It's the sentence he breathes out at.",
       "ref": "Kaposi sarcoma chapter, glance (ART); U = U STANDARD"
      },
      {
       "t": "Black stool, blood when coughing, breathless: at once",
       "ok": true,
       "why": "Then it's inside, and chemotherapy's pressing.",
       "ref": "Kaposi sarcoma chapter, presentation (visceral disease); alarm list STANDARD"
      },
      {
       "t": "Inform his employer",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It's nobody's business but his."
      },
      {
       "t": "Isolate him in a single room",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "One doesn't catch it from sharing a room."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Purple, firm, painless spots: look at the palate, HIV test, skin sample.</b></li><li>Steroids make them explode.</li><li>HIV treatment at once, for all. Chemotherapy when extensive, swollen or inside.</li><li>Worse after 4–12 weeks: the defence is waking. Carry on, no steroid.</li></ul>"
  });

  add({
   "id": "the-eyes-follow-everything-3mo",
   "chapter": "spinal-muscular-atrophy",
   "chapterTitle": "Spinal muscular atrophy (5q SMA)",
   "title": "The eyes follow everything",
   "teaser": "She lies like a frog, arms and legs flat on the mattress, and doesn't lift her head. But the eyes! They follow every movement, she smiles, she's wide awake. 'A late developer,' it was said. Look at her tongue when she's quite still: it's crawling like a bag of worms.",
   "specialty": "Child neurology",
   "hue": 188,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Awake but Floppy",
   "diagnosis": "Spinal muscular atrophy, type 1",
   "patient": "Girl, 3 months, 5.2 kg",
   "setting": "National referral hospital children's ward",
   "vitals": {
    "RR": "54",
    "SpO2": "94%",
    "Pulse": "148",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Every week nerve cells die that no drug brings back. There's treatment now that saves lives if it comes early, and it's far away. Whoever says 'late developer' lets it go by."
   },
   "objectives": [
    {
     "t": "Tell floppy from the brain from floppy from the nerve",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Send the test today",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the breath, and be honest about what's possible",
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
   "intro": "<p><b>Moves less and less for five weeks.</b> <b>Feeds take an hour, coughs weakly.</b> <b>Smiles and looks at everything.</b> A brother <b>died at seven months 'of pneumonia'</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Movements in the womb; birth; what could she do, what's she lost?; feeding: length, choking, sweating; cry, cough; breath asleep; constipation, honey (botulism); fits; mother: weak, drooping eyelids (myasthenia); parents related; brother: was he floppy too?",
       "a": "<b>Kicked at birth, since week 7 less; cry weak; no honey; mother healthy; brother 'was soft like a doll'.</b>",
       "k": "key",
       "min": 1,
       "why": "'Soft like a doll': two children, one gene.",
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
       "t": "Look first: frog posture, eyes, face; BREATH: belly out, chest IN; bell-shaped chest; pull up by the hands: head falls; under the armpits: slips through; REFLEXES; TONGUE at rest: twitches?; finger tremor; sucks; heart, liver, tongue large (Pompe); pupils",
       "a": "<b>Alert; no knee reflexes; tongue twitches; chest sinks in when breathing in; hands move a bit, legs hardly; heart normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Brain: sleepy + brisk reflexes. Nerve: awake + no reflexes.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "SMN1 gene (blood on a card), number of SMN2 copies",
       "tier": 1,
       "tat": 10,
       "a": "<b>SMN1 missing on both; SMN2: 2 copies.</b>",
       "k": "key",
       "why": "It's the diagnosis: no needle in the muscle needed. Sent on the first day.",
       "sec": "invest"
      },
      {
       "t": "CK, glucose, lactate, TSH, electrolytes",
       "tier": 1,
       "tat": 10,
       "a": "<b>210 (slightly up); rest normal.</b>",
       "k": "key",
       "why": "Thousands would mean muscle.",
       "sec": "invest"
      },
      {
       "t": "Chest X-ray, blood gas, night oxygen",
       "tier": 1,
       "tat": 20,
       "a": "<b>Bell-shaped, no pneumonia; pCO₂ 49; falls to 88% asleep.</b>",
       "k": "key",
       "why": "The breath gets tired first at night.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 2,
       "tat": 20,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Thick heart muscle: Pompe, which has a drug of its own.",
       "sec": "invest"
      },
      {
       "t": "MRI of the head",
       "tier": 3,
       "tat": 60,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "The brain's healthy, one sees it in her eyes.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Brain or nerve",
     "q": "Floppy, but wide awake, no reflexes, tongue twitches. Where does it lie?",
     "sec": "presentation",
     "teach": "AWAKE + floppy + NO reflexes + tongue twitching = front horn cells: SMA. SLEEPY + brisk/fits = brain (lack of oxygen). Botulism: constipation, dull pupils, comes down in days. Myasthenia: eyelids. Pompe: heart. TEST = SMN1.",
     "options": [
      {
       "t": "In the nerve cells of the spinal cord. The test is a drop of blood for the SMN1 gene, today",
       "ok": true,
       "why": "She understands everything. She only can't answer with her arms.",
       "ref": "SMA chapter, glance, presentation, invest, scenarios and pearls"
      },
      {
       "t": "In the brain, lack of oxygen at birth",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She kicked at birth, and she's wide awake."
      },
      {
       "t": "A late developer, come in three months",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Late developers don't lose anything."
      },
      {
       "t": "Rickets",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It makes soft bones, not a twitching tongue."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "RR 54, chest sinks in, 88% asleep, feeds take an hour. What do you do today?",
     "sec": "manage",
     "teach": "BREATH: suck out, chest physio/cough assist, on her side; night mask ventilation (NIV) rather than oxygen ALONE (hides rising CO₂). FOOD: tube today: ~150 mL/kg/day = 780 mL in 8 = ~97 mL; NO long fasting (> 4–6 h). Pneumo vaccine; RSV antibody if available; flu vaccine from 6 months, the family now. Fever/cough: antibiotic early.",
     "options": [
      {
       "t": "Feeding tube, help with clearing phlegm, mask ventilation at night, and never let her fast for long",
       "ok": true,
       "why": "She pinks up, and for the first time sleeps for three hours.",
       "ref": "SMA chapter, glance, manage; volumes and NIV over oxygen STANDARD"
      },
      {
       "t": "Oxygen by nasal tube and look on",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The number's nice while the carbon dioxide climbs."
      },
      {
       "t": "Thicken the milk and be patient",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It'd go into the lung thicker."
      },
      {
       "t": "Wait for the gene result",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It takes weeks. Her breath doesn't."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What there is",
     "q": "The parents ask: 'Is there a medicine?' What do you say truthfully?",
     "sec": "glance",
     "teach": "YES: RISDIPLAM syrup daily (~0.2 mg/kg = 1 mg at this age), NUSINERSEN into the spinal fluid, gene therapy ONASEMNOGENE once (< 2 yrs; liver, prednisolone 1 mg/kg). The earlier the better: lost cells stay lost. Not here: apply for access/charity/abroad THIS week. Can help much, doesn't cure all.",
     "options": [
      {
       "t": "'Yes, there is, and it works the better the earlier. We don't have it here. Today we'll begin asking for it: abroad, foundation, maker. I can't promise that we'll get it'",
       "ok": true,
       "why": "The father writes everything down. The mother holds her hand.",
       "ref": "SMA chapter, glance, manage and drugs; access steps STANDARD"
      },
      {
       "t": "'No, there's nothing'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That was true ten years ago."
      },
      {
       "t": "'Yes, and then she'll be healthy'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A promise that nobody can keep."
      },
      {
       "t": "'It's so expensive that you'd better not ask'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Whether they ask is their decision."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "If it doesn't come",
     "q": "The medicine can't be obtained for now. How do you accompany the family?",
     "sec": "scenarios",
     "teach": "PALLIATIVE from day 1, together with everything that helps: comfort, breath without distress, food, closeness. PLAN: hospital/ventilator? home? tube in the windpipe? together, written, changeable. Breathless: morphine by mouth, low start under 6 months: 0.025–0.05 mg/kg = 0.13–0.26 mg a dose, watched. Smile, music, photos, siblings, monk.",
     "options": [
      {
       "t": "Decide with them what she should be spared and what she should have, write it down, and stay reachable",
       "ok": true,
       "why": "'We'd like her at home, near the window.' That's a plan.",
       "ref": "SMA chapter, manage (palliative care), scenarios; planning steps STANDARD"
      },
      {
       "t": "Leave it to them, that's a family matter",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "At three in the morning they'd be alone with it."
      },
      {
       "t": "Ventilator in any case, without talking",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It's a road with no exit, if nobody asked beforehand."
      },
      {
       "t": "Not tell them so they have hope",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "They already have a son's grave. They sense it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The family",
     "multi": true,
     "q": "What do the parents need for themselves? Select all.",
     "sec": "populations",
     "teach": "RECESSIVE: both carriers: each child 25% ill, 50% carrier, 25% free. Test in the NEXT pregnancy: week 11–13. If affected: treat from birth: may WALK! Healthy sibling: carrier test when adult. The brother: probably the same: not their fault, no curse. Money, transport, sleep. Newborn screening for the country.",
     "options": [
      {
       "t": "'Your son probably had the same thing. Neither of you did anything wrong'",
       "ok": true,
       "why": "The mother's carried it for four years.",
       "ref": "SMA chapter, populations (families); explanation STANDARD"
      },
      {
       "t": "'In each pregnancy the chance is one in four, and it can be tested early. A baby treated from birth can learn to walk'",
       "ok": true,
       "why": "For the first time the word 'next' doesn't hurt.",
       "ref": "SMA chapter, glance, populations (screen-positive, prenatal); figures STANDARD"
      },
      {
       "t": "A telephone number that's answered at night too",
       "ok": true,
       "why": "It rings twice in the first week, then hardly ever.",
       "ref": "SMA chapter, manage (anticipatory care); access STANDARD"
      },
      {
       "t": "'Better have no more children'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That's not for us to say."
      },
      {
       "t": "'It's from the mother's side'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It takes both. And no one's to blame."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Floppy, but wide awake, no reflexes, tongue twitching: SMN1 gene test today.</b></li><li>Breath and food tonight: tube, mask at night, never fast long, not only oxygen.</li><li>There's treatment, and every week counts. Ask for access at once, and be honest.</li><li>One in four for each child. Treated from birth, some walk.</li></ul>"
  });
})();
