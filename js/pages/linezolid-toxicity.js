/* Linezolid toxicity — NEW (batch N-462, 22 Dec 2026). Related: tb-adult, amr-stewardship, mrsa-infection, thrombocytopenia-approach, serotonin-syndrome, chemotherapy-induced-peripheral-neuropathy, toxic-nutritional-optic-neuropathy, vancomycin-nephrotoxicity, metformin-lactic-acidosis, drug-induced-liver-injury. Sources (search summaries): Cambridge review of linezolid and tedizolid adverse effects (thrombocytopenia as commonest haematological effect; 2.4% in pooled phase 3 trials of 2,046 patients with post-marketing rates much higher; anaemia, leucopenia and pancytopenia reported; lactic acidosis risk with higher doses, longer courses and chronic liver or renal disease, typically later onset resolving on discontinuation; optic neuropathy with loss of vision, colour vision and acuity, recovering more often than peripheral neuropathy which may be irreversible or take months; weak monoamine oxidase inhibition with few reports of serotonin syndrome); MSD Manual (myelosuppression about 3%, usually beyond 2 weeks; close monitoring on long-term therapy); Belgian prospective study (weekly blood counts recommended); BSAC guidance (closer monitoring when co-prescribing serotonergic drugs); reviews noting trough monitoring is proposed but not widely implemented. The long-course framing and the 28-day rule, weekly counts as the habit and the reversibility of cytopenia, irreversibility of peripheral neuropathy driving stopping rather than dose reduction, asking about colour vision at every review, the mitochondrial explanation for acidosis and neuropathy with lactate prompting drug review, and identifying serotonergic drugs before starting recalled, marked. Calculator: linezcalc. */
registerPage({
id: "linezolid-toxicity",
title: "Linezolid toxicity",
subtitle: "Reviews and studies (via search summary): thrombocytopenia is the commonest haematological effect, the prescribing information reporting a 2.4% incidence in a pooled analysis of phase 3 trials of 2,046 patients while post-marketing data revealed it to be much more frequent, with reported cases of anaemia, leucopenia and pancytopenia as well, and a specialty reference putting myelosuppression at about 3% and noting it usually occurs when therapy is used beyond 2 weeks, while a prospective study notes that weekly monitoring of blood cell counts is recommended to reduce haematological risk; lactic acidosis risk factors include higher doses, longer courses of therapy and underlying chronic liver or renal disease, onset being typically later and often resolving rapidly with discontinuation; optic and peripheral neuropathy typically follow prolonged use, optic neuropathy presenting with acute loss of vision, loss of colour vision and visual acuity, peripheral neuropathy possibly being irreversible or taking months to recover while optic neuropathy recovers more often, and a specialty reference advising that patients on long-term therapy should be closely monitored for these disorders; the drug is a weak monoamine oxidase inhibitor and few clinical reports link it with serotonin syndrome, though it remains a concern with concurrent serotonergic drugs, national guidance advising closer monitoring than usual when co-prescribing is necessary; trough-level monitoring is proposed given high pharmacokinetic variability but is not yet widely implemented. Recalled: the clinical reason this matters is that linezolid has become the oral drug of choice for resistant Gram-positive infection and for drug-resistant tuberculosis, where courses run for MONTHS rather than the 10 to 14 days the licence anticipated, and essentially all of the serious toxicity belongs to those long courses — so the single most useful rule is that a course beyond 28 days converts a safe antibiotic into one needing a formal monitoring schedule; the toxicity that ends treatment most often is myelosuppression, and the practical habit is a full blood count WEEKLY from the start, because the platelet count falls before the patient notices anything and recovers within one to two weeks of stopping, whereas the toxicity that causes permanent harm is PERIPHERAL NEUROPATHY, which is often irreversible and is the reason the drug is stopped rather than dose-reduced once it appears; the visual symptom that must never be dismissed is loss of colour vision or a change in acuity, since optic neuropathy usually recovers IF the drug is stopped promptly and may not if it is continued, so patients on long courses should be asked about colour vision at every review and given explicit instructions to report it; the metabolic toxicity reflects inhibition of mitochondrial protein synthesis, which is also why the neuropathies occur, and presents as an unexplained lactic acidosis in a patient who looks too well for sepsis, so a raised lactate in a patient on long-term linezolid should prompt review of the drug rather than escalation of antimicrobials; and the serotonin risk, although uncommon, concerns a very widely prescribed group of drugs, so selective serotonin reuptake inhibitors should be identified before starting and the patient warned about agitation, tremor and fever.",
age: "Adults, children", specs: ["id","medicine","resp"],
keywords: ["linezolid toxicity","long courses are the problem","weekly full blood count","colour vision must be asked about","peripheral neuropathy may be permanent","unexplained lactic acidosis","mitochondrial protein synthesis","check for serotonergic drugs first"],
related: ["tb-adult","amr-stewardship","mrsa-infection","thrombocytopenia-approach","serotonin-syndrome","chemotherapy-induced-peripheral-neuropathy","toxic-nutritional-optic-neuropathy","vancomycin-nephrotoxicity","metformin-lactic-acidosis","drug-induced-liver-injury"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Almost all serious toxicity belongs to LONG courses, which are now routine in resistant Gram-positive infection and drug-resistant tuberculosis. Beyond 28 days this needs a formal monitoring schedule: WEEKLY full blood count, and ask about COLOUR VISION at every review — optic neuropathy recovers if the drug is stopped promptly. Peripheral neuropathy is often permanent, so stop rather than reduce.${r(1,2)}</p>
<div class="glance">
<div><h4>Risk</h4><p>Long courses.</p></div>
<div><h4>Weekly</h4><p>Blood count.</p></div>
<div><h4>Ask</h4><p>Colour vision.</p></div>
<div><h4>Permanent</h4><p>Nerve damage.</p></div>
<div><h4>Lactate</h4><p>Think the drug.</p></div>
<div><h4>Check</h4><p>SSRIs first.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ${dr("linezolid")} is used for months in drug-resistant tuberculosis, so set a monitoring schedule from day one: weekly full blood count, and a direct question about colour vision and numbness at every review. A raised lactate in a patient who looks too well for sepsis should prompt review of the linezolid rather than more antimicrobials. Identify any antidepressant before starting ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>An oxazolidinone whose toxicity is a function of duration ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Inhibition of mitochondrial protein synthesis impairs oxidative phosphorylation, producing lactic acidosis and the optic and peripheral neuropathies; marrow suppression is dose- and duration-related.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Reported thrombocytopenia rates differ widely between trials and post-marketing data.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Thrombocytopenia, sometimes anaemia, leucopenia or pancytopenia, usually beyond 2 weeks of therapy and reversible within 1 to 2 weeks of stopping.</li><li>Loss of colour vision and acuity from optic neuropathy; numbness and burning from peripheral neuropathy, often irreversible.</li><li>Unexplained lactic acidosis in a patient who looks too well for sepsis, typically late and resolving on discontinuation.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Sepsis with lactic acidosis", "Haemodynamic compromise, infective source"],["Other marrow-suppressive drug", "Co-trimoxazole, chemotherapy, valproate"],["Ethambutol optic neuropathy", "Concurrent antituberculous therapy — both may contribute"],["Vitamin B12 or nutritional neuropathy", "Levels; dietary history"],["Metformin-associated acidosis", "Drug history, renal failure"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>WEEKLY full blood count from the start of treatment.</li><li>Lactate and blood gas if unwell or acidotic; liver and renal function, which raise risk.</li><li>Visual acuity and colour vision testing on long courses; clinical neurological examination for sensory loss.</li></ul>
` },

{ id: "staging", title: "Linezolid toxicity tool", html: `
<p>Enter duration, platelet count, lactate and visual findings: the tool decides whether to continue.</p>
<div class="calc" data-calc="linezcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop ${dr("linezolid")} for neuropathy, significant cytopenia or lactic acidosis; cytopenia and acidosis reverse, peripheral neuropathy may not.${r(1,2)}</li><li>For peripheral neuropathy, STOP rather than dose-reduce; for optic neuropathy stop promptly, since recovery depends on it.</li><li>Identify serotonergic drugs before starting and monitor closely if co-prescription is unavoidable.</li><li>Substitute an alternative agent after discussion with microbiology; ${dr("pyridoxine")} does not prevent this neuropathy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Trough monitoring is proposed but not widely implemented; duration remains the main determinant of harm.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Drug-resistant tuberculosis: courses of months — schedule monitoring from day one.</li><li>Chronic liver or renal disease: higher risk of lactic acidosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Platelets falling at week 3", "Expected — weekly counts catch it before symptoms"],["Colour vision change reported", "Stop promptly; recovery depends on it"],["Lactate raised, patient well", "Review the linezolid, not the antimicrobial cover"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bleeding from thrombocytopenia, irreversible peripheral neuropathy, visual loss, severe lactic acidosis, serotonin syndrome.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Counts until recovery; ophthalmology and neurology review where neuropathy occurred; document the reaction.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Patient on long-term linezolid", [F.s("Weekly full blood count; ask about colour vision and numbness; lactate if unwell; review liver and renal function"), F.a, F.d("Cytopenia, neuropathy or acidosis?"), F.b([["Yes", F.e("Stop the drug and substitute; ophthalmology or neurology review as needed")], ["No", F.e("Continue with weekly counts and symptom review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating it as a short-course drug", "Long courses carry the toxicity", "Set monitoring beyond 28 days"],["Not asking about colour vision", "Avoidable visual loss", "Ask at every review"],["Escalating antimicrobials for lactate", "The drug is the cause", "Review linezolid first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which blood test is checked weekly?", "The full blood count.")}
${qa("Intern/MO", "Which toxicity may be permanent?", "Peripheral neuropathy.")}
${qa("Specialist", "Why does lactic acidosis occur?", "Inhibition of mitochondrial protein synthesis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Linezolid and tedizolid adverse effects: review (via search summary). <a href="https://www.cambridge.org/core/product/9A20E63B355E2F557EED525312D7644A/core-reader" target="_blank" rel="noopener">Cambridge</a></li>
<li id="ref-2">Linezolid and tedizolid (via search summary). <a href="https://www.msdmanuals.com/professional/infectious-diseases/bacteria-and-antibacterial-medications/linezolid-and-tedizolid" target="_blank" rel="noopener">MSD Manual</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thrombocytopenia rates and timing, myelosuppression figure and 2-week threshold, weekly monitoring advice, lactic acidosis risk factors and course, neuropathy features and differential recovery, monoamine oxidase inhibition and serotonin risk, trough monitoring status", "<span class='warn'>Search summary</span>", "Reviews/MSD"],["Long-course framing and the 28-day rule, weekly counts as the habit, stopping rather than reducing for neuropathy, asking about colour vision, mitochondrial explanation and lactate prompting drug review, identifying serotonergic drugs first", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "linezcalc"]], "qc")}
` }
]
});
