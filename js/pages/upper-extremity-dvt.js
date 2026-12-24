/* Upper extremity deep vein thrombosis (including catheter-related and Paget–Schroetter syndrome) — NEW (batch N-304, 22 Dec 2026). Related: vte-adult, thoracic-outlet-syndrome, central-line-infection, cancer-associated-thrombosis, vte-prophylaxis, vte-pregnancy, acute-heart-failure, lymphoedema, superior-vena-cava-syndrome, periprocedural-anticoagulation. Sources (search summaries): StatPearls Paget–Schroetter (anticoagulation first; first rib resection definitive); CMAJ 2015 UEDVT review (CHEST suggests anticoagulation over thrombolysis, weak; PSS management not established); NHS Scotland Right Decisions UEDVT guideline (thrombolysis decision by vascular team); Seminars IR 2017 (catheter-directed therapy); Paget–Schroetter contemporary review 2020 (PubMed 32028850 — lysis + decompression; weak evidence; rethrombosis up to 1/3; PTS 27–46%). Incidence, duration, catheter-related specifics recalled (CHEST 2016/2021, ASH 2020), marked. Calculator: uedvtcalc. */
registerPage({
id: "upper-extremity-dvt",
title: "Upper extremity deep vein thrombosis (including catheter-related and Paget–Schroetter syndrome)",
subtitle: "Thrombosis of the subclavian, axillary or brachial veins (recalled about 5–10% of all DVT). Types: Secondary (most): central venous catheters, PICCs, pacemaker leads, cancer; Primary: effort thrombosis (Paget–Schroetter syndrome). Venous thoracic outlet compression in young, active people after repetitive overhead activity; Presentation: arm swelling, heaviness, pain, dilated veins over the shoulder and chest. PE occurs in a minority (recalled). Diagnosis: compression duplex ultrasound; CT or MR venography if central veins are involved. Treatment: Anticoagulation first (via search summary; StatPearls, CHEST: anticoagulation suggested over thrombolysis, weak recommendation). Recalled: at least 3 months; LMWH, DOAC or warfarin as for leg DVT; Catheter-related: keep a functioning, still-needed catheter and anticoagulate while it remains in place, then for at least 3 months (recalled); Paget–Schroetter (via search summary): early catheter-directed thrombolysis in selected patients (vascular team decision), then thoracic outlet decompression with first rib resection (the definitive treatment), plus venoplasty as needed. The evidence base is weak. Re-thrombosis in up to one-third; post-thrombotic syndrome in 27–46% with anticoagulation alone;",
age: "Adults (young athletes for effort thrombosis)", specs: ["medicine","surg","cardio"],
keywords: ["upper extremity DVT","arm swelling subclavian axillary thrombosis","catheter-related thrombosis PICC","Paget-Schroetter effort thrombosis","venous thoracic outlet syndrome","first rib resection","catheter-directed thrombolysis arm","compression duplex ultrasound arm","anticoagulation 3 months","post-thrombotic syndrome arm","pacemaker lead thrombosis","cancer-associated arm DVT"],
related: ["vte-adult","thoracic-outlet-syndrome","central-line-infection","cancer-associated-thrombosis","vte-prophylaxis","vte-pregnancy","acute-heart-failure","lymphoedema","superior-vena-cava-syndrome","periprocedural-anticoagulation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A swollen, painful arm with distended shoulder veins — especially with a central line, PICC, pacemaker or cancer, or in a young person after strenuous overhead activity — needs a duplex ultrasound; treat confirmed upper-limb DVT with anticoagulation for at least 3 months (keep a working, needed catheter), and refer young effort-thrombosis patients urgently to vascular surgery for consideration of thrombolysis and first rib resection.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest cause</h4><p>Catheters.</p></div>
<div><h4>Primary</h4><p>Effort thrombosis.</p></div>
<div><h4>Test</h4><p>Duplex US.</p></div>
<div><h4>Treat</h4><p>Anticoagulate ≥ 3 mo.</p></div>
<div><h4>PSS</h4><p>Lysis + rib resection.</p></div>
<div><h4>Catheter</h4><p>Keep if working.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, arm DVT is mostly linked to central lines and PICCs in hospital patients; duplex ultrasound and LMWH/warfarin are available at JDWNRH and regional hospitals — thrombolysis and first rib resection require referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Increasing with catheter use ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Virchow's triad; costoclavicular compression of subclavian vein in PSS.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thrombolysis and surgery in PSS.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Swelling, pain, cyanosis, collateral veins; catheter dysfunction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lymphoedema, cellulitis, haematoma, SVC obstruction, superficial thrombophlebitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Duplex US; CT/MR venography; thrombophilia rarely; cancer assessment if unprovoked.</li></ul>
` },

{ id: "staging", title: "UEDVT tool", html: `
<p>Tick findings: the tool suggests management.</p>
<div class="calc" data-calc="uedvtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Anticoagulation; catheter decisions; PSS pathway.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enoxaparin")}; ${dr("apixaban")}; ${dr("warfarin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cancer: LMWH or DOAC.</li><li>Young athletes: PSS — vascular referral.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["PICC-related DVT, PICC still needed", "Keep PICC, anticoagulate"],["Young swimmer, arm swollen 3 days", "Duplex; vascular — lysis/rib resection"],["High bleeding risk", "Remove catheter; consider withholding anticoagulation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PE, post-thrombotic syndrome, recurrence, SVC syndrome.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 3 months for duration.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Swollen arm", [F.s("Duplex US"), F.a, F.d("DVT confirmed?"), F.b([["Yes", F.e("Anticoagulate ≥ 3 months; PSS → vascular")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Removing a needed working line", "Loss of access", "Keep and anticoagulate"],["Treating PSS with anticoagulation alone", "PTS, rethrombosis", "Vascular referral"],["Missing cancer", "Delay", "Assess if unprovoked"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Effort thrombosis name?", "Paget–Schroetter syndrome.")}
${qa("Intern/MO", "Commonest cause of arm DVT?", "Central venous catheters.")}
${qa("Specialist", "Definitive PSS treatment?", "First rib resection.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Paget–Schroetter contemporary review (2020) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32028850/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">CMAJ UEDVT review (via search summary). <a href="https://www.cmaj.ca/content/187/13/990" target="_blank" rel="noopener">CMAJ</a></li>
<li id="ref-3">NHS Scotland UEDVT guideline (via search summary). <a href="https://rightdecisions.scot.nhs.uk/media/2390/id-711-mgmnt-of-upper-limb-dvt-uldvt-in-adultsfp.pdf" target="_blank" rel="noopener">NHS Scotland</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Anticoagulation, PSS", "<span class='warn'>Search summary</span>", "Reviews"],["Duration, catheter specifics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "uedvtcalc"]], "qc")}
` }
]
});
