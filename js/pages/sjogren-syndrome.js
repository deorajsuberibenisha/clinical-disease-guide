/* Sjögren syndrome (Sjögren disease). NEW disease (batch N-48, 6 Dec 2026).
   Sources read directly: Merck Manual Professional "Sjögren Disease" (full review Nov 2024, updated Oct 2026: definition; secondary in
   about 30% of autoimmune disorders; middle-aged women; parotid enlargement in about one-third; arthralgia ~50%, arthritis ~20%;
   NHL risk about 16-fold; MALT predictors low C4, monoclonal gammopathy, cryoglobulinaemic vasculitis, persistent parotid enlargement;
   Schirmer < 5 mm in most patients vs 15 mm healthy, ~15% false +/−; unstimulated saliva ≤ 0.1 mL/min; RF > 70%; ESR raised 70%,
   anaemia 33%, leucopenia up to 25%; 2016 ACR/EULAR criteria table (modified from Shiboski 2016); treatment: preservative-free drops,
   punctal closure, topical ciclosporin; pilocarpine 5 mg tds or cevimeline 30 mg tds; HCQ 5 mg/kg/day for arthralgia; MTX 15–20 mg
   weekly; prednisone 1 mg/kg or rituximab for severe systemic disease). British Society for Rheumatology guideline 2025 (Price et al.,
   full text PMC12013823: recommendations with strength and SOA — ANA/ENA testing, salivary ultrasound, labial biopsy, lymphoma
   predictors, preservative-free drops 2–3-hourly, warm lid compress ≥ 10 min, pilocarpine 5 mg od → 5 mg tds/qds, HCQ trial 6–12 months
   for fatigue/systemic symptoms or hypergammaglobulinaemia, steroids short term only, biologics not routine, fluoride and xylitol,
   systemic features up to 70% / severe 15%; dRTA complete 5%, incomplete 25%; anti-Ro pregnancy: CHB about 1.8%; aspirin, HCQ).
   Bhutan: STG 2024 has no Sjögren section. NEML 2025: hydroxychloroquine 200 mg, methotrexate 2.5 mg, prednisolone, carboxymethyl
   cellulose 1% eye drops; pilocarpine only as 2% eye drops (no oral tablet). */
registerPage({
id: "sjogren-syndrome",
title: "Sjögren Syndrome (Sjögren Disease)",
subtitle: "A long-term autoimmune disease in which white cells damage the tear and saliva glands, causing dry eyes and dry mouth, often with tiredness, joint pain and sometimes lung, nerve, kidney or blood problems. Mostly middle-aged women. Lymphoma risk is raised — watch for persistent gland swelling. Treatment protects the eyes and teeth and treats organ involvement.",
age: "Adults (mostly middle-aged women); rarely children (juvenile Sjögren)", specs: ["rheum", "medicine", "ent"],
keywords: ["Sjögren syndrome", "Sjogren syndrome", "Sjögren disease", "Sjogren's", "sicca syndrome", "dry eyes and dry mouth", "xerostomia", "keratoconjunctivitis sicca", "anti-Ro", "anti-SSA", "anti-La", "SSB", "labial gland biopsy", "lip biopsy", "focus score", "Schirmer test", "parotid swelling", "MALT lymphoma", "pilocarpine", "hydroxychloroquine Sjögren", "congenital heart block anti-Ro"],
related: ["dry-eye", "sle-adult", "ra-adult", "raynaud-phenomenon", "leukaemia-lymphoma", "salivary-gland-disorders"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Sjögren is a chronic autoimmune disease: lymphocytes infiltrate the tear and saliva glands, so they make less fluid. It also affects other organs in many people (Merck; BSR).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Mostly middle-aged women (Merck).</p></div>
<div><h4>Core symptoms</h4><p>Dry, gritty eyes; dry mouth; tiredness; joint pain.</p></div>
<div><h4>Key test</h4><p><b>Anti-Ro (SSA)</b>; Schirmer test; lip (labial) gland biopsy.</p></div>
<div><h4>Beyond the glands</h4><p>Up to 70% have systemic features; severe in 15% (BSR).</p></div>
<div><h4>Danger</h4><p>Lymphoma risk about <b>16 times</b> higher (Merck).</p></div>
<div><h4>Treat</h4><p>Eye drops, mouth and dental care, pilocarpine; hydroxychloroquine or immunosuppression for systemic disease.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no Sjögren section. NEML 2025 lists <b>carboxymethyl cellulose 1% eye drops</b>, <b>hydroxychloroquine 200 mg</b> (district hospitals with a medical specialist), <b>methotrexate 2.5 mg</b> and <b>prednisolone</b>. Pilocarpine is listed only as 2% <i>eye drops</i> for glaucoma — the oral tablet used for dry mouth is not on the NEML. Anti-Ro testing and lip biopsy need referral to JDWNRH or a regional referral hospital.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types and who gets it", html: `
${tbl(["Type", "Meaning"], [
["Primary", "No other connective tissue disease (Merck)"],
["Secondary (associated)", "With another autoimmune disease — in about 30% of people with RA, SLE, systemic sclerosis, mixed CTD, Hashimoto thyroiditis, primary biliary cholangitis or autoimmune hepatitis (Merck)"],
["Juvenile Sjögren", "Children; recurrent parotid swelling is a common start (BSR)"]])}
<p>Health-related quality of life is markedly reduced, similar to RA and SLE. There is a small excess mortality, especially in men and in those with lung disease (BSR).${r(2)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Sjögren", [F.s("Genetic risk + unknown trigger"), F.a, F.e("Lymphocytes infiltrate tear and saliva glands"), F.a, F.e("Less tears and saliva → dry eyes, dry mouth, tooth decay, Candida"), F.a, F.d("B cells overactive (anti-Ro, RF, high IgG)"), F.a, F.b([["Systemic", F.e("Joints, lung, nerves, kidney (dRTA), skin vasculitis")], ["Long-standing", F.e("Lymphoma (MALT) — low C4, gland swelling, cryoglobulins")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2024/2026", "BSR 2025", "This guide"], [
["Pilocarpine dose", "5 mg three times a day", "Start 5 mg once daily, increase to 5 mg 3–4 times a day", "Start low, build up (fewer side effects)"],
["Hydroxychloroquine", "5 mg/kg/day for joint pain; limited trial data", "Trial 6–12 months for fatigue, systemic symptoms or high IgG (conditional)", "Reasonable trial; stop if no benefit"],
["Steroids", "Prednisone 1 mg/kg for severe organ disease", "Short term for specific indications only; not routine", "Only for organ-threatening disease, shortest course"],
["Rituximab", "Option in severe disease", "Not routine; for specific systemic complications", "Specialist decision"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["System", "Features"], [
["Eyes", "Gritty, burning, foreign-body feeling; may look normal"],
["Mouth", "Dry mouth, difficulty chewing and swallowing dry food, altered taste, tooth decay, oral Candida, salivary stones (Merck)"],
["Salivary glands", "Parotid enlargement in about one-third (Merck)"],
["Joints", "Joint pain about 50%; non-erosive arthritis about 20% (Merck)"],
["General", "Fatigue, poor sleep, low mood"],
["Skin and vessels", "Dry skin, Raynaud, purpura (vasculitis)"],
["Lungs", "Dry cough, interstitial lung disease (e.g. lymphocytic interstitial pneumonia) (Merck)"],
["Kidney", "Distal renal tubular acidosis — complete about 5%, incomplete about 25% (BSR); glomerulonephritis"],
["Nerves", "Polyneuropathy, mononeuritis, small-fibre neuropathy, CNS disease (Merck)"],
["Other", "Vaginal dryness, pancreatitis, liver disease, lymph node enlargement (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Medicine-induced dryness", "Anticholinergics, antihistamines, antidepressants, diuretics"],
["Age-related or evaporative dry eye", "Meibomian gland disease, screen use; no autoantibodies"],
["Radiotherapy to head and neck", "History (excludes the criteria)"],
["Hepatitis C, HIV", "Test; active HCV and advanced HIV exclude the criteria (Merck)"],
["IgG4-related disease, sarcoidosis, amyloidosis", "Gland swelling; exclusions (Merck)"],
["Diabetes, dehydration, anxiety", "Dry mouth without gland damage"],
["SLE or RA with secondary Sjögren", "Look for the other disease"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "What it shows"], [
["ANA, ENA (anti-Ro/SSA, anti-La/SSB)", "Only anti-Ro is in the classification criteria (Merck). Measure ENA even if ANA is negative when suspicion is high; do not test ANA without clinical reason (BSR)"],
["Rheumatoid factor", "Positive in > 70% (Merck)"],
["FBC, ESR, IgG, C3/C4, protein electrophoresis", "ESR raised in 70%, anaemia 33%, leucopenia up to 25% (Merck); low C4 and monoclonal band = lymphoma risk"],
["Schirmer test", "≤ 5 mm in 5 minutes in at least one eye counts (healthy about 15 mm); about 15% false positive and false negative (Merck)"],
["Ocular staining score", "≥ 5 counts (ophthalmologist)"],
["Unstimulated saliva flow", "≤ 0.1 mL/min counts (Merck)"],
["Salivary gland ultrasound", "Useful supporting evidence; not part of the adult criteria (BSR)"],
["Labial (lip) gland biopsy", "Focus score ≥ 1 (a cluster of ≥ 50 lymphocytes per 4 mm²) (Merck; BSR). Minor complications in up to 20%, mostly transient (BSR)"],
["Urine, creatinine, bicarbonate, potassium", "Renal tubular acidosis, nephritis"],
["Chest imaging and lung function", "If cough or breathlessness"]])}
` },

{ id: "staging", title: "2016 ACR/EULAR classification score", html: `
<p>Classification needs at least one symptom of dry eyes or mouth and no exclusion. Tick the findings; a score of 4 or more classifies primary Sjögren (Shiboski criteria as reproduced by Merck).</p>
<div class="calc" data-calc="sjogrenscore"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Eyes</h4>
<ul>
<li><b>Preservative-free lubricating drops</b> regularly (e.g. every 2–3 hours) (BSR; Merck); ointment at bedtime (Merck).${r(2)}</li>
<li>Warm eyelid compress for at least 10 minutes daily for lid (meibomian) disease (BSR).</li>
<li>Punctal plugs in selected people; topical ciclosporin or short-term steroid drops only under an ophthalmologist (BSR; Merck).</li>
</ul>
<h4>Mouth and teeth</h4>
<ul>
<li>Sips of water, saliva substitutes; sugar-free gum or xylitol products (BSR).</li>
<li><b>Fluoride toothpaste</b>, regular dental review — tooth decay is a major harm (BSR).</li>
<li>Treat oral Candida.</li>
<li><b>Pilocarpine</b> tablets if some gland function remains: start 5 mg once daily, increase to 5 mg 3–4 times a day (BSR); Merck uses 5 mg three times a day. Avoid in asthma/bronchospasm and angle-closure glaucoma (Merck). Side effects: sweating 43%, urinary frequency 10%, flushing 10% (BSR).</li>
</ul>
<h4>Systemic disease</h4>
<ul>
<li><b>Hydroxychloroquine</b>: trial for 6–12 months for fatigue, joint pain, systemic symptoms or high IgG (BSR); Merck dose 5 mg/kg once daily.${r(1)}</li>
<li><b>Methotrexate</b> 15–20 mg once weekly for definite arthritis or myositis (Merck).</li>
<li><b>Steroids</b>: short courses for specific organ problems only, not routinely (BSR). Severe vasculitis, neuropathy, lung disease: prednisone 1 mg/kg/day or rituximab, by a specialist (Merck).</li>
<li>Biologics and IV immunoglobulin are not routine — only for specific complications (BSR).</li>
<li>Fatigue: activity pacing, sleep, exercise (BSR).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose (source)", "Notes"], [
["Preservative-free eye drops (e.g. carboxymethyl cellulose 1%)", "Every 2–3 hours as needed (BSR)", "NEML 2025"],
["Pilocarpine tablets", "5 mg once daily → 5 mg 3–4 times a day (BSR); 5 mg tds (Merck)", "Not on NEML as tablets; avoid in asthma, angle-closure glaucoma"],
[dr("hydroxychloroquine"), "5 mg/kg once daily (Merck); trial 6–12 months (BSR)", "Retinal screening while on treatment"],
[dr("methotrexate"), "15–20 mg once weekly (Merck)", "With folic acid; blood monitoring"],
[dr("prednisolone"), "Short course; up to 1 mg/kg/day for severe organ disease (Merck)", "Not routine (BSR)"],
["Rituximab", "Specialist", "Severe vasculitis, neuropathy, lung disease, MALT lymphoma"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy with anti-Ro (± anti-La)", "Congenital heart block in about 1.8% (BSR review). Consider HCQ in pregnancy; offer HCQ after a previous affected baby; aspirin if high pre-eclampsia risk; fetal heart monitoring; refer urgently if heart block is found (BSR)"],
["Children (juvenile Sjögren)", "Recurrent parotitis common; after excluding infection and stones: NSAIDs or short oral steroids with massage (BSR)"],
["Men", "Higher risk of lymphoma and excess mortality (BSR)"],
["Older adults on many medicines", "Check for drug-induced dryness first"],
["Peri- or post-menopausal women", "Vaginal moisturisers ± local oestrogen (BSR)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, 50, dry eyes and mouth, anti-Ro positive", "Score the criteria; eye and dental care; pilocarpine trial; screen bloods and urine"],
["Known Sjögren, new hard parotid swelling lasting weeks", "Suspect lymphoma — urgent investigation (BSR)"],
["Low potassium and metabolic acidosis", "Distal renal tubular acidosis — check urine pH; replace bicarbonate and potassium"],
["Anti-Ro positive woman planning pregnancy", "Counsel on heart block; plan HCQ and fetal monitoring"],
["Dry mouth only, on amitriptyline", "Review the medicine before diagnosing Sjögren"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Corneal damage and ulcers</li><li>Dental decay and tooth loss; oral Candida; salivary stones (Merck)</li><li><b>Non-Hodgkin (MALT) lymphoma</b> — about 16-fold risk (Merck)</li><li>Interstitial lung disease</li><li>Renal tubular acidosis, kidney stones</li><li>Neuropathy, vasculitis</li><li>Congenital heart block and neonatal lupus in babies of anti-Ro mothers</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Rheumatology follow-up, especially with systemic disease (BSR). Each visit, check the glands, lymph nodes, skin (purpura), blood count, C3/C4 and immunoglobulins. Arrange regular dental and eye review. If on hydroxychloroquine, arrange retinal screening. Give written information and support group contacts (BSR).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Labial salivary gland in Sjögren syndrome", src: "images/sjogren-lip-biopsy.jpg", mod: "Histology (H&E)", ctx: "Minor salivary gland biopsy from the lip", loc: "Minor salivary gland lobule", find: "Dense collection of lymphocytes beside the gland acini", interp: "Focal lymphocytic sialadenitis; a focus score ≥ 1 scores 3 points in the 2016 criteria (Merck; BSR)", by: "KGH (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Sjogren%27s_syndrome_1.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dry eyes and dry mouth", [F.d("Medicine, radiotherapy, HCV/HIV cause?"), F.a, F.b([["Yes", F.e("Treat the cause")], ["No", F.s("Anti-Ro/La, ANA, RF, FBC, IgG, C3/C4, Schirmer")]]), F.a, F.d("Score ≥ 4 (lip biopsy if needed)?"), F.a, F.b([["Yes", F.ok("Sjögren: eye, mouth, dental care; screen organs")], ["No", F.e("Symptomatic care; review")]]), F.a, F.d("Lymphoma signs or organ disease?"), F.a, F.b([["Yes", F.e("Urgent rheumatology / haematology")], ["No", F.ok("HCQ trial if fatigue or joint pain")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it \"just dry eyes\"", "Misses systemic disease and lymphoma", "Check bloods, urine, glands, nodes"],
["Ignoring a persistently swollen parotid", "MALT lymphoma", "Investigate early (BSR)"],
["Using drops with preservatives every hour", "Toxic to the cornea", "Preservative-free drops"],
["No dental plan", "Rapid decay", "Fluoride, xylitol, dental review"],
["Not warning anti-Ro mothers", "Congenital heart block", "Pre-pregnancy counselling"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which autoantibody is in the 2016 criteria?", "Anti-Ro (SSA) — 3 points.")}
${qa("Intern/MO", "What score classifies primary Sjögren?", "4 or more (focus score ≥ 1 = 3, anti-Ro = 3, ocular staining, Schirmer and saliva flow 1 each).")}
${qa("Intern/MO", "Pilocarpine is contraindicated in which conditions?", "Asthma/bronchospasm and angle-closure glaucoma.")}
${qa("Specialist", "Strongest single predictor of lymphoma?", "Low C4 (BSR); also gland swelling, lymphadenopathy, cryoglobulins, monoclonal band, focus score > 4.")}
${qa("Specialist", "Risk of congenital heart block in anti-Ro positive pregnancy?", "About 1.8% (BSR systematic review), higher after a previous affected baby.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Sjögren disease. Full review Nov 2024, updated Oct 2026. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/autoimmune-rheumatic-disorders/sj%C3%B6gren-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Price EJ, Benjamin S, Bombardieri M, et al. British Society for Rheumatology guideline on management of adult and juvenile onset Sjögren disease. Rheumatology (Oxford) 2025;64(2):409-439. <a href="https://doi.org/10.1093/rheumatology/keae152" target="_blank" rel="noopener">doi:10.1093/rheumatology/keae152</a></li>
<li id="ref-3">Shiboski CH, Shiboski SC, Seror R, et al. 2016 ACR/EULAR classification criteria for primary Sjögren's syndrome. Arthritis Rheumatol 2017;69(1):35-45. <a href="https://doi.org/10.1002/art.39859" target="_blank" rel="noopener">doi:10.1002/art.39859</a> (criteria as reproduced by Merck)</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025; Standard Treatment Guidelines 2024.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck Sjögren disease", "<span class='pass'>Read directly</span>", "Updated Oct 2026"],
["BSR 2025 guideline", "<span class='pass'>Read directly</span>", "Full text PMC12013823"],
["Shiboski 2016 criteria", "<span class='unv'>Not read</span>", "Primary paper not accessible; criteria from Merck's reproduction"],
["EULAR 2019 treatment recommendations", "<span class='unv'>Not read</span>", "Access blocked"],
["Pilocarpine dose", "<span class='pass'>2 sources</span>", "Merck + BSR (titration differs, shown)"],
["HCQ 5 mg/kg; MTX 15–20 mg weekly; prednisone 1 mg/kg", "<span class='unv'>1 source</span>", "Merck only; BSR gives indications without doses"],
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No STG section; NEML items listed"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "sjogrenscore"]], "qc")}` }
]
});
