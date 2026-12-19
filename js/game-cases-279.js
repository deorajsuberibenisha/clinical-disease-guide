/* Clinical Quest cases, set 279 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — pelvis and sexual health.
   Night-time rectal ache with a tender left levator (and a 68-year-old in whom cancer must be excluded first), a
   rectal foreign body (X-ray before digital exam, never a blind grasp), acquired premature ejaculation that is really
   erectile dysfunction, postmenopausal dyspareunia on an SSRI, and pelvic girdle pain in a farming mother (P4/ASLR,
   not a reason for caesarean). Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Levator syndrome ===================== */
  add({
    id: "levator-teacher-night-ache-left-tender", chapter: "levator-syndrome", chapterTitle: "Levator Syndrome & Proctalgia Fugax",
    title: "A deep ache in the rectum at night", teaser: "A 45-year-old teacher wakes several times a month with a deep rectal ache lasting about 15 minutes, as if passing wind would help. It isn't linked to opening her bowels. No bleeding or weight loss. Her neighbour, 68, has new rectal pain with bleeding and weight loss.", specialty: "Surgery / Colorectal", hue: 20, level: 3, diff: 5, band: 6,
    badge: "Tight Left Levator", diagnosis: "Levator syndrome (neighbour: exclude rectal cancer)",
    patient: "Woman, 45 (and neighbour, 68)", setting: "Surgical OPD, regional referral hospital",
    vitals: { Pain: "15 min, nocturnal", Bleeding: "none", Exam: "tender left levator", Neighbour: "bleeding, weight loss" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated episodes disturb sleep; a neighbour's cancer is missed." },
    objectives: [
      { t: "Exclude mimics", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Older patient", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Missing a structural cause." },
      { id: "over", t: "Over-treating a benign condition." }
    ],
    intro: "<p>Episodic <b>high rectal ache</b>, nocturnal, unrelated to defecation; a <b>tender left levator</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Timing, relation to stool, bleeding, weight, urinary, back", a: "<b>Episodes of 15 minutes, wakes her, not linked to defecation; feels passing gas would help; no bleeding, weight loss, fever; no back or urinary symptoms.</b>", k: "key", min: 1, why: "Pain unrelated to defecation, often < 20 minutes, may wake the patient.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Anal inspection, digital rectal exam", a: "<b>No fissure, haemorrhoid, abscess or mass; tender, tight levator ani on the left.</b>", k: "key", min: 1, why: "Exam often normal; levator tenderness usually on the left; exclude mimics.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "None routinely — clinical diagnosis after exclusion", tier: 1, tat: 10, a: "<b>Clinical diagnosis.</b>", k: "key", why: "Diagnosis is clinical once other painful anorectal conditions are excluded.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Levator syndrome: episodic rectal pain from levator ani spasm; vague high rectal ache or brief intense pain, unrelated to defecation, often < 20 min; variants proctalgia fugax, coccydynia.",
        options: [
          { t: "Levator syndrome", ok: true, why: "Episodic nocturnal ache with a tender left levator.", ref: "Levator syndrome chapter [1]" },
          { t: "Anal fissure", ok: false, harm: 10, why: "Fissure pain is during and after defecation." },
          { t: "Thrombosed haemorrhoid", ok: false, harm: 10, why: "There is no tender blue lump at the verge." },
          { t: "Perianal abscess", ok: false, harm: 10, why: "No constant throbbing pain, fever or swelling." }
        ] },
      { type: "choose", tag: "Mechanism", q: "Cause of the pain?", sec: "patho",
        teach: "Spasm of the levator ani muscle → rectal ache or stabbing pain, feeling that passing gas or stool would relieve it. Usually no cause found; occasionally low back or prostate disorders.",
        options: [
          { t: "Spasm of the levator ani pelvic-floor muscle", ok: true, why: "This is the mechanism the chapter gives.", ref: "Levator syndrome chapter [1]" },
          { t: "A hidden tumour", ok: false, harm: 10, pit: "over", why: "Examination excluded a mass; spasm is the cause." },
          { t: "Infection", ok: false, harm: 10, why: "There is no fever or abscess." },
          { t: "Nerve damage from childbirth", ok: false, harm: 10, why: "Muscle spasm is the mechanism." }
        ] },
      { type: "choose", tag: "Episode", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "Explain benign nature; acute episode: pass gas/stool, warm sitz bath, mild analgesic (paracetamol); intense: physiotherapy, biofeedback (JDWNRH); muscle relaxants only if others fail — benefit unclear.",
        options: [
          { t: "Explain that it is benign", ok: true, why: "Explanation is first-line.", ref: "Levator syndrome chapter [1]" },
          { t: "Warm sitz bath and paracetamol for episodes", ok: true, why: "The chapter's acute-episode measures.", ref: "Levator syndrome chapter [1]" },
          { t: "Pelvic-floor physiotherapy or biofeedback if persistent", ok: true, why: "For more intense symptoms.", ref: "Levator syndrome chapter [1][2]" },
          { t: "Surgery to cut the muscle", ok: false, harm: 25, pit: "over", why: "Not a treatment for levator syndrome." }
        ] },
      { type: "choose", tag: "Drugs", q: "She asks for a strong drug.", sec: "drugs",
        teach: "Paracetamol 500 mg tablet (NEML). No specific drug has proven benefit; muscle relaxants only if others fail.",
        options: [
          { t: "No drug has proven benefit; paracetamol is enough for episodes", ok: true, why: "The chapter says no specific drug works.", ref: "Levator syndrome chapter [1]" },
          { t: "Daily opioids", ok: false, harm: 25, pit: "over", why: "Not indicated for a benign episodic pain." },
          { t: "Paracetamol 5 g four times daily", ok: false, harm: 30, why: "This is tenfold dosing — toxic." },
          { t: "Antibiotics", ok: false, harm: 15, why: "There is no infection to treat here." }
        ] },
      { type: "choose", tag: "Neighbour", q: "The 68-year-old with rectal pain, bleeding and weight loss?", sec: "populations",
        teach: "Older adults: exclude cancer before labelling the pain. Rectal/pelvic cancer: weight loss, bleeding, mass — must be excluded. Men with urinary symptoms: consider prostatitis.",
        options: [
          { t: "Exclude rectal cancer first — urgent examination and colonoscopy", ok: true, why: "Red flags must be investigated before a benign label.", ref: "Levator syndrome chapter [1]" },
          { t: "Label levator syndrome", ok: false, harm: 25, pit: "miss", why: "Bleeding and weight loss need cancer excluded." },
          { t: "Sitz baths and review in 6 months", ok: false, harm: 25, pit: "miss", why: "Waiting 6 months is a dangerous delay." },
          { t: "Biofeedback", ok: false, harm: 20, pit: "miss", why: "Cancer must be excluded first." }
        ] }
    ],
    debrief: `<ul><li>Levator syndrome: <b>levator ani spasm</b>; high rectal ache, unrelated to defecation, often &lt; 20 min, may wake.</li>
      <li>Exam often normal; tender left levator; exclude fissure, haemorrhoid, abscess, cancer.</li>
      <li>Explain, sitz bath, paracetamol; physio/biofeedback if persistent; no drug has proven benefit.</li>
      <li><b>Older adults: exclude cancer first.</b></li></ul>`
  });

  /* ===================== 2. Rectal foreign body ===================== */
  add({
    id: "rectalfb-xray-first-no-blind-grasp", chapter: "rectal-foreign-body", chapterTitle: "Rectal foreign body",
    title: "He can't pass stool", teaser: "A 35-year-old man comes at night, embarrassed, with rectal pain and inability to pass stool since the evening. After gentle, private questioning he says an object is stuck. He has a little blood but no fever.", specialty: "Surgery / Emergency", hue: 10, level: 3, diff: 5, band: 6,
    badge: "X-ray Before Finger", diagnosis: "Rectal foreign body (mid-rectum, no perforation)",
    patient: "Man, 35", setting: "Emergency department, regional referral hospital",
    vitals: { Pulse: "96", Temp: "37.0 °C", Abdomen: "soft", Bleeding: "slight" }, start: 55, target: 35,
    decay: { grace: 35, every: 5, drop: 3, why: "Delay or blind attempts risk perforation and peritonitis." },
    objectives: [
      { t: "Safe assessment", stages: [3, 4] },
      { t: "Remove safely", stages: [5, 6] },
      { t: "Care and safeguarding", stages: [7] }
    ],
    pitfalls: [
      { id: "blind", t: "Blind grasp / finger first." },
      { id: "judge", t: "Judgemental care." }
    ],
    intro: "<p>Rectal pain and <b>can't pass stool</b>; an inserted object; slight bleeding, no fever.</p>",
    stages: [
      { type: "history", q: "Ask (privately, non-judgementally).", hint: "Each step takes about 1 minute.", items: [
        { t: "Object, time, sharp pain, bleeding, fever, consent", a: "<b>Smooth object inserted 4 hours ago; dull pain; slight blood; no sudden excruciating pain; consensual.</b>", k: "key", min: 1, why: "Sudden excruciating pain suggests penetration; blood suggests laceration; consider assault.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine abdomen.", hint: "Each step takes about 1 minute.", items: [
        { t: "Peritonism, fever, vitals", a: "<b>Soft non-tender abdomen; no guarding; afebrile.</b>", k: "key", min: 1, why: "Peritonism and fever mean perforation.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Abdominal X-ray with upright film (CT if radiolucent)", tier: 1, tat: 30, a: "<b>Smooth object in mid-rectum; no free air.</b>", k: "key", why: "X-ray before digital exam; free air = surgery.", sec: "invest" }
      ] },
      { type: "choose", tag: "Order", q: "What first, before a finger exam?", sec: "invest",
        teach: "X-ray before digital exam — a sharp object can injure the examiner and the patient. Upright film for free air; CT if radiolucent.",
        options: [
          { t: "X-ray first, then digital exam", ok: true, why: "The chapter's rule protects patient and examiner.", ref: "Rectal FB chapter (Merck)" },
          { t: "Immediate digital exam", ok: false, harm: 20, pit: "blind", why: "A sharp object could cut the examiner." },
          { t: "Enema to flush it out", ok: false, harm: 20, pit: "blind", why: "Not part of management; may push it higher." },
          { t: "Send home to pass it", ok: false, harm: 25, why: "He can't pass stool; needs removal." }
        ] },
      { type: "choose", tag: "Site", q: "Why does it get stuck?", sec: "patho",
        teach: "Usually mid-rectum, unable to pass the anterior angulation.",
        options: [
          { t: "It lodges in the mid-rectum behind the anterior angulation", ok: true, why: "The chapter's explanation.", ref: "Rectal FB chapter (Merck)" },
          { t: "The anus swells shut permanently", ok: false, harm: 10, why: "It lodges at the rectal angulation." },
          { t: "It moves into the bladder", ok: false, harm: 10, why: "That is not the mechanism involved." },
          { t: "It dissolves", ok: false, harm: 10, why: "Rectal objects don't dissolve." }
        ] },
      { type: "choose", tag: "Remove", multi: true, q: "Removal — select all.", sec: "manage",
        teach: "Palpable: local anaesthetic, anal dilation, grasp. High: endoscopic removal. Surgery for failure or perforation. Never blind grasp. Local anaesthetic gel and infiltration.",
        options: [
          { t: "Palpable: local anaesthetic, anal dilation and grasp under vision", ok: true, why: "The chapter's bedside method.", ref: "Rectal FB chapter (Merck)" },
          { t: "Endoscopic removal if high", ok: true, why: "High objects need endoscopy (referral hospital).", ref: "Rectal FB chapter (Merck)" },
          { t: "Surgery if removal fails or perforation", ok: true, why: "The chapter's escalation.", ref: "Rectal FB chapter (Merck)" },
          { t: "Blind grasp with forceps without seeing it", ok: false, harm: 30, pit: "blind", why: "Never blind grasp — perforation risk." }
        ] },
      { type: "choose", tag: "Perforation", scene: "<p>Another patient: <b>free air under the diaphragm</b>, fever and guarding.</p>", q: "Plan?", sec: "drugs",
        teach: "Free air → surgery. Antibiotics for perforation: ceftriaxone + metronidazole.",
        options: [
          { t: "Emergency surgery with ceftriaxone plus metronidazole", ok: true, why: "Perforation needs surgery and antibiotics.", ref: "Rectal FB chapter (Merck)" },
          { t: "Bedside removal and discharge", ok: false, harm: 30, why: "Perforation needs surgery." },
          { t: "Endoscopy only", ok: false, harm: 25, why: "Free air under the diaphragm means surgery." },
          { t: "Oral antibiotics at home", ok: false, harm: 30, why: "Peritonitis needs admission and surgery." }
        ] },
      { type: "choose", tag: "Care", q: "How should the team behave?", sec: "populations",
        teach: "Non-judgemental; patients give incomplete history due to shame — private respectful care helps. Consider non-consensual insertion — medico-legal care.",
        options: [
          { t: "Private, respectful, non-judgemental care, and ask about assault", ok: true, why: "Shame hides history; assault must be considered.", ref: "Rectal FB chapter (expert opinion)" },
          { t: "Joke about it to ease tension", ok: false, harm: 20, pit: "judge", why: "Humiliation worsens disclosure." },
          { t: "Discuss in the open ward", ok: false, harm: 20, pit: "judge", why: "Privacy is essential for disclosure." },
          { t: "Never ask about assault", ok: false, harm: 20, why: "Non-consensual insertion needs medico-legal care." }
        ] }
    ],
    debrief: `<ul><li>Rectal FB: <b>X-ray before digital exam</b>; upright film for free air; CT if radiolucent.</li>
      <li>Palpable: LA + anal dilation + grasp; high: endoscopy; failure/perforation: surgery.</li>
      <li><b>Never blind grasp.</b> Perforation: surgery + ceftriaxone + metronidazole.</li>
      <li>Private, non-judgemental care; consider assault (medico-legal).</li></ul>`
  });

  /* ===================== 3. Premature ejaculation ===================== */
  add({
    id: "pe-acquired-52-ed-first-fluoxetine", chapter: "premature-ejaculation", chapterTitle: "Premature Ejaculation",
    title: "It's suddenly over too quickly", teaser: "A 52-year-old man with diabetes says that over the past year he ejaculates within about 2 minutes, which never happened before. On gentle questioning he hurries because he fears losing his erection. He is distressed and asks for a pill.", specialty: "Men's health / Primary care", hue: 220, level: 3, diff: 5, band: 6,
    badge: "Treat ED First", diagnosis: "Acquired premature ejaculation secondary to erectile dysfunction",
    patient: "Man, 52", setting: "Medical OPD, district hospital",
    vitals: { BP: "146/88", HbA1c: "8.6%", Latency: "about 2 min (new)", Erection: "difficult to maintain" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Treating the wrong problem leaves both problems and his distress." },
    objectives: [
      { t: "Classify", stages: [3, 4] },
      { t: "Treat cause, then PE", stages: [5, 6] },
      { t: "Medicines", stages: [7] }
    ],
    pitfalls: [
      { id: "ed", t: "Missing the ED." },
      { id: "drug", t: "Drug error." }
    ],
    intro: "<p><b>New</b> early ejaculation in a diabetic man who <b>hurries for fear of losing his erection</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, latency, control, distress, erections, prostate, thyroid", a: "<b>Normal control for decades; now about 2 minutes for 1 year; distressed; erections hard to maintain; no pelvic pain or urinary symptoms; no weight loss or tremor.</b>", k: "key", min: 1, why: "Acquired PE — look for ED, prostatitis, anxiety, thyroid.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Genitals, BP, thyroid signs", a: "<b>Normal genitals, no phimosis; BP 146/88; no thyroid signs.</b>", k: "key", min: 1, why: "Examine genitals, thyroid, BP and diabetes risk.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Lab tests needed for PE?", tier: 1, tat: 10, a: "<b>No routine laboratory tests for PE; his diabetes care continues.</b>", k: "key", why: "No routine laboratory tests (EAU).", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "Classification?", sec: "glance",
        teach: "Lifelong PE: from first experiences, within about 1 minute. Acquired PE: new bothersome shortening, often to about 3 minutes or less; look for ED, prostatitis, anxiety, thyroid. Definition needs short latency, poor control and distress.",
        options: [
          { t: "Acquired premature ejaculation", ok: true, why: "New shortening to about 2 minutes after normal control.", ref: "PE chapter (ISSM 2014)" },
          { t: "Lifelong PE", ok: false, harm: 10, why: "Lifelong PE starts with the first sexual experiences." },
          { t: "Normal — not PE", ok: false, harm: 10, why: "Short latency, poor control and distress define PE." },
          { t: "Subjective PE", ok: false, harm: 10, why: "His latency is genuinely short." }
        ] },
      { type: "choose", tag: "Cause", q: "Why does ED cause early ejaculation?", sec: "patho",
        teach: "ED: hurries to ejaculate before losing erection — treat ED first (EAU); PE may then improve. Acquired PE often secondary.",
        options: [
          { t: "He hurries to ejaculate before he loses his erection", ok: true, why: "The chapter's ED–PE link.", ref: "PE chapter (EAU)" },
          { t: "Diabetes damages sperm", ok: false, harm: 10, why: "That is not the mechanism involved." },
          { t: "Too much serotonin", ok: false, harm: 10, why: "Low serotonin signalling is linked to PE, not ED." },
          { t: "Age alone", ok: false, harm: 10, pit: "ed", why: "ED is the treatable driver." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Explain and reassure; treat causes first in acquired PE (ED); PDE5 inhibitor if ED coexists; stop–start and squeeze; couple therapy; improve diabetes control (STANDARD (not in chapter): ED is a vascular risk marker).",
        options: [
          { t: "Treat the erectile dysfunction first", ok: true, why: "EAU: treat ED first — PE may then improve.", ref: "PE chapter (EAU)" },
          { t: "Stop–start or squeeze techniques, with his partner if he agrees", ok: true, why: "Listed behavioural techniques.", ref: "PE chapter" },
          { t: "Improve diabetes and BP control", ok: true, why: "STANDARD (not in chapter): ED reflects vascular disease and diabetes." },
          { t: "Daily SSRI alone without addressing the ED", ok: false, harm: 20, pit: "ed", why: "ED must be treated first." }
        ] },
      { type: "choose", tag: "ED drug", q: "For the ED, what can be offered?", sec: "drugs",
        teach: "PDE5 inhibitor (sildenafil) if ED co-exists. NEML has no sildenafil (owner flag). STANDARD (not in chapter): never with nitrates.",
        options: [
          { t: "A PDE5 inhibitor (sildenafil) where available — never with nitrates", ok: true, why: "The chapter offers sildenafil when ED coexists; nitrate warning is STANDARD (not in chapter)." },
          { t: "Dapoxetine alone", ok: false, harm: 15, pit: "ed", why: "Dapoxetine doesn't treat the ED." },
          { t: "Testosterone injections without testing", ok: false, harm: 20, why: "Not part of the chapter's plan." },
          { t: "Nothing — ED is normal", ok: false, harm: 15, pit: "ed", why: "ED is treatable and drives his PE." }
        ] },
      { type: "choose", tag: "Lifelong", scene: "<p>A <b>28-year-old</b> has always ejaculated within 1 minute since his first experience; no ED.</p>", q: "Drug option from NEML?", sec: "populations",
        teach: "Daily SSRI (off-label): fluoxetine 20–40 mg daily (NEML 20 mg); review after a few weeks; don't stop abruptly. Topical anaesthetic (lignocaine 2% gel NEML) on glans before sex; condom or wash to limit partner numbness. Dapoxetine on demand where available.",
        options: [
          { t: "Fluoxetine 20 mg daily (off-label), review after a few weeks; or lignocaine gel before sex", ok: true, why: "NEML options with the chapter's doses.", ref: "PE chapter (ISSM; NEML)" },
          { t: "Fluoxetine 200 mg daily", ok: false, harm: 30, pit: "drug", why: "This is tenfold the 20 mg dose." },
          { t: "Fluoxetine once and judge immediately", ok: false, harm: 15, pit: "drug", why: "Daily dosing needs weeks to work." },
          { t: "Stop fluoxetine abruptly when he feels better", ok: false, harm: 15, pit: "drug", why: "Don't stop SSRIs abruptly." }
        ] }
    ],
    debrief: `<ul><li>PE = short latency + poor control + distress. <b>Lifelong</b> ≈ 1 min from first experience; <b>acquired</b> ≈ ≤ 3 min, new.</li>
      <li>Acquired: look for <b>ED</b>, prostatitis, thyroid, anxiety; <b>treat ED first</b>.</li>
      <li>No routine lab tests; stop–start/squeeze; couple therapy.</li>
      <li>Fluoxetine 20–40 mg daily (off-label, NEML), lignocaine gel; dapoxetine where available.</li></ul>`
  });

  /* ===================== 4. Female sexual problems ===================== */
  add({
    id: "fsd-postmenopausal-pain-ssri-gsm", chapter: "female-sexual-dysfunction", chapterTitle: "Female sexual problems",
    title: "Painful intercourse after menopause", teaser: "A 54-year-old woman at a menopause visit, asked privately and simply, says intercourse has become painful and dry for a year and she has lost interest. She started sertraline for depression 6 months ago. She is distressed and worried about her marriage.", specialty: "Gynaecology / Primary care", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Ask Privately", diagnosis: "Genitourinary syndrome of menopause with SSRI-related low desire",
    patient: "Woman, 54", setting: "Gynaecology OPD, JDWNRH",
    vitals: { Vulva: "pale, thin", Discharge: "none", Vestibule: "mildly tender", Mood: "improving" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated pain and low desire worsen distress and the relationship." },
    objectives: [
      { t: "Assess", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Medicines and safety", stages: [7] }
    ],
    pitfalls: [
      { id: "skip", t: "Not examining or asking." },
      { id: "drug", t: "Wrong treatment." }
    ],
    intro: "<p>Dry, painful intercourse after menopause, low desire, <b>on an SSRI</b>, distressed.</p>",
    stages: [
      { type: "history", q: "Ask (each domain).", hint: "Each step takes about 1 minute.", items: [
        { t: "Desire, arousal, orgasm, pain, distress, medicines, safety", a: "<b>Dryness and burning; superficial pain; low desire since sertraline; distressed; urinary frequency; no violence or coercion; mood improving.</b>", k: "key", min: 1, why: "Ask desire, arousal, orgasm, pain; distress defines disorder; medicines; safety.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine gently.", hint: "Each step takes about 1 minute.", items: [
        { t: "Vulval skin, discharge, atrophy, vestibule, pelvic floor", a: "<b>Pale thin mucosa (atrophy); no white patches of lichen sclerosus; no discharge; mild vestibular tenderness; normal pelvic floor tone.</b>", k: "key", min: 1, why: "Examine for infection, atrophy, lichen sclerosus, vestibule tenderness, pelvic floor.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Swabs / STI screen if indicated", tier: 2, tat: 240, a: "<b>No infection.</b>", k: "key", why: "Exclude vaginal infection and STI.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Disorder?", q: "Is it a disorder?", sec: "glance",
        teach: "A sexual problem is a disorder only when persistent and causes the woman distress. Types: interest/arousal, genito-pelvic pain, orgasmic, GSM, medicine-induced (SSRIs).",
        options: [
          { t: "Yes — persistent and distressing: GSM plus SSRI-related low desire", ok: true, why: "Persistent with distress; two causes found.", ref: "Female sexual problems chapter (Merck)" },
          { t: "No — normal ageing, nothing to do", ok: false, harm: 15, pit: "skip", why: "Distressing, treatable causes are present." },
          { t: "Vaginismus only", ok: false, harm: 10, why: "Atrophy and SSRI explain her symptoms." },
          { t: "Endometriosis", ok: false, harm: 10, why: "That causes deep, not superficial, pain." }
        ] },
      { type: "choose", tag: "Contributors", multi: true, q: "Contributors — select all.", sec: "patho",
        teach: "Biopsychosocial: biological (hormones, menopause, illness, medicines, pain), psychological (depression, anxiety, abuse, body image), relationship/social.",
        options: [
          { t: "Menopause (low oestrogen) causing atrophy", ok: true, why: "Menopause is a biological contributor.", ref: "Female sexual problems chapter (Merck)" },
          { t: "Sertraline (SSRI)", ok: true, why: "SSRIs often cause sexual problems.", ref: "Female sexual problems chapter (Merck)" },
          { t: "Depression and relationship worry", ok: true, why: "Psychological and relationship contributors.", ref: "Female sexual problems chapter (Merck)" },
          { t: "Lack of willpower", ok: false, harm: 15, why: "Not a contributor; blame is harmful." }
        ] },
      { type: "choose", tag: "GSM", q: "Treatment for dryness and pain?", sec: "drugs",
        teach: "GSM: vaginal moisturisers, lubricants; low-dose vaginal oestrogen cream where obtainable (0.5 g nightly × 2 weeks then twice weekly; not on NEML).",
        options: [
          { t: "Lubricant and moisturiser; low-dose vaginal oestrogen 0.5 g nightly for 2 weeks, then twice weekly", ok: true, why: "The chapter's GSM regimen.", ref: "Female sexual problems chapter (Merck)" },
          { t: "Vaginal oestrogen 5 g nightly indefinitely", ok: false, harm: 25, pit: "drug", why: "This is tenfold the 0.5 g dose." },
          { t: "Antifungal pessaries", ok: false, harm: 15, pit: "drug", why: "There is no infection to treat here." },
          { t: "Abstain from sex", ok: false, harm: 10, why: "Effective treatment is available." }
        ] },
      { type: "choose", tag: "SSRI", q: "The sertraline-related low desire?", sec: "manage",
        teach: "Medicine-induced: dose change or switch. Low desire: address depression, fatigue, relationship; sex therapy, couple counselling.",
        options: [
          { t: "Discuss a dose change or switch with her prescriber; couple counselling", ok: true, why: "The chapter's medicine-induced approach.", ref: "Female sexual problems chapter (Merck)" },
          { t: "Stop sertraline abruptly today", ok: false, harm: 20, pit: "drug", why: "Her depression needs managing; adjust safely." },
          { t: "Add a second SSRI", ok: false, harm: 20, pit: "drug", why: "A second SSRI worsens the side effect." },
          { t: "Ignore it", ok: false, harm: 15, why: "Medicine-induced problems are changeable." }
        ] },
      { type: "choose", tag: "Vestibulodynia", scene: "<p>A <b>young woman</b> has pain at entry with vestibule tenderness, no atrophy or infection.</p>", q: "Plan?", sec: "populations",
        teach: "Pain/penetration: lubricants; pelvic floor physiotherapy, graded dilators, CBT; lidocaine 5% before intercourse for vestibulodynia; amitriptyline 10–25 mg at night for vulvodynia (expert opinion). Ask about violence.",
        options: [
          { t: "Lubricant, lidocaine 5% before sex, pelvic-floor physiotherapy, dilators, CBT", ok: true, why: "The chapter's pain/penetration plan.", ref: "Female sexual problems chapter (Merck)" },
          { t: "Surgery first", ok: false, harm: 20, why: "Surgery is not first-line treatment." },
          { t: "Tell her to relax", ok: false, harm: 15, why: "Dismissive; real treatments exist." },
          { t: "Amitriptyline 250 mg at night", ok: false, harm: 30, pit: "drug", why: "Tenfold the 25 mg upper dose." }
        ] }
    ],
    debrief: `<ul><li>Sexual problem = disorder only when <b>persistent and distressing</b>; ask privately about desire, arousal, orgasm, pain.</li>
      <li>Examine: atrophy, lichen sclerosus, infection, vestibule, pelvic floor; ask about violence.</li>
      <li><b>GSM</b>: lubricant, moisturiser, vaginal oestrogen 0.5 g nightly × 2 weeks then twice weekly.</li>
      <li>SSRI-induced: dose change or switch; vestibulodynia: lidocaine 5%, physio, dilators, CBT.</li></ul>`
  });

  /* ===================== 5. Pelvic girdle pain ===================== */
  add({
    id: "pgp-farmer-28w-p4-knees-together", chapter: "pelvic-girdle-pain-pregnancy", chapterTitle: "Pelvic girdle pain in pregnancy",
    title: "Pain in the pelvis when she turns in bed", teaser: "A 30-year-old farmer at 28 weeks has deep buttock pain and pubic pain, worse walking up steep paths, turning in bed and getting off the bus. She carries her 2-year-old on one hip. She asks whether she will need a caesarean.", specialty: "Obstetrics / Physiotherapy", hue: 280, level: 3, diff: 5, band: 6,
    badge: "Knees Together", diagnosis: "Pelvic girdle pain (combined posterior and symphysis)",
    patient: "Woman, 30, 28 weeks", setting: "ANC clinic, district hospital",
    vitals: { BP: "112/70", Uterus: "soft, non-tender", Urine: "clear", Legs: "normal neurology" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Without advice the pain becomes disabling and may persist after birth." },
    objectives: [
      { t: "Confirm and exclude", stages: [3, 4] },
      { t: "Manage", stages: [5, 6] },
      { t: "Labour and after", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Missing labour or neurology." },
      { id: "drug", t: "NSAID or wrong advice." }
    ],
    intro: "<p>Posterior pelvic and <b>symphysis pain</b> on walking and turning at <b>28 weeks</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Site, triggers, contractions, bleeding, urinary, leg symptoms", a: "<b>Buttock and pubic pain, worse stairs, turning in bed, one-leg standing; no tightenings, bleeding, dysuria, leg weakness, numbness or bladder change.</b>", k: "key", min: 1, why: "Typical triggers; exclude preterm labour, UTI, cauda equina.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "P4 test, ASLR, symphysis, uterus, neurology", a: "<b>P4 positive both sides; ASLR heavy, improves with pelvic compression; symphysis tender; soft uterus; normal leg neurology.</b>", k: "key", min: 1, why: "P4 and ASLR confirm pelvic girdle pain.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine dipstick", tier: 1, tat: 10, a: "<b>Negative.</b>", k: "key", why: "Exclude urinary infection.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "PGP: between posterior iliac crest and gluteal fold and/or symphysis; positive P4 or ASLR. Combined (pelvic girdle syndrome) most disabling, highest risk of persistence. Pregnancy LBP is above the pelvis.",
        options: [
          { t: "Combined pelvic girdle pain (posterior + symphysis)", ok: true, why: "Positive P4, ASLR and symphysis tenderness.", ref: "PGP chapter (Gutke 2016)" },
          { t: "Pregnancy low back pain", ok: false, harm: 10, why: "Her pain is below the lumbar spine." },
          { t: "Preterm labour", ok: false, harm: 15, pit: "miss", why: "No rhythmic pain, bleeding or tender uterus." },
          { t: "Cauda equina", ok: false, harm: 15, pit: "miss", why: "Normal neurology and bladder." }
        ] },
      { type: "choose", tag: "Why", q: "Why does it happen?", sec: "patho",
        teach: "Hormonal ligament laxity + weight gain + posture change → poor load transfer between spine and pelvis → pain on weight-bearing and asymmetric movement.",
        options: [
          { t: "Ligament laxity, weight gain and posture change impair load transfer", ok: true, why: "This is the mechanism the chapter gives.", ref: "PGP chapter (expert opinion)" },
          { t: "The baby is pressing on a nerve", ok: false, harm: 10, why: "Load transfer is the mechanism." },
          { t: "A fracture", ok: false, harm: 10, why: "No trauma; it's a load-transfer problem." },
          { t: "Infection of the joint", ok: false, harm: 10, why: "No fever or signs of infection." }
        ] },
      { type: "choose", tag: "Advice", multi: true, q: "Self-care advice — select all.", sec: "manage",
        teach: "Keep knees together when turning/getting out of bed or car; small steps; sit to dress; avoid lifting, carrying on one hip, standing on one leg; physio (stabilising exercises, belt, crutches if severe).",
        options: [
          { t: "Keep knees together when turning in bed or getting off the bus", ok: true, why: "This reduces asymmetric pelvic load.", ref: "PGP chapter (expert opinion)" },
          { t: "Avoid carrying her child on one hip; sit to dress", ok: true, why: "Avoid asymmetric loading.", ref: "PGP chapter (expert opinion)" },
          { t: "Physiotherapy, stabilising exercises and a pelvic support belt", ok: true, why: "Listed physiotherapy measures.", ref: "PGP chapter (expert opinion)" },
          { t: "Strict bed rest until delivery", ok: false, harm: 15, why: "Not advised; movement advice and physio help." }
        ] },
      { type: "choose", tag: "Analgesia", q: "Painkiller at 28 weeks?", sec: "drugs",
        teach: "Paracetamol 1 g up to 4 times daily first choice; ibuprofen 400 mg tds postpartum only; avoid NSAIDs > 20 weeks.",
        options: [
          { t: "Paracetamol 1 g up to 4 times daily", ok: true, why: "First choice in pregnancy.", ref: "PGP chapter" },
          { t: "Ibuprofen 400 mg three times daily", ok: false, harm: 25, pit: "drug", why: "Avoid NSAIDs after 20 weeks." },
          { t: "Paracetamol 10 g four times daily", ok: false, harm: 30, pit: "drug", why: "Tenfold — fatal liver toxicity." },
          { t: "Diclofenac injection", ok: false, harm: 25, pit: "drug", why: "NSAIDs are avoided after 20 weeks." }
        ] },
      { type: "choose", tag: "Birth", q: "Will she need a caesarean?", sec: "populations",
        teach: "PGP is not a reason for caesarean. Labour: agree positions (side-lying, all fours); measure pain-free hip abduction; avoid excessive leg parting. After birth: continue exercises, review at 6 weeks; most recover.",
        options: [
          { t: "No — plan comfortable positions and record her pain-free hip abduction; most recover", ok: true, why: "The chapter's labour and outlook advice.", ref: "PGP chapter (expert opinion)" },
          { t: "Yes — elective caesarean", ok: false, harm: 20, why: "Not a reason for caesarean." },
          { t: "Lithotomy with wide leg parting", ok: false, harm: 15, why: "Avoid excessive leg parting." },
          { t: "Pain will be lifelong", ok: false, harm: 10, why: "Most recover after birth." }
        ] }
    ],
    debrief: `<ul><li>PGP: posterior pelvis and/or symphysis; <b>P4 and ASLR</b> confirm; combined form most disabling.</li>
      <li>Exclude preterm labour, UTI, cauda equina.</li>
      <li><b>Knees together</b>, no one-hip carrying, physio and belt; paracetamol 1 g up to 4×/day; <b>no NSAIDs after 20 weeks</b>.</li>
      <li><b>Not a reason for caesarean</b>; record pain-free abduction; review at 6 weeks; most recover.</li></ul>`
  });
})();
