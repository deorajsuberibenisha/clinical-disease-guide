/* Calcium pyrophosphate deposition disease (CPPD; pseudogout, chondrocalcinosis). NEW disease (batch N-92, 9 Dec 2026). Related: gout-adult, gitelman-bartter.
   Sources read: Bhutan STG 2024 (no CPPD section). NEML 2025: prednisolone 5/20 mg listed; colchicine and intra-articular steroid preparations to be confirmed locally.
   Merck Manual Professional, Calcium pyrophosphate deposition disease (Jul 2025; read directly 9 Dec 2026: intra-/extra-articular CPP
   crystal deposition; pseudogout (acute CPP crystal arthritis) or degenerative arthropathy; asymptomatic chondrocalcinosis common with age —
   knee, MCP joints, hip, wrist, annulus fibrosus, symphysis pubis; men and women equally; associations — trauma/surgery, hypomagnesaemia,
   hyperparathyroidism, gout, haemochromatosis, hypophosphatasia, Gitelman syndrome, X-linked hypophosphataemic rickets, familial hypocalciuric
   hypercalcaemia, old age; familial ANKH forms; acute, subacute or chronic arthritis usually knee, wrist or other large joints; diagnosis —
   rhomboid or rod-shaped crystals, non-birefringent or weakly positively birefringent; X-ray cartilage calcification supports but does not
   exclude gout or infection; younger patients with frequent flares need evaluation for underlying disease; treatment — drainage +
   intra-articular glucocorticoid (e.g. 40 mg prednisolone acetate into a knee), NSAIDs at anti-inflammatory doses, colchicine, oral
   glucocorticoids (useful when NSAIDs/colchicine unsuitable), IL-1 antagonists; colchicine 0.6 mg once or twice daily may reduce recurrent
   flares; no therapy removes CPP crystals).
   Guedes et al. 2025, J Pers Med, PMC12299270 (ultrasound review — title/abstract level: ultrasound is used to detect CPP deposits). */
registerPage({
id: "cppd-pseudogout",
title: "CPPD — Pseudogout and Chondrocalcinosis",
subtitle: "Calcium crystals (calcium pyrophosphate) deposit in joint cartilage, mostly in older people. Often they cause no symptoms and are just seen on X-ray. Sometimes they cause a sudden hot, swollen, painful joint — usually the knee or wrist — called pseudogout because it looks like gout. Draining the joint and a steroid injection, or anti-inflammatory tablets, settle the attack.",
age: "Mostly older adults; younger patients need a cause sought", specs: ["rheum", "medicine", "ortho"],
keywords: ["pseudogout", "CPPD", "calcium pyrophosphate deposition", "chondrocalcinosis", "acute CPP crystal arthritis", "hot swollen knee elderly", "wrist pseudogout", "rhomboid crystals", "weakly positive birefringent"],
related: ["gout-adult", "gitelman-bartter", "ra-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">An older person with a sudden hot, swollen knee or wrist, and rhomboid, weakly positively birefringent crystals in the joint fluid = acute CPP crystal arthritis (pseudogout) (Merck).${r(1)} Always exclude infection. Treat with drainage and intra-articular steroid, an NSAID, colchicine or oral steroid; in under-60s look for an underlying cause.</p>
<div class="glance">
<div><h4>Joints</h4><p>Knee, wrist, large joints.</p></div>
<div><h4>Crystals</h4><p>Rhomboid, weak +ve.</p></div>
<div><h4>X-ray</h4><p>Cartilage calcification.</p></div>
<div><h4>Exclude</h4><p>Septic arthritis, gout.</p></div>
<div><h4>Treat</h4><p>Inject steroid, NSAID, colchicine.</p></div>
<div><h4>Young?</h4><p>Check PTH, iron, Mg.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. If polarised light microscopy is not available, treat a hot joint as possible septic arthritis until fluid Gram stain and culture are back. NEML lists prednisolone tablets; confirm colchicine and injectable steroid supply locally.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Forms", "Asymptomatic chondrocalcinosis; acute flares (pseudogout); chronic degenerative arthritis"],
["Common sites of calcification", "Knee, MCP joints, hip, wrist, spinal discs, symphysis pubis"],
["Sex", "Men and women about equally"],
["Age", "Becomes more common with age"],
["Associations", "Hyperparathyroidism, haemochromatosis, low magnesium, hypophosphatasia, Gitelman syndrome, gout, joint injury/surgery"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("CPPD", [F.s("Excess pyrophosphate in cartilage (age, metabolic disease, ANKH gene)"), F.a, F.e("CPP crystals deposit"), F.a, F.b([["Silent", F.ok("Chondrocalcinosis on X-ray")], ["Shed into joint", F.e("Acute inflammation — pseudogout")]]), F.a, F.e("Chronic: degenerative arthritis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Guedes 2025", "This guide"], [
["Imaging", "X-ray calcification supports diagnosis", "Ultrasound detects deposits", "X-ray first; ultrasound where skilled"],
["Prevention of flares", "Colchicine 0.6 mg daily–BD may reduce", "Not addressed", "Consider for frequent flares"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Sudden painful, hot, swollen knee or wrist", "Merck"],
["Subacute or chronic arthritis of large joints", "Merck"],
["Can mimic gout, rheumatoid arthritis, osteoarthritis", "Merck"],
["Flare after surgery or illness", "Merck (trauma including surgery)"],
["No symptoms — calcification on X-ray only", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Septic arthritis", "Fever, pus, organisms on Gram stain — can coexist"],
["Gout", "Needle-shaped, strongly negatively birefringent crystals — see gout-adult"],
["Rheumatoid arthritis", "Symmetrical small joints, RF/anti-CCP"],
["Osteoarthritis", "Slow, mechanical pain"],
["Haemarthrosis", "Blood in joint; anticoagulant, injury"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Joint aspiration: crystals, cell count, Gram stain, culture", "Diagnosis; exclude infection (Merck)"],
["X-ray of joint", "Cartilage calcification (Merck)"],
["Ultrasound", "Detects deposits (Guedes 2025)"],
["Calcium, PTH, magnesium, phosphate, alkaline phosphatase, ferritin/iron", "Underlying causes, especially younger patients (Merck)"],
["Kidney function", "Before NSAID or colchicine"]])}
` },

{ id: "staging", title: "Hot joint helper", html: `
<p>Enter the findings; the tool separates CPP arthritis, gout and infection and suggests treatment (Merck).</p>
<div class="calc" data-calc="cppdplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Acute flare</b>: drain the joint and inject a glucocorticoid (e.g. 40 mg prednisolone acetate into a knee) once infection is excluded (Merck).${r(1)}</li>
<li>Or NSAID at anti-inflammatory dose (indomethacin, naproxen), or colchicine, or oral glucocorticoid (Merck).</li>
<li>Oral glucocorticoids are useful when NSAIDs and colchicine are unsuitable (Merck).</li>
<li><b>Recurrent flares</b>: colchicine 0.6 mg once or twice daily may reduce frequency (Merck).</li>
<li>Treat underlying disease (hyperparathyroidism, haemochromatosis, low magnesium) (Merck). No treatment removes the crystals (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose / use", "Source"], [
["Intra-articular prednisolone acetate", "e.g. 40 mg into a knee", "Merck"],
["NSAID (" + dr("ibuprofen") + ", naproxen, indomethacin)", "Anti-inflammatory dose, short course", "Merck"],
["Colchicine", "0.6 mg once or twice daily for prevention", "Merck (1 source)"],
[dr("prednisolone") + " (oral)", "When NSAIDs/colchicine unsuitable", "Merck"],
["Anakinra (IL-1 antagonist)", "Specialist, refractory", "Merck"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older people with kidney disease or ulcers", "Joint injection or oral steroid when NSAIDs unsuitable (Merck)"],
["Under 60 or frequent flares", "Search for metabolic cause (Merck)"],
["After surgery", "Flares are triggered by surgery (Merck)"],
["Gitelman syndrome", "Recognised cause (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, 78, hot knee 2 days after hip surgery, no fever", "Aspirate — CPP crystals likely; inject after Gram stain negative"],
["Man, 45, recurrent wrist pseudogout", "Check ferritin, calcium/PTH, magnesium"],
["Fever and cloudy fluid with CPP crystals", "Infection can coexist — treat as septic arthritis until culture back"],
["No microscope available", "Treat as possible infection; refer"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Chronic degenerative arthritis", "Merck"],
["Recurrent flares", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review after the flare. Investigate younger patients and those with frequent flares for an underlying cause (Merck). Consider colchicine prophylaxis for recurrent attacks (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Chondrocalcinosis of the knee", src: "images/chondrocalcinosis-knee.jpg", mod: "Plain X-ray, AP knee", ctx: "Calcium pyrophosphate deposition", loc: "Knee joint space (arrows)", find: "Thin linear calcification within the joint cartilage on both sides of the knee joint, marked by arrows", interp: "Chondrocalcinosis supports CPPD but does not exclude gout or infection (Merck)", by: "Taokinesis; annotated by Mikael Häggström (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Chondrocalcinosis_-_annotated.jpg", lic: "CC0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute hot joint", [F.s("Aspirate: Gram stain, culture, crystals"), F.a, F.d("Organisms / pus?"), F.a, F.b([["Yes", F.e("Septic arthritis — antibiotics")], ["No", F.d("Crystals?")]]), F.a, F.b([["Rhomboid, weak +", F.ok("CPP — inject/NSAID/colchicine")], ["Needles, strong −", F.e("Gout")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Injecting steroid into an infected joint", "Destroys joint, sepsis", "Gram stain first"],
["X-ray calcification = diagnosis", "Gout or infection missed", "Merck: does not exclude"],
["Not looking for a cause in young patients", "Haemochromatosis, hyperparathyroidism missed", "Screen (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Shape and birefringence of CPP crystals?", "Rhomboid or rod-shaped; non- or weakly positively birefringent (Merck).")}
${qa("Intern/MO", "Joints most often affected in acute attacks?", "Knee, wrist and other large joints (Merck).")}
${qa("Specialist", "Metabolic associations?", "Hyperparathyroidism, haemochromatosis, hypomagnesaemia, hypophosphatasia, Gitelman syndrome (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Calcium pyrophosphate deposition disease. Jul 2025. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/crystal-induced-arthritides/calcium-pyrophosphate-deposition-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Guedes LKN, Figueiredo LQ, Lopes FOA, et al. Ultrasonographic assessment of calcium pyrophosphate deposition disease: a comprehensive review. J Pers Med 2025. <a href="https://europepmc.org/article/PMC/PMC12299270" target="_blank" rel="noopener">PMC12299270</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", ""],
["Guedes 2025", "<span class='unv'>Title/abstract only</span>", "Ultrasound role"],
["Colchicine dose", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "cppdplan"]], "qc")}` }
]
});
