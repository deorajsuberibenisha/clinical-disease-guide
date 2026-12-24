/* Chronic inducible urticaria (physical urticarias) — NEW (batch N-299, 22 Dec 2026). Related: urticaria, hereditary-angioedema, anaphylaxis-adult, anaphylaxis-child, mastocytosis, chilblains, cryoglobulinaemic-vasculitis, raynaud-phenomenon, antihistamine-overdose, photodermatoses. Sources (search summaries): Zuberbier T et al. EAACI/GA²LEN/EuroGuiDerm/APAAACI urticaria guideline (Allergy 2022;77:734 — GRADE; no routine labs for CIndU); cold stimulation test (5-min ice cube/TempTest, 10-min read); dermographometer provocation; 2023 review (PMC10655015 — second-generation H1 antihistamines first line, omalizumab for SD/ColdU/CholU; autoallergic mechanism); Frontiers Allergy 2024. Antihistamine up-dosing, steroid avoidance, adrenaline for ColdU, delayed pressure urticaria treatment recalled, marked. Calculator: cinducalc. */
registerPage({
id: "chronic-inducible-urticaria",
title: "Chronic inducible urticaria (physical urticarias)",
subtitle: "Recurrent wheals and/or angioedema for more than 6 weeks, reproducibly triggered by a specific physical stimulus (EAACI/GA²LEN/EuroGuiDerm/APAAACI 2022 guideline, via search summary). Types: Symptomatic dermographism (commonest): linear wheals after scratching or rubbing; Cold urticaria: cold air, water or objects. Risk of anaphylaxis when swimming in cold water; Cholinergic urticaria: small 1–3 mm itchy wheals with heat, exercise or sweating; Delayed pressure urticaria: deep painful swelling 4–8 h after pressure; Solar urticaria; heat urticaria; aquagenic urticaria; vibratory angioedema; It may coexist with chronic spontaneous urticaria. Diagnosis (via search summary): History plus provocation testing; routine laboratory tests are NOT recommended; Cold: ice cube or TempTest for 5 min on the volar forearm, read at 10 min. Thresholds guide counselling. Consider cryoglobulins and infection screen in atypical cases (recalled); Dermographism: dermographometer, positive with an itchy palpable wheal within 10 min; Cholinergic: exercise or warm bath test; Management (guideline stepwise, recalled; via review for CIndU): Avoid triggers where possible; Second-generation non-sedating H1 antihistamine (cetirizine, loratadine, fexofenadine, bilastine), up-dosed to 4 times the standard dose if needed; Omalizumab (off-label in CIndU) for refractory symptomatic dermographism, cold or cholinergic urticaria; Cold urticaria: carry an adrenaline auto-injector if there has been a systemic reaction; never swim alone in cold water; Delayed pressure urticaria responds poorly to antihistamines; short steroid courses or other options; Avoid long-term systemic steroids;",
age: "All ages (often young adults)", specs: ["derm","medicine"],
keywords: ["chronic inducible urticaria","physical urticaria","symptomatic dermographism","cold urticaria ice cube test TempTest","cholinergic urticaria exercise heat","delayed pressure urticaria","solar urticaria aquagenic","provocation testing urticaria","second generation antihistamine up-dosing four times","omalizumab inducible urticaria","cold water swimming anaphylaxis","EAACI GA2LEN urticaria guideline 2022"],
related: ["urticaria","hereditary-angioedema","anaphylaxis-adult","anaphylaxis-child","mastocytosis","chilblains","cryoglobulinaemic-vasculitis","raynaud-phenomenon","antihistamine-overdose","photodermatoses"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Wheals that reliably follow scratching, cold, heat/exercise, pressure, sunlight or water are chronic inducible urticaria — confirm with standardised provocation tests (ice cube/TempTest, dermographometer), skip routine blood tests, advise trigger avoidance, treat with non-sedating antihistamines up-dosed to four times standard and then omalizumab, and give an adrenaline auto-injector plus cold-water safety advice in cold urticaria with systemic reactions.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Dermographism.</p></div>
<div><h4>Danger</h4><p>Cold water.</p></div>
<div><h4>Test</h4><p>Provocation.</p></div>
<div><h4>Labs</h4><p>Not routine.</p></div>
<div><h4>Step 1–2</h4><p>H1 up to ×4.</p></div>
<div><h4>Step 3</h4><p>Omalizumab.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan's cold climate, cold urticaria and chilblains may be confused — an ice cube test in clinic distinguishes them; cetirizine is on the essential medicines list, and omalizumab requires referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~20–30% of chronic urticaria; long-lasting ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mast cell activation by physical stimulus, possibly autoallergic IgE.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Omalizumab use off-label.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Wheals/angioedema at trigger site; systemic reactions in cold urticaria.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Chronic spontaneous urticaria, urticarial vasculitis, mastocytosis, chilblains, HAE.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Provocation tests; cryoglobulins in cold urticaria if atypical.</li></ul>
` },

{ id: "staging", title: "Inducible urticaria tool", html: `
<p>Tick features: the tool suggests subtype and treatment step.</p>
<div class="calc" data-calc="cinducalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Avoidance, antihistamines, omalizumab.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cetirizine")}; loratadine; fexofenadine; omalizumab; adrenaline auto-injector.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: weight-based antihistamines.</li><li>Pregnancy: loratadine/cetirizine preferred.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Collapse after cold lake swim", "Cold urticaria with anaphylaxis — auto-injector, no cold swimming"],["Dermographism uncontrolled on 4× cetirizine", "Omalizumab referral"],["Deep painful swellings after carrying bags", "Delayed pressure urticaria"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anaphylaxis (cold), poor quality of life.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Urticaria control test; threshold testing.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Wheals with a trigger", [F.s("Identify trigger"), F.a, F.d("Provocation positive?"), F.b([["Yes", F.e("CIndU — avoid, H1 ×4, omalizumab")], ["No", F.e("Chronic spontaneous urticaria pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ordering large blood panels", "Waste", "Provocation tests"],["Sedating antihistamines", "Drowsiness", "Second-generation"],["No cold-water advice", "Drowning", "Counsel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest CIndU?", "Symptomatic dermographism.")}
${qa("Intern/MO", "Cold urticaria test?", "Ice cube/TempTest 5 min.")}
${qa("Specialist", "Max antihistamine dose?", "Four times standard.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Zuberbier T et al. International urticaria guideline (Allergy 2022) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34536239/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">CIndU research (Frontiers Allergy 2024) (via search summary). <a href="https://www.frontiersin.org/articles/10.3389/falgy.2024.1487831/full" target="_blank" rel="noopener">Frontiers</a></li>
<li id="ref-3">CIndU treatment review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10655015/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Guideline, testing, treatment", "<span class='warn'>Search summary</span>", "Guideline, reviews"],["Up-dosing, delayed pressure", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cinducalc"]], "qc")}
` }
]
});
