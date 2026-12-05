/* Keloids and hypertrophic scars. NEW disease (batch N-36, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Keloids (2026: more common in dark skin, earlobes/shoulders/upper arms/chest,
   extend beyond the wound vs hypertrophic scars, clinical diagnosis, monthly intralesional triamcinolone, excision recurs unless combined
   with injections, silicone gel sheeting and pressure, imiquimod); Walsh et al., Syst Rev 2023 (keloid treatments systematic review —
   full text: silicone + intralesional steroid first line, triamcinolone 20–40 mg/mL most studied, excision alone recurs (67% vs none with
   TAC in one ear study), adjuvant 5-FU, bleomycin, verapamil; silicone and pressure reduce recurrence). Bhutan NEML 2025: triamcinolone
   acetonide 40 mg/mL injection (district hospitals with orthopaedic surgeon), triamcinolone 0.1% ointment. Bhutan STG 2024: no section. */
registerPage({
id: "keloid-scars",
title: "Keloids & Hypertrophic Scars",
subtitle: "A scar that keeps growing beyond the wound is a keloid; one that stays within it is hypertrophic. Prevent in people at risk, treat early with silicone, pressure and steroid injections — and never simply cut a keloid out without injections, because it comes back bigger",
age: "Adults and children", specs: ["derm", "surg"],
keywords: ["keloid", "hypertrophic scar", "raised scar", "earlobe keloid", "ear piercing keloid", "BCG scar keloid", "acne keloid", "triamcinolone injection", "intralesional steroid", "silicone gel sheet", "pressure garment", "scar itch"],
related: ["burns-adult", "burns-child", "acne-rosacea", "wounds", "lumps-lipoma-cyst", "skin-cancer"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Keloids are smooth overgrowths of scar tissue after injury (cuts, surgery, burns, acne, piercing, vaccination) or sometimes spontaneously. They are more common in darker skin and run in families (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Keloid</h4><p>Grows <b>beyond</b> the wound edge, does not regress, shiny, firm, itchy or painful.</p></div>
<div><h4>Hypertrophic</h4><p>Stays <b>within</b> the wound, appears within weeks, often flattens over months.</p></div>
<div><h4>Sites</h4><p>Earlobes, shoulders, upper arms, front of chest (Merck).</p></div>
<div><h4>First line</h4><p><b>Silicone gel or sheet + intralesional triamcinolone</b> (Syst Rev 2023).</p></div>
<div><h4>Surgery</h4><p>Only combined with steroid injections before and after, and pressure (earlobe) — excision alone recurs.</p></div>
<div><h4>Check</h4><p>A fast-growing, ulcerated or bleeding "keloid" without injury needs a biopsy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no keloid section. NEML 2025 lists <b>triamcinolone acetonide 40 mg/mL injection</b> (supplied to hospitals with an orthopaedic surgeon) and triamcinolone 0.1% ointment; silicone sheets and gels are bought privately. Dermatology at JDWNRH and the regional referral hospitals gives injections and cryotherapy. Common triggers in Bhutan: ear piercing, BCG and other vaccination sites on the shoulder, acne on the chest and back, and burns. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Keloid or hypertrophic scar", html: `
${tbl(["Feature", "Keloid", "Hypertrophic scar"], [
["Border", "Extends beyond the original wound", "Stays within the wound"],
["Onset", "Months to years after injury, or spontaneous", "Weeks after injury"],
["Course", "Grows; rarely regresses", "Often improves over 1–2 years"],
["Sites", "Earlobe, shoulder, upper arm, chest", "Anywhere, especially over joints and burns"],
["Recurrence after excision", "High", "Lower"]])}
<p>Keloids can rise 0.5 cm or more above the skin and may be pink or darker (Merck).${r(1)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Skin injury in a prone person", [F.s("Prolonged inflammation in the healing wound"), F.a, F.e("Fibroblasts overproduce collagen and matrix"), F.a, F.e("Tension (chest, shoulder) drives growth"), F.a, F.e("Itch, pain, cosmetic and functional problems")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2026", "Syst Rev 2023", "This guide"], [
["First line", "Monthly intralesional glucocorticoid", "Silicone + intralesional steroid", "Both together"],
["Triamcinolone strength", "Not stated", "20–40 mg/mL most studied", "10–40 mg/mL by site and thickness (start lower on the face)"],
["Excision", "Debulks but may recur larger; better with steroid before and after", "Excision alone recurs; adjuvant steroid prevents", "Never alone"],
["Adjuvants", "Imiquimod", "5-FU, bleomycin, verapamil — mixed results", "Specialist only"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Look", "Shiny, firm, smooth, dome-shaped or claw-like; pink or hyperpigmented"],
["Symptoms", "Itch, tenderness, pain, tightness"],
["Function", "Contracture over joints (burns), ear deformity"],
["Psychological", "Shame, avoidance of clothes and activities"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Dermatofibrosarcoma protuberans", "Slowly enlarging firm plaque without injury, on trunk — biopsy"],
["Keloidal lesions of sarcoidosis", "Papules in old scars, other sarcoid signs"],
["Squamous cell carcinoma in a burn scar (Marjolin ulcer)", "Ulcer in an old burn scar — biopsy"],
["Dermatofibroma", "Small firm papule, dimple sign"]])}
<p>Diagnosis is clinical (Merck); biopsy only for atypical lesions.${r(1)}</p>
` },

{ id: "invest", title: "Investigations", html: `<p>None for typical scars. Biopsy if there is no history of injury, fast growth, ulceration or bleeding.</p>` },

{ id: "staging", title: "Assessment and plan tool", html: `
<p>Choose scar type and details to get a treatment plan.</p>
<div class="calc" data-calc="keloidplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Prevention in people at risk</h4>
<ul><li>Avoid elective piercing, tattoos and cosmetic surgery; treat acne early.</li><li>Close surgical wounds without tension; start silicone sheet or gel once the wound has healed, plus pressure where possible.</li></ul>
<h4>Treatment</h4>
<ol>
<li><b>Silicone gel or sheeting</b> daily for months (Merck; Syst Rev).${r(2)}</li>
<li><b>Intralesional triamcinolone acetonide</b> 10–40 mg/mL into the scar every 4 weeks until flat (Merck: monthly).${r(1)}</li>
<li><b>Pressure</b>: pressure earrings after earlobe keloid surgery; garments after burns.</li>
<li><b>Cryotherapy</b> for small keloids, alone or before injection (specialist).</li>
<li><b>Excision</b> only with steroid injections before and after (or other adjuvant); earlobe keloids do well with this.</li>
<li>Itch: steroid injections, emollient, topical steroid under occlusion.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Dose", "Notes"], [
["Triamcinolone acetonide 40 mg/mL (NEML)", "10–40 mg/mL intralesional every 4 weeks; dilute with lidocaine or saline for thin or facial scars", "Skin thinning, depigmentation, telangiectasia"],
["Triamcinolone 0.1% ointment (NEML)", "Twice daily under occlusion", "Itch; weak alone"],
["Silicone gel or sheet", "Daily, 12–24 h a day for 2–3 months or longer", "Not on NEML; buy"],
["Imiquimod 5% cream", "Specialist", "To prevent recurrence after excision (Merck)"],
["5-fluorouracil intralesional", "Specialist", "Adjuvant, mixed results"]])}
<p>Dose range from Syst Rev 2023 (20–40 mg/mL most studied); lower dilutions for the face are common practice.${r(2)}</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Painful injections — topical anaesthetic first; silicone and pressure preferred"],
["Pregnancy", "Keloids may grow; defer elective treatment"],
["Darker skin", "Higher risk; steroid may cause pale patches"],
["Burns", "Pressure garments and physiotherapy against contracture"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Girl with earlobe keloid after piercing wants it cut off", "Excision + intralesional steroid + pressure earring; warn about recurrence"],
["Large chest keloids after acne", "Silicone + monthly triamcinolone; treat acne; no excision"],
["Burn scar ulcer that won't heal", "Biopsy for Marjolin ulcer"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Recurrence (high after excision alone)</li><li>Steroid: atrophy, pale skin, telangiectasia</li><li>Contracture, itch, pain, distress</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Every 4 weeks during injections; then every few months for a year after excision to catch recurrence early.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Post-surgical keloid", src: "images/keloid-surgical.jpg", mod: "Clinical photograph", ctx: "After surgery", loc: "Skin", find: "Raised firm scar extending beyond the incision", interp: "Keloid — not hypertrophic scar", by: "Htirgan", page: "https://commons.wikimedia.org/wiki/File:Keloid,_Post_Surgical.JPG", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised scar", [F.d("Beyond the wound edge?"), F.a, F.b([["No", F.ok("Hypertrophic: silicone, pressure, time; steroid if itchy or thick")], ["Yes", F.e("Keloid: silicone + monthly triamcinolone")]]), F.a, F.d("Not flattening or wants removal?"), F.a, F.e("Excision with steroid before/after ± pressure (specialist)")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Excision alone", "Recurs larger", "Always with adjuvant"],
["Injecting into fat", "Atrophy, no effect", "Inject into the scar itself"],
["Piercing in a keloid former", "New keloid", "Counsel"],
["Calling any lump a keloid", "Missed sarcoma or SCC", "Biopsy atypical lesions"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Keloid vs hypertrophic scar?", "Keloid extends beyond the wound; hypertrophic stays within it.")}
${qa("Intern/MO", "First-line treatment?", "Silicone + intralesional triamcinolone.")}
${qa("Specialist", "Why not excise alone?", "High recurrence, often larger; combine with steroid injections.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Keloids. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/keloids" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Walsh LA, Wu E, Pontes D, et al. Keloid treatments: an evidence-based systematic review of recent advances. Syst Rev 2023;12:42. <a href="https://doi.org/10.1186/s13643-023-02192-7" target="_blank" rel="noopener">doi:10.1186/s13643-023-02192-7</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2026", "<span class='pass'>Read directly</span>", "Definition, sites, treatment"],
["Syst Rev 2023", "<span class='pass'>Read directly</span>", "Full text (Europe PMC)"],
["Triamcinolone dose", "<span class='pass'>Checked</span>", "20–40 mg/mL in studies; lower facial dilution is practice"],
["Silicone duration", "<span class='unv'>Not read</span>", "12–24 h/day for months is common practice"],
["Bhutan NEML", "<span class='pass'>Checked</span>", "Triamcinolone 40 mg/mL and 0.1% ointment"],
["DOI", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "keloidplan"]], "qc")}` }
]
});
