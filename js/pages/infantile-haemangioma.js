/* Infantile haemangioma (strawberry mark) and other vascular birthmarks — NEW (batch N-105, 14 Dec 2026).
   Related: benign-skin-growths, neolocal-child, squint-amblyopia, oral-growths, neural-tube-defects, stridor-child?
   Sources read: Bhutan STG 2024 — no haemangioma section (searched). Merck Manual Professional, Infantile hemangiomas (raised red
   vascular lesions appearing at or shortly after birth; 80% of final size by 3 months, most growth complete by 5 months; involution
   from 12–18 months; many regress by 3–5 years; treat complicated/high-risk lesions — life- or function-threatening, large facial,
   beard area, ulcerated, multiple, lumbosacral; periocular is an emergency; topical/intralesional steroids or topical beta-blockers for
   superficial lesions; oral propranolol for complicated lesions; avoid surgery unless life-threatening; serial photography to
   reassure). Merck vascular lesions of skin (port-wine stains, salmon patch). Marked: propranolol dose and monitoring, timolol dose,
   liver ultrasound for ≥ 5, PHACE workup, port-wine and Sturge–Weber details, Bhutan services (expert/local). No image used. */
registerPage({
id: "infantile-haemangioma",
title: "Infantile haemangioma and vascular birthmarks",
subtitle: "The 'strawberry mark' is the commonest tumour of infancy. It appears in the first weeks, grows fast for 3–5 months and then slowly fades over years. Most need only reassurance; a few — near the eye, in the beard area, ulcerated, lumbosacral or multiple — need early treatment, usually oral propranolol.",
age: "Infants 0–12 months (follow to 5 years)", specs: ["paeds", "derm", "neo"],
keywords: ["infantile haemangioma", "infantile hemangioma", "strawberry naevus", "strawberry mark", "capillary haemangioma", "vascular birthmark", "port-wine stain", "salmon patch", "stork bite", "propranolol haemangioma", "timolol", "PHACE", "periocular haemangioma", "ulcerated haemangioma", "Mongolian spot", "congenital dermal melanocytosis"],
related: ["benign-skin-growths", "neolocal-child", "squint-amblyopia", "oral-growths", "neural-tube-defects", "child-abuse"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Infantile haemangiomas grow to <b>80% of final size by 3 months</b> and stop by 5 months; they involute from 12–18 months and many are gone by 3–5 years (Merck).${r(1)} Treat early if <b>periocular (emergency)</b>, beard/airway, large facial, ulcerated, multiple or lumbosacral — oral ${dr("propranolol")} is first-line (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Grows</h4><p>Weeks 1–20.</p></div>
<div><h4>Fades</h4><p>From 12–18 months.</p></div>
<div><h4>Eye</h4><p>Emergency.</p></div>
<div><h4>Beard</h4><p>Check airway.</p></div>
<div><h4>Treat</h4><p>Propranolol.</p></div>
<div><h4>Small</h4><p>Watch, photograph.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers haemangioma ${r(2)}. ${dr("propranolol")} tablets and ${dr("timolol")} eye drops are on the NEML ${r(2)}. Propranolol for infants is started by paediatricians at JDWNRH or regional referral hospitals; health workers should refer high-risk lesions early — the window for treatment is the first months ${LB.loc()}. Mongolian spots (blue-grey patches over the back and buttocks) are very common in Bhutanese babies and must not be mistaken for bruises ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types of vascular and pigmented birthmarks", html: `
${tbl(["Mark", "Features", "Course"], [
["Infantile haemangioma — superficial", "Bright red raised lobulated 'strawberry'", "Grows then involutes (Merck)"],
["Infantile haemangioma — deep", "Blue swelling under skin", "Grows a little longer " + LB.exp()],
["Salmon patch (stork bite)", "Pink flat on nape, eyelids, forehead", "Fades (face) " + LB.exp()],
["Port-wine stain", "Flat dark red, present at birth, one side", "Persists, darkens; facial V1 → Sturge–Weber check " + LB.exp()],
["Congenital haemangioma", "Fully formed at birth", "Rapidly or non-involuting " + LB.exp()],
["Mongolian spot", "Blue-grey patch, lower back/buttocks", "Fades in childhood " + LB.exp()]])}
` },

{ id: "patho", title: "Natural history", html: `
${F.chart("Infantile haemangioma (Merck)", [F.e("Faint mark at or soon after birth"), F.a, F.e("Rapid growth: 80% by 3 months, done by 5 months"), F.a, F.e("Plateau"), F.a, F.e("Involution from 12–18 months; many gone by 3–5 years"), F.a, F.e("May leave fibrofatty or telangiectatic residue")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Old practice", "Merck / current", "This guide"], [
["First-line systemic treatment", "Oral steroids", "Oral propranolol", "Propranolol"],
["Surgery", "Early excision", "Avoid unless life-threatening (more scarring)", "Avoid"],
["Uncomplicated lesions", "Treat all", "Watch and reassure", "Watch; photograph"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>When it appeared, growth rate, bleeding/ulcer, feeding, noisy breathing.</li>
<li>Site: eye, nose tip, lip, beard area, perineum, lumbosacral; count lesions (Merck) ${r(1)}.</li>
<li>Measure and photograph each visit.</li>
<li>Baseline for propranolol: heart rate, BP, heart sounds, wheeze, glucose risk.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Pyogenic granuloma", "Older infant, friable, bleeds (see benign-skin-growths)"],
["Venous/lymphatic malformation", "Present at birth, grows with child"],
["Kaposiform haemangioendothelioma", "Firm purple, low platelets " + LB.exp()],
["Bruise / abuse", "Mongolian spot vs bruise (see child-abuse)"],
["Dermoid cyst", "Outer eyebrow, skin-coloured"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["None", "Typical small superficial haemangioma"],
["Ultrasound with Doppler", "Deep or uncertain lesion " + LB.exp()],
["Liver ultrasound, TSH", "≥ 5 skin haemangiomas " + LB.exp()],
["Spinal ultrasound/MRI", "Lumbosacral (Merck)"],
["Echo, eye exam, brain MRI", "Large segmental facial (PHACE) " + LB.exp()],
["Airway endoscopy", "Beard-area lesion with stridor " + LB.exp()]])}
` },

{ id: "staging", title: "Haemangioma tool", html: `
<p>Enter age, size and weight, and tick high-risk features: the tool decides watch versus treat and gives the propranolol dose range (Merck; dose expert).</p>
<div class="calc" data-calc="hemangioma"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Uncomplicated (Merck)</h4>
<ul><li>Reassure; explain natural history; serial photographs; monthly review in the growth phase ${r(1)}.</li></ul>
<h4>High-risk (Merck)</h4>
<ul>
<li>Oral ${dr("propranolol")} 1 mg/kg/day in 2–3 divided doses, increase to 2–3 mg/kg/day; give with feeds; continue ~6–12 months, taper ${LB.exp("dose")}.</li>
<li>Monitor heart rate and BP for 2 h after first doses; stop during illness with poor feeding (hypoglycaemia risk) ${LB.exp()}.</li>
<li>Superficial small lesions: ${dr("timolol")} 0.5% gel/drops 1 drop twice daily ${LB.exp("dose")}.</li>
<li>Ulcerated: barrier ointment, non-stick dressings, pain relief, treat infection, propranolol/timolol (Merck).</li>
<li>Surgery only for life-threatening lesions or residual tissue later (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Caution"], [
[dr("propranolol"), "1 mg/kg/day → 2–3 mg/kg/day, divided, with feeds", "Bradycardia, hypotension, hypoglycaemia, wheeze, sleep disturbance " + LB.exp()],
[dr("timolol"), "0.5% 1 drop twice daily on lesion", "Small superficial only " + LB.exp()],
[dr("prednisolone"), "2–3 mg/kg/day", "Second line if propranolol contraindicated " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Preterm babies, girls, multiple pregnancy", "Haemangiomas more common " + LB.exp()],
["Asthma or heart block", "Propranolol caution — specialist"],
["Remote areas", "Phone photographs to paediatrician for triage " + LB.loc()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["6-week-old with haemangioma on upper eyelid", "Urgent paediatric/eye referral; propranolol"],
["Beard-area haemangioma, now noisy breathing", "Airway haemangioma — urgent ENT; propranolol"],
["Grandmother worried a small red mark will grow forever", "Explain course; photograph"],
["Ulcerated nappy-area haemangioma, crying", "Wound care, analgesia, propranolol"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Amblyopia (periocular)", "Merck"],
["Airway obstruction", "Merck"],
["Ulceration, bleeding, scarring", "Merck"],
["Disfigurement, psychosocial impact", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Monthly while growing; 3-monthly on propranolol; until involution ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with red mark", [F.s("Site, size, number, age"), F.a, F.d("High-risk feature?"), F.a, F.b([["Yes", F.e("Refer early; propranolol; investigations by site")], ["No", F.e("Reassure; photograph; review monthly")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting on a periocular lesion", "Amblyopia", "Treat early"],
["Referring at 9 months", "Growth over, scarring done", "Refer high-risk in first weeks"],
["Calling a Mongolian spot a bruise", "False abuse allegation", "Know the look"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When do haemangiomas start to involute?", "From 12–18 months (Merck).")}
${qa("Intern/MO", "First-line drug for a complicated haemangioma?", "Oral propranolol (Merck).")}
${qa("Specialist", "Why investigate a lumbosacral haemangioma?", "Possible spinal dysraphism or genitourinary anomalies (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Infantile hemangiomas. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/infantile-hemangiomas" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "No section; propranolol, timolol listed"],
["Merck infantile hemangiomas", "<span class='pass'>Read directly</span>", "Natural history, high-risk, propranolol"],
["Doses, monitoring, PHACE, port-wine, Bhutan services", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "hemangioma"]], "qc")}` }
]
});
