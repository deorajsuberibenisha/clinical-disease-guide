/* Systemic sclerosis and other connective tissue diseases (Sjögren, inflammatory myositis, MCTD) — adults. NEW page (batch N-18, 4 Dec 2026).
   Sources read directly 4 Dec 2026 (Merck Manual Professional): 'Systemic sclerosis' (Apr 2026: women ~5×, age 20–50; limited cutaneous/CREST, diffuse,
   sine scleroderma; vinyl chloride, bleomycin etc.; Raynaud + puffy fingers first; sclerodactyly, masklike face, telangiectasia, calcinosis, digital ulcers;
   oesophageal dysfunction in most, Barrett 1/3, pseudo-obstruction, SIBO; ILD common cause of death; PAH (limited); renal crisis first 4–5 y, diffuse,
   anti-RNA pol III, sudden severe hypertension + MAHA, steroids a risk factor; ANA ≥90%, anticentromere (limited), Scl-70 (diffuse), RNA pol III (renal
   crisis, cancer); ACR/EULAR criteria items; baseline PFT, HRCT, echo even without symptoms, then echo + PFT every 1–2 y; avoid corticosteroids;
   skin: methotrexate, MMF etc. modest; PPI high dose, small meals, head up; MMF for ILD (= cyclophosphamide, better tolerated), tocilizumab, nintedanib;
   nifedipine 30–120 mg/day for Raynaud (may worsen reflux), PDE5i/bosentan severe; ACE inhibitor for renal crisis; 10-y survival 92% limited, 65% diffuse);
   'Sjögren syndrome' (Oct 2026: sicca; distal RTA, purpura, neuropathy; ~16-fold NHL risk; 2016 ACR/EULAR score: biopsy focus score ≥1 = 3, anti-SSA/Ro = 3,
   ocular staining ≥5 = 1, Schirmer ≤5 mm/5 min = 1, unstimulated saliva ≤0.1 mL/min = 1; ≥4 + dryness symptom + no exclusions; exclusions: head-neck
   radiation, active HCV, advanced HIV, sarcoidosis, amyloidosis, GVHD, IgG4; treatment preservative-free tears, saliva substitute, sugarless gum, avoid
   anticholinergics, dental care; hydroxychloroquine 5 mg/kg for arthralgia, methotrexate 15–20 mg weekly for arthritis/myositis);
   'Autoimmune myositis' (Apr 2026: symmetric proximal weakness, neck flexors, dysphagia; heliotrope, Gottron; cancer association with DM and necrotizing
   myopathy; CK, MSAs, Jo-1 → ILD; prednisone ~1 mg/kg (max 80), IV methylprednisolone 0.5–1 g ×3–5 d if severe; steroid-sparing agent early; IVIG;
   steroid myopathy has normal CK); 'MCTD' (Oct 2026: overlap SLE/SSc/PM; very high anti-U1 RNP, speckled ANA; dsDNA negative; Raynaud first; hand
   swelling; lungs up to 75%; HCQ/NSAIDs mild, steroids + immunosuppressants moderate–severe, minimise steroids if SSc features; nifedipine/tadalafil).
   Bhutan STG: no entry for these diseases. NEML 2025: nifedipine, methotrexate, hydroxychloroquine, mycophenolate, omeprazole listed; doses per source. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "scleroderma-ctd",
title: "Systemic Sclerosis and Connective Tissue Diseases",
subtitle: "Raynaud + puffy or tight fingers = think scleroderma; screen lungs and heart, check BP (renal crisis), avoid high-dose steroids. Also Sjögren, myositis and MCTD",
age: "Adult", specs: ["rheum", "medicine", "derm", "resp"],
keywords: ["systemic sclerosis", "scleroderma", "CREST", "limited cutaneous", "diffuse cutaneous", "Raynaud", "sclerodactyly", "digital ulcers", "scleroderma renal crisis", "Sjögren syndrome", "dry eyes dry mouth", "sicca", "anti-Ro", "SSA", "dermatomyositis", "polymyositis", "inflammatory myopathy", "Gottron", "heliotrope", "mixed connective tissue disease", "MCTD", "anti-RNP", "anti-Scl-70", "anticentromere"],
related: ["sle-adult", "ra-adult", "vasculitis-adult", "ild-adult", "pulmonary-hypertension", "gerd-adult", "ckd-adult", "htn-adult", "leukaemia-lymphoma", "pmr-gca-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">These autoimmune diseases share Raynaud, joint pain and positive ANA. Systemic sclerosis (SSc) thickens skin and scars the oesophagus, lungs, heart and kidneys. Sjögren dries the eyes and mouth. Myositis weakens proximal muscles. MCTD overlaps all of these ${r(1)} ${r(2)} ${r(3)} ${r(4)}.</p>
<div class="glance">
<div><h4>Suspect SSc</h4><p>Raynaud + puffy fingers, tight skin, digital ulcers, telangiectasia, dysphagia/heartburn, breathlessness ${r(1)}.</p></div>
<div><h4>Screen at diagnosis</h4><p>PFT, chest HRCT and echo even without symptoms; then echo + PFT every 1–2 years ${r(1)}.</p></div>
<div><h4>Renal crisis</h4><p>Sudden severe hypertension ± haemolysis in early diffuse SSc → ACE inhibitor at once ${r(1)}.</p></div>
<div><h4>Avoid</h4><p>High-dose corticosteroids in SSc (trigger renal crisis) ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG has no section on these diseases ${r(5)}. ANA is widely available but specific antibodies (Scl-70, centromere, Ro, RNP, myositis panels), HRCT, PFT and echo are mainly at JDWNRH or need samples sent out ${LB.loc()}. Raynaud is common in the cold; new Raynaud after age 30, or with skin, gut or lung signs, needs this work-up ${LB.exp("AGE 30 CUT-OFF NOT IN SOURCE")}.</p>`)}
` },

{ id: "overview", title: "The diseases", html: `
${tbl(["Disease", "Key features", "Antibodies"], [
["Limited cutaneous SSc (CREST)", "Calcinosis, Raynaud, oEsophageal dysmotility, Sclerodactyly, Telangiectasia; skin distal to elbows/knees + face; slow; pulmonary hypertension " + r(1), "Anticentromere"],
["Diffuse cutaneous SSc", "Proximal skin, rapid; ILD and renal crisis " + r(1), "Scl-70; RNA polymerase III (renal crisis, cancer)"],
["SSc sine scleroderma", "Organ disease without skin thickening " + r(1), "SSc antibodies"],
["Sjögren syndrome", "Dry eyes and mouth, parotid swelling, purpura, neuropathy, distal RTA; lymphoma ~16× " + r(2), "Anti-SSA (Ro)"],
["Inflammatory myositis", "Symmetric proximal weakness, neck flexors, dysphagia; dermatomyositis rash; ILD; cancer link " + r(3), "Jo-1 and other MSAs; ANA up to 80%"],
["MCTD", "Raynaud, swollen hands, arthritis, myositis, oesophageal dysmotility, ILD/PH " + r(4), "Very high anti-U1 RNP; dsDNA negative"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Systemic sclerosis", [F.s("Autoimmunity + genetic/environmental trigger (vinyl chloride, bleomycin, solvents)"), F.a, F.s("Small-vessel damage (Raynaud, capillary dropout) + fibroblast activation"), F.a, F.s("Excess collagen in skin, oesophagus, lungs, heart"), F.a, F.e("Renal artery intimal hyperplasia → renal crisis")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Corticosteroids", "SSc: avoid (renal crisis); myositis: first line at ~1 mg/kg; MCTD: use but minimise if SSc features " + r(1) + " " + r(3) + " " + r(4)],
["SSc-ILD first drug", "Mycophenolate (as effective as cyclophosphamide, better tolerated); tocilizumab alternative; nintedanib added if progressing " + r(1)],
["Hydroxychloroquine in Sjögren", "Used for arthralgia, limited trial support " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h3>Systemic sclerosis ${r(1)}</h3>
<ul>
<li>First: Raynaud, puffy fingers, polyarthralgia; sometimes heartburn, dysphagia or breathlessness.</li>
<li>Skin: tight, shiny, hypo/hyperpigmented; mask face, small mouth; telangiectasia; calcinosis; fingertip ulcers and pitting scars; gum disease ${P("gum-disease", "Gum disease")}.</li>
<li>Gut: dysphagia, reflux, stricture, Barrett (one-third); bloating, diarrhoea (bacterial overgrowth), pseudo-obstruction.</li>
<li>Lungs/heart: exertional dyspnoea (ILD), pulmonary hypertension, pericarditis, arrhythmias.</li>
<li>Kidney: renal crisis — sudden severe hypertension, haemolysis, rising creatinine (first 4–5 years, diffuse disease).</li>
</ul>
<h3>Sjögren ${r(2)}</h3><ul><li>Gritty dry eyes, dry mouth needing water to swallow, dental caries, parotid swelling; purpura, neuropathy, low potassium (distal RTA).</li></ul>
<h3>Myositis ${r(3)}</h3><ul><li>Difficulty rising from a chair, climbing stairs, combing hair, lifting the head; dysphagia; heliotrope eyelid rash, Gottron papules, shawl/V sign in dermatomyositis.</li></ul>
<h3>The typical patient</h3>
<p>A 38-year-old woman has 1 year of white-then-blue fingers in the cold, swollen fingers, now tight skin up to the forearms and chest, heartburn and new breathlessness. BP 190/110, creatinine rising. → Diffuse SSc with renal crisis: start ACE inhibitor now, no high-dose steroid, urgent referral; then HRCT, PFT, echo ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Primary Raynaud", "Young, symmetric, no ulcers, normal nail-fold capillaries, ANA negative " + LB.exp("STANDARD")],
["SLE", "Rash, serositis, cytopenias, dsDNA " + P("sle-adult", "SLE")],
["Rheumatoid arthritis", "Erosive symmetric small-joint arthritis " + P("ra-adult", "RA")],
["Steroid myopathy", "Weakness with normal CK on long-term steroids " + r(3)],
["Hypothyroid myopathy, drugs (statins)", "TSH, drug history " + LB.exp("STANDARD")],
["Dry eyes/mouth from drugs", "Antihistamines, antidepressants, anticholinergics " + r(2)],
["Sjögren mimics (exclusions)", "Head-neck radiation, hepatitis C, advanced HIV, sarcoidosis, amyloid, IgG4 disease " + r(2)]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>ANA (≥90% in SSc; often nucleolar), then anti-Scl-70, anticentromere, anti-RNA polymerase III, anti-U3 RNP ${r(1)}.</li>
<li>Sjögren: anti-SSA/Ro, Schirmer test, ocular staining, salivary flow, lip biopsy ${r(2)}.</li>
<li>Myositis: CK (most specific), aldolase, transaminases, troponin I (heart), myositis antibodies, EMG, MRI, muscle biopsy; screen for cancer in dermatomyositis ${r(3)} ${LB.exp("CANCER SCREEN EXTENT NOT IN SOURCE")}.</li>
<li>MCTD: speckled ANA, very high anti-U1 RNP, anti-Sm and dsDNA negative ${r(4)}.</li>
<li>Baseline in SSc/MCTD: PFT, HRCT (supine and prone), echocardiogram; BP, creatinine, urine, FBC/smear (haemolysis) ${r(1)} ${r(4)}.</li>
<li>Nail-fold capillaries with an ophthalmoscope (dilated loops, dropout) ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "CTD check: Sjögren score and SSc red flags", html: `<div class="calc" data-calc="ctdcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Systemic sclerosis — treat each organ ${r(1)}</h3>
<ul>
<li>Raynaud: keep warm (mittens, hat); ${dr("nifedipine")} long-acting 30–120 mg/day (may worsen reflux); ${dr("sildenafil")}/tadalafil or bosentan for severe; IV prostaglandin for critical ischaemia; treat infected ulcers.</li>
<li>Reflux: small frequent meals, high-dose PPI (${dr("omeprazole")}), bed head up, no lying down for 3 h after meals; dilate strictures ${P("gerd-adult", "GERD")}.</li>
<li>Bacterial overgrowth: antibiotic courses.</li>
<li>ILD: mycophenolate mofetil; tocilizumab; add nintedanib if progressing; lung transplant in selected ${P("ild-adult", "ILD")}.</li>
<li>Pulmonary hypertension: specialist PAH therapy ${P("pulmonary-hypertension", "Pulmonary hypertension")}.</li>
<li>Skin: ${dr("methotrexate")}, mycophenolate (modest benefit); physiotherapy.</li>
<li><b>Renal crisis: ACE inhibitor immediately</b> (e.g. captopril, ${dr("enalapril")}); dialysis if needed ${LB.exp("ACE CHOICE/DOSE NOT IN SOURCE")}.</li>
<li>Avoid high-dose corticosteroids.</li>
</ul>
<h3>Sjögren ${r(2)}</h3>
<ul><li>Preservative-free artificial tears, bedtime ointment; sips of water, sugarless gum, carboxymethylcellulose saliva substitute; meticulous dental care; stop anticholinergic drugs.</li><li>${dr("pilocarpine")} may increase saliva ${LB.exp("PILOCARPINE ORAL USE NOT IN READ TEXT")}.</li><li>Arthralgia: ${dr("hydroxychloroquine")} 5 mg/kg/day; arthritis/myositis: methotrexate 15–20 mg weekly; severe organ disease: steroids/immunosuppressants.</li></ul>
<h3>Myositis ${r(3)}</h3>
<ul><li>${dr("prednisolone")} ~1 mg/kg (max 80 mg) daily; severe (dysphagia, respiratory weakness): ${dr("methylprednisolone")} 0.5–1 g IV daily for 3–5 days.</li><li>Start methotrexate or ${dr("azathioprine")} (or tacrolimus) early to taper steroid within ~6 months; IVIG if dysphagia/respiratory or refractory.</li><li>Speech therapy for swallowing; curtail heavy activity until inflammation settles.</li></ul>
<h3>MCTD ${r(4)}</h3>
<ul><li>Mild: NSAIDs, hydroxychloroquine; moderate–severe: steroids + methotrexate/azathioprine/mycophenolate; Raynaud as above.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("nifedipine"), "Raynaud 30–120 mg/day long-acting " + r(1), "Listed " + r(6)],
[dr("omeprazole"), "SSc reflux, high dose " + r(1), "Listed " + r(6)],
["Mycophenolate mofetil", "SSc-ILD; skin; MCTD " + r(1) + " " + r(4), "Listed " + r(6)],
[dr("methotrexate"), "Skin SSc; arthritis/myositis 15–20 mg weekly " + r(1) + " " + r(2), "Listed " + r(6)],
[dr("hydroxychloroquine"), "Sjögren arthralgia 5 mg/kg; mild MCTD " + r(2) + " " + r(4), "Listed " + r(6)],
[dr("prednisolone"), "Myositis ~1 mg/kg; AVOID high dose in SSc " + r(1) + " " + r(3), LB.exp("NOT CHECKED")],
["Captopril / " + dr("enalapril"), "Scleroderma renal crisis " + r(1), LB.exp("NOT CHECKED")],
["Nintedanib", "Progressive SSc-ILD (specialist) " + r(1), "Not found"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> SSc/MCTD pregnancies need specialist care; anti-Ro mothers — risk of congenital heart block ${LB.exp("NOT IN SOURCE")}.</li>
<li><b>Older adults with new dermatomyositis:</b> look for cancer ${r(3)}.</li>
<li><b>Children:</b> SSc is rare; juvenile dermatomyositis more often acute, with calcinosis ${r(1)} ${r(3)} ${P("jia-child", "JIA")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["SSc patient with BP 200/120, headache, falling platelets", "Renal crisis — ACE inhibitor now, refer; do not give high-dose steroids " + r(1)],
["Myositis with weak swallow and voice, breathless", "Admit; IV methylprednisolone, IVIG, NBM, monitor respiratory function " + r(3)],
["Sjögren patient with persistent parotid swelling, purpura", "Lymphoma risk — specialist review " + r(2)],
["Black, infected fingertip ulcer in winter", "Keep warm, antibiotics, nifedipine, urgent specialist for critical ischaemia " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>SSc: ILD (common cause of death), pulmonary hypertension, heart failure, arrhythmia, renal crisis, Barrett/stricture, malabsorption, aspiration, digital loss ${r(1)}. Sjögren: corneal damage, caries, RTA, lymphoma ${r(2)}. Myositis: aspiration, respiratory failure, ILD, cancer ${r(3)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>SSc: echo and PFT every 1–2 years; BP and creatinine regularly, especially early diffuse disease ${r(1)} ${LB.exp("BP FREQUENCY NOT IN SOURCE")}.</li><li>Myositis: repeat strength examination (steroid myopathy has normal CK) ${r(3)}.</li><li>10-year survival: 92% limited vs 65% diffuse SSc ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Raynaud with skin or organ signs", [F.s("Examine skin, nail-folds, BP; ANA + specific antibodies"), F.a, F.d("BP very high or creatinine rising?"), F.a, F.b([["Yes", F.s("Renal crisis: ACE inhibitor, refer")], ["No", F.s("Classify: limited / diffuse / overlap")]]), F.a, F.s("Baseline PFT, HRCT, echo"), F.a, F.e("Organ-based treatment; avoid high-dose steroid")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Prednisolone 40 mg for SSc skin", "Triggers renal crisis", "Avoid high-dose steroids " + r(1)],
["No lung screen because no breathlessness", "Silent ILD/PH", "PFT, HRCT, echo at diagnosis " + r(1)],
["Calling all weakness on steroids 'myositis flare'", "Steroid myopathy", "Normal CK points to steroid myopathy " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Treatment of scleroderma renal crisis?", "ACE inhibitor promptly; dialysis if needed.")}
${qa("Intern/MO", "What does CREST stand for?", "Calcinosis, Raynaud, oEsophageal dysmotility, Sclerodactyly, Telangiectasia.")}
${qa("Registrar", "Sjögren classification: which two items score 3 each?", "Lip biopsy focus score ≥1 and anti-SSA/Ro.")}
${qa("Specialist", "Antibody associated with myositis + ILD + arthritis + Raynaud?", "Anti-Jo-1 (antisynthetase).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Systemic sclerosis. Last updated Apr 2026. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/autoimmune-rheumatic-disorders/systemic-sclerosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Sjögren syndrome. Last updated Oct 2026 (2016 ACR/EULAR classification criteria).</li>
<li id="ref-3">Merck Manual Professional. Autoimmune myositis (idiopathic inflammatory myopathies). Last updated Apr 2026.</li>
<li id="ref-4">Merck Manual Professional. Mixed connective tissue disease. Last updated Oct 2026.</li>
<li id="ref-5">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (searched: no entry).</li>
<li id="ref-6">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck SSc, Sjögren, myositis, MCTD", "<span class='pass'>Read</span>", "2026"], ["ACE inhibitor choice/dose", "<span class='unv'>Not in source</span>", "Marked"], ["EULAR SSc recommendations full text", "<span class='unv'>Not read</span>", "—"]], "qc")}` }
]
});
})();
