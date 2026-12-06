/* Corns and calluses. NEW disease (batch N-61, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — no section (diabetic foot content elsewhere); NEML 2025 (salicylic acid powder, white soft paraffin).
   Merck Manual Professional, Calluses and Corns (Feb 2025: circumscribed hyperkeratosis at sites of intermittent pressure/friction;
   calluses superficial, diffuse, usually painless; corns deeper, focal, painful with keratin plug; hard corns over bony
   prominences, soft corns between toes; adventitial bursa; keratosis punctata; paring distinguishes — callus smooth translucent,
   corn yellow-tan translucent core, wart black dots/bleeding and broken dermatoglyphs; manual removal with file/pumice after bath;
   keratolytics 17% salicylic acid in collodion, 40% salicylic plasters, 40% urea, protect skin with petrolatum; cushioning, pads,
   rings, moleskin, orthotics stopping behind plantar lesion, metatarsal bars; roomy toe box; podiatry; diabetes/poor circulation
   need intensive foot care; surgery rarely). MedlinePlus Encyclopedia, Corns and calluses (001232: friction/pressure; corns on toes
   from bad shoes; calluses on hands/feet; bunions, hammertoes; diagnosis by look; better shoes, doughnut pad; gloves; infected
   lesions need removal by provider ± antibiotics; diabetes/neuropathy prone to ulcers — inspect feet). */
registerPage({
id: "corns-calluses",
title: "Corns & Calluses",
subtitle: "Thickened skin from repeated pressure or friction. A callus is a broad flat patch (heels, ball of foot, hands); a corn is a small deep painful core over a toe joint or between toes. Better-fitting shoes and padding remove the cause; filing after a bath and salicylic acid treat the skin. People with diabetes or poor circulation should not cut or use acids — they need professional foot care.",
age: "Adults; older people; manual workers", specs: ["derm", "ortho", "surg"],
keywords: ["corn", "callus", "callosity", "hard skin foot", "painful toe corn", "soft corn between toes", "heel callus", "salicylic acid plaster", "corn pad", "plantar wart vs corn"],
related: ["diabeticfoot-adult", "hallux-valgus", "metatarsalgia", "viral-skin", "morton-neuroma"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Calluses and corns are circumscribed hyperkeratosis at sites of intermittent pressure or friction (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Callus</h4><p>Broad, flat, usually painless thickening.</p></div>
<div><h4>Corn</h4><p>Deep, focal, painful keratin plug; hard (over bone) or soft (between toes).</p></div>
<div><h4>Not a wart</h4><p>Pare it: wart shows black dots and bleeds.</p></div>
<div><h4>Treat</h4><p>Remove pressure (shoes, pads), file after bath, salicylic acid.</p></div>
<div><h4>Diabetes</h4><p>No home cutting or acids — podiatry, daily foot checks.</p></div>
<div><h4>Underlying</h4><p>Bunion, hammer toe — fix to prevent recurrence.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Hard work barefoot or in thin, tight shoes causes many corns and calluses. In diabetes, a callus is a warning sign for ulceration — see the diabetic foot page. Salicylic acid powder (NEML) can be compounded into an ointment; protect surrounding skin with white soft paraffin.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Detail (Merck; MedlinePlus)"], [
["Callus", "Superficial, diffuse, hands or soles; protective (farmers, rowers)"],
["Hard corn", "Over bony prominences on toes and soles"],
["Soft corn", "Between toes"],
["Seed corns", "Tiny, non-weight-bearing — may be inherited keratosis punctata"],
["Underlying", "Ill-fitting shoes, bunion, hammer toe"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Corn / callus", [F.s("Repeated pressure or friction over bone"), F.a, F.e("Protective thickening of the stratum corneum"), F.a, F.b([["Diffuse", F.e("Callus")], ["Focal, deep", F.e("Corn with central plug ± bursa")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
<p>Merck and MedlinePlus agree; MedlinePlus emphasises shoe change as often the only treatment needed, Merck adds keratolytics and paring.</p>
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Callus", "Thick, hard, sometimes flaky; mild burning if severe (Merck)"],
["Corn", "Painful on pressure; bursa may form beneath (Merck)"],
["Bleeding/pain", "Possible (MedlinePlus)"],
["Infection/ulcer", "Especially diabetes, neuropathy"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue (Merck)"], [
["Plantar wart", "Black dots, pinpoint bleeding, interrupts skin lines"],
["Keratosis punctata", "Seed-sized pits on palms/soles"],
["Morton neuroma", "Burning between toes"],
["Neuropathic ulcer", "Diabetes, painless"]])}
` },

{ id: "invest", title: "Investigations", html: `<p>Clinical diagnosis by appearance and paring (Merck; MedlinePlus). In diabetes check sensation (monofilament) and pulses.</p>` },

{ id: "staging", title: "Corn, callus or wart helper", html: `
<div class="calc" data-calc="corncheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove the cause: soft, well-fitting shoes with a roomy toe box; discard painful shoes (Merck; MedlinePlus).</li>
<li>Padding: doughnut corn pads, rings, moleskin/foam; orthotic that ends just behind a plantar corn; metatarsal bars (Merck; MedlinePlus).</li>
<li>File or pumice after bathing (Merck).</li>
<li>Keratolytics: 17% salicylic acid in collodion, 40% salicylic acid plasters, 40% urea — protect surrounding skin with petroleum jelly (Merck).</li>
<li>Gloves for hand friction (MedlinePlus).</li>
<li>Treat bunion/hammer toe; surgery rarely (Merck).</li>
<li><b>Diabetes or poor circulation:</b> professional (podiatry) care only; daily foot inspection (Merck; MedlinePlus).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Salicylic acid 17–40%", "Keratolytic", "NEML powder; avoid in diabetes"],
["Urea 40%", "Keratolytic", "Not on NEML"],
["White soft paraffin", "Protect surrounding skin", "NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Diabetes / neuropathy", "Ulcer and infection risk (MedlinePlus)"],
["Peripheral arterial disease", "Intensive foot care (Merck)"],
["Older adults", "Fat-pad loss, deformities"],
["Manual workers, musicians", "Occupational calluses (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Painful corn on little toe from tight shoes", "Wider shoes, doughnut pad, file; salicylic plaster"],
["Diabetic with blood under a callus", "Pre-ulcer — urgent podiatry/diabetic foot clinic"],
["Painful 'corn' that bleeds when pared", "Plantar wart"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Ulcer, infection", "Diabetes (MedlinePlus)"],
["Bursitis beneath corn", "Merck"],
["Acid burns", "Unprotected skin"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Not routinely needed; diabetic patients need regular foot review.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Paring test (Merck)", [F.s("Pare the surface"), F.a, F.b([["Smooth translucent", F.e("Callus")], ["Yellow core", F.e("Corn")]]), F.a, F.e("Black dots + bleeding = wart")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hard painful skin on foot", [F.d("Diabetes / poor circulation?"), F.a, F.b([["Yes", F.e("Podiatry; no acids/blades")], ["No", F.d("Pared: core / smooth / black dots?")]]), F.a, F.ok("Corn/callus: shoes, pads, file, salicylic acid")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Cutting corns at home with blades", "Infection, ulcer", "File after bath"],
["Acid plasters in diabetes", "Ulceration", "Professional care"],
["Ignoring the shoe", "Recurrence", "Fix footwear"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Difference between corn and callus?", "Corn: focal, deep, painful core; callus: diffuse, superficial, usually painless.")}
${qa("Intern/MO", "How to tell a wart from a corn?", "Pared wart shows black dots and bleeds; interrupts skin lines (Merck).")}
${qa("Specialist", "Where should a plantar orthotic end for a corn?", "Just behind (proximal to) the lesion (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Calluses and Corns. Feb 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/cornification-disorders/calluses-and-corns" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Medical Encyclopedia. Corns and calluses. <a href="https://medlineplus.gov/ency/article/001232.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck calluses and corns", "<span class='pass'>Read directly</span>", "Feb 2025"],
["MedlinePlus", "<span class='pass'>Read directly</span>", "Shoes, pads, diabetes"],
["Shoe change + padding", "<span class='pass'>2 sources</span>", "Merck + MedlinePlus"],
["Keratolytic strengths", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "corncheck"]], "qc")}` }
]
});
