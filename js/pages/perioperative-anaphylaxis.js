/* Perioperative anaphylaxis — NEW (batch N-225, 22 Dec 2026). Related: anaphylaxis-adult, anaphylaxis-child, penicillin-allergy, malignant-hyperthermia, local-anaesthetic-toxicity, difficult-airway, spinal-anaesthesia, arrest-adult, shock-adult, procedural-sedation. Sources (search summaries): NAP6 (6th National Audit Project, RCoA; Harper NJN et al. BJA 2018, PubMed 29935567; RCoA NAP6 report chapters; UCL methods paper); PMC7807982; PMC4939134; pmid 31191519; Monash and Antwerp repository papers on tryptase: culprits antibiotics 47%, NMBA 33%, chlorhexidine 9%, Patent Blue 4.5%; teicoplanin 12% of antibiotic exposures but 38% of antibiotic anaphylaxis; suxamethonium bronchospasm, atracurium hypotension; onset rapid with NMBA/antibiotics, delayed with chlorhexidine/Patent Blue; serum tryptase within 4 h and allergy referral; tryptase &gt; 15.7 or rise &gt; 141% PPV 80%; high specificity moderate sensitivity; dynamic formula (baseline × 1.2) + 2 µg/L; UK perioperative allergy clinics few. Incidence, management steps, doses recalled (AAGBI), marked. Calculator: popancalc. */
registerPage({
id: "perioperative-anaphylaxis",
title: "Perioperative anaphylaxis",
subtitle: "Perioperative anaphylaxis occurs in about 1 in 10,000 anaesthetics (NAP6, UK) and is often severe: hypotension is the commonest, and sometimes the only, presenting feature. Bronchospasm and rash are less frequent under anaesthesia. Commonest culprits in NAP6: Antibiotics (47%): teicoplanin carries a disproportionate risk, then co-amoxiclav and cefazolin; Neuromuscular blockers (33%): suxamethonium (often bronchospasm), rocuronium, atracurium (often hypotension); Chlorhexidine (9%) and Patent Blue dye (4.5%), both with delayed onset; Others: latex (now rare), NSAIDs, opioids (rare), colloids (gelatin), protamine, sugammadex; Recognition: unexpected severe hypotension, tachycardia or bradycardia, bronchospasm or high airway pressures, a falling ETCO₂, cardiac arrest, urticaria or angioedema. Management (AAGBI/RCoA): Call for help; stop the suspected agent (switch chlorhexidine, stop colloid); maintain the airway with 100% oxygen; raise the legs; Adrenaline IV in titrated boluses of 50 micrograms (adult), or 0.5 mg IM if there is no IV access. Start an adrenaline infusion if more than 2 boluses are needed; Give IV fluids rapidly (20 mL/kg crystalloid); stop volatile anaesthetic if hypotensive; For refractory hypotension: noradrenaline, vasopressin, or glucagon (if on beta-blockers); Treat bronchospasm with salbutamol; Start CPR if systolic BP is under 50 mmHg or there is arrest; Antihistamines and steroids are second-line only; Mast cell tryptase: take samples as soon as feasible after resuscitation (ideally within 1 hour), at 2–4 hours, and a baseline at 24 hours or later. A rise above (1.2 × baseline) + 2 µg/L supports mast cell activation. After the event: decide whether to proceed with surgery (usually abandon if severe); give the patient a written explanation and record it; report; and refer to a specialist perioperative allergy clinic to test all drugs given. Never re-expose to an untested suspect.",
age: "Adults and children (perioperative)", specs: ["emerg","surg","medicine"],
keywords: ["perioperative anaphylaxis","anaesthetic anaphylaxis","NAP6","neuromuscular blocker allergy","teicoplanin anaphylaxis","chlorhexidine allergy","mast cell tryptase","adrenaline 50 micrograms IV","intraoperative hypotension","rocuronium allergy","allergy clinic referral","Patent Blue"],
related: ["anaphylaxis-adult","anaphylaxis-child","penicillin-allergy","malignant-hyperthermia","local-anaesthetic-toxicity","spinal-anaesthesia","arrest-adult","shock-adult","procedural-sedation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Unexplained severe hypotension under anaesthesia may be anaphylaxis — stop the trigger, 100% O₂, IV adrenaline 50 µg boluses (infusion if repeated), fluids; take tryptase samples; refer for allergy testing (NAP6: antibiotics, NMBAs, chlorhexidine).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Hypotension.</p></div>
<div><h4>Culprits</h4><p>Antibiotics, NMBA.</p></div>
<div><h4>Adrenaline</h4><p>50 µg IV.</p></div>
<div><h4>Fluids</h4><p>20 mL/kg.</p></div>
<div><h4>Tryptase</h4><p>1 h, 2–4 h, 24 h.</p></div>
<div><h4>After</h4><p>Allergy clinic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Specialist perioperative allergy testing is not available in Bhutan — document every drug and timing, send tryptase if possible, give the patient a written record, and arrange referral abroad before any future elective anaesthetic ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but potentially fatal ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IgE-mediated or direct mast cell activation (MRGPRX2) with mediator release.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Tryptase interpretation thresholds.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Hypotension, bronchospasm, rash, arrest.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Drug-induced hypotension, haemorrhage, high spinal, MI, PE, tension pneumothorax, MH.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Timed tryptase samples.</li><li>Later skin/specific IgE testing.</li></ul>
` },

{ id: "staging", title: "Anaphylaxis tool", html: `
<p>Enter weight and response: the tool suggests adrenaline dosing and grading.</p>
<div class="calc" data-calc="popancalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Adrenaline, oxygen, fluids.${r(1)}</li><li>Refractory measures.</li><li>Referral and documentation.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("adrenaline_im")}; ${dr("adrenaline_inf")}; ${dr("noradrenaline")}; ${dr("vasopressin")}; ${dr("glucagon")}; ${dr("salbutamol")}; ${dr("hydrocortisone_iv")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: adrenaline 1 µg/kg IV boluses.</li><li>Pregnancy: left uterine displacement; fetal monitoring.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BP 50 after induction, no rash", "Treat as anaphylaxis; adrenaline"],["Reaction 30 min into surgery", "Consider chlorhexidine, Patent Blue, colloid"],["Patient on beta-blocker, refractory", "Glucagon"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cardiac arrest, hypoxic injury, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Allergy clinic; alert record.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexpected hypotension/bronchospasm", [F.s("Stop triggers, call help, 100% O₂"), F.a, F.d("Responding to adrenaline boluses?"), F.b([["Yes", F.e("Tryptase, decide on surgery")], ["No", F.e("Infusion, noradrenaline, CPR if needed")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for a rash", "Delay", "Treat hypotension"],["Antihistamine first", "Ineffective", "Adrenaline first"],["No tryptase/referral", "Re-exposure", "Sample and refer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest feature under anaesthesia?", "Hypotension.")}
${qa("Intern/MO", "Adult IV adrenaline bolus?", "50 micrograms, titrated.")}
${qa("Specialist", "Leading antibiotic culprit in NAP6?", "Teicoplanin (disproportionately).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Harper NJN, et al. NAP6 anaesthesia, surgery and life-threatening allergic reactions (BJA 2018) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29935567/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Perioperative anaphylaxis review (PMC7807982) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7807982" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">RCoA. NAP6 report (via search summary). <a href="https://rcoa.ac.uk/media/33366" target="_blank" rel="noopener">RCoA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Culprits, onset, tryptase timing and formula", "<span class='warn'>Search summary</span>", "NAP6"],["Incidence, AAGBI management, doses", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "popancalc"]], "qc")}
` }
]
});
