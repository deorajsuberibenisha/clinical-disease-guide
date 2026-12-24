/* Allergen immunotherapy (desensitisation) — NEW (batch N-327, 22 Dec 2026). Related: allergic-rhinitis, allergic-conjunctivitis, asthma-adult, asthma-child, insect-stings, anaphylaxis-adult, allergy-testing, pollen-food-syndrome, eczema, exercise-induced-anaphylaxis. Sources (search summaries): Agache I et al. EAACI Guidelines on allergen immunotherapy: HDM-driven allergic asthma (Allergy 2019;74:855–873 — HDM SLIT tablets add-on adults controlled/partly controlled; SCIT adults and children; SLIT drops children; patient selection key); ARIA-EAACI pocket guide (AIT for rhinitis uncontrolled despite optimal adherent therapy); EAACI AIT user's guide (paediatric; venom anaphylaxis candidates; PubMed 32436290); PMC8190541. Testing, duration, contraindications, administration safety recalled, marked. Calculator: aitcalc. */
registerPage({
id: "allergen-immunotherapy",
title: "Allergen immunotherapy (desensitisation)",
subtitle: "Subcutaneous (SCIT) or sublingual (SLIT) allergen extracts that modify the immune response in IgE-mediated allergy (recalled). Indications (via search summary; ARIA-EAACI): Allergic rhinitis uncontrolled despite optimal adherent medication; EAACI 2019 house dust mite asthma guideline: SLIT tablets as add-on for adults with controlled or partly controlled HDM asthma; SCIT for adults and children; Venom anaphylaxis is a strong indication; Recalled: Confirm sensitisation that matches symptoms (skin test or specific IgE); Treat for 3–5 years; Contraindications: uncontrolled or severe asthma (FEV1 < 70%), active autoimmune disease or cancer, pregnancy initiation; beta-blockers are relative; SCIT is given in a clinic with 30–60 min observation and adrenaline available; SLIT: first dose supervised, then at home;",
age: "Children ≥ 5 years and adults", specs: ["medicine","ent","resp"],
keywords: ["allergen immunotherapy","desensitisation","subcutaneous immunotherapy SCIT","sublingual immunotherapy SLIT","house dust mite tablet","allergic rhinitis uncontrolled","venom immunotherapy","grass pollen immunotherapy","3 years treatment","uncontrolled asthma contraindication","systemic reaction observation 30 minutes","ARIA EAACI"],
related: ["allergic-rhinitis","allergic-conjunctivitis","asthma-adult","asthma-child","insect-stings","anaphylaxis-adult","allergy-testing","pollen-food-syndrome","eczema","exercise-induced-anaphylaxis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">For allergic rhinitis (± asthma) that stays troublesome despite adherent optimal medication, with proven sensitisation to a matching allergen such as house dust mite or grass pollen — or after venom anaphylaxis — consider allergen immunotherapy: SLIT tablets/drops at home or SCIT injections in clinic, for 3–5 years, only once asthma is controlled, with adrenaline and observation available.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Uncontrolled AR.</p></div>
<div><h4>Proof</h4><p>Matching IgE.</p></div>
<div><h4>Routes</h4><p>SLIT, SCIT.</p></div>
<div><h4>Duration</h4><p>3–5 years.</p></div>
<div><h4>Venom</h4><p>Strong indication.</p></div>
<div><h4>Stop</h4><p>Uncontrolled asthma.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, allergen immunotherapy is not widely available; house dust mite allergy is common — focus on optimal medication and refer selected patients abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Only disease-modifying allergy treatment (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Induces regulatory T cells, IgG4 blocking antibodies, reduced Th2 response.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Asthma as primary indication; SLIT vs SCIT.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Candidates: seasonal/perennial rhinitis, conjunctivitis, allergic asthma.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Non-allergic rhinitis, irrelevant sensitisation, chronic rhinosinusitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin prick/specific IgE, component testing, spirometry.</li></ul>
` },

{ id: "staging", title: "AIT tool", html: `
<p>Enter details: the tool checks eligibility.</p>
<div class="calc" data-calc="aitcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Select, start, monitor, complete.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Allergen extracts; ${dr("cetirizine")}; ${dr("adrenaline_im")} for reactions; ${dr("montelukast")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: do not start; may continue maintenance.</li><li>Children ≥ 5 years: may prevent asthma onset (recalled).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["FEV1 60%, uncontrolled asthma", "Defer AIT; control asthma"],["Oral itching on SLIT", "Common local reaction; continue"],["Systemic reaction to SCIT", "Adrenaline; review dosing"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Local reactions, systemic reactions, rarely anaphylaxis, EoE with SLIT.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual review of benefit; stop if no benefit at 1–2 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Troublesome allergic rhinitis", [F.s("Optimal adherent medication"), F.a, F.d("Still uncontrolled + matching sensitisation?"), F.b([["Yes", F.e("AIT (SLIT/SCIT) 3–5 y")], ["No", F.e("Continue medication")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["AIT with uncontrolled asthma", "Severe reactions", "Control first"],["Treating positive test without symptoms", "No benefit", "Match history"],["Stopping at 1 year", "Loss of benefit", "3–5 years"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two routes?", "SCIT and SLIT.")}
${qa("Intern/MO", "Duration?", "3–5 years.")}
${qa("Specialist", "Key contraindication?", "Uncontrolled asthma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAACI AIT HDM asthma guideline (via search summary). <a href="https://eaaci.org/guidelines-position-papers/eaaci-guidelines-on-allergen-immunotherapy-house-dust-mite-driven-allergic-asthma/" target="_blank" rel="noopener">EAACI</a></li>
<li id="ref-2">EAACI AIT user's guide (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32436290/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">ARIA-EAACI AIT guidance (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8190541/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indications", "<span class='warn'>Search summary</span>", "EAACI/ARIA"],["Duration, contraindications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "aitcalc"]], "qc")}
` }
]
});
