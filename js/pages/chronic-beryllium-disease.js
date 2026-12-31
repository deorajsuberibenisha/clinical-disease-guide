/* Chronic beryllium disease (berylliosis) — NEW (batch N-414, 22 Dec 2026). Related: sarcoidosis, ild-adult, pneumoconiosis-silicosis, occupational-health, occupational-asthma, hypersensitivity-pneumonitis, pulmonary-hypertension, cutaneous-sarcoidosis, long-term-steroid-therapy, hypercalcaemia. Sources (search summaries): StatPearls NBK470364 (diagnostic triad, corticosteroids); Thieme Semin Respir Crit Care Med 2014 (indistinguishable from sarcoidosis, BeLPT, sensitisation vs CBD; PubMed 25398119); Springer chapter (HLA-DPB1 Glu69); Medscape (97% vs 30%); Barna et al. (PMC262453 — prolonged steroids); CDC stacks 3976, 196126, 226053 (exposure removal does not halt disease, lifelong steroids); CCJM 2000. Industries, latency, bystander exposure, symptoms, imaging, PFTs, BAL, complications, steroid-sparing agents, acute form, surveillance recalled, marked. Calculator: berylcalc. */
registerPage({
id: "chronic-beryllium-disease",
title: "Chronic beryllium disease (berylliosis)",
subtitle: "StatPearls, CDC, reviews (via search summary): definitive diagnosis — occupational history, positive beryllium lymphocyte proliferation test (BeLPT) on blood or BAL, and granulomatous inflammation on lung biopsy; clinically and pathologically indistinguishable from pulmonary sarcoidosis — BeLPT separates; confirmed abnormal BeLPT without lung disease = beryllium sensitisation; sensitisation + granulomas = CBD; misdiagnosis as sarcoidosis documented; genetic susceptibility HLA-DPB1 Glu69 (97% of CBD vs 30% controls) — marker, not diagnostic; corticosteroids mainstay (high starting dose for months), prolonged courses for significant symptoms/impairment, possibly lifelong; removal from exposure important but does not halt disease in most. Recalled: exposure — aerospace, electronics, nuclear, dental alloys/technicians, metal machining, ceramics, recycling; latency months to decades (mean ~10 years); also bystander/family exposure; symptoms — exertional dyspnoea, dry cough, fatigue, weight loss, night sweats; skin granulomas; hilar lymphadenopathy and nodules/ground glass on CT; restrictive/mixed PFTs, reduced DLCO; BAL lymphocytosis; complications — pulmonary fibrosis, pulmonary hypertension, cor pulmonale, hypercalciuria/stones; methotrexate, azathioprine as steroid-sparing; oxygen, pulmonary rehab; acute beryllium disease (chemical pneumonitis) after high exposure; workplace surveillance with BeLPT, exposure limits; compensation/notification.",
age: "Adults with occupational exposure", specs: ["resp","medicine"],
keywords: ["chronic beryllium disease","berylliosis","beryllium sensitisation","belpt","beryllium lymphocyte proliferation test","sarcoidosis occupational mimic","dental technician lung disease","granulomatous lung disease metal","hla dpb1 glu69"],
related: ["sarcoidosis","ild-adult","pneumoconiosis-silicosis","occupational-health","occupational-asthma","hypersensitivity-pneumonitis","pulmonary-hypertension","cutaneous-sarcoidosis","long-term-steroid-therapy","hypercalcaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">"Sarcoidosis" in someone who has worked with beryllium (aerospace, electronics, nuclear, metal machining, ceramics, dental alloys) — or lives with such a worker — may be chronic beryllium disease; lung granulomas look identical, so take a detailed job history and request a beryllium lymphocyte proliferation test (BeLPT); remove from exposure, treat significant disease with prolonged corticosteroids (methotrexate as steroid-sparing), and report as an occupational disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Exposure</h4><p>Beryllium.</p></div>
<div><h4>Looks like</h4><p>Sarcoidosis.</p></div>
<div><h4>Test</h4><p>BeLPT.</p></div>
<div><h4>Biopsy</h4><p>Granulomas.</p></div>
<div><h4>Treat</h4><p>Steroids.</p></div>
<div><h4>Report</h4><p>Occupational.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, beryllium exposure is uncommon but possible in imported electronics/metal workshops and dental laboratories; ask every "sarcoidosis" patient about work; BeLPT is unavailable locally, so specialist review abroad may be needed; ${dr("prednisolone")} and ${dr("methotrexate")} are available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>2–16% of exposed workers become sensitised (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Beryllium binds HLA-DP (Glu69) molecules, activating beryllium-specific CD4 T cells that form non-caseating granulomas in lung and skin.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>When to start steroids in mild disease varies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Exertional dyspnoea, dry cough, fatigue, weight loss.</li><li>Crackles; skin nodules.</li><li>Late: fibrosis, pulmonary hypertension.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Sarcoidosis", "No exposure, BeLPT negative, extrapulmonary disease"],["Hypersensitivity pneumonitis", "Antigen exposure, upper-lobe mosaic"],["Silicosis", "Silica exposure, nodules"],["TB", "Caseating granulomas, AFB"],["Hard metal lung disease", "Cobalt exposure"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Occupational history; BeLPT (blood, BAL).</li><li>HRCT; PFTs with DLCO.</li><li>Bronchoscopy with BAL and transbronchial biopsy.</li><li>Calcium, urine calcium; echo if hypoxic.</li></ul>
` },

{ id: "staging", title: "Beryllium tool", html: `
<p>Enter FVC and DLCO with findings: the tool classifies disease and suggests management.</p>
<div class="calc" data-calc="berylcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove from exposure.${r(1,2)}</li><li>Symptomatic or declining function: ${dr("prednisolone")} 20–40 mg/day, taper to lowest effective dose.</li><li>Steroid-sparing: ${dr("methotrexate")}, ${dr("azathioprine")}.</li><li>Oxygen, pulmonary rehabilitation, vaccines.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Long-term steroids: bone protection, glucose, infection risk.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Family members: take-home dust exposure.</li><li>Sensitised without disease: monitor PFTs/CT every 1–3 years.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sarcoid label, dental technician", "BeLPT"],["Worker refuses job change", "Counsel, exposure controls"],["Progressive despite steroids", "Add methotrexate; transplant referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pulmonary fibrosis, pulmonary hypertension, cor pulmonale, kidney stones, steroid toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>PFTs every 6–12 months; CT as needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Granulomatous lung disease", [F.s("Occupational history"), F.a, F.d("Beryllium exposure + BeLPT positive?"), F.b([["Yes", F.e("CBD: remove exposure, steroids if impaired")], ["No", F.e("Sarcoidosis/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No job history", "Misdiagnosed sarcoid", "Ask all"],["Continued exposure", "Progression", "Removal"],["Stopping steroids abruptly", "Relapse, adrenal crisis", "Slow taper"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Disease it mimics?", "Sarcoidosis.")}
${qa("Intern/MO", "Diagnostic blood test?", "Beryllium lymphocyte proliferation test.")}
${qa("Specialist", "Genetic susceptibility marker?", "HLA-DPB1 Glu69.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Berylliosis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK470364/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Beryllium sensitisation and chronic beryllium disease review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25398119/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic triad, BeLPT, Glu69, steroids, exposure removal", "<span class='warn'>Search summary</span>", "StatPearls/reviews/CDC"],["Industries, imaging, complications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "berylcalc"]], "qc")}
` }
]
});
