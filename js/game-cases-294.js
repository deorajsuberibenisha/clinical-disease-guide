/* Clinical Quest cases, set 294 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — public health
   programmes. A district immunisation programme with frozen pentavalent, restarted series and buttock injections
   (never against ice packs, continue from the missed dose, thigh, MMR not in pregnancy), a TB programme losing
   contacts and patients (contacts within 72 h, TPT for under-5 contacts, HIV test every TB patient, trace missed
   doses within a day, rifampicin resistance to the DR-TB pathway), an HIV clinic waiting for CD4 (TLD same day at any
   CD4, viral load 3–6–12 months, >1,000 → adherence and repeat, DTG twice daily with rifampicin), a rabies clinic
   that never gives ERIG (15-minute wash, ID 0.1 mL at 2 sites days 0–3–7, ERIG 40 IU/kg into wounds) and AFP
   surveillance that misses 'obvious GBS' (report every AFP under 15, two stools 24 h apart, cold chain, 60-day
   review). Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Immunisation ===================== */
  add({
    id: "hod-epi-frozen-penta-restarted-series-thigh", chapter: "immunisation-schedule", chapterTitle: "Immunisation Schedule — Bhutan and the World",
    title: "Frozen vials and restarted series", teaser: "As the dzongkhag's head of child health, you visit three outreach clinics. Pentavalent vials are packed straight against ice packs, a toddler who missed one dose was restarted from the beginning, infants with colds are sent home unvaccinated, and one nurse injects pentavalent into the buttock. A pregnant woman was given MMR last week.", specialty: "Paediatrics / Public health / Leadership", hue: 130, level: 3, diff: 5, band: 7,
    badge: "Never Against the Ice Packs", diagnosis: "Immunisation programme errors (cold chain, scheduling, technique)",
    patient: "A dzongkhag immunisation programme", setting: "Outreach clinics and BHUs",
    vitals: { "Frozen vials": "found", "Series restarted": "yes", "Deferred for colds": "common", "MMR in pregnancy": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Every session with frozen vaccine or missed opportunities leaves children unprotected." },
    objectives: [
      { t: "Cold chain", stages: [3] },
      { t: "Schedule rules", stages: [4, 5] },
      { t: "Technique, safety and follow-up", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "freeze", t: "Freezing freeze-sensitive vaccines." },
      { id: "missed", t: "Restarting series or missing opportunities." }
    ],
    intro: "<p><b>Immunisation errors at outreach clinics</b>: frozen vials, restarted series, deferrals for colds.</p>",
    stages: [
      { type: "history", q: "Talk to the vaccinators.", hint: "Each step takes about 1 minute.", items: [
        { t: "How are vaccines packed for outreach?", a: "<b>Pentavalent, Td and PCV laid directly on frozen ice packs.</b>", k: "key", min: 1, why: "Freezing destroys pentavalent, Td and PCV.", sec: "pearls" },
        { t: "What do they do with late or ill children?", a: "<b>Missed doses restart the series; children with a cold are sent home.</b>", k: "key", min: 1, why: "Restarting wastes doses; postponing for a cold misses opportunities.", sec: "pearls" }
      ] },
      { type: "exam", q: "Watch a session.", hint: "Each step takes about 1 minute.", items: [
        { t: "Injection sites and cards", a: "<b>Pentavalent into the buttock; next dates not written on cards.</b>", k: "key", min: 1, why: "The anterolateral thigh is the site; written dates keep children on schedule.", sec: "followup" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Coverage and dropout", tier: 1, tat: 60, a: "<b>Penta-1 to Penta-3 dropout 14%; MMR-2 coverage 72%.</b>", k: "key", why: "Dropout shows children lost between doses.", sec: "followup" }
      ] },
      { type: "choose", tag: "Cold chain", q: "What do you tell the vaccinators about packing?", sec: "pearls",
        teach: "Freezing pentavalent, Td or PCV destroys the vaccine — never place them against the ice packs.",
        options: [
          { t: "Never put pentavalent, Td or PCV against ice packs; condition packs and separate vials so they cannot freeze", ok: true, why: "Freeze-damaged vaccine gives no protection.", ref: "EPI Manual 2022" },
          { t: "Frozen vaccine is stronger", ok: false, harm: 15, pit: "freeze", why: "Freezing destroys these vaccines." },
          { t: "Use frozen vials after thawing", ok: false, harm: 15, pit: "freeze", why: "Once frozen, they are damaged and must be discarded." },
          { t: "Keep vaccines at room temperature on outreach", ok: false, harm: 15, pit: "freeze", why: "Vaccines need the cold chain without freezing." }
        ] },
      { type: "choose", tag: "Missed dose", q: "A toddler missed Penta-3. What is the rule?", sec: "pearls",
        teach: "Restarting a series wastes doses and delays protection — continue from the missed dose.",
        options: [
          { t: "Continue from the missed dose; never restart the series", ok: true, why: "Earlier doses still count.", ref: "EPI Manual 2022" },
          { t: "Restart from Penta-1", ok: false, harm: 15, pit: "missed", why: "That wastes doses and delays protection." },
          { t: "Skip the missed dose", ok: false, harm: 15, pit: "missed", why: "The series must be completed." },
          { t: "Wait until school age", ok: false, harm: 15, pit: "missed", why: "Delay leaves the child unprotected." }
        ] },
      { type: "choose", tag: "Opportunities", q: "An infant due for vaccines has a runny nose. What do you advise?", sec: "pearls",
        teach: "Postponing for a cold is a missed opportunity — vaccinate.",
        options: [
          { t: "Vaccinate — a minor cold is not a reason to delay", ok: true, why: "Deferral for minor illness is a common cause of incomplete schedules.", ref: "EPI Manual 2022" },
          { t: "Send home until fully well", ok: false, harm: 15, pit: "missed", why: "Many never return; the opportunity is lost." },
          { t: "Give half the dose", ok: false, harm: 15, why: "Partial doses are not valid." },
          { t: "Give antibiotics first", ok: false, harm: 10, why: "A cold needs no antibiotic and no delay." }
        ] },
      { type: "choose", tag: "Technique", multi: true, q: "Technique and safety rules — select all.", sec: "pearls",
        teach: "Pentavalent in the anterolateral mid-thigh, not the buttock (sciatic nerve injury). MMR is live — defer until after delivery in pregnancy. Indian MR has no mumps component — give MMR. BCG 0.05 mL ID right arm at birth.",
        options: [
          { t: "Pentavalent into the anterolateral mid-thigh, never the buttock", ok: true, why: "Buttock injection risks sciatic nerve injury and poor response.", ref: "EPI Manual 2022" },
          { t: "No MMR in pregnancy; defer until after delivery", ok: true, why: "MMR is a live vaccine, so it waits until after delivery.", ref: "EPI Manual 2022" },
          { t: "Children who had MR in India still need MMR for mumps", ok: true, why: "MR has no mumps component.", ref: "immunisation-schedule chapter" },
          { t: "BCG 0.5 mL ID", ok: false, harm: 15, why: "Tenfold the 0.05 mL BCG dose." }
        ] },
      { type: "choose", tag: "Follow-up", q: "How do you reduce dropout?", sec: "followup",
        teach: "Write the next date on the card before the family leaves; reminders; defaulter tracing at every outreach session. Pregnant women: record the Td dose number.",
        options: [
          { t: "Write the next date on every card, send reminders and trace defaulters at every outreach session", ok: true, why: "These steps keep children on schedule.", ref: "immunisation-schedule chapter" },
          { t: "Wait for families to come back", ok: false, harm: 10, pit: "missed", why: "Passive waiting causes dropout." },
          { t: "Cancel outreach and vaccinate only at the hospital", ok: false, harm: 15, why: "Outreach reaches remote families." },
          { t: "Only vaccinate children who bring their cards", ok: false, harm: 10, pit: "missed", why: "Lost cards should not mean lost vaccines." }
        ] }
    ],
    debrief: `<ul><li><b>Never freeze</b> pentavalent, Td or PCV — keep off ice packs.</li>
      <li><b>Continue from the missed dose</b>; don't postpone for a cold.</li>
      <li>Pentavalent in the <b>anterolateral thigh</b>; BCG 0.05 mL ID; <b>no MMR in pregnancy</b>; Indian MR has no mumps.</li>
      <li>Next date on the card, reminders, defaulter tracing.</li></ul>`
  });

  /* ===================== 2. TB programme ===================== */
  add({
    id: "hod-tb-contacts-72h-tpt-under5-hiv-test", chapter: "tb-adult", chapterTitle: "Tuberculosis — Adults",
    title: "Contacts never traced", teaser: "You review your hospital's TB register. Of 40 patients this year, contacts were investigated for 6, 9 were lost after month 2, only half had an HIV test, none at risk received pyridoxine, and two patients with chronic cough were treated with levofloxacin for weeks before TB was diagnosed. One patient with rifampicin resistance on Xpert was started on standard treatment.", specialty: "Respiratory / Public health / Leadership", hue: 50, level: 3, diff: 5, band: 7,
    badge: "Seventy-Two Hours to the Contacts", diagnosis: "TB programme gaps: contacts, retention, HIV testing, drug resistance",
    patient: "A hospital TB programme", setting: "District hospital",
    vitals: { Patients: "40", "Contacts traced": "6", "Lost after month 2": "9", "HIV tested": "50%" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Untraced contacts and lost patients keep TB spreading and breed resistance." },
    objectives: [
      { t: "Contacts and prevention", stages: [3, 4] },
      { t: "Keep patients on treatment", stages: [5] },
      { t: "Safety and resistance", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "contacts", t: "Not tracing contacts or not giving TPT." },
      { id: "resist", t: "Mismanaging rifampicin resistance or masking TB." }
    ],
    intro: "<p><b>A TB programme with untraced contacts, lost patients and missed HIV tests.</b></p>",
    stages: [
      { type: "history", q: "Review the register.", hint: "Each step takes about 1 minute.", items: [
        { t: "Contact investigation and timing", a: "<b>Started in 6 of 40; when done, weeks after diagnosis.</b>", k: "key", min: 1, why: "Contact investigation should start within 72 hours.", sec: "followup" },
        { t: "Missed appointments", a: "<b>No tracing system; 9 patients stopped after the intensive phase.</b>", k: "key", min: 1, why: "Stopping early causes relapse and resistance.", sec: "pearls" }
      ] },
      { type: "exam", q: "Visit the TB clinic.", hint: "Each step takes about 1 minute.", items: [
        { t: "Records and screening", a: "<b>No vision or neuropathy checks recorded; no pyridoxine in stock.</b>", k: "key", min: 1, why: "Ask about vision and numbness at every visit; pyridoxine prevents neuropathy.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "HIV testing and Xpert use", tier: 1, tat: 60, a: "<b>HIV tested 20 of 40; Xpert used in 32; one RR result treated with 2HRZE.</b>", k: "key", why: "Every TB patient needs an HIV test; RR needs the DR-TB pathway.", sec: "glance" }
      ] },
      { type: "choose", tag: "Contacts", q: "What is the contact standard?", sec: "followup",
        teach: "Start contact investigation within 72 hours of notification; report to the NTCP within 7 days. Household contact: shared enclosed space ≥1 night (or frequently) in the 3 months before treatment. All contacts get a symptom screen. Follow-up 3-monthly in year 1, then 6-monthly to 2 years.",
        options: [
          { t: "Start contact investigation within 72 hours, report to the NTCP within 7 days, and symptom-screen all household contacts", ok: true, why: "Early tracing finds new cases and those who need prevention.", ref: "National TB guidelines 2024" },
          { t: "Trace contacts only if they have symptoms", ok: false, harm: 15, pit: "contacts", why: "All contacts are screened; children may need TPT without symptoms." },
          { t: "Trace contacts at the end of treatment", ok: false, harm: 15, pit: "contacts", why: "That is months too late to find new cases." },
          { t: "Contacts are not the hospital's responsibility", ok: false, harm: 15, pit: "contacts", why: "Contact investigation is a core TB programme task." }
        ] },
      { type: "choose", tag: "TPT", q: "Who gets TB preventive treatment without a test?", sec: "followup",
        teach: "TPT without testing (after excluding active TB): children under 5 who are close contacts of pulmonary TB; PLHIV. After a TB infection test: adult household contacts. Regimens: 3HP weekly for 12 weeks, or 6H isoniazid 5 mg/kg daily (max 300 mg) for 6 months; pyridoxine 25 mg if at risk.",
        options: [
          { t: "Children under 5 who are close contacts, and people with HIV — after excluding active TB", ok: true, why: "These groups are at highest risk of progression.", ref: "National TB guidelines 2024" },
          { t: "Every adult contact without testing", ok: false, harm: 10, pit: "contacts", why: "Adult household contacts get TPT after a TB infection test." },
          { t: "Nobody — TPT is not used in Bhutan", ok: false, harm: 15, pit: "contacts", why: "TPT is part of the national guidelines." },
          { t: "Give TPT before excluding active TB", ok: false, harm: 20, pit: "resist", why: "Single-drug TPT in active TB breeds resistance." }
        ] },
      { type: "choose", tag: "Retention", q: "How do you stop patients being lost after month 2?", sec: "pearls",
        teach: "Stopping treatment because the patient feels better causes relapse and acquired resistance — finish all 60 intensive-phase doses; trace every missed appointment within a day.",
        options: [
          { t: "Trace every missed appointment within a day and explain why every dose matters", ok: true, why: "Fast tracing keeps patients on treatment.", ref: "National TB guidelines 2024" },
          { t: "Stop treatment once the patient feels better", ok: false, harm: 20, pit: "resist", why: "Early stopping causes relapse and resistance." },
          { t: "Wait for patients to return when ready", ok: false, harm: 15, why: "Passive waiting caused the losses." },
          { t: "Give all 6 months of tablets at once", ok: false, harm: 15, why: "Monthly visits allow monitoring and support." }
        ] },
      { type: "choose", tag: "Safety", multi: true, q: "Safety rules — select all.", sec: "glance",
        teach: "Test every TB patient for HIV. Pyridoxine to anyone at risk of neuropathy on isoniazid (pregnancy, diabetes, HIV, alcohol, malnutrition), 12 h apart. Baseline and follow-up vision checks on ethambutol. Think TB before levofloxacin for chronic cough.",
        options: [
          { t: "HIV test for every TB patient", ok: true, why: "HIV changes treatment and prognosis.", ref: "National TB guidelines 2024" },
          { t: "Pyridoxine for patients at risk of neuropathy, and vision checks on ethambutol", ok: true, why: "These prevent irreversible nerve and optic damage.", ref: "National TB guidelines 2024" },
          { t: "Think TB and send Xpert before giving levofloxacin for a chronic cough", ok: true, why: "Fluoroquinolones mask TB and breed resistance.", ref: "tb-adult chapter (pearls)" },
          { t: "Levofloxacin trial for every chronic cough first", ok: false, harm: 15, pit: "resist", why: "This delays TB diagnosis and breeds resistance." }
        ] },
      { type: "choose", tag: "Resistance", q: "The patient with rifampicin resistance on Xpert?", sec: "scenarios",
        teach: "Rifampicin resistance on Xpert → start the DR-TB pathway immediately: assess for BPaLM, Xpert MTB/XDR, culture/DST. Treating RR with a drug-susceptible regimen causes failure and amplifies resistance. All DR-TB is managed through the NTCP.",
        options: [
          { t: "Stop the standard regimen and move him into the NTCP DR-TB pathway now (BPaLM assessment, Xpert MTB/XDR, culture/DST)", ok: true, why: "Standard treatment fails RR-TB and amplifies resistance.", ref: "National TB guidelines 2024" },
          { t: "Continue 2HRZE and see", ok: false, harm: 25, pit: "resist", why: "Drug-susceptible treatment for RR-TB fails and breeds more resistance." },
          { t: "Add one extra drug to the failing regimen", ok: false, harm: 20, pit: "resist", why: "Adding a single drug amplifies resistance." },
          { t: "Repeat Xpert every month to monitor", ok: false, harm: 10, why: "Xpert is not used to monitor treatment." }
        ] }
    ],
    debrief: `<ul><li>Contacts: start <b>within 72 h</b>, report to NTCP within 7 days; screen all household contacts.</li>
      <li><b>TPT without testing</b>: under-5 contacts and PLHIV (after excluding TB); adults after a TB test; 3HP or 6H.</li>
      <li>Trace missed doses <b>within a day</b>; HIV test every TB patient; pyridoxine; vision checks on ethambutol.</li>
      <li>Rifampicin resistance → <b>DR-TB pathway now</b>; think TB before levofloxacin.</li></ul>`
  });

  /* ===================== 3. HIV clinic ===================== */
  add({
    id: "hod-hiv-clinic-cd4-wait-vl-1000-dtg-bd", chapter: "hiv-adult", chapterTitle: "HIV Infection and ART — Adults and Adolescents",
    title: "Waiting for CD4 before ART", teaser: "In your HIV clinic, newly diagnosed people wait weeks for a CD4 count before starting ART. Six patients have viral loads over 1,000 copies/mL with no action recorded. Two on rifampicin take dolutegravir once a day. A receptionist called out a patient's diagnosis in the waiting room.", specialty: "Infectious diseases / Leadership", hue: 340, level: 3, diff: 5, band: 7,
    badge: "Treat All, Today", diagnosis: "HIV care gaps: delayed ART, unmanaged viraemia, interactions, confidentiality",
    patient: "An HIV clinic", setting: "Regional referral hospital",
    vitals: { "Wait for ART": "weeks", "VL >1000 unmanaged": "6", "DTG once daily on rifampicin": "2", Confidentiality: "breached" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Delays and unmanaged viraemia lead to advanced disease, resistance and transmission." },
    objectives: [
      { t: "Start ART right", stages: [3, 4] },
      { t: "Monitor viral load", stages: [5] },
      { t: "Interactions and trust", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "delay", t: "Delaying ART unnecessarily." },
      { id: "vl", t: "Mismanaging a high viral load or interactions." }
    ],
    intro: "<p><b>An HIV clinic</b> waiting for CD4, ignoring high viral loads and breaching confidentiality.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Time from diagnosis to ART", a: "<b>Median 5 weeks; most waiting for CD4.</b>", k: "key", min: 1, why: "Treat all at any CD4, as soon as possible.", sec: "glance" },
        { t: "High viral loads", a: "<b>6 patients over 1,000 copies/mL; no adherence counselling or repeat test recorded.</b>", k: "key", min: 1, why: "Viraemia needs counselling and a repeat in 3 months.", sec: "glance" }
      ] },
      { type: "exam", q: "Observe the clinic.", hint: "Each step takes about 1 minute.", items: [
        { t: "Privacy and TB screening", a: "<b>Diagnoses discussed at the reception desk; TB symptom screen not done at most visits.</b>", k: "key", min: 1, why: "Confidentiality and TB screening at every visit are standards.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Advanced disease at diagnosis", tier: 1, tat: 60, a: "<b>40% with CD4 under 200 at diagnosis; two deaths from cryptococcal meningitis.</b>", k: "key", why: "Advanced disease needs CrAg, TB tests and rapid ART.", sec: "glance" }
      ] },
      { type: "choose", tag: "Start", q: "When should ART start?", sec: "glance",
        teach: "Treat all: TLD (tenofovir 300 + lamivudine 300 + dolutegravir 50 mg) one tablet daily, as soon as possible — same day if ready — at any CD4. Waiting for CD4 delays treatment and causes deaths.",
        options: [
          { t: "TLD one tablet daily as soon as possible, same day if ready, at any CD4", ok: true, why: "Rapid ART reduces deaths and transmission.", ref: "National HIV guidelines 2024; WHO" },
          { t: "Only when CD4 falls below 200", ok: false, harm: 20, pit: "delay", why: "Treat-All means ART at any CD4." },
          { t: "After 3 months of counselling", ok: false, harm: 15, pit: "delay", why: "Delay allows advanced disease." },
          { t: "Two tablets of TLD daily", ok: false, harm: 15, why: "TLD is a single tablet once daily, not two." }
        ] },
      { type: "choose", tag: "Exceptions", q: "Who should NOT start ART immediately?", sec: "glance",
        teach: "Delay ART only for cryptococcal meningitis (4–6 weeks after antifungals) and TB meningitis (at least 4 weeks after ATT). Other TB: ART within 2 weeks. Advanced disease: CrAg if CD4 under 100, co-trimoxazole, TPT.",
        options: [
          { t: "People with cryptococcal meningitis (wait 4–6 weeks) or TB meningitis (wait at least 4 weeks)", ok: true, why: "Immediate ART in these increases mortality.", ref: "National HIV guidelines 2024" },
          { t: "Everyone with pulmonary TB should wait 6 months", ok: false, harm: 15, pit: "delay", why: "Other TB: ART within 2 weeks." },
          { t: "Pregnant women", ok: false, harm: 20, pit: "delay", why: "Pregnant women need ART at once to protect the baby." },
          { t: "Anyone with a low CD4", ok: false, harm: 20, pit: "delay", why: "Low CD4 is a reason for rapid ART." }
        ] },
      { type: "choose", tag: "Viral load", q: "A patient's viral load is 4,500 copies/mL at 6 months. What now?", sec: "glance",
        teach: "Viral load at 3, 6 and 12 months, then yearly. Over 1,000: adherence counselling, repeat in 3 months; still over 1,000 → failure, TAG discussion. Switching regimen on one high VL is a mistake.",
        options: [
          { t: "Enhanced adherence counselling and repeat the viral load in 3 months; if still over 1,000, discuss with the TAG", ok: true, why: "Most high loads are adherence; switching on one result wastes second-line drugs.", ref: "National HIV guidelines 2024" },
          { t: "Switch to second line now", ok: false, harm: 15, pit: "vl", why: "One high result first needs adherence support and a repeat." },
          { t: "Ignore it until the next yearly check", ok: false, harm: 15, pit: "vl", why: "Unmanaged viraemia leads to resistance." },
          { t: "Stop ART for a break", ok: false, harm: 20, pit: "vl", why: "Interruptions cause rebound and resistance." }
        ] },
      { type: "choose", tag: "Rifampicin", q: "Patients on rifampicin-based TB treatment and TLD?", sec: "scenarios",
        teach: "HIV + rifampicin: dolutegravir 50 mg twice daily (add an evening dose); avoid LPV/r. Forgetting twice-daily DTG causes low levels and resistance.",
        options: [
          { t: "Add an evening dolutegravir 50 mg so they take it twice daily during rifampicin", ok: true, why: "Rifampicin lowers dolutegravir levels.", ref: "National HIV guidelines 2024" },
          { t: "Stop TB treatment while on ART", ok: false, harm: 25, pit: "vl", why: "Both TB treatment and ART must continue together." },
          { t: "No change needed", ok: false, harm: 20, pit: "vl", why: "Once-daily DTG with rifampicin gives low levels." },
          { t: "Dolutegravir 500 mg twice daily", ok: false, harm: 20, pit: "vl", why: "That is tenfold the 50 mg dolutegravir dose." }
        ] },
      { type: "choose", tag: "Trust", multi: true, q: "Clinic standards — select all.", sec: "pearls",
        teach: "Breaching confidentiality causes stigma and loss to care: private counselling, consent. TB symptom screen at every visit. Co-trimoxazole 960 mg daily if CD4 under 350 or stage 3–4 or TB. Headache in advanced HIV is cryptococcal meningitis until proven otherwise.",
        options: [
          { t: "Private counselling rooms and strict confidentiality training for all staff", ok: true, why: "Breaches drive people out of care.", ref: "hiv-adult chapter" },
          { t: "TB symptom screen at every visit", ok: true, why: "TB is the main killer in HIV.", ref: "hiv-adult chapter" },
          { t: "Serum CrAg for CD4 under 100 and co-trimoxazole for CD4 under 350", ok: true, why: "These prevent cryptococcal and PCP deaths.", ref: "National HIV guidelines 2024" },
          { t: "Announce diagnoses at reception to speed things up", ok: false, harm: 20, why: "This breaches confidentiality." }
        ] }
    ],
    debrief: `<ul><li><b>Treat all</b>: TLD one tablet daily, same day if ready, at any CD4.</li>
      <li>Delay only for <b>cryptococcal (4–6 weeks)</b> or TB meningitis (≥4 weeks); other TB: ART within 2 weeks.</li>
      <li>VL at 3, 6, 12 months; <b>>1,000 → adherence + repeat in 3 months</b>; still high → TAG.</li>
      <li><b>DTG 50 mg twice daily with rifampicin</b>; confidentiality; TB screen every visit; CrAg <100, co-trimoxazole <350.</li></ul>`
  });

  /* ===================== 4. Rabies PEP ===================== */
  add({
    id: "hod-rabies-pep-erig-every-wound-15min-wash", chapter: "rabies-adult", chapterTitle: "Dog Bites and Rabies Prevention — Adults & Children",
    title: "Nobody gets immunoglobulin here", teaser: "Your dog-bite clinic in Samtse sees 60 bites a month. Audit shows category III bites receiving vaccine only, wounds rinsed for a few seconds, staff telling families to 'watch the dog for 10 days before starting', and some vaccine given subcutaneously. A boy bitten on the face last year died of rabies.", specialty: "Public health / Emergency / Leadership", hue: 30, level: 3, diff: 5, band: 7,
    badge: "Every Wound Gets Immunoglobulin", diagnosis: "Rabies PEP failures (no ERIG, poor wound care, delays, wrong route)",
    patient: "A dog-bite clinic", setting: "District hospital, Samtse",
    vitals: { "Bites/month": "60", "Cat III with ERIG": "0%", "Wash time": "seconds", "Rabies death": "1 last year" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Rabies is almost 100% fatal once symptoms start; every gap risks another death." },
    objectives: [
      { t: "Wound care and categories", stages: [3, 4] },
      { t: "Vaccine and immunoglobulin", stages: [5, 6] },
      { t: "Never delay", stages: [7] }
    ],
    pitfalls: [
      { id: "noerig", t: "No immunoglobulin for category III." },
      { id: "delay", t: "Delaying PEP to watch the dog." }
    ],
    intro: "<p><b>A dog-bite clinic</b> giving no immunoglobulin, with brief washes and delays.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The boy who died", a: "<b>Category III face bite; vaccine on days 0 and 3 only; no ERIG; wound sutured.</b>", k: "key", min: 1, why: "No immunoglobulin for category III causes most PEP failures.", sec: "pearls" },
        { t: "Why no ERIG?", a: "<b>ERIG held in the pharmacy; staff unsure how to infiltrate.</b>", k: "key", min: 1, why: "Stock location and skills are the barriers.", sec: "glance" }
      ] },
      { type: "exam", q: "Watch the clinic.", hint: "Each step takes about 1 minute.", items: [
        { t: "Wound washing and injection", a: "<b>Quick rinse; vaccine given SC with no bleb.</b>", k: "key", min: 1, why: "A 15-minute wash and correct ID technique with a bleb are essential.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Completion of 3 visits", tier: 1, tat: 60, a: "<b>62% completed days 0, 3 and 7.</b>", k: "key", why: "Incomplete courses leave people unprotected.", sec: "followup" }
      ] },
      { type: "choose", tag: "Wash", q: "Wound care standard?", sec: "glance",
        teach: "Soap and running water for 15 minutes, then povidone-iodine — even if the bite was days ago. No primary suturing. No herbs or chilli. Tetanus and antibiotics for high-risk wounds.",
        options: [
          { t: "Soap and running water for 15 minutes, then povidone-iodine; no primary suturing", ok: true, why: "Thorough washing removes virus; suturing traps it.", ref: "National Rabies Guidelines 2023/2024" },
          { t: "A quick rinse is enough", ok: false, harm: 15, why: "A quick rinse leaves virus in the wound." },
          { t: "Suture every wound at once", ok: false, harm: 15, why: "Primary suturing is avoided." },
          { t: "Apply chilli or herbs", ok: false, harm: 15, why: "Local remedies are harmful." }
        ] },
      { type: "choose", tag: "Category", q: "A bite that broke the skin and bled?", sec: "glance",
        teach: "I: lick on intact skin — nothing. II: nibble or scratch without bleeding — vaccine. III: bite through skin, mucosal saliva — vaccine plus immunoglobulin.",
        options: [
          { t: "Category III — vaccine plus immunoglobulin", ok: true, why: "Transdermal bites need both.", ref: "National Rabies Guidelines; WHO 2018" },
          { t: "Category II — vaccine only", ok: false, harm: 20, pit: "noerig", why: "A bleeding bite is category III." },
          { t: "Category I — no treatment", ok: false, harm: 25, pit: "noerig", why: "Broken skin is never category I." },
          { t: "Only treat if the dog looks sick", ok: false, harm: 20, pit: "delay", why: "Every bite is treated according to category." }
        ] },
      { type: "choose", tag: "Vaccine", q: "Vaccine schedule?", sec: "glance",
        teach: "Rabies vaccine 0.1 mL ID at 2 sites on days 0, 3 and 7 — same dose at every age. Less than 0.1 mL per site or SC injection gives poor immunity — check for a bleb. Resume, don't restart, a delayed course.",
        options: [
          { t: "0.1 mL intradermal at 2 sites on days 0, 3 and 7, with a visible bleb, same dose at every age", ok: true, why: "This IPC regimen is the national standard.", ref: "National Rabies Guidelines 2023/2024" },
          { t: "Subcutaneous injection", ok: false, harm: 15, why: "SC gives poor immunity; no bleb means wrong route." },
          { t: "Half doses for children", ok: false, harm: 15, why: "The dose is the same at every age." },
          { t: "Days 0 and 3 only", ok: false, harm: 15, why: "Day 7 completes the course." }
        ] },
      { type: "choose", tag: "ERIG", q: "Immunoglobulin for a 30 kg child with a category III bite?", sec: "glance",
        teach: "ERIG 40 IU/kg (max 3,000 IU) infiltrated into and around the wounds, by day 7. 30 kg × 40 = 1,200 IU. No ERIG in the facility: start vaccine now and arrange ERIG within 7 days.",
        options: [
          { t: "ERIG 1,200 IU (40 IU/kg) infiltrated into and around every wound, with the first vaccine dose", ok: true, why: "Infiltration neutralises virus at the site before vaccine immunity develops.", ref: "National Rabies Guidelines 2023/2024" },
          { t: "ERIG 12,000 IU", ok: false, harm: 20, pit: "noerig", why: "Tenfold the dose, and above the 3,000 IU maximum." },
          { t: "ERIG IM into the buttock only", ok: false, harm: 15, pit: "noerig", why: "Infiltration into the wounds is the priority." },
          { t: "No ERIG — vaccine is enough", ok: false, harm: 25, pit: "noerig", why: "Missing ERIG causes most PEP failures." }
        ] },
      { type: "choose", tag: "Delay", q: "Staff want to watch the dog for 10 days first. What do you say?", sec: "pearls",
        teach: "Waiting to see if the dog dies loses days — start now; stop only after reliable 10-day observation. Pregnancy and infancy are not contraindications. Never delay the vaccine for immunoglobulin. Notify exposures to a probable rabid animal through NEWARS.",
        options: [
          { t: "Start PEP now; it can be stopped if a reliable 10-day observation shows the dog healthy; notify probable rabid exposures", ok: true, why: "Delay can be fatal; stopping later costs little.", ref: "National Rabies Guidelines; WHO 2018" },
          { t: "Wait 10 days, then start if the dog dies", ok: false, harm: 25, pit: "delay", why: "Ten lost days can be fatal." },
          { t: "No PEP in pregnancy", ok: false, harm: 20, pit: "delay", why: "Pregnancy is not a contraindication." },
          { t: "Delay vaccine until ERIG arrives", ok: false, harm: 20, pit: "delay", why: "Never delay vaccine for immunoglobulin." }
        ] }
    ],
    debrief: `<ul><li><b>15-minute wash</b> with soap and running water, then povidone-iodine; no primary suturing.</li>
      <li>Category III (bite through skin, mucosal saliva): <b>vaccine + ERIG</b>.</li>
      <li>Vaccine <b>0.1 mL ID at 2 sites, days 0, 3, 7</b>, bleb, same dose all ages; ERIG <b>40 IU/kg (max 3,000 IU) into the wounds</b>.</li>
      <li><b>Never delay</b> to watch the dog; pregnancy is no contraindication; notify via NEWARS.</li></ul>`
  });

  /* ===================== 5. AFP surveillance ===================== */
  add({
    id: "hod-afp-gbs-report-two-stools-cold-chain", chapter: "polio-afp", chapterTitle: "Polio and acute flaccid paralysis (AFP)",
    title: "It was obviously GBS", teaser: "Bhutan's AFP surveillance rate has fallen below target. In your region, three children with Guillain-Barré syndrome were not reported because 'it was obviously GBS', one AFP case had a single stool sample left at room temperature, and two BHUs have sent no weekly zero reports for months. A child with leg weakness after a buttock injection was also not reported.", specialty: "Paediatrics / Public health / Leadership", hue: 260, level: 3, diff: 5, band: 7,
    badge: "Report the Obvious GBS", diagnosis: "Failing AFP surveillance (under-reporting, inadequate stools, no zero reports)",
    patient: "Regional AFP surveillance", setting: "Regional referral hospital and BHUs",
    vitals: { "GBS not reported": "3", "Single stool": "1", "Zero reports missing": "2 BHUs", "Injection neuritis": "not reported" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Weak surveillance could miss an imported polio case." },
    objectives: [
      { t: "Case definition", stages: [3, 4] },
      { t: "Stool samples", stages: [5, 6] },
      { t: "Reporting and follow-up", stages: [7] }
    ],
    pitfalls: [
      { id: "noreport", t: "Not reporting AFP because the cause seems clear." },
      { id: "stool", t: "Inadequate stool sampling." }
    ],
    intro: "<p><b>AFP surveillance failing</b>: unreported GBS, single stools, missing zero reports.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Why weren't the GBS cases reported?", a: "<b>Doctors thought AFP reporting was only for suspected polio.</b>", k: "key", min: 1, why: "The AFP case definition includes GBS and other causes.", sec: "glance" },
        { t: "Stool handling", a: "<b>One stool only, kept at room temperature for 2 days.</b>", k: "key", min: 1, why: "Two stools in cold chain are needed.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check BHU reporting.", hint: "Each step takes about 1 minute.", items: [
        { t: "NEWARS weekly reports", a: "<b>Two BHUs silent for 3 months; no zero reports.</b>", k: "key", min: 1, why: "Weekly zero reports show the system is watching.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Regional AFP rate", tier: 1, tat: 60, a: "<b>Reported AFP rate below the expected background rate.</b>", k: "key", why: "A low rate means cases are being missed.", sec: "glance" }
      ] },
      { type: "choose", tag: "Definition", q: "What counts as AFP for reporting?", sec: "glance",
        teach: "Any child under 15 with acute flaccid paralysis (including GBS, transverse myelitis, flaccid hemiplegia, traumatic neuritis), or anyone of any age with paralytic illness if polio is suspected. The system works only if doctors report even when sure it is not polio.",
        options: [
          { t: "Any child under 15 with acute flaccid paralysis, including GBS, transverse myelitis and traumatic neuritis", ok: true, why: "A broad definition keeps surveillance sensitive.", ref: "VPD surveillance guideline" },
          { t: "Only children with suspected polio", ok: false, harm: 20, pit: "noreport", why: "This is why the GBS cases were missed." },
          { t: "Only cases with fever", ok: false, harm: 15, pit: "noreport", why: "Fever is not part of the AFP definition." },
          { t: "Only adults", ok: false, harm: 15, pit: "noreport", why: "The definition centres on children under 15." }
        ] },
      { type: "choose", tag: "Injection", q: "The child with weakness after a buttock injection?", sec: "scenarios",
        teach: "Paralysis in the buttock-injected leg after IM injection: traumatic neuritis is in the case definition — report. Avoid IM injections in the acute phase (provocation paralysis).",
        options: [
          { t: "Report as AFP — traumatic neuritis is included", ok: true, why: "It meets the case definition and may hide provocation polio.", ref: "VPD surveillance guideline" },
          { t: "Don't report — it is just an injection injury", ok: false, harm: 20, pit: "noreport", why: "Traumatic neuritis is in the AFP definition." },
          { t: "Give more IM injections for pain", ok: false, harm: 15, why: "IM injections in the acute phase can provoke paralysis." },
          { t: "Report only if it doesn't improve in a year", ok: false, harm: 15, pit: "noreport", why: "AFP is reported immediately, not after a year." }
        ] },
      { type: "choose", tag: "Stools", q: "Stool collection standard?", sec: "glance",
        teach: "Two stools at least 24 hours apart, within 14 days of paralysis onset (up to 60 days if late), 8–10 g each, in cold chain (4–8 °C) to EPI Thimphu for the WHO-accredited lab.",
        options: [
          { t: "Two stools at least 24 hours apart within 14 days of onset, 8–10 g each, kept at 4–8 °C", ok: true, why: "Shedding is intermittent; cold chain preserves the virus.", ref: "VPD surveillance guideline" },
          { t: "One stool is enough", ok: false, harm: 15, pit: "stool", why: "Shedding is intermittent; two are needed." },
          { t: "Room temperature is fine", ok: false, harm: 15, pit: "stool", why: "Virus is lost without cold chain." },
          { t: "Blood sample instead of stool", ok: false, harm: 15, pit: "stool", why: "Stool is the specimen for poliovirus." }
        ] },
      { type: "choose", tag: "Late", q: "A child is seen on day 20 after onset. Collect stools?", sec: "scenarios",
        teach: "Child seen on day 20 after onset: collect stools anyway (up to 60 days).",
        options: [
          { t: "Yes — collect stools anyway, up to 60 days after onset", ok: true, why: "Late samples still have value.", ref: "VPD surveillance guideline" },
          { t: "No — too late after 14 days", ok: false, harm: 15, pit: "stool", why: "Stools are still collected up to 60 days." },
          { t: "Only if the child has fever", ok: false, harm: 10, pit: "stool", why: "Fever does not decide sampling." },
          { t: "Collect only from siblings", ok: false, harm: 10, pit: "stool", why: "The case's stools are needed." }
        ] },
      { type: "choose", tag: "Reporting", multi: true, q: "Reporting system — select all.", sec: "glance",
        teach: "Report immediately through NEWARS (SMS or web); weekly zero reports when there are no cases. Examine at 60 days for residual weakness. Hot case (fever, asymmetric proximal paralysis, missed vaccines): immediate notification to the national unit. Catch up missed polio vaccines.",
        options: [
          { t: "Immediate NEWARS report for every AFP case", ok: true, why: "Fast reporting allows investigation.", ref: "VPD surveillance guideline" },
          { t: "Weekly zero reports from every facility, including the silent BHUs", ok: true, why: "Silence is not zero; facilities must report each week.", ref: "VPD surveillance guideline" },
          { t: "60-day follow-up examination for residual weakness", ok: true, why: "Residual paralysis at 60 days is a key classification step.", ref: "VPD surveillance guideline" },
          { t: "Report AFP monthly in a batch", ok: false, harm: 15, pit: "noreport", why: "AFP is reported immediately." }
        ] }
    ],
    debrief: `<ul><li>AFP = <b>any child under 15 with acute flaccid paralysis</b>, including GBS, transverse myelitis, traumatic neuritis — <b>report even if sure it isn't polio</b>.</li>
      <li><b>Two stools ≥24 h apart</b>, within 14 days (up to 60), 8–10 g, <b>4–8 °C</b>.</li>
      <li>Immediate NEWARS report; <b>weekly zero reports</b>; 60-day follow-up.</li>
      <li>No IM injections in the acute phase; catch up polio vaccines.</li></ul>`
  });
})();
