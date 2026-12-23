/* Drug infusion reactions — NEW (batch N-283, 22 Dec 2026). Related: anaphylaxis-adult, chemo-symptoms, biologic-therapy-screening, contrast-reactions, serum-sickness, drug-eruptions, flushing-approach, transfusion-reactions, penicillin-allergy, iron-deficiency-without-anaemia. Sources: no search run for this topic this batch — content recalled from ESMO Clinical Practice Guidelines: management of infusion reactions to systemic anticancer therapy (Roselló S, et al. Ann Oncol 2017), NCI CTCAE v5.0 infusion-related reaction grading, IDSA/ASHP vancomycin guidance (infusion ≥ 60 min), Castells M. Drug desensitisation reviews, marked. Calculator: infrxcalc. */
registerPage({
id: "infusion-reactions",
title: "Drug infusion reactions",
subtitle: "Reactions during or shortly after IV drug infusions: monoclonal antibodies (rituximab, infliximab, trastuzumab, cetuximab), chemotherapy (paclitaxel, docetaxel, platinum agents, asparaginase), vancomycin, iron, amphotericin, contrast and others. Mechanisms (recalled): Infusion-related reactions (cytokine release or complement activation, non-IgE): common with the first dose of rituximab or taxanes; fever, rigors, flushing, rash, dyspnoea, hypotension; often rate-related and usually less severe on later doses; IgE-mediated hypersensitivity (anaphylaxis): more likely after repeated exposure (platinum agents after several cycles; cetuximab in some regions from pre-existing IgE to alpha-gal); Vancomycin flushing reaction (\"red man\", now \"vancomycin infusion reaction\"): histamine release from rapid infusion; flushing and itch of the face, neck and upper body, occasionally hypotension. Prevent by infusing over at least 60 minutes (no faster than about 10 mg/min); Cytokine release syndrome with CAR-T cells and bispecific antibodies (a separate, graded syndrome; tocilizumab); Grading: CTCAE grade 1 (mild, transient), grade 2 (interruption needed, responds promptly), grade 3 (prolonged, recurrence after improvement, hospitalisation), grade 4 (life-threatening). Management: STOP or pause the infusion; assess ABC and vital signs; Mild to moderate: antihistamine (e.g. chlorphenamine IV), paracetamol, with or without corticosteroid. Once symptoms resolve, restart at half the previous rate and increase slowly; Severe or anaphylaxis: IM adrenaline, IV fluids, oxygen, bronchodilator; do not rechallenge without specialist (allergist or oncologist) assessment; consider drug desensitisation protocols for essential drugs; Prevention: premedication per protocol (antihistamine, paracetamol, steroid for rituximab and taxanes), slower initial rates, trained staff and an anaphylaxis kit at the bedside; Document reaction details and inform the prescriber; report to pharmacovigilance;",
age: "Adults and children receiving IV therapies", specs: ["onc","medicine"],
keywords: ["infusion reaction","monoclonal antibody infusion reaction rituximab","taxane hypersensitivity paclitaxel","platinum carboplatin hypersensitivity","vancomycin infusion reaction red man syndrome","cytokine release first dose","premedication antihistamine paracetamol steroid","restart at half rate","drug desensitisation","CTCAE infusion reaction grade","cetuximab alpha-gal","anaphylaxis chemotherapy"],
related: ["anaphylaxis-adult","chemo-symptoms","biologic-therapy-screening","contrast-reactions","drug-eruptions","flushing-approach","transfusion-reactions","penicillin-allergy","iron-deficiency-without-anaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Infusion reactions (cytokine-type with first-dose rituximab/taxanes, IgE anaphylaxis with repeated platinum, vancomycin flushing with fast infusion) — pause or stop the infusion and assess ABC; for mild–moderate reactions give antihistamine, paracetamol ± steroid and restart at half rate once settled; for severe reactions or anaphylaxis give IM adrenaline and do not rechallenge without specialist review/desensitisation; prevent with premedication and slow rates.${r(1,2,3)}</p>
<div class="glance">
<div><h4>First</h4><p>Pause infusion.</p></div>
<div><h4>Mild</h4><p>Antihistamine.</p></div>
<div><h4>Restart</h4><p>Half rate.</p></div>
<div><h4>Severe</h4><p>Adrenaline.</p></div>
<div><h4>Vancomycin</h4><p>≥ 60 min.</p></div>
<div><h4>Rechallenge</h4><p>Specialist.</p></div>
</div>
${box("bt", "Bhutan note", `<p>At JDWNRH oncology and medical day-care units in Bhutan, keep anaphylaxis kits at every infusion chair, follow premedication protocols for rituximab and taxanes, and infuse vancomycin over at least 60 minutes on wards ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common with biologics and chemotherapy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cytokine release, complement activation, mast-cell degranulation (IgE or direct).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Premedication extent; rechallenge after grade 3.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, rigors, flushing, rash, dyspnoea, hypotension, back pain.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis, transfusion reaction, tumour lysis, CRS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Vital signs; mast cell tryptase (1–2 h) for suspected anaphylaxis.</li></ul>
` },

{ id: "staging", title: "Infusion reaction tool", html: `
<p>Tick features: the tool grades and suggests action.</p>
<div class="calc" data-calc="infrxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pause, treat, restart slowly or stop.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("adrenaline_im")}; ${dr("hydrocortisone_iv")}; ${dr("paracetamol")}; chlorphenamine; ${dr("salbutamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: weight-based premedication.</li><li>Previous reaction: desensitisation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rigors 30 min into first rituximab", "Pause, antihistamine/paracetamol, restart half rate"],["Carboplatin cycle 7: wheeze, hypotension", "Adrenaline; allergy referral, desensitisation if needed"],["Flushing face with vancomycin", "Stop, antihistamine, restart over ≥ 2 h"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anaphylaxis, treatment interruption.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Document, adjust protocol.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Reaction during infusion", [F.s("Pause, ABC"), F.a, F.d("Anaphylaxis/grade 3–4?"), F.b([["Yes", F.e("Adrenaline, stop, specialist")], ["No", F.e("Antihistamine ± steroid, restart half rate")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Restarting at full rate", "Recurrence", "Half rate"],["Rapid vancomycin", "Flushing reaction", "≥ 60 min"],["Rechallenge after anaphylaxis", "Fatal", "Specialist/desensitisation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vancomycin reaction cause?", "Rapid infusion histamine release.")}
${qa("Intern/MO", "Restart rate after mild reaction?", "Half the previous rate.")}
${qa("Specialist", "Drug with reactions after multiple cycles?", "Carboplatin (IgE).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Roselló S, et al. ESMO guidelines: infusion reactions to anticancer therapy (Ann Oncol 2017) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/28881914/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">NCI CTCAE v5.0 (recalled). <a href="https://ctep.cancer.gov/protocoldevelopment/electronic_applications/ctc.htm" target="_blank" rel="noopener">NCI</a></li>
<li id="ref-3">Rybak MJ, et al. Vancomycin therapeutic guidelines (2020) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/32191793/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanisms, grading, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "infrxcalc"]], "qc")}
` }
]
});
