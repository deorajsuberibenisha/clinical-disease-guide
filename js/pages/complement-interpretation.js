/* Complement (C3, C4) interpretation — NEW (batch N-353, 22 Dec 2026). Related: sle-adult, lupus-nephritis, c3-glomerulopathy, agn-child, hereditary-angioedema, cryoglobulinaemic-vasculitis, autoantibody-testing, primary-immunodeficiency, endocarditis-adult, proteinuria-approach. Sources (search summaries): South Tees NHS pathology complement C3 and C4 (low C3+C4 commonest active SLE; low C3 normal C4 — infection/nephritic factor; sudden fall indicates exacerbation); Lab Tests Online / MedlinePlus complement tests (CH50 screen; low C4 → C1 inhibitor); UCSF Health complement and C4; Mayo Clinic Labs test catalogue; kidney-focused summary (post-infectious GN, C3G; persistent > 8–12 weeks suggests C3G; HAE normal C3 low C4). CH50 absent/Neisseria, aHUS, endocarditis, sepsis, liver recalled, marked. Calculator: complcalc. */
registerPage({
id: "complement-interpretation",
title: "Complement (C3, C4) interpretation",
subtitle: "Reading C3 and C4 levels (via search summary). Patterns: Low C3 and low C4: classical pathway consumption — active SLE or lupus nephritis, cryoglobulinaemia; Low C3 with normal C4: alternative pathway — post-infectious GN (should normalise within 8–12 weeks), C3 glomerulopathy, nephritic factor; Low C4 with normal C3: C1-inhibitor deficiency (hereditary angioedema) — check C1-INH; A falling level suggests a flare. Use local reference ranges. Recalled: CH50 screens the whole classical pathway; an absent CH50 suggests inherited deficiency (recurrent Neisseria infection); Other causes: aHUS (low C3), endocarditis, shunt nephritis, sepsis, liver failure;",
age: "All ages", specs: ["rheum","neph","medicine"],
keywords: ["complement C3 C4","low complement","hypocomplementaemia","lupus activity","C3 glomerulopathy","post-infectious glomerulonephritis","hereditary angioedema C4","C1 inhibitor","CH50","cryoglobulinaemia","aHUS","Neisseria recurrent"],
related: ["sle-adult","lupus-nephritis","c3-glomerulopathy","agn-child","hereditary-angioedema","cryoglobulinaemic-vasculitis","autoantibody-testing","primary-immunodeficiency","endocarditis-adult","proteinuria-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Read C3 and C4 together: both low means classical-pathway consumption (active lupus, lupus nephritis, cryoglobulinaemia); low C3 with normal C4 means alternative-pathway activation (post-infectious glomerulonephritis — recheck at 8–12 weeks — or C3 glomerulopathy, aHUS); low C4 alone raises hereditary angioedema (check C1-inhibitor); and an absent CH50 with recurrent Neisseria infections suggests an inherited complement deficiency.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Both low</h4><p>SLE, cryo.</p></div>
<div><h4>Low C3</h4><p>PIGN, C3G.</p></div>
<div><h4>Low C4</h4><p>HAE.</p></div>
<div><h4>Recheck</h4><p>8–12 weeks.</p></div>
<div><h4>CH50 absent</h4><p>Inherited.</p></div>
<div><h4>Trend</h4><p>Flare marker.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, complement assays are sent to referral labs; post-streptococcal GN after skin infection is common in children, so a repeat C3 at 8–12 weeks is important ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Complement proteins consumed by immune complexes or dysregulation (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Classical (C1, C4, C2, C3), alternative (C3, factor B), lectin pathways.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Reference ranges vary by lab.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Those of underlying disease: nephritis, rash, swelling, infections.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Consumption vs reduced synthesis (liver failure, malnutrition).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>C3, C4, CH50, C1-INH level/function, ANA/dsDNA, urinalysis, ASO, cryoglobulins.</li></ul>
` },

{ id: "staging", title: "Complement tool", html: `
<p>Enter levels: the tool interprets the pattern.</p>
<div class="calc" data-calc="complcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat the underlying disease.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Depends on cause; HAE needs specific C1-INH/bradykinin therapy.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with nephritis: PIGN commonest.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Low C3 > 12 weeks", "Biopsy for C3G"],["Recurrent meningococcal infection", "CH50, vaccinate"],["Low C4, recurrent swelling, no urticaria", "HAE"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Renal failure, infections, airway swelling.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial levels in lupus.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low complement", [F.s("C3 and C4"), F.a, F.d("Which low?"), F.b([["Both", F.e("SLE, cryo")], ["C3 only", F.e("PIGN/C3G/aHUS")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Single C3 in PIGN", "Missed C3G", "Repeat 8–12 wk"],["Low C4 ignored", "Missed HAE", "C1-INH"],["Assuming lupus", "Wrong label", "Full picture"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Both low?", "Active SLE.")}
${qa("Intern/MO", "Low C4 only?", "Hereditary angioedema.")}
${qa("Specialist", "PIGN C3 recovery?", "8–12 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">South Tees complement C3 and C4 (via search summary). <a href="https://southtees.nhs.uk/services/pathology/tests/complement-c3-and-c4" target="_blank" rel="noopener">NHS</a></li>
<li id="ref-2">MedlinePlus complement test (via search summary). <a href="https://medlineplus.gov/lab-tests/complement-blood-test" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-3">Lab Tests Online complement (via search summary). <a href="https://labtestsonline.org.uk/tests/complement" target="_blank" rel="noopener">LTO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Patterns", "<span class='warn'>Search summary</span>", "Lab guides"],["CH50, other causes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "complcalc"]], "qc")}
` }
]
});
