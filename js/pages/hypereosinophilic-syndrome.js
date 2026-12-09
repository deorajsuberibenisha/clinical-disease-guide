/* Hypereosinophilic syndrome (HES). NEW disease (batch N-93, 9 Dec 2026). Related: strongyloidiasis, worms-child, eosinophilic-oesophagitis, vasculitis-adult.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: prednisolone 5/20 mg, methylprednisolone 500 mg injection listed; imatinib not checked.
   Merck Manual Professional, Hypereosinophilic syndrome (read directly 9 Dec 2026: traditional definition eosinophils > 1500/µL for
   ≥ 6 months with organ dysfunction; alternative — > 1500/µL on ≥ 2 occasions ≥ 2 weeks apart with organ damage; treatment may be
   needed sooner; clonal (FIP1L1::PDGFRA — more often males, responds to low-dose imatinib; PDGFRB, FGFR1, PCM1-JAK2, ETV6-ABL1), lymphocytic
   variant, idiopathic (HE-US, age 20–50 mostly); organs — heart (endomyocardial fibrosis, mural thrombi, heart failure), lungs, spleen,
   skin (> 50%: angioedema, pruritus, rashes), nervous system (> 50%: emboli, encephalopathy, neuropathy), GI; very high counts
   (> 100 000/µL) can occlude vessels; evaluate organ damage — chemistry incl. liver enzymes, CK, troponin, echo, imaging; FISH/PCR for
   fusion genes; T-cell clonality; emergency — high-dose glucocorticoids (prednisone 1 mg/kg to methylprednisolone 1 g), repeat daily if
   eosinophils fall ≥ 50% in 24 h; consider Strongyloides before high-dose steroids (hyperinfection); otherwise prednisone 60 mg (or
   1 mg/kg) test dose; symptomatic — continue 2 weeks then taper; imatinib for FIP1L1::PDGFRA; hydroxyurea, interferon alfa, etoposide,
   cladribine; mepolizumab for idiopathic HES ≥ 6 months). Second source: none read (1 source). */
registerPage({
id: "hypereosinophilic-syndrome",
title: "Hypereosinophilic Syndrome (HES)",
subtitle: "A persistently very high eosinophil count (a type of white cell) that damages organs — especially the heart, lungs, nerves and skin. Common causes of eosinophilia such as worms, allergies and drugs must be ruled out first. Some forms are caused by a gene change in the bone marrow and respond very well to a targeted tablet (imatinib). Steroids control most others.",
age: "Adults mostly 20–50; any age", specs: ["medicine", "onc", "cardio"],
keywords: ["hypereosinophilic syndrome", "HES", "hypereosinophilia", "eosinophilia organ damage", "FIP1L1-PDGFRA", "imatinib eosinophilia", "endomyocardial fibrosis", "Loeffler endocarditis", "mepolizumab", "high eosinophil count"],
related: ["strongyloidiasis", "worms-child", "eosinophilic-oesophagitis", "vasculitis-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Eosinophils above 1.5 ×10⁹/L on two occasions at least 2 weeks apart, with organ damage and no secondary cause = hypereosinophilic syndrome (Merck).${r(1)} Life-threatening organ involvement needs high-dose steroids at once — but think of Strongyloides first, because steroids can trigger fatal hyperinfection. Test for FIP1L1::PDGFRA: imatinib works.</p>
<div class="glance">
<div><h4>Count</h4><p>&gt; 1.5 ×10⁹/L, persistent.</p></div>
<div><h4>Plus</h4><p>Organ damage.</p></div>
<div><h4>Heart</h4><p>Fibrosis, clots, failure.</p></div>
<div><h4>First</h4><p>Exclude worms, drugs.</p></div>
<div><h4>Steroid</h4><p>Prednisone 1 mg/kg.</p></div>
<div><h4>Gene</h4><p>PDGFRA → imatinib.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Exclude worm infection first, and consider Strongyloides before high-dose steroids (Merck warns of fatal hyperinfection). NEML lists prednisolone and methylprednisolone; fusion-gene testing and imatinib need referral.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type (Merck)", "Feature"], [
["Clonal / myeloproliferative (FIP1L1::PDGFRA etc.)", "Often men; anaemia, high tryptase and B12; endomyocardial fibrosis; imatinib-responsive"],
["Lymphocytic variant", "Clonal T cells; skin disease; risk of T-cell lymphoma"],
["Idiopathic", "Ages 20–50 mostly; no cause found"],
["Organ involvement", "Heart, lungs, spleen, skin (> 50%), nervous system (> 50%), gut (> 40%)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("HES", [F.s("Persistent eosinophil overproduction"), F.a, F.e("Eosinophils enter tissues, release toxic granules"), F.a, F.b([["Heart", F.e("Fibrosis, mural thrombus, failure")], ["Nerves/brain", F.e("Emboli, neuropathy")], ["Skin, lungs", F.e("Rash, angioedema, infiltrates")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>One source read (Merck). The 6-month duration rule is traditional; Merck accepts 2 counts ≥ 2 weeks apart so treatment is not delayed.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Breathlessness, heart failure, palpitations", "Merck"],
["Cough, wheeze, lung infiltrates", "Merck"],
["Itchy rash, hives, angioedema", "Merck"],
["Stroke-like events, confusion, numb feet", "Merck"],
["Abdominal cramps, diarrhoea", "Merck"],
["Clots", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Worm infection (Strongyloides, others)", "Stool, serology — see strongyloidiasis, worms-child"],
["Drug reaction", "New medicine; rash, fever"],
["Allergy, asthma, eczema", "Atopic history"],
["Eosinophilic granulomatosis with polyangiitis", "Asthma, vasculitis — see vasculitis-adult"],
["Lymphoma, leukaemia", "Blood film, marrow"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why (Merck)"], [
["FBC and film, repeat ≥ 2 weeks", "Persistent eosinophilia"],
["Stool microscopy, Strongyloides serology", "Exclude parasites"],
["Liver enzymes, CK, troponin", "Organ damage"],
["ECG, echocardiogram", "Heart involvement"],
["Chest imaging, lung function", "Lung involvement"],
["Tryptase, B12", "Clonal clues"],
["FISH/PCR for FIP1L1::PDGFRA; T-cell clonality; marrow", "Subtype"]])}
` },

{ id: "staging", title: "HES helper", html: `
<p>Enter the count and features; the tool checks HES criteria and gives emergency steroid guidance (Merck).</p>
<div class="calc" data-calc="hesplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Emergency</b> (organ-threatening): high-dose glucocorticoid at once — prednisone 1 mg/kg up to methylprednisolone 1 g; repeat daily if eosinophils fall ≥ 50% in 24 h, otherwise change treatment (Merck).${r(1)}</li>
<li><b>Strongyloides</b>: consider before high-dose steroids — hyperinfection can be fatal (Merck).</li>
<li><b>Non-urgent</b>: prednisone 60 mg (or 1 mg/kg) test dose; if symptomatic, continue 2 weeks then taper (Merck).</li>
<li><b>FIP1L1::PDGFRA</b>: low-dose imatinib (Merck).</li>
<li>Steroid-sparing: hydroxyurea, interferon alfa; mepolizumab for idiopathic HES ≥ 6 months (Merck).</li>
<li>Treat organ damage, such as heart failure (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose / use", "Source"], [
["Prednisone / " + dr("prednisolone"), "1 mg/kg (or 60 mg) daily; 2 weeks then taper", "Merck (1 source)"],
["Methylprednisolone", "Up to 1 g IV in emergencies", "Merck"],
["Imatinib", "Low dose for FIP1L1::PDGFRA", "Merck"],
["Hydroxyurea, interferon alfa", "Steroid-sparing", "Merck"],
["Mepolizumab", "Idiopathic HES", "Merck"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["People from worm-endemic areas", "Exclude Strongyloides before steroids (Merck)"],
["Men with high tryptase/B12", "Think PDGFRA fusion (Merck)"],
["Very high counts (&gt; 100 ×10⁹/L)", "Vessel occlusion risk — emergency (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Eosinophils 25 ×10⁹/L, new heart failure", "Emergency steroids (consider Strongyloides), echo, haematology"],
["Eosinophils 2 ×10⁹/L, itchy, farmer", "Stool, Strongyloides serology; treat any worm infection first"],
["Man, high B12 and tryptase, splenomegaly", "FIP1L1::PDGFRA — imatinib"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Endomyocardial fibrosis, heart failure", "Merck"],
["Mural thrombi, emboli, stroke", "Merck"],
["Neuropathy, encephalopathy", "Merck"],
["Progression to leukaemia or T-cell lymphoma", "Merck"],
["Strongyloides hyperinfection on steroids", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular eosinophil counts and organ checks (troponin, echo) while on treatment (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Activated eosinophils in hypereosinophilic syndrome", src: "images/hes-eosinophils.jpg", mod: "Peripheral blood smear (×100 objective)", ctx: "Idiopathic hypereosinophilic syndrome", loc: "Blood film", find: "Several eosinophils with orange granules, some with cytoplasmic clearing and abnormal nuclei, among red cells", interp: "Activated, dysplastic eosinophils in HES", by: "NIAID (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Activated_Eosinophils_in_Idiopathic_Hypereosinophilic_Syndrome_(9125007255).jpg", lic: "CC BY 2.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Eosinophils &gt; 1.5", [F.d("Organ-threatening?"), F.a, F.b([["Yes", F.e("Steroids now; consider Strongyloides")], ["No", F.s("Find cause: worms, drugs, allergy")]]), F.a, F.d("Persistent + organ damage, no cause?"), F.a, F.b([["Yes", F.e("HES: fusion gene tests")], ["No", F.ok("Treat cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Steroids without thinking of Strongyloides", "Fatal hyperinfection", "Test/treat first (Merck)"],
["Ignoring the heart", "Silent fibrosis", "Troponin, echo (Merck)"],
["Missing PDGFRA", "Imatinib-curable disease untreated", "Test (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Count defining hypereosinophilia?", "&gt; 1.5 ×10⁹/L (1500/µL) (Merck).")}
${qa("Intern/MO", "Infection to exclude before high-dose steroids?", "Strongyloides (Merck).")}
${qa("Specialist", "Drug for FIP1L1::PDGFRA HES?", "Low-dose imatinib (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Hypereosinophilic syndrome. <a href="https://www.merckmanuals.com/professional/hematology-and-oncology/eosinophilic-disorders/hypereosinophilic-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; NEML prednisolone, methylprednisolone"],
["Merck", "<span class='pass'>Read directly</span>", ""],
["Steroid doses", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "hesplan"]], "qc")}` }
]
});
