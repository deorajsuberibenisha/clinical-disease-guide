/* C3 glomerulopathy (C3 glomerulonephritis and dense deposit disease) — NEW (batch N-309, 22 Dec 2026). Related: proteinuria-approach, haematuria-child, haematuria-adult, iga-nephropathy, lupus-nephritis, membranous-nephropathy, mgus, kidney-biopsy, kidney-transplant-adult, nephrotic-child. Sources (search summaries): KDIGO 2021 GN guideline as described in reviews (PMC10927479, PMC11843313 — supportive ACEi/ARB; MMF + steroids moderate–severe; not RCT-based); complement blockade review (PubMed 41335387 — iptacopan and pegcetacoplan FDA-approved; MMF/steroids if unavailable; eculizumab not shown in slowly progressive); iptacopan phase 2/APPEAR-C3G (PubMed 39990880); pegcetacoplan VALIANT protocol (NCT05067127); exclude infection-related GN and monoclonal gammopathy. Pathogenesis, outcomes, complement work-up, vaccination recalled, marked. Calculator: c3gcalc. */
registerPage({
id: "c3-glomerulopathy",
title: "C3 glomerulopathy (C3 glomerulonephritis and dense deposit disease)",
subtitle: "A glomerular disease driven by dysregulation of the complement alternative pathway (C3 nephritic factor, factor H/I/CFHR variants), with dominant C3 staining on immunofluorescence (recalled). Subtypes: dense deposit disease (DDD) and C3 glomerulonephritis. Presentation (recalled): haematuria, proteinuria or nephrotic syndrome, hypertension, AKI or CKD, low serum C3. DDD may have partial lipodystrophy and drusen. About 50% progress to ESKD within 10 years, and it recurs after transplant (recalled). Exclude (via search summary): infection-related GN and monoclonal gammopathy (MGRS) before labelling C3G (a must in adults over 50, recalled). Treatment (via search summary): Supportive care for mild disease: ACEi/ARB for proteinuria, BP control; Moderate to severe: mycophenolate plus glucocorticoids (KDIGO-suggested, not RCT-based); Complement inhibitors: iptacopan (oral factor B inhibitor) reduced proteinuria and normalised C3 (APPEAR-C3G); pegcetacoplan (C3 inhibitor) for C3G and IC-MPGN. Eculizumab is not shown to help in slowly progressive forms; Recalled: complement work-up (C3, C4, C3NeF, factor H/I, genetics, sMAC); meningococcal vaccination before complement inhibition.",
age: "Children and adults", specs: ["neph"],
keywords: ["C3 glomerulopathy","dense deposit disease","C3 glomerulonephritis","low C3 haematuria proteinuria","alternative complement pathway","C3 nephritic factor","membranoproliferative pattern","iptacopan factor B inhibitor","pegcetacoplan","mycophenolate steroids glomerulonephritis","post-infectious GN persistent low C3","monoclonal gammopathy renal significance"],
related: ["proteinuria-approach","haematuria-child","haematuria-adult","iga-nephropathy","lupus-nephritis","membranous-nephropathy","mgus","kidney-biopsy","kidney-transplant-adult","nephrotic-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Glomerulonephritis with persistently low C3 (beyond the 8–12 weeks expected after post-infectious GN) and dominant C3 on kidney biopsy is C3 glomerulopathy — exclude infection-related GN and monoclonal gammopathy, complete a complement work-up, treat proteinuria and blood pressure, add mycophenolate with steroids for moderate–severe disease, and consider complement inhibitors (iptacopan, pegcetacoplan) after meningococcal vaccination.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Persistently low C3.</p></div>
<div><h4>Biopsy</h4><p>C3-dominant.</p></div>
<div><h4>Exclude</h4><p>Infection, MGUS.</p></div>
<div><h4>Mild</h4><p>ACEi/ARB.</p></div>
<div><h4>Moderate</h4><p>MMF + steroids.</p></div>
<div><h4>New</h4><p>Iptacopan.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, complement C3 and kidney biopsy are available at JDWNRH, but immunofluorescence/electron microscopy may need referral; complement inhibitors are not available — ACE inhibitor/ARB and immunosuppression per nephrologist ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1–3 per million/year; recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Uncontrolled alternative pathway activation → C3 deposition → glomerular inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Immunosuppression vs complement blockade first.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Haematuria, proteinuria, oedema, hypertension, AKI.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Post-infectious GN, immune-complex MPGN, lupus nephritis, MGRS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>C3, C4, urine PCR, kidney biopsy (LM/IF/EM), SPEP/free light chains, C3NeF, factor H/I, genetics.</li></ul>
` },

{ id: "staging", title: "C3G tool", html: `
<p>Enter results: the tool grades severity and suggests treatment.</p>
<div class="calc" data-calc="c3gcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive, immunosuppression, complement inhibition.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enalapril")} or ${dr("losartan")}; ${dr("prednisolone")}; mycophenolate; iptacopan (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: often after infection — persistence beyond 12 weeks prompts biopsy.</li><li>Adults > 50: screen for monoclonal gammopathy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Post-strep GN with low C3 at 4 months", "Biopsy — C3G?"],["C3G + paraprotein", "MGRS — haematology"],["Recurrence after transplant", "Complement inhibitor"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ESKD, transplant recurrence, infections on therapy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Proteinuria, eGFR, C3 every 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("GN with low C3", [F.s("Persistent > 12 weeks?"), F.a, F.d("Biopsy C3-dominant?"), F.b([["Yes", F.e("C3G — exclude MGRS; treat by severity")], ["No", F.e("Other GN")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming post-infectious GN forever", "Missed C3G", "Recheck C3 at 8–12 weeks"],["Missing paraprotein", "Wrong treatment", "SPEP/FLC"],["No vaccination before inhibitor", "Meningococcal sepsis", "Vaccinate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key lab?", "Low C3.")}
${qa("Intern/MO", "Must exclude?", "Infection-related GN, monoclonal gammopathy.")}
${qa("Specialist", "Oral factor B inhibitor?", "Iptacopan.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Complement blockade in C3G (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/41335387/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Iptacopan in C3G (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39990880/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">C3G review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10927479/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, exclusions", "<span class='warn'>Search summary</span>", "KDIGO/reviews"],["Pathogenesis, outcomes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "c3gcalc"]], "qc")}
` }
]
});
