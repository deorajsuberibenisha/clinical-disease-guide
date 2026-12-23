/* Inherited thrombophilia — NEW (batch N-199, 22 Dec 2026). Related: vte-adult, vte-pregnancy, vte-prophylaxis, antiphospholipid-syndrome, contraception-adult, menopause-adult, miscarriage-preg, doac-management, stroke-child, superficial-thrombophlebitis. Sources (search summaries): Middeldorp S, et al. American Society of Hematology 2023 guidelines for management of VTE: thrombophilia testing (Blood Adv 2023; PubMed 37195076; PMC10709681; Duke; Buffalo): 23 recommendations, nearly all very low certainty; against testing general population before COC; conditional for testing after VTE with non-surgical major transient risk factor and VTE in pregnancy/postpartum; not testing after surgery-provoked VTE; not testing relatives of known heterozygous FVL/prothrombin; conditional against otherwise. ISTH inherited thrombophilia guidance: test only when results modify management; negative tests do not exclude; young &lt; 50 unprovoked + strong family history. NICE NG158 VTE diagnosis, management and thrombophilia testing (RCP summary). BSH 2022: routine coagulation factor testing to assess thrombosis risk not recommended (PMC9542828). Relative risks, Asian prevalence (FVL rare; AT/PC/PS predominant), timing on anticoagulants, warfarin necrosis with PC deficiency, avoid oestrogen in high-risk, pregnancy LMWH prophylaxis by type, DOAC acceptable recalled, marked. Calculator: thrombtest. */
registerPage({
id: "inherited-thrombophilia",
title: "Inherited thrombophilia",
subtitle: "Inherited thrombophilias raise venous thromboembolism risk. The common ones are factor V Leiden and the prothrombin G20210A variant, both rare in South and East Asians. The rarer but stronger ones are antithrombin, protein C and protein S deficiency, which matter more in Asian populations. Testing rarely changes management: ISTH advises testing only when results will alter treatment, and a negative test does not exclude thrombophilia. ASH 2023 recommends against testing after surgery-provoked VTE and in the general population before combined oral contraception. It suggests testing in selected cases: VTE after a non-surgical transient provoking factor, VTE in pregnancy or postpartum, and family members of people with high-risk thrombophilia when considering contraception, HRT or pregnancy prophylaxis. Do not test during acute thrombosis or on anticoagulants (protein C/S falls on warfarin, antithrombin falls on heparin). Always consider acquired antiphospholipid syndrome.",
age: "Adolescents and adults", specs: ["medicine","obg","ph"],
keywords: ["inherited thrombophilia","thrombophilia testing","factor V Leiden","prothrombin gene mutation","antithrombin deficiency","protein C deficiency","protein S deficiency","unprovoked VTE testing","family history thrombosis","thrombophilia pregnancy","warfarin skin necrosis","oral contraceptive thrombophilia"],
related: ["vte-adult","vte-pregnancy","antiphospholipid-syndrome","contraception-adult","menopause-adult","miscarriage-preg","doac-management","stroke-child","superficial-thrombophlebitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Test only if results change management; negative tests do not exclude;${r(2)} ASH 2023: no testing after surgery-provoked VTE or before COC in general population;${r(1)} BSH: no routine testing.${r(3)}</p>
<div class="glance">
<div><h4>Common (West)</h4><p>FVL, PT gene.</p></div>
<div><h4>Asia</h4><p>AT, PC, PS.</p></div>
<div><h4>Rule</h4><p>Test if useful.</p></div>
<div><h4>Timing</h4><p>Not acute.</p></div>
<div><h4>Exclude</h4><p>APS.</p></div>
<div><h4>Women</h4><p>Avoid oestrogen.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Thrombophilia panels are sent to external labs and are costly; reserve for situations where results change management (e.g. young women with strong family history planning contraception or pregnancy) ${LB.loc()}. Antiphospholipid testing is more often useful ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Present in up to 30–50% of Western VTE patients (mostly FVL/PT), fewer in Asians ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>FVL resists activated protein C; PT variant raises prothrombin; AT/PC/PS deficiencies remove natural anticoagulants.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Testing after unprovoked VTE; family testing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>VTE at young age, unusual sites (cerebral, splanchnic), recurrent, strong family history; pregnancy complications; warfarin skin necrosis, neonatal purpura fulminans (homozygous PC/PS).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Antiphospholipid syndrome, cancer, MPN/JAK2, PNH, nephrotic syndrome, HIT, oestrogen, IBD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Functional AT, PC, free PS; FVL and PT genetic tests; lupus anticoagulant, aCL, anti-β2GPI.</li><li>Test ≥ 3 months after event, off heparin/warfarin as appropriate (DOAC interferes with clot assays).</li></ul>
` },

{ id: "staging", title: "Thrombophilia testing tool", html: `
<p>Tick the scenario: the tool says whether testing is reasonable.</p>
<div class="calc" data-calc="thrombtest"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat VTE as usual; duration mainly by provocation, not thrombophilia.</li><li>High-risk (AT deficiency, PC/PS, homozygous, combined): consider indefinite anticoagulation after VTE.</li><li>Avoid oestrogen-containing contraception/HRT in carriers with family history.</li><li>Pregnancy: LMWH prophylaxis by type/history.</li><li>Start warfarin under heparin cover (PC deficiency).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enoxaparin")}; ${dr("heparin_ufh")}; ${dr("warfarin")}; ${dr("apixaban")}; ${dr("dabigatran")}; antithrombin concentrate (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: postpartum prophylaxis 6 weeks in many.</li><li>Children: specialist testing in neonatal purpura fulminans.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["VTE after hip surgery, age 40", "No testing"],["Sister of woman with AT deficiency wants COC", "Test her; avoid oestrogen if positive"],["Low protein S during pregnancy", "Physiological — retest after"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrent VTE, post-thrombotic syndrome, pregnancy loss (weak link), anticoagulant bleeding.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Haematology for high-risk types; counselling for family.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Considering thrombophilia testing", [F.s("Will the result change management?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Test at right time; include APS")], ["No", F.e("Do not test")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testing during acute VTE", "False low AT/PC/PS", "Wait ≥ 3 months"],["Stopping anticoagulation because test negative", "Recurrence", "Decide by provocation"],["Forgetting APS", "Changes drug choice", "Test APS"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest inherited thrombophilia (Europeans)?", "Factor V Leiden.")}
${qa("Intern/MO", "Why not test on warfarin?", "Protein C/S fall.")}
${qa("Specialist", "Strongest inherited thrombophilia?", "Antithrombin deficiency.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ASH 2023 guidelines for VTE: thrombophilia testing (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37195076/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ISTH guidance on inherited thrombophilia (via search summary). <a href="https://cdn.ymaws.com/www.isth.org/resource/resmgr/guidance_and_guidelines/ISTH_Inherited_thrombophilia.pdf" target="_blank" rel="noopener">ISTH</a></li>
<li id="ref-3">BSH 2022 thrombophilia testing guideline (PMC9542828) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9542828" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">NICE NG158 (via search summary). <a href="https://www.nice.org.uk/guidance/ng158/resources" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ASH testing scenarios, ISTH principle, BSH", "<span class='warn'>Search summary</span>", "ASH/ISTH/BSH"],["Asian prevalence, pregnancy prophylaxis details", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "thrombtest"]], "qc")}
` }
]
});
