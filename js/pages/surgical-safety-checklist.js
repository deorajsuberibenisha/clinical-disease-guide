/* WHO surgical safety checklist and safe surgery — NEW (batch N-229, 22 Dec 2026). Related: perioperative-care, general-anaesthesia, surgical-site-infection, informed-consent, medication-safety, clinical-handover, patient-safety-incidents, difficult-airway, vte-prophylaxis, instrument-decontamination. Sources (search summaries): Haynes AB, et al. A surgical safety checklist to reduce morbidity and mortality in a global population (NEJM 2009; PubMed 19144931; Harvard DASH; AHRQ PSNet): 19-item checklist; 7,688 patients (3,733 before, 3,955 after) Oct 2007–Sep 2008; major complications 11% → 7%; inpatient deaths 1.5% → 0.8% (Harvard Gazette/HSPH press release); WHO Safe Surgery Saves Lives FAQ (in-hospital mortality 1.6% → 1.0%; 2014 NEJM Ontario mandatory implementation showed no reduction); sign in before induction with at least nurse and anaesthesia professional confirming items orally. Item details, adaptation, never events recalled from WHO checklist (not fully confirmed), marked. Calculator: whosscalc. */
registerPage({
id: "surgical-safety-checklist",
title: "WHO surgical safety checklist and safe surgery",
subtitle: "The WHO Surgical Safety Checklist (2009) is a 19-item tool used at three pause points by the whole team (surgeon, anaesthetist, nurse). In the original 8-country study (Haynes, NEJM 2009) major complications fell from 11% to 7% and inpatient deaths from 1.5% to 0.8%. Later mandated implementation without engagement (Ontario 2014) showed no benefit, so how it is used matters. Sign in, before induction (nurse and anaesthetist): identity, site, procedure and consent confirmed; site marked; anaesthesia machine and medication check; pulse oximeter on and working; known allergy; difficult airway or aspiration risk (equipment and assistance available); risk of blood loss over 500 mL (7 mL/kg in children), with IV access and fluids planned; Time out, before skin incision (whole team): team members introduce themselves by name and role; confirm patient, site and procedure; antibiotic prophylaxis given within the last 60 minutes; anticipated critical events (surgeon: critical steps, duration, blood loss; anaesthetist: patient-specific concerns; nursing: sterility confirmed, equipment issues); essential imaging displayed; Sign out, before the patient leaves theatre: procedure recorded; instrument, sponge and needle counts correct; specimen labelled (including patient name); equipment problems addressed; key concerns for recovery handed over; Adapt the checklist locally (add VTE prophylaxis, glucose, implant checks) but do not remove items. Success needs leadership, training, a culture where anyone can speak up, and audit of compliance. Never events to prevent include wrong site, side, patient or procedure surgery, retained foreign objects and wrong implant. Pair the checklist with the WHO Safe Surgery standards: pulse oximetry, a trained anaesthetist, sterile processing and surgical site infection prevention.",
age: "All surgical patients", specs: ["surg","ph"],
keywords: ["WHO surgical safety checklist","sign in time out sign out","safe surgery saves lives","wrong site surgery","retained swab","surgical never events","team briefing","antibiotic within 60 minutes","instrument count","Haynes checklist study","theatre safety","surgical team communication"],
related: ["perioperative-care","general-anaesthesia","surgical-site-infection","informed-consent","medication-safety","clinical-handover","patient-safety-incidents","instrument-decontamination"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Three pauses — sign in (before induction), time out (before incision), sign out (before leaving theatre); 19 items; complications 11% → 7% and deaths 1.5% → 0.8% in the original study; benefit depends on genuine team engagement.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sign in</h4><p>ID, site, SpO₂, airway.</p></div>
<div><h4>Time out</h4><p>Team, antibiotic ≤ 60 min.</p></div>
<div><h4>Sign out</h4><p>Counts, specimen.</p></div>
<div><h4>Items</h4><p>19.</p></div>
<div><h4>Effect</h4><p>Complications ↓ ~1/3.</p></div>
<div><h4>Culture</h4><p>Speak up.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The WHO checklist is used in Bhutanese operating theatres — ensure it is read aloud with the whole team, including at district hospitals and for caesarean sections, and audit compliance as part of quality improvement ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A simple, low-cost tool that improves communication ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Errors arise from communication failures and missed steps (Swiss cheese model).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Size of benefit (Haynes vs Ontario).${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other tools: team briefing/debrief, WHO safe childbirth checklist.</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Audit: completion and quality of each pause.</p>
` },

{ id: "staging", title: "Checklist tool", html: `
<p>Tick completed items: the tool shows what is still missing.</p>
<div class="calc" data-calc="whosscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Run all three pauses.${r(1)}</li><li>Local adaptation, training.${r(3)}</li><li>Audit and feedback.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cefazolin")} prophylaxis within 60 minutes before incision; ${dr("tranexamic_acid")} if major blood loss anticipated (per protocol).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: blood loss threshold 7 mL/kg.</li><li>Emergency surgery: shortened but never skipped.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Surgeon wants to skip time out", "Any team member may stop; escalate"],["Count discrepancy at sign out", "Search, X-ray before closure/leaving"],["Site marking absent", "Mark before induction"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Never events if omitted; checklist fatigue if done superficially.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Debrief, incident reporting.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Patient to theatre", [F.s("Sign in"), F.a, F.s("Time out"), F.a, F.d("Counts correct at sign out?"), F.b([["Yes", F.e("Handover to recovery")], ["No", F.e("Search + imaging")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ticking boxes without speaking", "No benefit", "Read aloud"],["Antibiotic after incision", "SSI", "Confirm at time out"],["Skipping introductions", "Hierarchy, silence", "Names and roles"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three phases?", "Sign in, time out, sign out.")}
${qa("Intern/MO", "Antibiotic timing?", "Within 60 minutes before incision.")}
${qa("Specialist", "Why did Ontario show no benefit?", "Mandated without engagement/fidelity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Haynes AB, et al. A surgical safety checklist to reduce morbidity and mortality in a global population (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/19144931/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Harvard Gazette. Surgical safety checklist drops deaths and complications (via search summary). <a href="https://news.harvard.edu/gazette/story/2009/01/surgical-safety-checklist-drops-deaths-and-complications-by-more-than-one-third/" target="_blank" rel="noopener">Harvard</a></li>
<li id="ref-3">WHO. Safe surgery saves lives FAQ (via search summary). <a href="https://www.who.int/news-room/questions-and-answers/item/safe-surgery-saves-lives-frequently-asked-questions" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Study results, 19 items, sign in, Ontario", "<span class='warn'>Search summary</span>", "NEJM/WHO"],["Item details, adaptation, never events", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "whosscalc"]], "qc")}
` }
]
});
