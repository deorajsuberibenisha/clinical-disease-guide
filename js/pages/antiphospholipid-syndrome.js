/* Antiphospholipid syndrome. NEW disease (batch N-49, 6 Dec 2026).
   Sources read directly: Bhutan STG 2024 (pre-eclampsia risk factors: "Autoimmune disease (SLE, antiphospholipid syndrome)" listed as
   HIGH risk). NEML 2025 (warfarin 1/3/5 mg, heparin 5000 IU/mL, enoxaparin, aspirin 75 mg EC, hydroxychloroquine 200 mg,
   methylprednisolone 500 mg). Merck Manual Professional, Antiphospholipid Syndrome (Jul 2025: definitions of pregnancy morbidity; repeat
   antibody tests at least 12 weeks apart; warfarin INR 2–3 indefinitely after thrombosis; DOACs not for arterial thrombosis or
   triple-positive patients; aspirin + warfarin or INR 3–4 after arterial events has weak evidence; heparin + low-dose aspirin in
   pregnancy, heparin continued 6 weeks postpartum; catastrophic APS ≥ 3 organs, glucocorticoids + anticoagulation + plasma exchange
   and/or IVIG, rituximab or eculizumab if refractory; 2023 ACR/EULAR classification criteria). Tektonidou MG et al. Evidence review for
   the EULAR recommendations for APS in adults. RMD Open 2019;5:e000924. doi 10.1136/rmdopen-2019-000924 (Crossref-verified; PMC6525610
   full text read: high-risk profile = lupus anticoagulant, double/triple positivity or persistently high titres; low-dose aspirin
   protective in high-risk carriers; in SLE thrombosis 4% on aspirin vs 33% without; INR 3–4 no better than INR 2–3; TRAPS: 12%
   thrombosis on rivaroxaban vs 0% on warfarin in triple-positive patients; aspirin + heparin better than aspirin alone in obstetric APS,
   live births about 82.6%). */
registerPage({
id: "antiphospholipid-syndrome",
title: "Antiphospholipid Syndrome (APS)",
subtitle: "An autoimmune clotting disorder: antibodies against phospholipid-binding proteins cause blood clots in veins or arteries and pregnancy loss. Diagnosis needs a clinical event plus antibodies that stay positive 12 weeks apart. Treatment is long-term warfarin after a clot, and heparin with low-dose aspirin in pregnancy.",
age: "Adults, mostly young and middle-aged; often with SLE", specs: ["rheum", "medicine", "obg"],
keywords: ["antiphospholipid syndrome", "APS", "antiphospholipid antibodies", "lupus anticoagulant", "anticardiolipin", "anti-beta2 glycoprotein", "Hughes syndrome", "recurrent miscarriage", "recurrent pregnancy loss", "catastrophic APS", "CAPS", "thrombophilia", "livedo reticularis", "triple positive"],
related: ["sle-adult", "vte-adult", "stroke-adult", "miscarriage-preg", "preeclampsia-preg", "itp"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">APS is an autoimmune disease in which persistent antiphospholipid antibodies cause venous or arterial thrombosis or pregnancy complications (Merck; EULAR review).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Antibodies</h4><p>Lupus anticoagulant, anticardiolipin, anti-β2-glycoprotein I — positive twice, ≥ 12 weeks apart (Merck).</p></div>
<div><h4>Clinical events</h4><p>Venous clot, arterial clot (stroke), pregnancy loss or early severe pre-eclampsia.</p></div>
<div><h4>After a clot</h4><p>Warfarin, INR 2–3, usually indefinitely (Merck; EULAR review).</p></div>
<div><h4>Avoid</h4><p>DOACs (rivaroxaban etc.) if triple-positive or arterial clot (Merck; TRAPS).</p></div>
<div><h4>Pregnancy</h4><p>Heparin + low-dose aspirin; heparin for 6 weeks after delivery (Merck).</p></div>
<div><h4>Emergency</h4><p>Catastrophic APS: ≥ 3 organs within days — ICU care.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 lists APS (with SLE) as a <b>high-risk factor for pre-eclampsia</b>. NEML has <b>warfarin</b> 1, 3 and 5 mg, <b>heparin</b> 5000 IU/mL, <b>enoxaparin</b>, <b>aspirin 75 mg</b>, <b>hydroxychloroquine</b> 200 mg and <b>methylprednisolone</b> 500 mg. Antibody tests (especially lupus anticoagulant) may need referral to JDWNRH or a lab outside the country — send samples <b>before</b> starting anticoagulation where possible. The only DOAC on the NEML is apixaban (2.5 mg tablet, national and regional referral hospitals), but DOACs should be avoided in high-risk APS. Eculizumab is not on the NEML.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
<p>Antiphospholipid antibodies make blood more likely to clot. APS can occur on its own (primary APS) or with another autoimmune disease, most often SLE (Merck).${r(2)} Many people have these antibodies without any clot ("carriers"); the risk depends on the antibody pattern (EULAR review).${r(3)}</p>
${tbl(["Term", "Meaning"], [
["Thrombotic APS", "Venous, arterial or small-vessel clot plus persistent antibodies"],
["Obstetric APS", "Pregnancy morbidity plus persistent antibodies"],
["High-risk antibody profile", "Lupus anticoagulant, OR double or triple positivity, OR persistently high titres (EULAR review)"],
["Triple positive", "All three antibody types positive — highest risk"],
["Catastrophic APS (CAPS)", "Clots in ≥ 3 organs over a short time, often after infection, surgery or stopping anticoagulation (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("APS", [F.s("Persistent antiphospholipid antibodies"), F.a, F.e("Activate endothelium, platelets, complement"), F.a, F.d("Pro-thrombotic state"), F.a, F.b([["Veins / arteries", F.e("DVT, PE, stroke, MI")], ["Placenta", F.e("Pregnancy loss, pre-eclampsia, growth restriction")], ["Small vessels", F.e("Kidney, skin; CAPS")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "EULAR evidence review", "This guide"], [
["INR target after arterial clot", "INR 2–3; INR 3–4 or warfarin + aspirin as options (weak evidence)", "INR 3–4 no better than INR 2–3", "INR 2–3; higher target only by specialist"],
["DOACs", "Not for arterial thrombosis or triple positive", "Rivaroxaban: 12% clots vs 0% warfarin (TRAPS)", "Avoid in high-risk APS"],
["Carriers (no event)", "—", "Low-dose aspirin if high-risk profile", "Consider aspirin in high-risk carriers"],
["Classification", "2023 ACR/EULAR criteria", "Earlier criteria", "Use for research; clinical diagnosis by specialist"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Deep vein thrombosis / pulmonary embolism", "Most common venous events"],
["Stroke or TIA in a young person", "Arterial event — think APS"],
["Pregnancy morbidity", "Fetal death ≥ 10 weeks; ≥ 3 unexplained losses before 10 weeks; preterm birth < 34 weeks from severe pre-eclampsia or placental insufficiency (Merck)"],
["Livedo reticularis", "Net-like purple pattern on the skin (see image)"],
["Low platelets", "Mild thrombocytopenia"],
["Heart valve thickening", "Non-infective vegetations"],
["Kidney", "APS nephropathy — hypertension, proteinuria"],
["Clues", "Unexplained prolonged APTT; false-positive syphilis test; SLE"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Inherited thrombophilia", "Family history; specific gene or protein tests"],
["Cancer-associated thrombosis", "Weight loss, older age"],
["Heparin-induced thrombocytopenia", "Platelets fall 5–10 days after heparin"],
["TTP / HUS", "Haemolysis with fragmented red cells, kidney failure"],
["Other causes of pregnancy loss", "Chromosomal, uterine, endocrine"],
["Transient antibodies", "Positive during infection, negative on repeat at 12 weeks"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Notes"], [
["Lupus anticoagulant", "Clotting test; strongest predictor. Anticoagulants interfere — test before starting if possible"],
["Anticardiolipin IgG/IgM", "ELISA; medium–high titres matter"],
["Anti-β2-glycoprotein I IgG/IgM", "ELISA"],
["Repeat after ≥ 12 weeks", "Required to confirm persistence (Merck)"],
["FBC, APTT, creatinine, urine protein", "Baseline; platelets; kidney involvement"],
["ANA, dsDNA, complement", "Look for SLE"],
["Imaging for the event", "Doppler, CT pulmonary angiogram, brain imaging"]])}
` },

{ id: "staging", title: "APS risk and treatment planner", html: `
<p>Choose the antibody pattern and the clinical situation. The tool shows the risk profile and what the sources recommend. Treatment decisions belong with a physician or rheumatologist.</p>
<div class="calc" data-calc="apsplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>After a venous clot</h4>
<ul><li>${dr("heparin_ufh")} or ${dr("enoxaparin")} overlapped with ${dr("warfarin")}; target <b>INR 2–3</b>, usually indefinitely (Merck; EULAR review).${r(2)}${r(3)}</li></ul>
<h4>After an arterial clot (stroke, MI)</h4>
<ul><li>Warfarin INR 2–3. INR 3–4, or warfarin plus low-dose aspirin, are options with weak evidence; the EULAR review found INR 3–4 no better than 2–3. Decide with a specialist.</li>
<li><b>Do not use DOACs</b> after an arterial clot or if triple-positive (Merck; TRAPS trial).</li></ul>
<h4>Carriers without events</h4>
<ul><li>Low-dose ${dr("aspirin")} for a high-risk profile (EULAR review). In SLE with antibodies, thrombosis was 4% on aspirin vs 33% without.</li>
<li>Control other risks: smoking, oestrogen pills, immobility, hypertension.</li>
<li>${dr("hydroxychloroquine")} is used in SLE (see SLE page).</li></ul>
<h4>Pregnancy (obstetric APS)</h4>
<ul><li>Heparin (unfractionated or LMWH) plus low-dose aspirin; continue heparin for <b>6 weeks postpartum</b> (Merck). Aspirin + heparin gave better live-birth rates than aspirin alone (EULAR review).</li>
<li>Warfarin is not used in pregnancy — switch to heparin; obstetric and specialist care.</li>
<li>Watch closely for pre-eclampsia and growth restriction (STG high-risk factor).</li></ul>
<h4>Catastrophic APS</h4>
<ul><li>ICU; anticoagulation with heparin + high-dose glucocorticoids (${dr("methylprednisolone")}) + plasma exchange and/or IVIG; rituximab or eculizumab if refractory (Merck). Treat triggers such as infection.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("warfarin"), "Long-term after thrombosis", "NEML; INR 2–3; not in pregnancy"],
[dr("heparin_ufh"), "Acute; pregnancy; CAPS", "NEML"],
[dr("enoxaparin"), "Acute; pregnancy", "NEML (DH with facilities)"],
[dr("aspirin"), "High-risk carriers; pregnancy", "NEML 75 mg"],
[dr("hydroxychloroquine"), "SLE-associated", "NEML"],
[dr("methylprednisolone"), "CAPS", "NEML 500 mg"],
["DOACs (rivaroxaban, apixaban)", "Avoid in high-risk APS", "Apixaban 2.5 mg on NEML (NRH, RRH); rivaroxaban not on NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Heparin + aspirin; 6 weeks postpartum heparin; high pre-eclampsia risk (STG)"],
["SLE", "Screen for antibodies; aspirin if positive and high risk"],
["Contraception", "Avoid oestrogen-containing pills; use progestogen-only or IUD"],
["Surgery", "Bridge warfarin with heparin; CAPS can follow surgery"],
["Children", "Rare; specialist care"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, 28, third early miscarriage", "Test lupus anticoagulant, anticardiolipin, anti-β2GP1; repeat after 12 weeks"],
["Man, 35, stroke, no risk factors", "Test for APS; if confirmed, warfarin not DOAC"],
["Known APS on warfarin, now pregnant", "Switch to heparin urgently; add low-dose aspirin; refer"],
["APS patient on rivaroxaban, triple positive", "Switch to warfarin (TRAPS)"],
["Fever, kidney failure, confusion, falling platelets in APS", "Possible CAPS — ICU, heparin, steroids, refer"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Recurrent thrombosis", "Especially if anticoagulation stops"],
["Stroke, cognitive impairment", "Arterial disease"],
["Pregnancy loss, pre-eclampsia, preterm birth", "Obstetric APS"],
["Bleeding", "From anticoagulation"],
["Catastrophic APS", "Multi-organ failure; high mortality"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular INR checks on warfarin. Review in pregnancy with obstetrics. Recheck antibodies only if the diagnosis is uncertain. Review bleeding risk at each visit.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Livedo reticularis of the leg", src: "images/aps-livedo.jpg", mod: "Clinical photograph", ctx: "Patient with a skin finding linked to vascular disease", loc: "Lower leg", find: "Net-like, mottled purple-red pattern across the skin of the leg", interp: "Livedo reticularis — a skin clue seen in APS, though also in other conditions", by: "Nantsupawat T et al.", page: "https://commons.wikimedia.org/wiki/File:Livedo_reticularis_of_left_leg.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected APS", [F.d("Clot or pregnancy morbidity + positive antibody?"), F.a, F.e("Repeat antibodies after ≥ 12 weeks"), F.a, F.d("Still positive?"), F.a, F.b([["No", F.ok("Not APS — treat the event")], ["Yes", F.s("APS")]]), F.a, F.b([["Clot", F.e("Warfarin INR 2–3; no DOAC if high risk")], ["Pregnancy", F.e("Heparin + aspirin")], ["≥ 3 organs", F.e("CAPS — ICU")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Diagnosing APS on one positive test", "Antibodies can be transient", "Repeat ≥ 12 weeks"],
["Using a DOAC in triple-positive APS", "More clots (TRAPS)", "Warfarin"],
["Warfarin continued in pregnancy", "Fetal harm", "Switch to heparin"],
["Testing LA on anticoagulants", "False results", "Test before or interpret with lab"],
["Stopping heparin at delivery", "Postpartum clot", "6 weeks postpartum"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the three antiphospholipid antibodies.", "Lupus anticoagulant, anticardiolipin, anti-β2-glycoprotein I.")}
${qa("Intern/MO", "How far apart must positive tests be?", "At least 12 weeks.")}
${qa("Intern/MO", "Target INR after a venous clot in APS?", "2–3.")}
${qa("Specialist", "Why avoid rivaroxaban in triple-positive APS?", "TRAPS: 12% thrombosis vs 0% on warfarin.")}
${qa("Specialist", "Treatment of obstetric APS?", "Heparin + low-dose aspirin, heparin continued 6 weeks postpartum.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (pre-eclampsia risk factors). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Antiphospholipid Syndrome (APS). Updated Jul 2025. <a href="https://www.merckmanuals.com/professional/hematology-and-oncology/thrombotic-disorders/antiphospholipid-syndrome-aps" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Tektonidou MG, Andreoli L, Limper M, et al. Management of thrombotic and obstetric antiphospholipid syndrome: a systematic literature review informing the EULAR recommendations. RMD Open 2019;5:e000924. <a href="https://doi.org/10.1136/rmdopen-2019-000924" target="_blank" rel="noopener">doi:10.1136/rmdopen-2019-000924</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read directly</span>", "APS as pre-eclampsia risk only"],
["Merck APS", "<span class='pass'>Read directly</span>", "Jul 2025"],
["EULAR evidence review", "<span class='pass'>Full text read</span>", "DOI Crossref-verified"],
["Warfarin INR 2–3", "<span class='pass'>2 sources</span>", "Merck + EULAR review"],
["Heparin + aspirin in pregnancy", "<span class='pass'>2 sources</span>", "Merck + EULAR review"],
["Heparin / aspirin doses in mg", "<span class='unv'>Not read</span>", "Use local obstetric protocol"],
["2023 ACR/EULAR criteria text", "<span class='unv'>Not read</span>", "Named by Merck only"],
["Calculator", "<span class='pass'>Tested</span>", "apsplan"]], "qc")}` }
]
});
