/* Bursitis (olecranon, prepatellar, trochanteric, subacromial, pes anserine and others), including septic bursitis. NEW disease
   (batch N-57, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — no bursitis section (searched "bursitis"); NEML 2025 (ibuprofen 400 mg, diclofenac inj,
   paracetamol, cloxacillin caps/inj, cefazolin inj [DH with surgeon], cotrimoxazole, triamcinolone acetonide 40 mg/mL inj,
   lignocaine 2%). Merck Manual Professional, Bursitis (Apr 2026: sites and eponyms; causes injury, overuse/pressure, OA, gout,
   pseudogout, RA, infection — S. aureus acute, mycobacteria chronic; olecranon and prepatellar most prone to infection; clinical
   diagnosis, US/MRI for deep bursae; aspirate if painful, red, warm or immunosuppressed — cell count, Gram stain, culture, crystals;
   haemorrhagic bursitis on anticoagulants; rest, NSAIDs, physiotherapy; anti-staphylococcal antibiotics after aspiration, drainage or
   excision; intrabursal depot steroid 0.5–1 mL triamcinolone 40 mg/mL ± 1 mL lidocaine 2% for persistent deep bursitis, short-term
   relief < 6 weeks; post-injection flare). Khodaee M. Common Superficial Bursitis. Am Fam Physician 2017;95(4):224-231 (read on aafp.org;
   fever = septic until proven otherwise; temperature differential > 2.2 °C sens 100%/spec 94%; S. aureus 80–85%; fluid WBC septic
   1,000–450,000, non-septic < 1,500 microtraumatic, < 10,000 haemorrhagic, < 20,000 crystal, < 60,000 RA; fluid:serum glucose < 0.5;
   18–22 G needle, Z-track, aspirate before antibiotics; do not aspirate aseptic noninflammatory bursitis; first-generation
   cephalosporin or penicillinase-resistant penicillin; clindamycin or TMP-SMX if allergic; vancomycin if MRSA; oral-only failed
   39–50%; 10–14 days; steroid not routine for superficial microtraumatic bursitis). AAOS OrthoInfo Elbow (Olecranon) Bursitis and
   Hip Bursitis (pads, splint, NSAIDs; aspiration + steroid if no response at 3–6 weeks; trochanteric injection; limit injections;
   bursectomy). Antibiotic doses below are taken from the bone and joint page of this guide (bonejoint-adult) — the bursitis sources
   give drug classes only. */
registerPage({
id: "bursitis",
title: "Bursitis (incl. Septic Bursitis)",
subtitle: "Inflammation of a bursa — a small fluid sac that lets tendons and skin glide over bone. Most bursitis comes from pressure, overuse or a knock and settles with rest, padding and an anti-inflammatory. A hot, red bursa, especially at the elbow or front of the knee, may be infected: aspirate it before antibiotics.",
age: "Adults; manual workers and older adults", specs: ["ortho", "rheum", "emerg", "medicine"],
keywords: ["bursitis", "olecranon bursitis", "student's elbow", "prepatellar bursitis", "housemaid's knee", "trochanteric bursitis", "greater trochanteric pain", "subacromial bursitis", "pes anserine bursitis", "septic bursitis", "swollen elbow", "swelling over kneecap", "bursal aspiration", "steroid injection"],
related: ["bonejoint-adult", "gout-adult", "shoulder-adult", "knee-pain-adult", "ssti-adult", "ra-adult", "hallux-valgus", "achilles-ganglion"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Bursitis is acute or chronic inflammation of a bursa; most cases are traumatic or idiopathic, but infection and crystals must be excluded (Merck; AFP 2017).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Common sites</h4><p>Elbow (olecranon), front of knee (prepatellar), side of hip (trochanteric), shoulder (subacromial).</p></div>
<div><h4>Key question</h4><p>Is it septic? Fever, heat, redness, skin break, immunosuppression.</p></div>
<div><h4>Septic</h4><p>Aspirate first; anti-staphylococcal antibiotic 10–14 days (AFP 2017).</p></div>
<div><h4>Non-septic</h4><p>Rest, padding, ice, ${dr("ibuprofen")}, physiotherapy.</p></div>
<div><h4>Deep, persistent</h4><p>Intrabursal triamcinolone after infection excluded (Merck).</p></div>
<div><h4>Do not</h4><p>Aspirate a cool, non-inflamed superficial bursa — risk of infection.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on bursitis. NEML has ${dr("cloxacillin")} (oral and injection), ${dr("cefazolin")} (district hospitals with a surgeon), ${dr("cotrimoxazole")}, ${dr("ibuprofen")}, triamcinolone 40 mg/mL and lignocaine 2%. Farmers and labourers who kneel or lean on elbows are at risk — advise knee and elbow pads. Send aspirate for Gram stain and culture where a laboratory is available.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Bursa", "Common name / cause (Merck; AAOS)"], [
["Olecranon", "Miner's or student's elbow — leaning, blow, gout, infection"],
["Prepatellar", "Housemaid's knee — kneeling, infection"],
["Greater trochanteric", "Lateral hip pain — overuse, IT band, leg-length difference, spine disease"],
["Subacromial / subdeltoid", "With rotator cuff tendinopathy"],
["Pes anserine", "Medial knee, with knee OA"],
["Iliopsoas", "Groin, with hip OA"],
["Ischial", "Weaver's bottom — prolonged sitting"],
["Retrocalcaneal; 1st metatarsal head", "Heel; bunion"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Bursitis", [F.s("Pressure, overuse, blow, crystals, arthritis or skin break"), F.a, F.e("Synovial lining of bursa inflamed — fluid collects"), F.a, F.b([["Aseptic", F.e("Pain on pressure/motion, swelling")], ["Septic", F.e("Bacteria (S. aureus 80–85%) — hot, red, pitting oedema, fever")]]), F.a, F.e("Chronic: thick wall, adhesions, recurrence")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Steroid for superficial bursitis", "AAOS: aspiration + steroid if olecranon bursitis persists 3–6 weeks", "AFP 2017: not routine — skin atrophy, infection; no proven benefit", "Avoid routinely; consider only after infection excluded"],
["Septic bursitis: surgery first?", "Some centres bursectomy first-line", "Review: nonsurgical may do better (AFP 2017)", "Aspiration + antibiotics; surgery if not improving"],
["Oral vs IV antibiotics", "Oral for mild, immunocompetent (AFP 2017)", "Oral-only failed 39–50% (AFP 2017)", "IV if systemic signs or immunosuppressed"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Aseptic", "Septic (AFP 2017; Merck)"], [
["Swelling", "Fluctuant, often painless (olecranon)", "Tense, tender"],
["Skin", "Normal or mildly warm", "Red, hot, pitting oedema, cellulitis, skin break"],
["Temperature difference", "Small", "> 2.2 °C vs other side predicted infection"],
["Fever", "Absent", "Present in many — but absence does not exclude"],
["Joint movement", "Usually preserved (bursa ≠ joint)", "Preserved; pain at end of flexion"],
["Deep bursitis", "Pain on pressure and certain movements", "—"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Septic arthritis", "Painful restricted joint movement in all directions — joint aspiration"],
["Cellulitis", "Redness without fluctuant bursal swelling"],
["Gout / pseudogout flare", "Crystals in fluid; tophi"],
["Haemorrhagic bursitis", "Blow or anticoagulant; bloody fluid"],
["Rheumatoid nodule", "Firm, non-fluctuant, known RA"],
["Rotator cuff tendinopathy, hip OA", "Deep pain patterns; imaging"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Finding (AFP 2017; Merck)"], [
["Bursal aspiration (18–22 G, sterile, Z-track)", "Before antibiotics if infection suspected"],
["Fluid WBC", "Septic 1,000–450,000/mm³; microtraumatic < 1,500; haemorrhagic < 10,000; crystal < 20,000; RA < 60,000"],
["Gram stain, culture", "Positive in septic bursitis"],
["Fluid:serum glucose", "< 0.5 suggests infection"],
["Crystal microscopy", "Urate (gout), CPPD"],
["CBC, CRP, ESR, blood glucose, blood culture", "Normal results do not exclude infection"],
["Ultrasound / MRI", "Deep bursae; MRI if aspiration fails and infection feared"]])}
` },

{ id: "staging", title: "Septic or not? helper", html: `
<p>Choose the bursa, tick features and add fluid results if aspirated.</p>
<div class="calc" data-calc="bursaplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Aseptic bursitis (Merck; AFP 2017; AAOS)</h4>
<ul><li>Avoid the pressure: pads, change kneeling/leaning habits; ice and elevation; compression wrap.</li>
<li>NSAID such as ${dr("ibuprofen")} for limited periods; ${dr("paracetamol")}.</li>
<li>Physiotherapy as pain allows; pendulum exercises for the shoulder; IT-band stretching for the hip.</li>
<li>Deep bursa not settling (trochanteric, subacromial, pes anserine) and infection excluded: triamcinolone 40 mg/mL 0.5–1 mL ± 1 mL lignocaine 2% into the bursa — short-term relief; limit repeats (Merck; AAOS).</li>
<li>Persistent or recurrent bursitis interfering with function: bursectomy (open or endoscopic).</li></ul>
<h4>Septic bursitis (AFP 2017; Merck)</h4>
<ul><li>Aspirate and send fluid before the first antibiotic dose.</li>
<li>Anti-staphylococcal antibiotic: ${dr("cloxacillin")} or ${dr("cefazolin")} (doses as in the bone and joint infection page: cloxacillin 2 g IV 6-hourly, cefazolin 2 g IV 8-hourly); mild cases in healthy adults may take oral ${dr("cefalexin")} or cloxacillin.</li>
<li>Penicillin allergy: clindamycin or ${dr("cotrimoxazole")}; MRSA risk: ${dr("vancomycin")}.</li>
<li>Usual total course 10–14 days; admit for IV therapy if fever, systemic illness or immunosuppression.</li>
<li>Repeat aspiration if fluid reaccumulates; drainage or bursectomy if not improving.</li></ul>
<h4>Haemorrhagic and crystal bursitis</h4>
<ul><li>Haemorrhagic: compression, ice; check INR on warfarin. Crystal: treat as a gout flare (see gout page).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
[dr("ibuprofen"), "400 mg 8-hourly with food", "Aseptic bursitis; short course"],
["Triamcinolone acetonide", "0.5–1 mL of 40 mg/mL into deep bursa", "Infection excluded (Merck); NEML"],
["Lidocaine (lignocaine) 2%", "About 1 mL 2% with steroid", "Merck"],
[dr("cloxacillin"), "2 g IV 6-hourly (oral 500 mg 6-hourly for mild)", "Septic; NEML"],
[dr("cefazolin"), "2 g IV 8-hourly", "Septic; NEML at DH with surgeon"],
[dr("cefalexin"), "500 mg–1 g 6-hourly", "Oral step-down"],
[dr("cotrimoxazole"), "Per formulary", "Penicillin allergy (AFP 2017)"],
[dr("vancomycin"), "15–20 mg/kg 12-hourly", "MRSA risk"]])}
<p>Antibiotic doses are from this guide's bone and joint infection page; the bursitis sources give drug classes only.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Diabetes, CKD, steroids, alcohol use", "Up to half of septic bursitis; signs may be minimal — aspirate (AFP 2017; Merck)"],
["On anticoagulants", "Haemorrhagic bursitis (Merck)"],
["Gout or RA", "Crystal or inflammatory bursitis; still exclude infection"],
["Kneeling workers, students leaning on elbows", "Pads; habit change"],
["Children", "Uncommon — consider septic arthritis or osteomyelitis first"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Painless soft swelling over the elbow after leaning", "Aseptic olecranon bursitis — pad, NSAID; do not aspirate"],
["Hot red knee swelling with a graze, fever 38.5 °C", "Septic prepatellar bursitis — aspirate, IV cloxacillin, admit"],
["Diabetic with mildly warm elbow bursa, no fever", "Aspirate — infection may be subtle"],
["Side-of-hip pain lying on that side for months", "Trochanteric bursitis — physio, NSAID, injection if persistent"],
["Bursa swelling on warfarin after a fall", "Haemorrhagic — compression, INR"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Spread of infection, sepsis", "Septic bursitis"],
["Chronic or recurrent bursitis", "Thick wall, adhesions (Merck)"],
["Sinus or fistula", "After repeated aspiration / infection"],
["Iatrogenic infection", "Aspirating a non-inflamed bursa (AFP 2017)"],
["Skin atrophy, depigmentation", "Steroid injection"],
["Post-injection flare", "Within 24 h, lasts ≤ 48 h (Merck)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Septic bursitis: review within 48 hours and after culture results; repeat aspiration if refilling. Aseptic: review at 3–6 weeks; consider injection or referral if not improving (AAOS).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Olecranon bursitis", src: "images/olecranon-bursitis.jpg", mod: "Clinical photograph", ctx: "Adult with elbow swelling", loc: "Back of the elbow over the olecranon", find: "Well-defined fluctuant swelling over the olecranon", interp: "Olecranon bursitis — superficial bursa prone to infection; aspirate if hot or red (Merck)", by: "NJC123", page: "https://commons.wikimedia.org/wiki/File:Bursitis_Elbow_WC.JPG", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Swollen or painful bursa", [F.d("Fever, heat, redness, skin break or immunosuppressed?"), F.a, F.b([["Yes", F.e("Aspirate → Gram, culture, WBC, crystals, glucose")], ["No", F.ok("Pads, ice, NSAID, physio")]]), F.a, F.d("Septic fluid?"), F.a, F.b([["Yes", F.e("Anti-staph antibiotic 10–14 days ± drainage")], ["Crystals", F.e("Treat gout/CPPD")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antibiotics before aspiration", "No culture result", "Aspirate first (AFP 2017)"],
["Injecting steroid into a possibly infected bursa", "Worsens infection", "Exclude infection first"],
["Aspirating a cool superficial bursa", "Introduces infection", "Conservative care"],
["Calling it septic arthritis", "Unnecessary joint washout", "Check joint range — preserved in bursitis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest organism in septic bursitis?", "Staphylococcus aureus (80–85%).")}
${qa("Student", "Which bursae are most often infected?", "Olecranon and prepatellar (superficial).")}
${qa("Intern/MO", "Fluid:serum glucose ratio suggesting infection?", "Less than 0.5.")}
${qa("Intern/MO", "Usual antibiotic duration?", "10–14 days.")}
${qa("Specialist", "Typical trochanteric bursa injection?", "0.5–1 mL triamcinolone 40 mg/mL ± 1 mL lidocaine 2% after excluding infection.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Bursitis. Apr 2026. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/bursa-muscle-and-tendon-disorders/bursitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Khodaee M. Common Superficial Bursitis. Am Fam Physician. 2017;95(4):224-231. <a href="https://www.aafp.org/pubs/afp/issues/2017/0215/p224.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-4">American Academy of Orthopaedic Surgeons. OrthoInfo: Elbow (Olecranon) Bursitis; Hip Bursitis. <a href="https://www.orthoinfo.org/en/diseases--conditions/hip-bursitis/" target="_blank" rel="noopener">orthoinfo.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; drugs on NEML"],
["Merck bursitis", "<span class='pass'>Read directly</span>", "Apr 2026"],
["AFP 2017 (Khodaee)", "<span class='pass'>Read</span>", "Text partly via summary of the page end (antibiotic paragraph)"],
["Septic fluid thresholds", "<span class='unv'>1 source</span>", "AFP 2017"],
["Intrabursal triamcinolone dose", "<span class='pass'>2 sources</span>", "Merck dose; AAOS supports injection"],
["Antibiotic doses", "<span class='unv'>Not read in bursitis sources</span>", "Taken from bonejoint-adult page"],
["Calculator", "<span class='pass'>Tested</span>", "bursaplan"]], "qc")}` }
]
});
