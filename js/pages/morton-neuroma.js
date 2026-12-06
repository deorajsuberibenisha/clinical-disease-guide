/* Interdigital (Morton) neuroma. NEW disease (batch N-58, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — no section; NEML 2025 (ibuprofen; triamcinolone acetonide 40 mg/mL injection; lignocaine 2%).
   Merck Manual Professional, Interdigital Neuroma (Sept 2026: benign perineural fibrosis of a plantar digital nerve; narrow/constrictive
   footwear, splayfoot; third intermetatarsal space most often; ache → burning/lancinating, paresthesia, pebble sensation; Mulder sign;
   MRI to exclude other lesions; footwear, insoles, metatarsal pad proximal to heads, rest, ice; local anaesthetic injection;
   perineural long-acting steroid + LA at 45° from dorsal side; alcohol 20%, radiofrequency, cryoablation; excision; stump neuroma).
   AAOS OrthoInfo, Morton's Neuroma (2026: about 8× more common in women, ages 30–60; third > second web space; burning, pebble,
   numbness, worse with high heels/tight shoes; web-space compression, Mulder click, diagnostic LA injection; X-ray to exclude stress
   fracture/arthritis; ultrasound preferred imaging; wide toe box, low heel, orthotics/metatarsal pads, NSAIDs; steroid injection
   relief 50–70%; ablation 70–80%; surgery after 3–6 months — decompression or neurectomy, 80–95% success, 5–20% recurrence;
   post-op shoe, normal shoes ~4 weeks; conservative relief up to ~50%). */
registerPage({
id: "morton-neuroma",
title: "Morton (Interdigital) Neuroma",
subtitle: "A thickened, irritated nerve between the toes — usually between the third and fourth — that causes burning pain in the ball of the foot and a feeling of walking on a pebble. Tight, narrow or high-heeled shoes are the main cause. Wider shoes and a metatarsal pad help many; an injection or surgery helps the rest.",
age: "Adults 30–60, mostly women", specs: ["ortho", "rehab"],
keywords: ["Morton neuroma", "Morton's neuroma", "interdigital neuroma", "metatarsalgia", "pain ball of foot", "pebble in shoe feeling", "burning toes", "third web space pain", "Mulder sign", "forefoot pain high heels"],
related: ["plantar-fasciitis", "hallux-valgus", "flat-feet", "neuropathy-adult", "diabeticfoot-adult", "gout-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Interdigital neuroma is benign perineural fibrosis of a plantar digital nerve, a common cause of metatarsalgia (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Women about 8× more than men; age 30–60 (AAOS).</p></div>
<div><h4>Where</h4><p>Third web space most often, then second.</p></div>
<div><h4>Feels like</h4><p>Burning, shooting pain to toes; pebble in the shoe; relief on taking shoe off.</p></div>
<div><h4>Test</h4><p>Web-space tenderness; Mulder click on squeezing the forefoot.</p></div>
<div><h4>Treat</h4><p>Wide low shoes, metatarsal pad, NSAID; injection; surgery after 3–6 months.</p></div>
<div><h4>Not a tumour</h4><p>Fibrosis, not a true neoplasm.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Pointed or tight dress shoes and high heels are the usual culprits; a cheap felt metatarsal pad and roomier shoes are first-line. ${dr("ibuprofen")}, triamcinolone 40 mg/mL and lignocaine 2% are on the NEML for the injection step.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck; AAOS)"], [
["Nature", "Benign perineural fibrosis — a misnomer, not a neoplasm"],
["Cause", "Constrictive footwear; less often nerve traction from splayfoot"],
["Site", "Third intermetatarsal space most often; can be other or multiple spaces"],
["Who", "Women, 30–60 years"],
["Laterality", "Usually one foot; sometimes both"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Morton neuroma", [F.s("Narrow toe box / high heels compress forefoot"), F.a, F.e("Repeated trauma to the common plantar digital nerve under the intermetatarsal ligament"), F.a, F.e("Inflammation → perineural fibrosis"), F.a, F.e("Burning, shooting pain and numbness of adjacent toes")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Alcohol sclerosing injection", "May help (Merck; AAOS)", "Risks more perineural fibrosis (Merck)", "Specialist option"],
["Decompression vs neurectomy", "Decompression preserves sensation", "Neurectomy higher relief; numbness, stump neuroma (AAOS)", "Surgeon and patient choice"],
["Imaging", "Ultrasound preferred (AAOS)", "MRI to exclude other lesions (Merck)", "Only if diagnosis unclear"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck; AAOS)"], [
["Early", "Mild ache in ball of foot with certain shoes"],
["Established", "Burning or lancinating pain radiating to toes; paraesthesia; pebble/marble sensation"],
["Relief", "Removing the shoe, massaging the forefoot"],
["Aggravating", "High heels, tight shoes, push-off"],
["Exam", "Tenderness in the web space (not over the metatarsal head); Mulder click; no visible lump"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Metatarsal stress fracture", "Point tenderness on the bone, swelling; X-ray/bone scan"],
["MTP joint synovitis / Freiberg disease", "Joint swelling; X-ray"],
["Gout", "Red, hot joint"],
["Tarsal tunnel syndrome", "Numb sole; Tinel behind medial malleolus"],
["Peripheral neuropathy", "Both feet, stocking distribution"],
["Plantar plate tear", "Toe drifting, positive drawer test"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use (Merck; AAOS)"], [
["Clinical exam + Mulder sign", "Usually diagnostic"],
["Diagnostic local anaesthetic injection", "Relief supports diagnosis"],
["Foot X-ray", "Exclude stress fracture, arthritis"],
["Ultrasound", "Preferred imaging if unsure"],
["MRI", "Exclude other interspace lesions"],
["Glucose", "If neuropathy suspected"]])}
` },

{ id: "staging", title: "Step-by-step helper", html: `
<div class="calc" data-calc="mortoncheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Step 1 — footwear (Merck; AAOS)</h4>
<ul><li>Wide toe box, low heel, cushioned sole; insoles; metatarsal pad placed just behind the metatarsal heads.</li>
<li>Rest, ice, ${dr("ibuprofen")} for limited periods.</li></ul>
<h4>Step 2 — injection</h4>
<ul><li>Local anaesthetic alone can settle early cases (Merck).</li>
<li>Persistent: long-acting steroid (e.g. triamcinolone 40 mg/mL) with local anaesthetic into the web space, needle at 45° from the dorsal side at the level of the MTP joints (Merck); short-term relief in about 50–70% (AAOS). Repeat sparingly (fat-pad atrophy).</li>
<li>Ablation (alcohol, radiofrequency, cryo) where available — 70–80% success (AAOS).</li></ul>
<h4>Step 3 — surgery</h4>
<ul><li>Symptoms persisting 3–6 months despite the above: decompression or neurectomy; 80–95% long-term success; 5–20% recurrence; stump neuroma possible (AAOS; Merck).</li>
<li>Post-op stiff-soled shoe; normal shoes by about 4 weeks (AAOS).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("ibuprofen"), "Pain", "Short courses"],
["Triamcinolone acetonide 40 mg/mL", "Web-space injection with local anaesthetic", "NEML"],
["Lidocaine (lignocaine) 2%", "Diagnostic / therapeutic injection", "NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Women wearing heels", "Commonest group (AAOS)"],
["Runners, dancers", "Repetitive forefoot loading"],
["Diabetes", "Exclude neuropathy and ulcer before injection"],
["Flat or splayed feet", "Orthoses (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Office worker, burning 3rd/4th toes in pointed shoes", "Wider shoes, metatarsal pad, NSAID"],
["Pain persists 2 months despite shoes", "Steroid + LA injection"],
["Recurrence after neurectomy", "Stump neuroma — surgical review"],
["Swelling on top of foot after long walk", "Stress fracture — X-ray, not neuroma"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Chronic pain, limited footwear", "Untreated"],
["Fat-pad atrophy, skin depigmentation", "Repeated steroid injections"],
["Permanent toe numbness", "Neurectomy (AAOS)"],
["Stump neuroma, recurrence", "After excision (Merck; AAOS)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review after 6–8 weeks of footwear changes; after injection review at 4–6 weeks. Refer if no lasting relief by 3–6 months.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Mulder sign (Merck)", [F.s("Squeeze the metatarsal heads together with one hand"), F.a, F.e("Press the web space from below with the other thumb"), F.a, F.e("Click + reproduction of burning pain = positive")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Forefoot burning pain", [F.d("Bone tenderness / swelling?"), F.a, F.b([["Yes", F.e("X-ray — stress fracture, arthritis")], ["No", F.e("Web-space tenderness + Mulder sign")]]), F.a, F.ok("Footwear + pad + NSAID"), F.a, F.e("Injection if persistent"), F.a, F.e("Surgery after 3–6 months")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating a stress fracture as a neuroma", "Fracture progresses", "Check bone tenderness; X-ray"],
["Placing the metatarsal pad under the heads", "More pain", "Place it just behind the heads"],
["Many repeated steroid injections", "Fat-pad atrophy", "Limit; consider surgery"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest web space?", "Third (between 3rd and 4th toes).")}
${qa("Student", "Classic symptom?", "Feeling of a pebble in the shoe with burning toe pain.")}
${qa("Intern/MO", "Name the clinical click sign.", "Mulder sign.")}
${qa("Specialist", "Success rate of surgery?", "About 80–95% long-term (AAOS).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Interdigital Neuroma. Sept 2026. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/foot-and-ankle-disorders/interdigital-neuroma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">American Academy of Orthopaedic Surgeons. OrthoInfo: Morton's Neuroma. 2026. <a href="https://www.orthoinfo.org/en/diseases--conditions/mortons-neuroma/" target="_blank" rel="noopener">orthoinfo.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; injection drugs on NEML"],
["Merck interdigital neuroma", "<span class='pass'>Read directly</span>", "Sept 2026"],
["AAOS OrthoInfo", "<span class='pass'>Read</span>", "2026"],
["Treatment ladder", "<span class='pass'>2 sources</span>", "Merck + AAOS"],
["Calculator", "<span class='pass'>Tested</span>", "mortoncheck"]], "qc")}` }
]
});
