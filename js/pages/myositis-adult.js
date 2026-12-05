/* Idiopathic inflammatory myopathies: dermatomyositis, polymyositis, antisynthetase syndrome, necrotising myopathy, inclusion body myositis — adults and
   juvenile DM. NEW page (batch N-33, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Idiopathic inflammatory myopathies (Nov 2024, updated Apr 2026: more common in
   females except IBM; peaks 40–60 y and 5–15 y in children; autoimmune; HLA 8.1 haplotype; viruses, drugs, cancer; checkpoint inhibitors —
   myositis/myocarditis/myasthenia; classes DM (incl. amyopathic), antisynthetase, IMNM (SRP, statin HMGCR), IBM, polymyositis, overlap; symmetric
   proximal weakness over weeks–months, neck flexors, dysphagia, dysphonia, diaphragm; hands/face spared except IBM; arthralgia, Raynaud; ILD with
   antisynthetase; pericarditis, cardiomyopathy; juvenile DM GI vasculitis; heliotrope, Gottron papules, V/shawl sign, cuticle overgrowth, calcinosis;
   CK most specific, aldolase, AST/ALT; troponin I suggests heart; myositis antibody panel; ANA up to 80%; Jo-1 — ILD, arthritis, Raynaud; MDA5 —
   rapidly progressive ILD; TIF1γ and NXP-2 — cancer; EMG ± MRI; chest imaging, PFTs, echo; modified barium swallow; biopsy (weak / MRI oedema /
   contralateral EMG); biopsy before treating polymyositis, not usually needed with typical DM skin; cancer screening — exam incl. breast, pelvic, rectal,
   FBC, biochemistry, mammogram, urinalysis, CXR, age-appropriate; CT/PET for high-risk; in Asian populations nasopharyngeal cancer; treatment —
   prednisone ~1 mg/kg (max 80 mg) daily; severe/dysphagia/respiratory → methylprednisolone 0.5–1 g IV daily 3–5 days; steroid-sparing (methotrexate,
   tacrolimus, azathioprine) started together; taper ideally within ~6 months; IVIG for dysphagia/respiratory/refractory; ILD → azathioprine,
   tacrolimus, MMF or rituximab over methotrexate; MDA5 RP-ILD → IV cyclophosphamide, plasma exchange; CK falls in 6–12 weeks before strength;
   steroid myopathy = weaker with normal CK; skin — MMF, MTX, IVIG; osteoporosis prophylaxis, PJP prophylaxis, vaccines; cancer-associated myositis
   refractory; prognosis generally favourable; worse with older age, TIF1γ/NXP-2/MDA5, ILD, cancer, infection). BSR 2022 guideline is cited by Merck. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "myositis-adult",
title: "Inflammatory Myositis: Dermatomyositis and Polymyositis",
subtitle: "Symmetric proximal weakness over weeks with a high CK — look for the rash, the lungs, the swallow and a hidden cancer",
age: "Adult", specs: ["rheum", "medicine", "neuro", "derm", "resp"],
keywords: ["myositis", "dermatomyositis", "polymyositis", "inflammatory myopathy", "idiopathic inflammatory myopathy", "antisynthetase syndrome", "anti-Jo-1", "anti-MDA5", "TIF1 gamma", "necrotising myopathy", "statin myopathy HMGCR", "inclusion body myositis", "heliotrope rash", "Gottron papules", "mechanic's hands", "proximal muscle weakness", "raised CK", "juvenile dermatomyositis", "calcinosis"],
related: ["sle-adult", "scleroderma-ctd", "ild-adult", "achalasia-dysphagia", "myasthenia-adult", "gbs-adult", "neuropathy-adult", "thyroid-adult", "cancer-warning-adult", "osteoporosis-adult", "ra-adult", "jia-child"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Weeks–months of symmetric <b>proximal</b> weakness: trouble combing hair, climbing steps, rising from a chair, lifting head from pillow ${r(1)}.</p></div>
<div><h4>Skin</h4><p>Heliotrope eyelids, Gottron papules on knuckles, V/shawl rash, ragged cuticles = dermatomyositis ${r(1)}.</p></div>
<div><h4>Danger</h4><p>Dysphagia, breathlessness (ILD, diaphragm), heart involvement, and <b>cancer</b> (dermatomyositis) ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Prednisolone ~1 mg/kg (max 80 mg) + early steroid-sparing drug; IV methylprednisolone ± IVIG if severe ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CK, ANA, chest X-ray and ECG are available at referral hospitals; myositis antibody panels, EMG, muscle MRI and biopsy may need referral abroad ${LB.exp("BHUTAN MYOSITIS TESTING")}. Merck notes nasopharyngeal cancer is the typical associated cancer in Asian populations — examine ENT ${r(1)}. Start PJP prophylaxis with ${dr("cotrimoxazole")} on combination immunosuppression ${r(1)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Key features"], [
["Dermatomyositis (incl. amyopathic)", "Characteristic skin + proximal weakness; cancer association; calcinosis in juveniles " + r(1)],
["Antisynthetase syndrome (Jo-1 etc.)", "ILD, non-erosive arthritis, fever, mechanic's hands, Raynaud ± myositis " + r(1)],
["Immune-mediated necrotising myopathy", "SRP or HMGCR (statin) antibodies; severe, very high CK, dysphagia; no rash/ILD " + r(1)],
["Inclusion body myositis", "Older; slow; distal (finger flexor) and quadriceps weakness; low CK; poor response to immunosuppression " + r(1)],
["Polymyositis", "Myositis without skin disease; uncommon — biopsy to exclude mimics " + r(1)],
["Overlap myositis", "With SLE or systemic sclerosis (PM-Scl, Ku antibodies) " + r(1) + " " + P("scleroderma-ctd", "Scleroderma")]
])}
<p>Commoner in women (except IBM); peaks 40–60 years and 5–15 years in children ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Autoimmune muscle injury in genetically susceptible people, triggered by infection, drugs or cancer. DM is a complement-mediated vasculopathy; polymyositis is CD8 T-cell mediated; necrotising myopathy is macrophage-predominant. Immune checkpoint inhibitors can cause myositis with myocarditis and myasthenia ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Biopsy before treatment", "Recommended for suspected polymyositis; often unnecessary with typical DM skin " + r(1)],
["IV pulse steroids", "Used for severe disease, but no randomised trial data confirm it is optimal " + r(1)],
["Extent of cancer screening", "Basic screen for all; CT/PET for high risk (> 40, acute DM, cancer-associated antibodies) " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Symmetric proximal weakness (shoulder/pelvic girdle, neck flexors) over weeks–months; myalgia/tenderness sometimes; face, eyes and hands spared (except IBM) ${r(1)}.</li>
<li>Dysphagia, dysphonia, diaphragm weakness = severe disease ${r(1)}.</li>
<li>Arthralgia/arthritis, Raynaud, fever, weight loss; ILD (cough, breathlessness); pericarditis, cardiomyopathy ${r(1)}.</li>
<li>Skin (DM): heliotrope rash, Gottron papules, V and shawl signs, scalp rash, cuticle overgrowth, calcinosis; mechanic's hands in antisynthetase syndrome ${r(1)}.</li>
<li>Juvenile DM: GI vasculitis — abdominal pain, GI bleeding, perforation ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 48-year-old woman cannot climb the stairs to her office or lift her arms to plait her hair; violet eyelids and scaly papules over her knuckles. CK 6,800 U/L. → Dermatomyositis: check swallow and lungs, screen for cancer, start prednisolone with a steroid-sparing drug ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Hypothyroidism", "TSH; raised CK " + P("thyroid-adult", "Thyroid") + " " + LB.exp("STANDARD")],
["Statin myopathy", "Settles on stopping; HMGCR antibody if persists " + r(1)],
["Steroid myopathy", "Weaker on treatment with normal CK " + r(1)],
["Myasthenia gravis", "Fatigable ptosis/diplopia; normal CK " + P("myasthenia-adult", "Myasthenia")],
["Guillain-Barré", "Areflexia, sensory symptoms " + P("gbs-adult", "GBS")],
["Muscular dystrophy, metabolic myopathy, post-viral rhabdomyolysis", "Biopsy distinguishes " + r(1)],
["Lupus rash / photosensitivity", "SLE rash vs DM — skin biopsy immunofluorescence " + r(1) + " " + P("sle-adult", "SLE")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>CK (most specific), aldolase, AST/ALT; troponin I if cardiac concern ${r(1)}.</li>
<li>ANA (positive up to 80%) and myositis antibody panel (Jo-1, MDA5, TIF1γ, NXP-2, Mi-2, SRP, HMGCR) ${r(1)}.</li>
<li>EMG ± MRI of thighs — confirm myopathy and choose biopsy site; muscle biopsy ${r(1)}.</li>
<li>Chest X-ray/CT, spirometry, lung volumes, DLCO; echocardiogram; ECG ${r(1)}.</li>
<li>Modified barium swallow if dysphagia ${r(1)}.</li>
<li>Cancer screen: breast, pelvic, rectal exam, FBC, biochemistry, mammogram, urinalysis, chest X-ray, age-appropriate screening; ENT exam in Asian patients ${r(1)}.</li>
</ul>
${tbl(["Antibody", "Association"], [["Jo-1 and other antisynthetase", "ILD, arthritis, Raynaud, mechanic's hands"], ["MDA5", "Rapidly progressive ILD, skin ulcers, amyopathic DM"], ["TIF1γ, NXP-2", "Cancer; NXP-2 calcinosis"], ["Mi-2", "Classic DM skin, good response"], ["SRP, HMGCR", "Necrotising myopathy (HMGCR after statins)"]])}
` },

{ id: "staging", title: "Weakness and myositis checker", html: `<div class="calc" data-calc="myocheck"></div>` },

{ id: "manage", title: "Management", html: `
<ol>
<li>${dr("prednisolone")} ~1 mg/kg once daily (max 80 mg) for active disease ${r(1)}.</li>
<li>Severe (dysphagia, respiratory weakness): ${dr("methylprednisolone")} 0.5–1 g IV daily for 3–5 days; add ${dr("ivig")} ${r(1)}.</li>
<li>Start a steroid-sparing drug with or soon after steroids — ${dr("methotrexate")} (with ${dr("folic_acid")}), ${dr("azathioprine")} or tacrolimus; aim to taper prednisolone within ~6 months ${r(1)}.</li>
<li>ILD: prefer azathioprine, tacrolimus, mycophenolate or rituximab over methotrexate; MDA5 rapidly progressive ILD → IV ${dr("cyclophosphamide")}, plasma exchange ${r(1)} ${P("ild-adult", "ILD")}.</li>
<li>Skin disease: mycophenolate, methotrexate, IVIG; sun protection ${r(1)}.</li>
<li>Speech/swallow therapy for dysphagia; limit exertion while active, then rehabilitate ${r(1)}.</li>
<li>Bone protection (${dr("alendronate")}, calcium/vitamin D), PJP prophylaxis (${dr("cotrimoxazole")}) on combination therapy, vaccines ${r(1)} ${P("osteoporosis-adult", "Osteoporosis")}.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Note"], [
[dr("prednisolone"), "~1 mg/kg/day, max 80 mg " + r(1)],
[dr("methylprednisolone"), "0.5–1 g IV × 3–5 days in severe disease " + r(1)],
[dr("methotrexate"), "Steroid-sparing; avoid in ILD-predominant disease " + r(1)],
[dr("azathioprine"), "Steroid-sparing; suits ILD " + r(1)],
[dr("ivig"), "Dysphagia, respiratory involvement, refractory, during chemotherapy " + r(1)],
[dr("cyclophosphamide"), "MDA5 rapidly progressive ILD " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Juvenile DM:</b> calcinosis, GI vasculitis — paediatric rheumatology ${r(1)} ${P("jia-child", "Child rheumatology")}.</li>
<li><b>On immune checkpoint inhibitors:</b> myositis + myocarditis + myasthenia — check troponin, urgent oncology ${r(1)}.</li>
<li><b>Older adult with slow finger/quadriceps weakness:</b> IBM — little steroid benefit ${r(1)}.</li>
<li><b>Pregnancy:</b> avoid methotrexate and cyclophosphamide ${LB.exp("PREGNANCY STANDARD")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Choking on fluids, weak cough", "Admit; nil by mouth, swallow assessment, IV methylprednisolone + IVIG " + r(1)],
["Better CK but weaker after months of steroids", "Steroid myopathy — normal CK; MRI oedema or CK rise means relapse " + r(1)],
["Rapidly worsening breathlessness with DM rash and skin ulcers", "Suspect MDA5 ILD — urgent CT, intensive combination therapy " + r(1)],
["Resistant DM in a 55-year-old", "Look harder for cancer — cancer-associated myositis is refractory " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Aspiration, respiratory failure, ILD with pulmonary hypertension, cardiomyopathy, calcinosis, steroid toxicity, infection, atherosclerosis. Prognosis generally favourable; worse with older age, TIF1γ/NXP-2/MDA5 antibodies, severe ILD, cancer and recurrent infection ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Strength testing and CK each visit (CK falls in 6–12 weeks, strength later); PFTs if ILD; cancer screening repeated in high-risk DM ${r(1)} ${LB.exp("REPEAT SCREEN INTERVAL")}; cardiovascular risk review ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Proximal weakness", [F.s("CK, TSH, ANA, myositis panel; drug history (statins)"), F.a, F.d("CK high + rash?"), F.a, F.b([["DM skin", F.s("DM — biopsy optional")], ["No rash", F.s("EMG/MRI + biopsy")]]), F.a, F.s("Lungs, heart, swallow, cancer screen"), F.a, F.e("Steroid + steroid-sparing ± IVIG")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Missing cancer in DM", "Refractory myositis, death from cancer", "Screen at diagnosis " + r(1)],
["Steroids alone for months", "Steroid toxicity", "Add steroid-sparing drug early " + r(1)],
["Increasing steroid when CK is normal and patient weaker", "Steroid myopathy worsens", "MRI / CK to separate relapse " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Two skin signs specific for DM?", "Heliotrope rash and Gottron papules.")}
${qa("Intern/MO", "Most specific blood test for muscle damage?", "Creatine kinase.")}
${qa("Registrar", "Antibody linked with rapidly progressive ILD?", "Anti-MDA5.")}
${qa("Specialist", "Initial prednisolone dose?", "About 1 mg/kg/day (max 80 mg), with an early steroid-sparing agent.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Idiopathic inflammatory myopathies. Nov 2024 (updated Apr 2026). <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/autoimmune-rheumatic-disorders/autoimmune-myositis" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck IIM", "<span class='pass'>Read</span>", "2026 update"], ["Bhutan STG/NEML", "<span class='unv'>No section</span>", "Testing availability marked"]], "qc")}` }
]
});
})();
