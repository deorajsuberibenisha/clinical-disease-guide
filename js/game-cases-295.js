/* Clinical Quest cases, set 295 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — people and governance.
   A department of exhausted doctors (ICD-11 burn-out, screen for depression, fix workload and rosters, confidential
   support without career penalty), an audit of death certificates full of 'cardiorespiratory arrest' (underlying
   cause on the lowest line, one condition per line, intervals, report unnatural deaths), pressure for backdated sick
   notes (not fit or may be fit, function, short periods, no backdating, medical board), a hospital that sends bruised
   babies home (CCPA 2011 s.60, report on opinion not proof, one skilled interview, siblings, PEP and emergency
   contraception) and an assault service that waits for tests before PEP (first dose immediately, LNG 1.5 mg, STI
   prophylaxis, respect the survivor's choices, legible notes). Every finding is taken from the named chapter. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Burn-out ===================== */
  add({
    id: "hod-burnout-department-rota-screen-depression", chapter: "health-worker-burnout", chapterTitle: "Burn-out in health workers",
    title: "Three resignations in one month", teaser: "As head of medicine, you get three resignation letters in a month. Doctors cover 1-in-2 nights, two juniors say they 'feel nothing for patients any more', one is drinking more and made a prescribing error, and a lone BHU doctor phoned in tears. The director suggests a resilience workshop.", specialty: "Leadership / Mental health", hue: 200, level: 3, diff: 5, band: 7,
    badge: "Fix the Rota, Not the Doctor", diagnosis: "Burn-out in a department (with possible depression in individuals)",
    patient: "A medical department's staff", setting: "Regional referral hospital",
    vitals: { Resignations: "3 this month", Rota: "1-in-2 nights", "Errors": "1 prescribing", "Lone BHU MO": "in distress" }, start: 55, target: 42,
    decay: { grace: 37, every: 5, drop: 4, why: "Exhausted staff make errors, leave and become ill." },
    objectives: [
      { t: "Understand burn-out", stages: [3] },
      { t: "Support individuals", stages: [4, 5] },
      { t: "Fix the organisation", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "resilience", t: "Telling staff to be resilient instead of fixing causes." },
      { id: "missdep", t: "Calling depression 'just burn-out'." }
    ],
    intro: "<p><b>A department losing doctors</b>: 1-in-2 rotas, cynicism, an error and a doctor in tears.</p>",
    stages: [
      { type: "history", q: "Listen.", hint: "Each step takes about 1 minute.", items: [
        { t: "Meet the juniors privately", a: "<b>Exhausted, cynical about patients, feel nothing they do helps; one has low mood every day and poor sleep for 6 weeks.</b>", k: "key", min: 1, why: "Exhaustion, cynicism and reduced efficacy are burn-out; persistent low mood suggests depression.", sec: "glance" },
        { t: "Talk to the doctor who is drinking more", a: "<b>Drinking nightly to sleep after on-calls; ashamed of the error.</b>", k: "key", min: 1, why: "A private, supportive conversation is the first step.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Look at the system.", hint: "Each step takes about 1 minute.", items: [
        { t: "Rota and workload", a: "<b>1-in-2 nights, no post-call rest, no debriefs after deaths, lone BHU doctors with no peer contact.</b>", k: "key", min: 1, why: "Workload, rosters and lack of debriefing drive burn-out.", sec: "manage" }
      ] },
      { type: "tests", q: "Screen.", items: [
        { t: "Offer confidential depression and suicide-risk screening", tier: 1, tat: 30, a: "<b>One junior screens positive for depression; no current suicidal plan.</b>", k: "key", why: "Screen for depression and suicide risk; burn-out can hide treatable illness.", sec: "glance" }
      ] },
      { type: "choose", tag: "What is it", q: "How does ICD-11 describe burn-out?", sec: "glance",
        teach: "ICD-11 burn-out: chronic workplace stress not successfully managed, with exhaustion, mental distance/cynicism and reduced efficacy; it applies only to work and is not a medical condition.",
        options: [
          { t: "Unmanaged chronic workplace stress with exhaustion, cynicism and reduced efficacy — a work phenomenon, not a medical condition", ok: true, why: "It is defined by work causes, which points to work solutions.", ref: "WHO ICD-11" },
          { t: "A personality weakness in doctors", ok: false, harm: 15, pit: "resilience", why: "It comes from unmanaged workplace stress." },
          { t: "The same as depression", ok: false, harm: 10, pit: "missdep", why: "They overlap but depression is a treatable illness that needs screening." },
          { t: "Laziness", ok: false, harm: 15, pit: "resilience", why: "Blaming individuals ignores the causes." }
        ] },
      { type: "choose", tag: "The junior", q: "The junior who screened positive for depression?", sec: "pearls",
        teach: "Calling depression 'just burn-out' leaves illness untreated — screen and treat (e.g. fluoxetine) with confidential support.",
        options: [
          { t: "Confidential referral for depression treatment and counselling, with time off arranged without career penalty", ok: true, why: "Depression needs treatment; confidentiality makes help-seeking safe.", ref: "health-worker-burnout chapter" },
          { t: "Tell him it's just burn-out and to take a weekend off", ok: false, harm: 20, pit: "missdep", why: "Untreated depression can become dangerous." },
          { t: "Report him to the medical council", ok: false, harm: 20, why: "Illness needs care, not punishment." },
          { t: "Increase his workload to distract him", ok: false, harm: 20, pit: "resilience", why: "More work worsens both conditions." }
        ] },
      { type: "choose", tag: "Individual", multi: true, q: "Individual support — select all.", sec: "manage",
        teach: "Individual: rest, sleep, exercise, peer support, counselling. Peer support and confidential counselling without career penalty.",
        options: [
          { t: "Peer support groups, including phone contact for lone BHU doctors", ok: true, why: "Isolation is a major factor for doctors working alone.", ref: "health-worker-burnout chapter (Bhutan note)" },
          { t: "Confidential counselling that does not affect careers", ok: true, why: "Fear of career damage stops staff seeking help.", ref: "health-worker-burnout chapter" },
          { t: "A supportive private conversation with the doctor drinking more", ok: true, why: "Early, kind conversations prevent escalation.", ref: "health-worker-burnout chapter" },
          { t: "Publicly name staff who complain", ok: false, harm: 20, why: "Shaming silences staff and hides problems." }
        ] },
      { type: "choose", tag: "Organisation", q: "The director suggests a resilience workshop. Your response?", sec: "pearls",
        teach: "Only telling staff to be resilient ignores the cause — fix workload. Organisational: workload, rosters, debriefing, team support.",
        options: [
          { t: "Resilience alone ignores the cause; fix the rota and post-call rest, add debriefs after deaths, and support lone workers", ok: true, why: "Changing the work is what reduces burn-out.", ref: "health-worker-burnout chapter" },
          { t: "A resilience workshop is all that is needed", ok: false, harm: 20, pit: "resilience", why: "Workshops without work changes blame staff." },
          { t: "Hire no one and wait for things to settle", ok: false, harm: 15, pit: "resilience", why: "The causes remain and more staff will leave." },
          { t: "Ban staff from discussing stress", ok: false, harm: 20, why: "Silence makes things worse." }
        ] },
      { type: "choose", tag: "Follow-up", q: "How will you know it is working?", sec: "manage",
        teach: "Organisational measures: workload, rosters, debriefing, team support; screen for depression; follow up.",
        options: [
          { t: "Track rota intensity, sickness and resignations, run regular staff check-ins, and review in 3 months", ok: true, why: "Measuring the drivers shows whether changes help.", ref: "health-worker-burnout chapter" },
          { t: "Count how many attended the workshop", ok: false, harm: 10, pit: "resilience", why: "Attendance doesn't show whether burn-out improved." },
          { t: "Assume silence means it is fixed", ok: false, harm: 10, why: "Distressed staff often stay silent." },
          { t: "Review in 5 years", ok: false, harm: 10, why: "Too slow; staff are leaving now." }
        ] }
    ],
    debrief: `<ul><li>ICD-11 burn-out: <b>exhaustion, cynicism, reduced efficacy</b> from unmanaged work stress — not a medical condition.</li>
      <li><b>Screen for depression and suicide risk</b>; treat depression — don't call it 'just burn-out'.</li>
      <li>Peer support and confidential counselling <b>without career penalty</b>; reach lone BHU doctors.</li>
      <li><b>Fix the work</b>: rota, rest, debriefs — not resilience workshops alone.</li></ul>`
  });

  /* ===================== 2. Death certificates ===================== */
  add({
    id: "hod-death-cert-audit-cardiac-arrest-unnatural", chapter: "death-certification", chapterTitle: "Death certification (cause of death)",
    title: "Every death was 'cardiorespiratory arrest'", teaser: "The planning division says your hospital's death data are unusable. You audit 50 certificates: 31 give 'cardiorespiratory arrest' as the cause, many list three diseases on one line, none give intervals, and two deaths after falls were certified without informing the police.", specialty: "Forensic medicine / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Mode Is Not Cause", diagnosis: "Poor-quality death certification and unreported unnatural deaths",
    patient: "50 death certificates", setting: "District hospital",
    vitals: { "'Cardiorespiratory arrest'": "31 of 50", "Intervals given": "0", "Unnatural deaths certified": "2", "Usable for statistics": "few" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Bad certificates waste national planning data; certifying unnatural deaths can hide crimes." },
    objectives: [
      { t: "The right cause", stages: [3, 4] },
      { t: "Format", stages: [5] },
      { t: "Unnatural deaths and training", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "mode", t: "Writing a mode of dying as the cause." },
      { id: "unnat", t: "Certifying an unnatural death without reporting." }
    ],
    intro: "<p><b>A death-certificate audit</b>: modes of dying as causes, no intervals, unnatural deaths certified.</p>",
    stages: [
      { type: "history", q: "Review the certificates.", hint: "Each step takes about 1 minute.", items: [
        { t: "Read a typical certificate", a: "<b>Part 1(a): 'cardiorespiratory arrest'; 1(b): 'pneumonia, diabetes, CKD'; no intervals.</b>", k: "key", min: 1, why: "A mode is written as the cause, and several conditions share one line.", sec: "glance" },
        { t: "The two fall deaths", a: "<b>An 82-year-old after a fall at home and a man found at the foot of stairs; both certified 'natural'.</b>", k: "key", min: 1, why: "Death after a fall is unnatural and must be reported.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Check the process.", hint: "Each step takes about 1 minute.", items: [
        { t: "Who completes certificates and with what training?", a: "<b>Interns on night duty; no training; no review.</b>", k: "key", min: 1, why: "Training and review improve quality.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Proportion with a usable underlying cause", tier: 1, tat: 60, a: "<b>12 of 50.</b>", k: "key", why: "Most certificates do not identify the underlying cause.", sec: "glance" }
      ] },
      { type: "choose", tag: "Cause", q: "What is the underlying cause of death?", sec: "glance",
        teach: "The underlying cause is the disease or injury that started the chain leading to death. Modes of dying (cardiac arrest, respiratory arrest) are not causes.",
        options: [
          { t: "The disease or injury that started the chain of events leading to death", ok: true, why: "This is what national statistics count and what prevention targets.", ref: "WHO ICD; certification handbook" },
          { t: "The last thing that happened, such as cardiac arrest", ok: false, harm: 15, pit: "mode", why: "Everyone's heart stops; that is a mode, not a cause." },
          { t: "Whatever the family prefers", ok: false, harm: 15, why: "The certificate records the medical cause." },
          { t: "The most recent lab abnormality", ok: false, harm: 10, why: "A lab value is not the underlying disease." }
        ] },
      { type: "choose", tag: "Rewrite", q: "Rewrite: a diabetic man with CKD died of pneumonia. Which is correct?", sec: "glance",
        teach: "Part 1: direct cause on line (a), then 'due to' back to the underlying cause on the lowest line; one condition per line. Part 2: other contributing conditions not in the chain.",
        options: [
          { t: "1(a) pneumonia; Part 2: diabetes mellitus, chronic kidney disease — with intervals for each", ok: true, why: "Pneumonia caused death; diabetes and CKD contributed but did not cause the pneumonia chain here.", ref: "WHO certification handbook" },
          { t: "1(a) cardiorespiratory arrest due to pneumonia, diabetes, CKD", ok: false, harm: 15, pit: "mode", why: "A mode on line (a) and several conditions on one line." },
          { t: "1(a) old age", ok: false, harm: 10, why: "A specific disease is identifiable." },
          { t: "1(a) diabetes; nothing else", ok: false, harm: 10, why: "The direct cause, pneumonia, is missing." }
        ] },
      { type: "choose", tag: "Format", multi: true, q: "Format rules — select all.", sec: "pearls",
        teach: "One condition per line; the underlying cause on the lowest line of Part 1; intervals filled; Part 2 for contributing conditions. No 'cardiorespiratory arrest'.",
        options: [
          { t: "One condition per line, with the underlying cause on the lowest line of Part 1", ok: true, why: "The chain must be readable from top to bottom.", ref: "WHO certification handbook" },
          { t: "Give the approximate interval from onset to death for each condition", ok: true, why: "Missing intervals make certificates incomplete.", ref: "death-certification chapter (pearls)" },
          { t: "Contributing conditions in Part 2", ok: true, why: "Part 2 holds conditions that contributed but are not in the chain.", ref: "WHO certification handbook" },
          { t: "Write 'cardiorespiratory arrest' when unsure", ok: false, harm: 15, pit: "mode", why: "Modes of dying make statistics useless." }
        ] },
      { type: "choose", tag: "Unnatural", q: "What is the rule for deaths after a fall?", sec: "manage",
        teach: "Injury, poisoning, violence, suicide, unknown cause, in custody, after a procedure — inform police/medico-legal before certification. Certifying an unnatural death can hide a crime.",
        options: [
          { t: "Deaths after injury, including falls, are unnatural — inform the police and medico-legal service before certifying", ok: true, why: "Unnatural deaths need investigation before a cause is certified.", ref: "death-certification chapter (Bhutan note)" },
          { t: "Certify natural causes for elderly fallers", ok: false, harm: 20, pit: "unnat", why: "A fall makes it unnatural regardless of age." },
          { t: "Report only if the family complains", ok: false, harm: 20, pit: "unnat", why: "Reporting is required, not optional." },
          { t: "Write 'fall' as a mode and certify", ok: false, harm: 15, pit: "unnat", why: "The death must be reported, not certified." }
        ] },
      { type: "choose", tag: "Improve", q: "How do you improve quality?", sec: "glance",
        teach: "Good certificates improve Bhutan's mortality statistics used for health planning. Deaths are registered through the civil registration system.",
        options: [
          { t: "Train all doctors, have a senior review certificates for a month, and re-audit", ok: true, why: "Training plus review and re-audit change practice.", ref: "death-certification chapter" },
          { t: "Leave certificates to interns without review", ok: false, harm: 10, why: "That produced the current results." },
          { t: "Stop issuing certificates", ok: false, harm: 15, why: "Certification is a legal duty." },
          { t: "Copy last year's certificates", ok: false, harm: 15, why: "Each death needs its own accurate cause." }
        ] }
    ],
    debrief: `<ul><li>Underlying cause = the disease or injury that <b>started the chain</b>; <b>modes of dying are not causes</b>.</li>
      <li>Part 1: direct cause on (a), 'due to' down to the <b>underlying cause on the lowest line</b>; <b>one per line</b>; intervals.</li>
      <li>Part 2: contributing conditions.</li>
      <li><b>Unnatural deaths</b> (injury, falls, poisoning, custody, after procedures) → police/medico-legal before certifying.</li></ul>`
  });

  /* ===================== 3. Medical certificates ===================== */
  add({
    id: "hod-sick-notes-backdating-function-board", chapter: "medical-certification", chapterTitle: "Medical certificates and fitness for work",
    title: "A month off for back pain, backdated", teaser: "Complaints from employers reach your desk: certificates from your OPD give a diagnosis with no limits, a month off for simple back pain, and two were backdated. A senior official asks your doctor for a certificate to attend a wedding. A driver after hernia repair has been signed off for 3 months.", specialty: "Occupational health / Leadership", hue: 170, level: 3, diff: 5, band: 7,
    badge: "Function, Not Diagnosis", diagnosis: "Poor medical certification practice (backdating, open-ended leave, no functional advice)",
    patient: "An OPD's certification practice", setting: "District hospital OPD",
    vitals: { Backdated: "2", "Open-ended leave": "common", "Function described": "rarely", "Pressure requests": "frequent" }, start: 55, target: 41,
    decay: { grace: 36, every: 5, drop: 4, why: "Bad certificates harm patients' recovery and the hospital's integrity." },
    objectives: [
      { t: "What a certificate should say", stages: [3, 4] },
      { t: "Integrity", stages: [5, 6] },
      { t: "Long leave", stages: [7] }
    ],
    pitfalls: [
      { id: "long", t: "Long open-ended leave or diagnosis-only certificates." },
      { id: "honest", t: "Backdating or false certificates." }
    ],
    intro: "<p><b>Certificate complaints</b>: backdating, open-ended leave, no functional advice, pressure requests.</p>",
    stages: [
      { type: "history", q: "Review the complaints.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sample 20 certificates", a: "<b>Diagnosis only in 18; average 3 weeks off; 2 backdated; none suggesting adjusted duties.</b>", k: "key", min: 1, why: "Certificates should describe function and options, not just diagnosis.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check the forms.", hint: "Each step takes about 1 minute.", items: [
        { t: "Form details", a: "<b>Some without BMHC registration number or stamp.</b>", k: "key", min: 1, why: "Official form, registration, signature, stamp and dates are required.", sec: "manage" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Return to work after back pain certificates", tier: 1, tat: 30, a: "<b>Long certificates linked to slower return.</b>", k: "key", why: "Long open-ended leave causes deconditioning.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Content", q: "What should a certificate state?", sec: "manage",
        teach: "Issue a certificate only if the condition affects fitness for work. State 'not fit' or 'may be fit' and the period; describe functional effects (e.g. 'cannot lift > 5 kg'); suggest adjustments.",
        options: [
          { t: "'Not fit' or 'may be fit', the period, the functional limits and suggested adjustments", ok: true, why: "Employers can only adjust work if they know the limits.", ref: "DWP fit note guidance" },
          { t: "The diagnosis only", ok: false, harm: 15, pit: "long", why: "Diagnosis alone does not help the employer adjust." },
          { t: "'Sick' with no dates", ok: false, harm: 15, pit: "long", why: "The certificate must state the period covered." },
          { t: "Full medical history", ok: false, harm: 15, why: "Privacy: share only what consent allows." }
        ] },
      { type: "choose", tag: "Driver", q: "The driver after hernia repair?", sec: "scenarios",
        teach: "Driver after hernia repair: 'may be fit' — non-driving duties. Being in work is an important health outcome; use shorter periods and review.",
        options: [
          { t: "'May be fit' for non-driving duties, with a short review date", ok: true, why: "Adjusted duties keep him working while he heals.", ref: "DWP; medical-certification chapter" },
          { t: "Not fit for 3 months", ok: false, harm: 15, pit: "long", why: "Long leave causes deconditioning." },
          { t: "Fit for all duties, including heavy lifting, at once", ok: false, harm: 15, why: "He has temporary limits after surgery." },
          { t: "No certificate needed", ok: false, harm: 10, why: "His work needs adjusting temporarily." }
        ] },
      { type: "choose", tag: "Backdating", q: "A patient seen today asks for a certificate starting last week.", sec: "pearls",
        teach: "Backdating is misconduct — certify only dates seen.",
        options: [
          { t: "Certify only from the date you assessed him; explain politely why", ok: true, why: "Backdating is misconduct.", ref: "medical-certification chapter" },
          { t: "Backdate to help him", ok: false, harm: 20, pit: "honest", why: "This is dishonest and misconduct." },
          { t: "Leave the start date blank for him to fill", ok: false, harm: 20, pit: "honest", why: "A blank date invites falsification." },
          { t: "Backdate if he is a civil servant", ok: false, harm: 20, pit: "honest", why: "Status does not change honesty." }
        ] },
      { type: "choose", tag: "Pressure", q: "A senior official asks for a sick note to attend a wedding.", sec: "scenarios",
        teach: "Asks for leave to attend a wedding: decline politely. Requests for certificates without illness are common pressures.",
        options: [
          { t: "Decline politely and support the doctor who refused", ok: true, why: "Certificates are only for conditions affecting fitness for work.", ref: "medical-certification chapter" },
          { t: "Issue it because he is senior", ok: false, harm: 20, pit: "honest", why: "A false certificate is misconduct whoever asks." },
          { t: "Issue a 'mild illness' certificate", ok: false, harm: 20, pit: "honest", why: "Inventing an illness is dishonest." },
          { t: "Tell the doctor to sort it out alone", ok: false, harm: 10, why: "Leaders back staff facing pressure." }
        ] },
      { type: "choose", tag: "Long leave", q: "A civil servant needs months off for cancer treatment. How?", sec: "glance",
        teach: "Civil servants' long sick leave is approved through a medical board under RCSC rules (check current BCSR). Short periods and review otherwise.",
        options: [
          { t: "Refer to the medical board under RCSC rules for long leave approval", ok: true, why: "Long leave goes through the board, not individual open-ended notes.", ref: "medical-certification chapter (Bhutan note)" },
          { t: "One certificate for a year", ok: false, harm: 15, pit: "long", why: "Long leave needs board approval." },
          { t: "Deny any leave", ok: false, harm: 15, why: "Cancer treatment justifies leave through the right process." },
          { t: "Backdated certificates each month", ok: false, harm: 20, pit: "honest", why: "Backdating is misconduct." }
        ] }
    ],
    debrief: `<ul><li>Certify only if the condition affects work: <b>'not fit' or 'may be fit'</b>, period, <b>functional limits</b>, adjustments.</li>
      <li><b>Short periods and review</b> — being in work is a health outcome.</li>
      <li><b>No backdating</b>; decline non-medical requests; privacy and consent.</li>
      <li>Official form, BMHC number, stamp; long civil-service leave via the <b>medical board</b>.</li></ul>`
  });

  /* ===================== 4. Safeguarding ===================== */
  add({
    id: "hod-safeguarding-nonmobile-bruise-ccpa-s60", chapter: "child-abuse", chapterTitle: "Child Abuse & Neglect: Recognise and Respond",
    title: "Bruised babies sent home", teaser: "A safeguarding review finds that two non-mobile infants with bruises were discharged with 'fell off the bed', a girl who disclosed sexual abuse was interviewed four times by different staff, and doctors say they don't report 'until they are sure'. One suspected abuser was a teacher. You lead the hospital's response.", specialty: "Paediatrics / Safeguarding / Leadership", hue: 320, level: 3, diff: 5, band: 7,
    badge: "Opinion, Not Proof", diagnosis: "Failing hospital safeguarding pathway",
    patient: "A hospital's child-protection system", setting: "Regional referral hospital",
    vitals: { "Bruised infants discharged": "2", "Repeat interviews": "4", "Reports to police/CWO": "rare", "Policy": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Children returned to danger can be seriously harmed or killed." },
    objectives: [
      { t: "Recognise", stages: [3] },
      { t: "Respond and report", stages: [4, 5] },
      { t: "Care after sexual abuse and system", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "accept", t: "Accepting implausible explanations." },
      { id: "wait", t: "Waiting for proof before reporting." }
    ],
    intro: "<p><b>A safeguarding review</b>: bruised infants discharged, repeated interviews, reporting only when 'sure'.</p>",
    stages: [
      { type: "history", q: "Review the cases.", hint: "Each step takes about 1 minute.", items: [
        { t: "The two infants", a: "<b>Aged 3 and 4 months, not yet rolling; bruises on face and chest; story 'fell off the bed'.</b>", k: "key", min: 1, why: "Any bruise in a non-mobile baby is suspicious.", sec: "glance" },
        { t: "The girl's disclosure", a: "<b>Told a nurse; then questioned by three doctors separately; no exact words recorded.</b>", k: "key", min: 1, why: "Repeated interviews retraumatise; exact words matter.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check the system.", hint: "Each step takes about 1 minute.", items: [
        { t: "Policy, focal person, forms", a: "<b>No written pathway; social worker unaware of the cases; no body-map forms.</b>", k: "key", min: 1, why: "A clear pathway and focal person make reporting routine.", sec: "manage" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Reports made last year", tier: 1, tat: 60, a: "<b>2 reports to police or child welfare officers from 14 concerns recorded.</b>", k: "key", why: "Most concerns were never reported.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "What should staff think when a non-mobile infant has bruises?", sec: "pearls",
        teach: "Bruising in a non-mobile baby = suspect abuse. Also: patterned marks, burns with clear edges, fractures with no good story, delay in care, changing stories.",
        options: [
          { t: "Suspect abuse — babies who cannot move rarely bruise; admit and assess", ok: true, why: "Accepting 'fell off the bed' returns children to danger.", ref: "NICE; child-abuse chapter" },
          { t: "Accept the fall story", ok: false, harm: 20, pit: "accept", why: "A non-mobile infant's bruises are not explained by such falls." },
          { t: "Advise a softer mattress", ok: false, harm: 20, pit: "accept", why: "This misses possible abuse." },
          { t: "Prescribe arnica cream", ok: false, harm: 15, pit: "accept", why: "Treating bruises without assessing cause is unsafe." }
        ] },
      { type: "choose", tag: "Report", q: "When must staff report?", sec: "glance",
        teach: "CCPA 2011 s.60: any person who believes a child is abused shall inform the police or a child welfare officer; helpline 1098. Report on reasonable concern — the law asks for opinion, not proof. Records are confidential (s.237).",
        options: [
          { t: "On reasonable concern — inform the police or a child welfare officer (CCPA 2011 s.60); 1098 for advice", ok: true, why: "The law asks for opinion, not proof.", ref: "Child Care and Protection Act 2011 s.60" },
          { t: "Only when sure who did it", ok: false, harm: 20, pit: "wait", why: "Waiting for proof leaves children in danger." },
          { t: "Only if the family agrees", ok: false, harm: 20, pit: "wait", why: "Reporting is a legal duty, not optional." },
          { t: "Investigate the family yourself first", ok: false, harm: 15, why: "Staff notice, protect and report — they don't investigate." }
        ] },
      { type: "choose", tag: "Disclosure", multi: true, q: "Handling disclosure — select all.", sec: "manage",
        teach: "Listen calmly, believe, no leading questions, don't promise secrecy; write the child's exact words. One skilled interview and examination with a chaperone. Check siblings. Admit if unsafe.",
        options: [
          { t: "Listen, believe, no leading questions, record the child's exact words, and don't promise secrecy", ok: true, why: "This protects the child and any later case.", ref: "child-abuse chapter" },
          { t: "One skilled interview and examination, with a chaperone", ok: true, why: "Repeated examinations retraumatise.", ref: "WHO 2017; child-abuse chapter" },
          { t: "Check the safety of siblings", ok: true, why: "Other children in the home may be at risk.", ref: "child-abuse chapter" },
          { t: "Have each doctor re-interview to confirm the story", ok: false, harm: 20, why: "This is what happened to the girl and harms children." }
        ] },
      { type: "choose", tag: "Sexual abuse", q: "The girl disclosed penile–vaginal abuse 2 days ago. Time-limited care?", sec: "glance",
        teach: "HIV PEP within 72 h (TDF + 3TC + DTG for 28 days, weight-appropriate); emergency contraception within 120 h (levonorgestrel 1.5 mg); STI prophylaxis; hepatitis B vaccine; psychological support.",
        options: [
          { t: "HIV PEP now (within 72 h), levonorgestrel 1.5 mg (within 120 h), STI prophylaxis, hepatitis B vaccine and psychological support", ok: true, why: "PEP and emergency contraception are time-limited.", ref: "WHO 2017; Bhutan HIV guideline 2024" },
          { t: "Wait for police before any treatment", ok: false, harm: 20, why: "Medical care must not wait." },
          { t: "Emergency contraception only after 7 days", ok: false, harm: 20, why: "It works within 120 hours." },
          { t: "No PEP for children", ok: false, harm: 25, why: "Children receive weight-appropriate PEP." }
        ] },
      { type: "choose", tag: "Teacher", q: "The suspected abuser is a teacher. Does that change anything?", sec: "scenarios",
        teach: "Suspected abuser is a staff member or teacher: same duty to report; inform the head of the institution and police. Unsure: discuss with a senior; when in doubt, report.",
        options: [
          { t: "Same duty: report to the police and inform the head of the institution", ok: true, why: "Status does not change the duty to protect.", ref: "child-abuse chapter; CCPA 2011" },
          { t: "Handle it quietly with the school", ok: false, harm: 20, pit: "wait", why: "Quiet handling can protect the abuser, not the child." },
          { t: "Teachers can't be reported", ok: false, harm: 20, pit: "wait", why: "Anyone suspected must be reported." },
          { t: "Wait for more children to complain", ok: false, harm: 25, pit: "wait", why: "Waiting exposes more children." }
        ] }
    ],
    debrief: `<ul><li><b>Bruise in a non-mobile baby = suspect abuse</b>; patterned marks, clear-edged burns, changing stories.</li>
      <li>CCPA 2011 s.60: report to police or child welfare officer <b>on opinion, not proof</b>; 1098; confidential records (s.237).</li>
      <li>Listen, believe, <b>exact words</b>, no secrecy; <b>one skilled interview</b>; check siblings; admit if unsafe.</li>
      <li>After sexual abuse: PEP within 72 h, LNG 1.5 mg within 120 h, STI prophylaxis, HBV vaccine, support.</li></ul>`
  });

  /* ===================== 5. Assault service ===================== */
  add({
    id: "hod-assault-service-pep-first-dose-lng-sti", chapter: "assault-medicolegal", chapterTitle: "Physical and Sexual Assault — Clinical and Medicolegal Care",
    title: "PEP waited for the lab", teaser: "You review care for adult sexual assault survivors. One woman waited 9 hours for HIV PEP while tests were run, none were offered emergency contraception, notes described one survivor as 'probably drunk and lying', and another was refused care because she did not want to report to the police.", specialty: "Emergency medicine / Gynaecology / Leadership", hue: 290, level: 3, diff: 5, band: 7,
    badge: "First Dose Before the Paperwork", diagnosis: "Unsafe, judgemental care of sexual assault survivors",
    patient: "A hospital's assault care pathway", setting: "District hospital",
    vitals: { "PEP delay": "9 h (one case)", "EC offered": "0", "Judgemental notes": "yes", "Refused without police": "1" }, start: 55, target: 42,
    decay: { grace: 37, every: 5, drop: 4, why: "PEP and emergency contraception lose effect with every hour; judgement drives survivors away." },
    objectives: [
      { t: "Time-critical prevention", stages: [3, 4] },
      { t: "STI and vaccines", stages: [5] },
      { t: "Survivor-centred care and records", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "delay", t: "Delaying PEP or emergency contraception." },
      { id: "judge", t: "Judgemental care or refusing care." }
    ],
    intro: "<p><b>Assault survivors</b> waiting for PEP, never offered emergency contraception, judged and refused.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Timeline of the woman who waited", a: "<b>Arrived 5 h after assault; PEP given at 14 h after assault, after tests.</b>", k: "key", min: 1, why: "The first PEP dose should be given immediately, not after results.", sec: "pearls" },
        { t: "Emergency contraception and STI prophylaxis", a: "<b>Never offered.</b>", k: "key", min: 1, why: "All survivors at risk need EC and STI prophylaxis.", sec: "manage" }
      ] },
      { type: "exam", q: "Check the setting.", hint: "Each step takes about 1 minute.", items: [
        { t: "Room, examiner, notes", a: "<b>Examined in an open cubicle; no chaperone; notes judgemental and hard to read.</b>", k: "key", min: 1, why: "Privacy, chaperones and plain, legible notes are standards.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Survivors returning for follow-up", tier: 1, tat: 30, a: "<b>1 of 7 returned.</b>", k: "key", why: "Poor experiences cause disengagement.", sec: "pearls" }
      ] },
      { type: "choose", tag: "PEP", q: "When does HIV PEP start?", sec: "glance",
        teach: "HIV PEP (TDF + 3TC + DTG, 28 days) as early as possible: first dose immediately and no later than 72 h. Waiting for test results before PEP loses hours.",
        options: [
          { t: "First dose of TDF + 3TC + DTG immediately on arrival (within 72 h), for 28 days; tests alongside", ok: true, why: "Every hour of delay reduces PEP effectiveness.", ref: "Bhutan HIV guideline 2024; WHO" },
          { t: "After all test results return", ok: false, harm: 20, pit: "delay", why: "That cost the woman 9 hours." },
          { t: "Only if the assailant is known HIV-positive", ok: false, harm: 20, pit: "delay", why: "Assailant status is usually unknown." },
          { t: "PEP for 7 days", ok: false, harm: 15, why: "HIV PEP is a 28-day course, not seven days." }
        ] },
      { type: "choose", tag: "Contraception", q: "Emergency contraception?", sec: "manage",
        teach: "Emergency contraception for all with a negative pregnancy test: levonorgestrel 1.5 mg orally (best within 72 h); copper IUD up to 5 days. Presents 5 days later: no PEP; IUD for contraception.",
        options: [
          { t: "Levonorgestrel 1.5 mg orally as soon as possible (best within 72 h), or a copper IUD up to 5 days", ok: true, why: "Both prevent pregnancy; IUD works later.", ref: "WHO; NEML 2025" },
          { t: "Only if she asks", ok: false, harm: 15, pit: "delay", why: "EC should be offered to every survivor at risk." },
          { t: "Levonorgestrel 15 mg", ok: false, harm: 20, why: "That is tenfold the 1.5 mg levonorgestrel dose." },
          { t: "Wait for a missed period", ok: false, harm: 20, pit: "delay", why: "EC must be given within days." }
        ] },
      { type: "choose", tag: "STI", q: "STI prophylaxis and vaccines?", sec: "manage",
        teach: "Ceftriaxone 500 mg IM once (1 g if ≥150 kg) + doxycycline 100 mg twice daily for 7 days; women also metronidazole 500 mg twice daily for 7 days. Hepatitis B vaccine 0, 1, 6 months unless immune; HPV vaccine if 9–26 and unvaccinated.",
        options: [
          { t: "Ceftriaxone 500 mg IM once, doxycycline 100 mg twice daily for 7 days, metronidazole for women, and hepatitis B vaccine", ok: true, why: "This prevents gonorrhoea, chlamydia, trichomonas and hepatitis B.", ref: "WHO; assault-medicolegal chapter" },
          { t: "No prophylaxis — test in 3 months", ok: false, harm: 15, why: "Prophylaxis is offered where follow-up is uncertain." },
          { t: "Ceftriaxone 5 g IM", ok: false, harm: 20, why: "That is tenfold the 500 mg ceftriaxone dose." },
          { t: "Antibiotics only if symptoms appear", ok: false, harm: 15, why: "Prophylaxis prevents infection before symptoms." }
        ] },
      { type: "choose", tag: "Police", q: "A survivor declines a police report. What happens?", sec: "scenarios",
        teach: "Survivor declines police report: respect; still offer full medical care and evidence storage if allowed. See the patient alone; screen for IPV.",
        options: [
          { t: "Respect her choice and give full medical care, offering evidence storage if allowed", ok: true, why: "Medical care is never conditional on reporting.", ref: "WHO; assault-medicolegal chapter" },
          { t: "Refuse care unless she reports", ok: false, harm: 25, pit: "judge", why: "Refusing care is harmful and unethical." },
          { t: "Report anyway without telling her", ok: false, harm: 15, pit: "judge", why: "Adult survivors' choices are respected (follow national law)." },
          { t: "Give PEP only", ok: false, harm: 15, why: "She needs full care: EC, STI prophylaxis, support." }
        ] },
      { type: "choose", tag: "Care", multi: true, q: "Survivor-centred standards — select all.", sec: "glance",
        teach: "Privacy, empathy and no judgement; consent; same-sex examiner if preferred; chaperone; clear, legible notes (useful in court). Follow-up every 2 weeks initially; HIV tests; mental health.",
        options: [
          { t: "Private room, consent, same-sex examiner if preferred and a chaperone", ok: true, why: "These restore control and dignity.", ref: "WHO; assault-medicolegal chapter" },
          { t: "Plain, legible, non-judgemental notes", ok: true, why: "Judgemental or illegible notes retraumatise and are useless in court.", ref: "assault-medicolegal chapter (pearls)" },
          { t: "Follow-up every 2 weeks with mental-health support", ok: true, why: "Follow-up completes PEP and vaccines and supports recovery.", ref: "assault-medicolegal chapter" },
          { t: "Note your opinion about whether she is lying", ok: false, harm: 20, pit: "judge", why: "Judgement has no place in clinical notes." }
        ] }
    ],
    debrief: `<ul><li><b>PEP first dose immediately</b> (≤72 h): TDF + 3TC + DTG for 28 days — don't wait for tests.</li>
      <li><b>Levonorgestrel 1.5 mg</b> (best ≤72 h) or copper IUD up to 5 days.</li>
      <li>Ceftriaxone 500 mg IM + doxycycline 100 mg BD × 7 d (+ metronidazole for women); hepatitis B vaccine.</li>
      <li>Privacy, consent, chaperone, <b>no judgement</b>; care regardless of police reporting; legible notes; 2-weekly follow-up.</li></ul>`
  });
})();
