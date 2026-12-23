/* Systemic sclerosis (scleroderma) — NEW (batch N-187, 22 Dec 2026). Related: scleroderma-ctd, raynaud-phenomenon, ild-adult, pulmonary-hypertension, gerd-adult, achalasia-dysphagia, sle-adult, myositis-adult, ckd-adult, htn-adult, sjogren-syndrome. Sources (search summaries): Del Galdo F, et al. EULAR recommendations for treatment of systemic sclerosis: 2023 update (Ann Rheum Dis 2025;84:29–40; doi 10.1136/ard-2024-226430; UCL eprint 10198752; White Rose 218706/225207; UAB; MDedge): replaces 2017; 22 recommendations across 8 domains (Raynaud, digital ulcers, PAH, renal crisis, skin fibrosis, ILD, GI, musculoskeletal); new — mycophenolate, nintedanib, rituximab, tocilizumab for SSc-ILD; mycophenolate for skin; first-line combination therapy for PAH. 2013 ACR/EULAR classification (skin thickening proximal to MCPs sufficient; score ≥ 9), CCB/PDE5i/iloprost for Raynaud/DU, bosentan prevents new DUs, ACEi for renal crisis, avoid prednisolone &gt; 15 mg (renal crisis risk), PPI, annual echo/PFT, HSCT in selected rapidly progressive dcSSc recalled, marked. Calculator: ssccalc. */
registerPage({
id: "systemic-sclerosis",
title: "Systemic sclerosis (scleroderma)",
subtitle: "Systemic sclerosis is an autoimmune connective tissue disease with vasculopathy, immune activation and fibrosis of skin and internal organs. Limited cutaneous disease affects the distal limbs and face (anti-centromere, late PAH). Diffuse cutaneous disease spreads proximally (anti-Scl-70/topoisomerase, ILD; anti-RNA polymerase III, renal crisis). Nearly all patients have Raynaud phenomenon, often with puffy fingers, digital ulcers, GORD or dysphagia, telangiectasia and calcinosis. Screen early and regularly for ILD (HRCT, PFTs), PAH (echo, DLCO) and BP. EULAR 2023 recommends calcium-channel blockers/PDE5 inhibitors for Raynaud and ulcers, mycophenolate for skin and ILD, nintedanib, rituximab or tocilizumab for ILD, and urgent ACE inhibitors for renal crisis, avoiding high-dose steroids.",
age: "30–50 years, women 4:1", specs: ["rheum","resp","derm","neph","medicine"],
keywords: ["systemic sclerosis","scleroderma","limited cutaneous SSc","diffuse cutaneous SSc","CREST","Raynaud digital ulcers","anti-Scl-70","anti-centromere","anti-RNA polymerase III","scleroderma renal crisis","SSc interstitial lung disease","pulmonary arterial hypertension SSc","modified Rodnan skin score"],
related: ["scleroderma-ctd","raynaud-phenomenon","ild-adult","pulmonary-hypertension","gerd-adult","achalasia-dysphagia","sle-adult","myositis-adult","ckd-adult","htn-adult","sjogren-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">EULAR 2023: 22 recommendations across 8 organ domains;${r(1)} mycophenolate, nintedanib, rituximab, tocilizumab for SSc-ILD;${r(1,2)} ACE inhibitor for renal crisis.${r(3)}</p>
<div class="glance">
<div><h4>First sign</h4><p>Raynaud.</p></div>
<div><h4>Skin</h4><p>Sclerodactyly.</p></div>
<div><h4>Lung</h4><p>ILD, PAH.</p></div>
<div><h4>Kidney</h4><p>Renal crisis.</p></div>
<div><h4>Gut</h4><p>GORD, dysmotility.</p></div>
<div><h4>Screen</h4><p>HRCT, PFT, echo, BP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Any patient with Raynaud, puffy fingers and positive ANA should be checked for lung (crackles, PFT/CT), BP and kidney function and referred to JDWNRH medicine ${LB.loc()}. Teach patients to check BP at home — new hypertension or headache may mean renal crisis needing an ACE inhibitor immediately ${LB.loc()}.</p>${LB.bt()}`)}
<h4>2013 ACR/EULAR classification</h4>
<p>Skin thickening of fingers extending proximal to MCPs = SSc. Otherwise score: puffy fingers (2)/sclerodactyly (4), digital tip ulcers (2)/pitting scars (3), telangiectasia (2), abnormal nailfold capillaries (2), PAH and/or ILD (2), Raynaud (3), SSc antibodies (3); ≥ 9 = SSc ${LB.exp()}.</p>
` },

{ id: "overview", title: "Overview", html: `
<p>Highest mortality of rheumatic diseases; ILD and PAH are the leading causes of death ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Microvascular injury → immune activation → fibroblast activation and collagen deposition; obliterative vasculopathy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Order of ILD therapies and HSCT selection vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Raynaud, puffy fingers, sclerodactyly, digital pitting/ulcers, calcinosis, telangiectasia, microstomia; dysphagia, reflux, bloating, malabsorption; dyspnoea (ILD/PAH); arthralgia, tendon friction rubs; renal crisis (abrupt hypertension, AKI, MAHA).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Primary Raynaud, morphoea, eosinophilic fasciitis, scleredema (diabetes), nephrogenic systemic fibrosis, overlap syndromes (MCTD).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ANA, anti-centromere, anti-Scl-70, anti-RNA polymerase III; nailfold capillaroscopy.</li><li>HRCT and full PFTs (FVC, DLCO) at baseline and regularly; echo + NT-proBNP for PAH; right heart catheter if suspected.</li><li>BP, creatinine, urinalysis; CK; FBC.</li></ul>
` },

{ id: "staging", title: "SSc tool", html: `
<p>Tick items: the tool calculates the 2013 classification score and screening plan.</p>
<div class="calc" data-calc="ssccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Raynaud: warmth, stop smoking; nifedipine/amlodipine; PDE5 inhibitors; IV iloprost for severe.${r(1)}</li><li>Digital ulcers: PDE5i, iloprost; bosentan to prevent new ulcers; wound care.</li><li>Skin: mycophenolate, methotrexate; rituximab; HSCT in selected rapidly progressive dcSSc.${r(1)}</li><li>ILD: mycophenolate, nintedanib, rituximab, tocilizumab, cyclophosphamide.${r(2)}</li><li>PAH: initial combination therapy (ERA + PDE5i).${r(1)}</li><li>Renal crisis: ACE inhibitor urgently (captopril, titrate), avoid prednisolone &gt; 15 mg.</li><li>GI: PPI, prokinetics, treat bacterial overgrowth.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("nifedipine")}; ${dr("amlodipine")}; ${dr("sildenafil")}; ${dr("enalapril")}; ${dr("methotrexate")}; ${dr("cyclophosphamide")}; ${dr("omeprazole")}; mycophenolate, nintedanib, bosentan, iloprost (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: plan in stable disease; avoid in early diffuse disease; ACEi only for renal crisis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["dcSSc patient, BP 190/110, creatinine rising", "Renal crisis — ACE inhibitor, admit"],["Falling DLCO with normal FVC", "Echo/RHC for PAH"],["Necrotic fingertip", "IV iloprost, analgesia, vascular/hand review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ILD, PAH, renal crisis, digital gangrene, malnutrition, arrhythmia, cancer risk.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Skin score, PFT 6–12-monthly, echo yearly, BP regularly, nutrition.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raynaud + puffy fingers / skin thickening", [F.s("ANA, SSc antibodies, capillaroscopy"), F.a, F.d("SSc (score ≥ 9)?"), F.b([["Yes", F.e("Organ screen: HRCT/PFT, echo, BP; treat by domain")], ["No", F.e("Follow up (very early SSc)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["High-dose prednisolone", "Renal crisis", "Avoid &gt; 15 mg"],["No baseline HRCT/PFT", "ILD missed", "Screen at diagnosis"],["Stopping ACEi in renal crisis due to creatinine", "Worse outcome", "Continue/titrate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Earliest symptom?", "Raynaud phenomenon.")}
${qa("Intern/MO", "Treatment of renal crisis?", "ACE inhibitor.")}
${qa("Specialist", "Antibody linked to ILD?", "Anti-Scl-70 (topoisomerase I).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Del Galdo F, et al. EULAR recommendations for SSc: 2023 update (Ann Rheum Dis 2025) (via search summary). <a href="https://discovery.ucl.ac.uk/id/eprint/10198752/1/Denton_ard-2024-226430.full.pdf" target="_blank" rel="noopener">UCL</a></li>
<li id="ref-2">MDedge. EULAR systemic sclerosis update (via search summary). <a href="https://mdedge.com/rheumatology/article/263356/lupus-connective-tissue-diseases/eular-systemic-sclerosis" target="_blank" rel="noopener">MDedge</a></li>
<li id="ref-3">White Rose repository copy of SSc recommendations (via search summary). <a href="https://eprints.whiterose.ac.uk/218706" target="_blank" rel="noopener">White Rose</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["2023 update scope, ILD drugs, PAH combination", "<span class='warn'>Search summary</span>", "EULAR 2023"],["Classification score, renal crisis, Raynaud detail", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ssccalc"]], "qc")}
` }
]
});
