/* Adverse drug reactions and pharmacovigilance — NEW (batch N-116, 15 Dec 2026).
   Related: anaphylaxis-adult, sjs-adult, urticaria, dili-adult, prescribing-renal-hepatic, older-people-health, delirium-adult.
   Sources read: Merck Manual Professional, Adverse drug reactions (types A intrinsic/dose-related, B idiosyncratic, C chronic, D delayed,
   E withdrawal, F failure; hypersensitivity not dose-related and needs prior exposure; 3–6% of hospital admissions; risk factors — older
   adults, children, renal/hepatic impairment, genetic variants e.g. abacavir; fatal ADRs mainly > 75; in older adults subtle ADRs cause
   confusion, falls, anorexia; anticoagulants and diabetes drugs commonest ED visits; diagnosis by history, timing, consider rechallenge;
   report to national system). Bhutan STG 2024 section 16.3 (Adverse drug reaction: fixed drug eruption, SJS/TEN — in this guide's sjs-adult).
   Naranjo 1981 scale (standard). Bhutan reporting via Bhutan Food and Drug Authority (local). No image used. */
registerPage({
id: "adverse-drug-reactions",
title: "Adverse drug reactions",
subtitle: "Any new symptom can be a drug side-effect — especially in older people on many medicines. Ask what was started or changed, stop the likely drug, record the reaction clearly so it is not given again, and report it to the national pharmacovigilance centre.",
age: "All ages", specs: ["medicine", "emerg"],
keywords: ["adverse drug reaction", "ADR", "side effect", "drug allergy", "pharmacovigilance", "Naranjo", "drug reaction reporting", "BFDA ADR form", "drug hypersensitivity", "polypharmacy"],
related: ["anaphylaxis-adult", "sjs-adult", "urticaria", "dili-adult", "prescribing-renal-hepatic", "older-people-health", "delirium-adult"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">ADRs cause about <b>3–6% of hospital admissions</b> (Merck).${r(1)} Most are <b>type A</b> — predictable and dose-related; type B (allergy, SJS) are unpredictable (Merck). Risk: older adults, children, kidney/liver impairment (Merck). In older adults ADRs present as confusion, falls, poor appetite (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Think</h4><p>New drug?</p></div>
<div><h4>Type A</h4><p>Dose-related.</p></div>
<div><h4>Type B</h4><p>Allergy.</p></div>
<div><h4>Old</h4><p>Confusion, falls.</p></div>
<div><h4>Record</h4><p>Notes + card.</p></div>
<div><h4>Report</h4><p>BFDA.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG covers fixed drug eruption and SJS/TEN under 'Adverse drug reaction' ${r(2)} (see sjs-adult). Suspected ADRs are reported to the Bhutan Food and Drug Authority (pharmacovigilance) ${LB.loc()}. Commonly implicated locally: co-trimoxazole, anti-TB drugs, antiepileptics, NSAIDs, allopurinol ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types (Merck)", html: `
${tbl(["Type", "Meaning", "Example"], [
["A — augmented", "Dose-related, common", "Hypotension with antihypertensives"],
["B — bizarre", "Idiosyncratic, not dose-related", "SJS, anaphylaxis"],
["C — chronic", "Cumulative", "Adrenal suppression with steroids"],
["D — delayed", "Later", "Teratogenesis"],
["E — end of use", "Withdrawal", "Opioid withdrawal"],
["F — failure", "Interaction", "Pill failure with rifampicin"]])}
` },

{ id: "patho", title: "Why ADRs happen (Merck)", html: `<p>Pharmacological excess, reduced clearance (kidney, liver), interactions, immune hypersensitivity after sensitisation, genetic variants ${r(1)}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Rechallenge", "To confirm", "Avoid", "Never after serious reactions " + LB.exp()],
["'Allergy' labels", "Accept", "Clarify", "Clarify — many are intolerance " + LB.exp()]])}
` },

{ id: "presentation", title: "Presentation", html: `
<ul>
<li>Rash, itch, swelling; GI upset; confusion, falls; bleeding; jaundice; hypoglycaemia (Merck).</li>
<li>Time from start, dose changes, new drugs including herbal and OTC.</li>
</ul>
` },

{ id: "ddx", title: "Serious ADRs not to miss", html: `
${tbl(["Reaction", "Clue"], [
["Anaphylaxis", "Minutes, airway, shock (see anaphylaxis-adult)"],
["SJS/TEN", "Mucosal erosions, skin peeling (see sjs-adult)"],
["DRESS", "Fever, rash, eosinophilia, organ involvement 2–8 weeks " + LB.exp()],
["Drug-induced liver injury", "Jaundice, TB drugs (see dili-adult)"],
["Bleeding", "Anticoagulants (Merck)"],
["Hypoglycaemia", "Diabetes drugs (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [
["FBC, eosinophils, LFT, creatinine", "Systemic reactions"],
["INR, glucose", "Anticoagulants, diabetes drugs"],
["Drug level", "Narrow-index drugs"]])}` },

{ id: "staging", title: "Naranjo causality tool", html: `
<p>Answer 10 questions: the tool scores how likely the drug caused the reaction (Naranjo 1981).</p>
<div class="calc" data-calc="naranjo"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Stop or reduce the suspect drug (Merck).</li>
<li>Treat the reaction: ${dr("adrenaline_im")} for anaphylaxis; antihistamine and ${dr("prednisolone")} for mild reactions ${LB.exp()}.</li>
<li>Write the drug and reaction in notes, prescription and patient-held card ${LB.exp()}.</li>
<li>Report to BFDA ${LB.loc()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use"], [
[dr("adrenaline_im"), "Anaphylaxis 0.5 mg IM"],
[dr("cetirizine"), "Urticaria"],
[dr("prednisolone"), "Moderate reactions " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older adults", "Higher incidence and severity; fatal ADRs mainly > 75 (Merck)"],
["Children", "Higher risk (Merck)"],
["HIV", "Co-trimoxazole, nevirapine reactions " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Confused 80-year-old after new amitriptyline", "Stop; ADR"],
["Rash 3 weeks after carbamazepine, fever", "DRESS/SJS — stop, admit"],
["'Penicillin allergy' = nausea", "Intolerance; record clearly"]])}
` },

{ id: "complications", title: "Complications", html: `<p>Admission, death, unnecessary avoidance of good drugs ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Review drug list at every visit; deprescribe ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected ADR", [F.s("New symptom"), F.a, F.d("Drug started/changed?"), F.a, F.e("Stop/reduce; treat; record; report")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating ADR with another drug (cascade)", "More ADRs", "Stop the cause"],
["Not recording", "Re-exposure", "Card and notes"],
["Not reporting", "No signal detection", "Report"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest ADR type?", "Type A, dose-related (Merck).")}
${qa("Intern/MO", "How do ADRs present in older people?", "Confusion, falls, poor appetite (Merck).")}
${qa("Specialist", "Naranjo ≥ 9 means?", "Definite ADR.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Adverse drug reactions. <a href="https://www.merckmanuals.com/professional/clinical-pharmacology/concepts-in-pharmacotherapy/adverse-drug-reactions" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, section 16.3 Adverse drug reaction.</li>
<li id="ref-3">Naranjo CA et al. A method for estimating the probability of adverse drug reactions. Clin Pharmacol Ther 1981;30:239.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck ADR", "<span class='pass'>Read directly</span>", "Types, risk"],
["Bhutan STG 16.3", "<span class='pass'>Checked</span>", "FDE, SJS"],
["BFDA reporting, local drugs", "<span class='warn'>Local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "naranjo"]], "qc")}` }
]
});
