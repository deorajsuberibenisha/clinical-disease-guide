/* Sarcoidosis — adults. NEW page (batch N-31, 5 Dec 2026, session f75a768b).
   Source read directly 5 Dec 2026: Merck Manual Professional, Sarcoidosis (Sah, Feb 2025) — epidemiology (20–40 y, slightly more women), triggers,
   non-caseating granulomas, hypercalcaemia via 1,25-vitamin D, pulmonary >90%, constitutional 80%, skin 25%, Löfgren and Heerfordt syndromes,
   CXR staging 0–IV with spontaneous remission (I 60–80%, II 50–65%, III <30%, IV 0%), EBUS-TBNA yield ~90%, TBB in stage I ~50%, screening tests
   (ECG, slit lamp, renal/liver, calcium, 24-h urine calcium, FBC), ACE nonspecific, BAL lymphocytosis >15% / CD4:CD8 >3.5, differential table (TB,
   fungi, lymphoma, hypersensitivity pneumonitis, beryllium/silica, drugs), treatment indications, prednisone 20–40 mg/day, response 6–12 weeks,
   maintenance 10–15 mg for 6–9 more months, relapse up to 50%, PJP prophylaxis >20 mg >1 month, bisphosphonate, avoid calcium/vit D until urine and
   serum calcium normal, methotrexate 10–15 mg/week 6-month trial + folic acid 1 mg/day + HBV/HCV test, monitoring every 2–4 weeks then 6–12 weeks,
   hydroxychloroquine (skin, hypercalcaemia, arthralgia; annual eye exam), infliximab after TB screen, ICD/pacemaker for cardiac. Bhutan STG: sarcoidosis
   only listed as a cause of splenomegaly. ATS 2020 diagnosis guideline cited by Merck — not read directly. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "sarcoidosis",
title: "Sarcoidosis — Adults",
subtitle: "Bilateral hilar nodes, cough, skin or eye disease with non-caseating granulomas: in Bhutan exclude TB first — many need no treatment, prednisolone when organs are threatened",
age: "Adult", specs: ["medicine", "resp", "rheum"],
keywords: ["sarcoidosis", "sarcoid", "bilateral hilar lymphadenopathy", "BHL", "non-caseating granuloma", "Lofgren syndrome", "Löfgren", "Heerfordt", "uveoparotid fever", "lupus pernio", "erythema nodosum", "serum ACE", "hypercalcaemia granuloma", "cardiac sarcoidosis", "EBUS"],
related: ["tb-adult", "ild-adult", "lymphnode-adult", "uveitis", "calcium-adult", "bells-palsy-adult", "cardiomyopathy-adult", "lung-cancer-adult", "leukaemia-lymphoma"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Sarcoidosis is an inflammatory disease of unknown cause that forms non-caseating granulomas, most often in the lungs and lymph nodes, but in any organ. Most patients have no symptoms at diagnosis and remit without treatment ${r(1)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Bilateral hilar lymphadenopathy on chest X-ray, cough, breathlessness, erythema nodosum, uveitis, high calcium; age 20–40 ${r(1)}.</p></div>
<div><h4>Confirm</h4><p>Biopsy (lymph node, skin, EBUS) showing non-caseating granulomas, and exclusion of TB, fungi and lymphoma ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Only if symptoms worsen or organs are threatened (heart, eye, brain, kidney, calcium): prednisolone 20–40 mg/day ${r(1)}.</p></div>
<div><h4>Screen</h4><p>ECG, eye (slit lamp), calcium and urine calcium, kidney and liver tests, FBC in everyone ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Tuberculosis is common in Bhutan and gives the same picture (hilar nodes, granulomas, uveitis, erythema nodosum). Granulomas must be sent for AFB stain, TB culture/GeneXpert and fungal stains, and latent TB must be checked before steroids ${r(1)} ${P("tb-adult", "TB — adults")} ${LB.loc()}. EBUS, PET and cardiac MRI are referral-centre tests ${LB.exp("LOCAL AVAILABILITY OF EBUS/PET")}.</p>`)}
` },

{ id: "overview", title: "Who and why", html: `
<ul>
<li>Most common at 20–40 years; slightly more women; most severe in Black American patients ${r(1)}.</li>
<li>Thought to be an exaggerated immune response to an antigen in a genetically susceptible person. Proposed triggers: mycobacterial and Propionibacterium antigens, mould, beryllium and other metals, agricultural/pesticide work ${r(1)}.</li>
<li>Smoking is inversely associated ${r(1)}.</li>
</ul>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Sarcoidosis", [F.s("Unknown antigen in a susceptible host"), F.a, F.s("T cells + macrophages, TNF-α"), F.a, F.s("Non-caseating granulomas along lymphatics"), F.a, F.b([["Most", F.s("Resolve")], ["Some", F.s("Persist / fibrosis")]]), F.a, F.e("Macrophage 1-α hydroxylase → high calcium, urine calcium, stones")])}<p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Serum ACE", "Non-specific — raised in TB, fungi, silicosis, lymphoma, diabetes; useful mainly to check steroid adherence " + r(1)],
["Imaging without symptoms", "Not an indication for steroids " + r(1)],
["Biopsy in Löfgren syndrome", "Usually not needed — unless TB risk factors " + r(1) + "; in a high-TB country most clinicians obtain tissue or TB tests " + LB.loc()]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Organ", "Features " + r(1)], [
["Lungs (>90%)", "Often none; cough, exertional dyspnoea, chest discomfort, crackles uncommon"],
["Constitutional (80%)", "Fatigue, weight loss, low fever — can be a cause of PUO"],
["Skin (25%)", "Erythema nodosum (good sign); plaques, papules; lupus pernio on nose/cheeks (poor sign, with fibrosis)"],
["Eye", "Uveitis, lacrimal gland swelling " + P("uveitis", "Uveitis")],
["Heart", "Heart block, ventricular arrhythmia, sudden death, cardiomyopathy"],
["Nerves", "Facial palsy, other cranial nerves, neuropathy " + P("bells-palsy-adult", "Facial palsy")],
["Calcium / kidney", "Hypercalcaemia, hypercalciuria, stones, nephrocalcinosis, CKD"],
["Liver / spleen / nodes / joints", "Hepatosplenomegaly, nodes, arthritis"]
])}
<h3>Named syndromes ${r(1)}</h3>
<ul><li><b>Löfgren:</b> erythema nodosum + migratory polyarthritis (ankles) + bilateral hilar nodes; self-limited, NSAIDs, low relapse.</li>
<li><b>Heerfordt (uveoparotid fever):</b> parotid swelling, uveitis, fever, ± facial palsy.</li></ul>
<h3>The typical patient</h3>
<p>A 34-year-old woman has 2 months of dry cough and tender red shins; chest X-ray shows bilateral hilar lymphadenopathy, sputum GeneXpert negative, calcium normal, eye exam clear. → Probable Löfgren syndrome (stage I): NSAIDs, TB excluded, review chest X-ray and lung function — no steroid ${r(1)} ${LB.loc()}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Group", "Examples " + r(1)], [
["Mycobacteria", "TB (caseating granulomas, AFB), atypical mycobacteria " + P("tb-adult", "TB")],
["Fungi", "Histoplasma, cryptococcus, aspergillus"],
["Other infection", "Brucellosis, syphilis, cat-scratch (nodes) " + P("brucellosis", "Brucellosis")],
["Cancer", "Hodgkin and non-Hodgkin lymphoma, Castleman " + P("leukaemia-lymphoma", "Lymphoma")],
["Exposure", "Beryllium, silica; hypersensitivity pneumonitis (birds, mouldy hay); drugs (methotrexate, nitrofurantoin, bleomycin)"],
["Autoimmune", "Granulomatosis with polyangiitis, RA, Sjögren; Crohn's"]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ol>
<li><b>Chest X-ray</b> first; HRCT more sensitive (upper-zone, perilymphatic nodules, node enlargement) ${r(1)}.</li>
<li><b>Biopsy</b> the easiest site: skin lesion, peripheral node, conjunctiva; EBUS-TBNA of mediastinal nodes ~90% yield; transbronchial biopsy ~50% in stage I; mediastinoscopy or VATS if needed ${r(1)}.</li>
<li><b>Exclude infection:</b> AFB, TB culture, fungal stains on all tissue; tuberculin test or IGRA early ${r(1)}; sputum GeneXpert ${LB.loc()}.</li>
<li><b>Baseline organ screen (everyone):</b> 12-lead ECG, slit-lamp eye exam, creatinine and liver tests, serum calcium and 24-h urine calcium, FBC ${r(1)}.</li>
<li><b>Severity:</b> spirometry and DLCO (restriction, low DLCO later), 6-minute walk ${r(1)}.</li>
<li>Echo/Holter if palpitations or syncope; cardiac MRI/PET for suspected heart disease; brain MRI for neuro symptoms ${r(1)}.</li>
</ol>
` },

{ id: "staging", title: "Sarcoidosis stage and treatment helper", html: `<div class="calc" data-calc="sarcstage"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Who needs treatment ${r(1)}</h3>
<ul><li>Worsening symptoms or limitation of activity; markedly abnormal or falling lung function; worrying imaging (cavities, fibrosis, pulmonary hypertension).</li>
<li>Heart, nervous system or eye involvement; renal or hepatic failure; moderate–severe hypercalcaemia; disfiguring skin or joint disease.</li></ul>
<p>Asymptomatic or mild disease: no treatment, monitor ${r(1)}.</p>
<h3>Treatment ${r(1)}</h3>
<ul>
<li>Erythema nodosum, joint pain (Löfgren): NSAID such as ${dr("ibuprofen")}.</li>
<li>${dr("prednisolone")} 20–40 mg once daily (alternate-day regimens possible); higher for severe heart/brain disease. Reassess at 6–12 weeks; taper to 10–15 mg/day and continue 6–9 more months if improving. Relapse up to 50% — monitor every 3–6 months.</li>
<li>Steroid > 20 mg/day for > 1 month: PJP prophylaxis (${dr("cotrimoxazole")}); bone protection with ${dr("alendronate")}. Avoid calcium/vitamin D until serum and 24-h urine calcium are normal.</li>
<li>Steroid-sparing: ${dr("methotrexate")} 10–15 mg once weekly for a 6-month trial, with ${dr("folic_acid")} 1 mg daily; test HBV/HCV first; FBC and LFT every 2–4 weeks then 6–12 weeks.</li>
<li>${dr("hydroxychloroquine")} for skin, hypercalcaemia, arthralgia or nodes (eye exam before and yearly). Others: ${dr("azathioprine")}, mycophenolate, leflunomide.</li>
<li>Refractory: infliximab (screen latent TB first). Mild hypercalcaemia: low-calcium diet, fluids, less sun.</li>
<li>Cardiac block/ventricular arrhythmia: pacemaker/ICD as well as drugs. Inhaled steroid for cough from airway disease.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use " + r(1)], [
[dr("prednisolone"), "First line 20–40 mg/day; maintenance 10–15 mg"],
[dr("methotrexate"), "10–15 mg weekly (never daily) + folic acid"],
[dr("hydroxychloroquine"), "Skin, calcium, joints; yearly eye checks"],
[dr("azathioprine"), "Alternative steroid-sparing"],
[dr("cotrimoxazole"), "PJP prophylaxis on > 20 mg prednisolone > 1 month"],
[dr("alendronate"), "Steroid osteoporosis prevention"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Latent or past TB:</b> TB treatment/preventive therapy decision before long steroid or infliximab ${r(1)} ${LB.exp("ISONIAZID PREVENTION BEFORE STEROID — LOCAL TB PROGRAMME")}.</li>
<li><b>Pregnancy:</b> methotrexate is contraindicated ${LB.exp("STANDARD")}.</li>
<li><b>Children:</b> rare; under 4 years with arthritis, rash and uveitis think Blau syndrome ${r(1)}.</li>
<li><b>Older men:</b> more hypercalcaemia ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Granulomas on node biopsy, TB not yet excluded", "Do not start steroid; AFB/culture/GeneXpert; treat as TB if caseation or AFB " + r(1) + " " + LB.loc()],
["Syncope or heart block in known sarcoid", "Cardiac sarcoid — ECG monitoring, echo, cardiology; pacemaker/ICD " + r(1)],
["Calcium 3.2 mmol/L", "Fluids, stop calcium/vitamin D, steroid " + r(1) + " " + P("calcium-adult", "Calcium")],
["Red painful eye on steroids taper", "Uveitis relapse — urgent eye review " + P("uveitis", "Uveitis")]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Pulmonary fibrosis, pulmonary hypertension, respiratory failure; arrhythmia and sudden death; blindness; stones and CKD; steroid harm. Prognosis is excellent for limited disease and poor for advanced disease; stage I remits in 60–80%, stage IV never ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Untreated: chest X-ray, spirometry with DLCO, renal/liver tests, calcium, and yearly slit-lamp exam — frequency by severity ${r(1)}.</li><li>After stopping treatment: review every 3–6 months for relapse ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used. Chest X-ray stage I: symmetrical bilateral hilar enlargement.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Hilar nodes / suspected sarcoid", [F.s("CXR ± HRCT"), F.a, F.s("Biopsy easiest site + exclude TB/fungi/lymphoma"), F.a, F.s("Organ screen: ECG, eye, Ca, urine Ca, renal, liver, FBC, PFT"), F.a, F.d("Organ threat or progressive symptoms?"), F.a, F.b([["No", F.s("Observe; NSAID for Löfgren")], ["Yes", F.s("Prednisolone 20–40 mg → taper")]]), F.a, F.e("Refractory/steroid-dependent → methotrexate, HCQ, infliximab")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling granulomas 'sarcoid' without TB tests", "Steroids spread TB", "AFB, culture, GeneXpert, IGRA " + r(1)],
["Steroids for an abnormal X-ray alone", "Harm without benefit", "Treat symptoms/organ threat " + r(1)],
["Giving calcium + vitamin D with steroids", "Hypercalcaemia", "Check serum and urine calcium first " + r(1)],
["Skipping ECG and eye exam", "Missed cardiac/ocular disease", "Screen everyone " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Triad of Löfgren syndrome?", "Erythema nodosum, polyarthritis (ankles), bilateral hilar lymphadenopathy.")}
${qa("Intern/MO", "Why is calcium high in sarcoidosis?", "Granuloma macrophages convert vitamin D to 1,25-dihydroxy vitamin D.")}
${qa("Registrar", "Chance of spontaneous remission in stage I?", "60–80%.")}
${qa("Specialist", "When is PJP prophylaxis needed?", "Prednisone > 20 mg/day for more than a month, or other immunosuppressants.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Sarcoidosis. Feb 2025. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/sarcoidosis/sarcoidosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck sarcoidosis", "<span class='pass'>Read</span>", "Feb 2025"], ["ATS 2020 / ERS 2021 guidelines", "<span class='unv'>Not read</span>", "Cited via Merck only"], ["Bhutan STG", "<span class='pass'>Searched</span>", "No section"]], "qc")}` }
]
});
})();
