/* Hallux valgus (bunion). NEW disease (batch N-37, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Bunion (2026: prominence of medial first metatarsal head; genetic and
   biomechanical; first TMT laxity, frontal-plane rotation; contributing — pronation, tight pointed shoes, trauma; secondary OA,
   hallux limitus/rigidus; adventitial bursitis; diagnosis clinical; acute hot circumferential joint → gout or septic arthritis, aspirate;
   radiographs not needed for diagnosis, weight-bearing views for severity; treatment — wide toe box, stretchable shoes, bunion pads,
   toe spacers, orthotics; bursal aspiration + glucocorticoid injection for bursitis; NSAIDs or intra-articular steroid for joint pain;
   surgery if conservative care fails, orthotics after surgery to reduce recurrence); Ray et al., Foot Ankle Orthop 2019 (full text:
   prevalence 23% in adults 18–65, higher in women and older people; risk — female, age, constricting footwear, genetics; weight-bearing
   AP, lateral, sesamoid views; normal HVA < 15°, IMA < 9°, DMAA < 10°; mild HVA < 20° IMA 9–11°; moderate HVA 20–40° IMA 11–16°;
   severe HVA > 40° IMA > 16°; distal chevron for mild–moderate, proximal osteotomy or Lapidus for severe; McBride never alone;
   Akin if HVI > 10°). Bhutan: STG 2024 no section. NEML 2025: ibuprofen, paracetamol, triamcinolone 40 mg/mL injection. */
registerPage({
id: "hallux-valgus",
title: "Hallux Valgus — Bunion",
subtitle: "The big toe drifts towards the other toes and the first metatarsal head sticks out. Diagnosis is clinical; weight-bearing X-rays measure severity. Wide shoes, pads and orthotics first; steroid injection for an inflamed bursa; surgery only for persistent pain or walking difficulty. A hot, red, swollen big-toe joint is gout or infection until proved otherwise",
age: "Adults (also adolescents)", specs: ["ortho", "surg", "rheum"],
keywords: ["hallux valgus", "bunion", "big toe deformity", "first metatarsophalangeal joint", "MTP joint", "hallux rigidus", "hallux limitus", "bunion surgery", "chevron osteotomy", "Lapidus", "hallux valgus angle", "intermetatarsal angle", "toe spacer", "bunionette"],
related: ["gout-adult", "diabeticfoot-adult", "bonejoint-adult", "jia-child", "knee-pain-adult", "neuropathy-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A bunion is a prominence of the inner (medial) side of the first metatarsal head, with the big toe angled outwards — <b>hallux valgus</b> (Merck).${r(1)} It affects about 23% of adults aged 18–65, more women than men, and becomes more common with age (Ray 2019).${r(2)}</p>
<div class="glance">
<div><h4>Causes</h4><p>Genes plus mechanics: tight pointed shoes, flat (pronated) feet, loose first ray, trauma.</p></div>
<div><h4>Symptoms</h4><p>Pain over the bump in shoes; red swollen bursa; stiff painful joint (hallux rigidus) later.</p></div>
<div><h4>Diagnosis</h4><p>Clinical. Weight-bearing X-ray only to grade severity or plan surgery.</p></div>
<div><h4>Severity</h4><p>Hallux valgus angle (HVA) and intermetatarsal angle (IMA): normal HVA &lt; 15°, IMA &lt; 9°.</p></div>
<div><h4>Treatment</h4><p>Wide toe-box shoes, bunion pads, toe spacers, orthotics; NSAID; steroid injection for bursitis.</p></div>
<div><h4>Surgery</h4><p>For pain or walking difficulty despite conservative care — not for appearance alone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no bunion section. NEML 2025 has <b>ibuprofen</b>, <b>paracetamol</b> and <b>triamcinolone 40 mg/mL</b> injection. Wide shoes and soft pads are the main treatment; orthotics and bunion surgery are available at referral hospitals (JDWNRH orthopaedics). Many people walk barefoot or in open sandals, which reduces shoe pressure; diabetic patients need extra care because a pressure sore over a bunion can become a diabetic foot ulcer. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "What it is", html: `
${tbl(["Feature", "Details"], [
["Deformity", "First metatarsal drifts medially (towards the midline) and rotates; big toe angles laterally and may overlap or underlap the second toe"],
["Bunion", "The prominent medial metatarsal head, often with an adventitial bursa over it"],
["Risk factors (Ray)", "Female sex, older age, constricting footwear, family history"],
["Linked conditions", "Hallux limitus/rigidus (arthritis), metatarsus adductus, tight Achilles tendon, lesser-toe deformity (hammer or claw toe)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Hallux valgus", [F.s("Laxity at the first tarsometatarsal joint (genes, pronated foot)"), F.a, F.e("First metatarsal rotates and drifts medially"), F.a, F.e("Tendons pull the big toe laterally; sesamoids slip"), F.a, F.e("Bump rubs in shoes → bursitis; joint wears → osteoarthritis (hallux rigidus)")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2026", "Ray 2019", "This guide"], [
["X-ray", "Not needed for diagnosis; weight-bearing views for severity", "Weight-bearing AP, lateral, sesamoid views", "Only if surgery is considered or diagnosis unclear"],
["Surgery choice", "Correct alignment and restore motion", "By HVA/IMA severity (chevron → proximal osteotomy → Lapidus)", "Specialist decision"],
["After surgery", "Orthotics to reduce recurrence", "McBride never alone (recurrence)", "Agree"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Stage", "Features (Merck)"], [
["Early", "Pain over the bump when wearing certain shoes; tender joint capsule"],
["Bursitis", "Warm, red, cystic, movable, fluctuant swelling on the inner side of the joint"],
["Synovitis", "Mild swelling and inflammation around the whole joint"],
["Hallux limitus / rigidus", "Painful, restricted passive movement; tenderness at the top-outer joint"]])}
<p>Examine standing and walking: deformity, whether it corrects passively, joint movement, lesser toes, callus under the second metatarsal head, pulses and sensation (diabetes).</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Gout", "Sudden, intensely painful, hot, red, swollen joint — aspirate (Merck)"],
["Septic arthritis", "Hot swollen joint with fever — urgent aspiration"],
["Hallux rigidus without valgus", "Stiff painful big toe, dorsal bony spur"],
["Rheumatoid or psoriatic arthritis", "Several joints affected (Merck)"],
["Diabetic Charcot foot", "Warm swollen foot with neuropathy"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When", "What it shows"], [
["Weight-bearing foot X-ray (AP, lateral, sesamoid)", "Planning surgery; uncertain diagnosis", "HVA, IMA, joint congruity, arthritis, sesamoid position (Ray)"],
["Joint aspiration", "Hot, red, swollen joint", "Urate crystals (gout), pus/bacteria (septic)"],
["Serum urate, glucose", "Gout or diabetes suspected", "—"]])}
` },

{ id: "staging", title: "Severity grade tool", html: `
<p>Enter the angles measured on a weight-bearing AP X-ray. The grade (Ray 2019) guides the type of surgery if surgery is needed.</p>
<div class="calc" data-calc="hvgrade"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Footwear</b>: wide toe box or stretchable upper; avoid tight, pointed and high-heeled shoes (Merck; Ray).${r(1)}${r(2)}</li>
<li><b>Bunion pads</b> to shield the bump; <b>toe spacers</b>; <b>orthotics</b> to redistribute pressure.</li>
<li><b>Pain</b>: oral NSAID (e.g. ibuprofen) for joint pain.</li>
<li><b>Bursitis</b>: aspiration and glucocorticoid injection may relieve pain (Merck).</li>
<li><b>Hallux rigidus</b>: stiff-soled shoes or orthotics that limit joint movement; steroid injection may help.</li>
<li><b>Surgery</b> if pain or walking difficulty persists despite conservative care, or the patient cannot wear wider shoes. Operation depends on severity: distal chevron osteotomy (mild–moderate), proximal osteotomy or first TMT fusion (Lapidus) for severe; Akin osteotomy added if the toe itself is angled; fusion for arthritis (Ray).</li>
<li>Wear orthotics after surgery to reduce recurrence (Merck).</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Use", "Notes"], [
[dr("ibuprofen"), "Joint pain, bursitis", "Take with food; avoid in kidney disease, ulcer, late pregnancy"],
[dr("paracetamol"), "Pain if NSAID unsuitable", "Safe first choice in older adults"],
["Triamcinolone 40 mg/mL (NEML) with local anaesthetic", "Injection into bursa or joint (Merck)", "Skin thinning, infection; avoid repeated injections; not if infection suspected"]])}
<p>Injection doses depend on site and operator — follow the drug card and orthopaedic advice.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Diabetes or neuropathy", "Daily foot checks; pressure over the bunion can ulcerate — wide shoes, early podiatry"],
["Adolescents (juvenile hallux valgus)", "Often familial; conservative care first; surgery after growth plates close is usual"],
["Older adults", "Balance and fall risk with painful feet; extra-depth shoes"],
["Rheumatoid arthritis", "Forefoot deformity — rheumatology and orthopaedics"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman wants surgery for appearance only", "Explain risks (recurrence, stiffness, transfer pain); surgery is for pain and function"],
["Sudden hot red big-toe joint over a known bunion", "Aspirate for gout or infection before blaming the bunion (Merck)"],
["Diabetic with redness over the bunion", "Check for ulcer and infection; offload; diabetic foot pathway"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Adventitial bursitis, skin breakdown, infection</li><li>Osteoarthritis (hallux limitus/rigidus)</li><li>Lesser-toe deformity, pain under the second metatarsal head</li><li>After surgery: recurrence, stiffness, overcorrection (hallux varus), non-union, infection</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Review footwear and pain after a trial of conservative care. Refer to orthopaedics if pain limits walking or work despite this. After surgery: follow the surgeon's weight-bearing and shoe plan; orthotics long term.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Hallux valgus (bunion)", src: "images/hallux-valgus-foot.jpg", mod: "Clinical photograph", ctx: "Standing foot", loc: "Forefoot", find: "Big toe angled towards the second toe with a medial prominence", interp: "Typical bunion deformity", by: "Lamiot", page: "https://commons.wikimedia.org/wiki/File:Hallux_valgus_or_bunion_01.jpg", lic: "CC BY-SA 4.0" })}
${fig({ title: "Hallux valgus angles on X-ray", src: "images/hallux-valgus-xray.jpg", mod: "X-ray (AP foot)", ctx: "Measurement", loc: "First ray", find: "Hallux valgus angle and intermetatarsal angle lines", interp: "Normal HVA < 15°, IMA < 9° (Ray 2019)", by: "Jmarchn, from work by Hellerhoff", page: "https://commons.wikimedia.org/wiki/File:Hallux_valgus_Normwerte_(only_X-ray).jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful bunion", [F.d("Hot, red, swollen joint or fever?"), F.a, F.b([["Yes", F.e("Aspirate: gout or septic arthritis")], ["No", F.s("Wide shoes, pads, spacers, orthotics, NSAID")]]), F.a, F.d("Pain or walking difficulty persists?"), F.a, F.b([["No", F.ok("Continue conservative care")], ["Yes", F.e("Weight-bearing X-ray → orthopaedic surgery by severity")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling acute gout 'bunion pain'", "Untreated gout or infection", "Aspirate a hot joint"],
["Surgery for looks only", "Complications without benefit", "Operate for pain and function"],
["Ignoring the diabetic foot", "Ulcer, amputation", "Foot checks and wide shoes"],
["Repeated steroid injections", "Skin and tissue damage", "Limit injections"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal hallux valgus angle?", "Less than 15° (IMA less than 9°).")}
${qa("Intern/MO", "First-line treatment of a painful bunion?", "Wide toe-box shoes, bunion pads, toe spacers and orthotics.")}
${qa("Intern/MO", "Hot, intensely painful, swollen big-toe joint — what next?", "Aspirate the joint for gout or septic arthritis.")}
${qa("Specialist", "Severe hallux valgus by angles?", "HVA > 40° and IMA > 16° — proximal osteotomy or Lapidus fusion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Bunion. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/foot-and-ankle-disorders/bunion" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ray JJ, Friedmann AJ, Hanselman AE, et al. Hallux valgus. Foot Ankle Orthop 2019;4(2):2473011419838500. <a href="https://doi.org/10.1177/2473011419838500" target="_blank" rel="noopener">doi:10.1177/2473011419838500</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2026", "<span class='pass'>Read directly</span>", "Causes, signs, diagnosis, treatment"],
["Ray 2019", "<span class='pass'>Read directly</span>", "Full text (PMC8696753): prevalence, angles, surgery"],
["Severity angles", "<span class='pass'>Read directly</span>", "Ray Table 1"],
["Adolescent surgery timing", "<span class='unv'>Not read</span>", "Common practice; not in sources read"],
["Bhutan barefoot/sandal note", "<span class='unv'>Not read</span>", "Local observation"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "hvgrade"]], "qc")}` }
]
});
