/* Gas gangrene (clostridial myonecrosis) — NEW (batch N-374, 22 Dec 2026). Related: necfasc-fournier, pyomyositis, tetanus-adult, compartment-adult, sepsis-adult, fracture-adult, amputation-prosthetics, abortion-care, colorectal-cancer-adult, crush-syndrome. Sources (search summaries): StatPearls Gas gangrene (NBK500002 — debridement, penicillin + clindamycin, HBO complementary, mortality ~25%); MSD/Merck Clostridial soft-tissue infections (HBO should not delay surgery); Medscape (mortality 20–30%, spontaneous 67–100%, HBO controversial); AMBOSS; PubMed 6355502 (15-year series, 5% post-traumatic). Causes, signs, X-ray, Gram stain, re-look, tetanus recalled, marked. Calculator: ggcalc. */
registerPage({
id: "gas-gangrene",
title: "Gas gangrene (clostridial myonecrosis)",
subtitle: "Emergency: urgent surgical debridement plus IV penicillin G and clindamycin (inhibits toxin; clindamycin alone inadequate); penicillin allergy — clindamycin plus metronidazole; broaden to piperacillin–tazobactam or a carbapenem with clindamycin if Gram-negatives; amputation may be needed; hyperbaric oxygen controversial — adjunct only if it does not delay surgery; untreated nearly 100% fatal, treated mortality about 20–30% (spontaneous cases 67–100%); one trauma series 5%, worse with age, comorbidity and treatment delay (StatPearls, Merck/MSD, Medscape, AMBOSS; via search summary). Recalled: C. perfringens after deep contaminated wounds, crush, open fractures, septic abortion, bowel surgery; spontaneous C. septicum — colon cancer, neutropenia; pain out of proportion within hours–days, bronze/purple skin, bullae, crepitus, sweet smell, toxaemia, haemolysis, shock; X-ray gas; Gram-positive rods without neutrophils; do not wait for imaging; re-look surgery every 24 h; tetanus prophylaxis;",
age: "All ages (trauma, surgery, septic abortion)", specs: ["surg","emerg","ortho","id"],
keywords: ["gas gangrene","clostridial myonecrosis","Clostridium perfringens","crepitus wound","bronze skin bullae","necrotising soft tissue infection","Clostridium septicum","wound gas X-ray","septic abortion gas gangrene","myonecrosis"],
related: ["necfasc-fournier","pyomyositis","tetanus-adult","compartment-adult","sepsis-adult","fracture-adult","amputation-prosthetics","abortion-care","colorectal-cancer-adult","crush-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe pain spreading rapidly from a dirty deep wound, crush injury, open fracture, surgery or septic abortion — with swelling, bronze or purple skin, blisters, crackling under the skin (crepitus), a sweet smell and shock — is gas gangrene, which kills within hours; resuscitate, start IV benzylpenicillin plus clindamycin at once, and get the patient to theatre immediately for wide debridement (sometimes amputation) without waiting for scans, with re-look surgery every 24 hours.${r(1,2)}</p>
<div class="glance">
<div><h4>After</h4><p>Dirty deep wound.</p></div>
<div><h4>Sign</h4><p>Pain, crepitus.</p></div>
<div><h4>Skin</h4><p>Bronze, bullae.</p></div>
<div><h4>Drugs</h4><p>Penicillin + clinda.</p></div>
<div><h4>Surgery</h4><p>Now, wide.</p></div>
<div><h4>Re-look</h4><p>Every 24 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, road, farm and construction injuries can cause gas gangrene; clean and debride wounds early, leave contaminated wounds open, give tetanus prophylaxis, and transfer suspected cases urgently to a surgical centre after starting penicillin and metronidazole or clindamycin ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but rapidly fatal; spontaneous C. septicum form signals bowel cancer (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Clostridia multiply in devitalised anaerobic tissue; alpha-toxin causes muscle necrosis, haemolysis, shock.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Hyperbaric oxygen benefit; mortality figures.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sudden severe pain at wound within 6–72 h.</li><li>Tense swelling, thin brown discharge, bronze/purple skin, bullae, crepitus.</li><li>Tachycardia out of proportion to fever, confusion, shock, haemolysis, AKI.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Necrotising fasciitis (streptococcal, mixed), anaerobic cellulitis, compartment syndrome, surgical emphysema.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis — do not delay surgery.</li><li>Gram stain of exudate (large Gram-positive rods, few neutrophils); cultures.</li><li>X-ray/CT for gas; FBC, creatinine, CK, lactate, haemolysis screen.</li></ul>
` },

{ id: "staging", title: "Gas gangrene tool", html: `
<p>Enter findings: the tool estimates likelihood and urgency.</p>
<div class="calc" data-calc="ggcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitation, ICU.${r(1,2)}</li><li>Benzylpenicillin 2.4 g IV 4-hourly + clindamycin 900 mg IV 8-hourly; add Gram-negative cover if mixed.</li><li>Emergency radical debridement/fasciotomy/amputation; re-look every 24 h.</li><li>Hyperbaric oxygen only if available without delaying surgery.</li><li>Tetanus prophylaxis; spontaneous form — colonoscopy later.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("benzylpenicillin")}; clindamycin IV; ${dr("metronidazole")} (with clindamycin if penicillin allergy); ${dr("meropenem")} if Gram-negatives; ${dr("tetanus_ig")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Septic abortion/postpartum: hysterectomy may be needed.</li><li>Neutropenic or colon cancer patients: spontaneous C. septicum.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Crush leg, pain and crepitus at 24 h", "Theatre now + penicillin/clinda"],["Spontaneous myonecrosis, no wound", "C. septicum — later colonoscopy"],["No theatre on site", "Start antibiotics, transfer immediately"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Shock, haemolysis, AKI, DIC, limb loss, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Wound care, rehabilitation, prosthetics; colonoscopy for spontaneous cases.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Wound + severe pain + crepitus", [F.s("Resuscitate; penicillin + clindamycin"), F.a, F.d("Myonecrosis suspected?"), F.b([["Yes", F.e("Emergency debridement, re-look 24 h")], ["No", F.e("Monitor closely, imaging")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for CT", "Death", "Clinical diagnosis → theatre"],["Primary closure of dirty wounds", "Anaerobic infection", "Debride, leave open"],["Clindamycin alone", "Inadequate", "Penicillin + clindamycin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Organism?", "Clostridium perfringens.")}
${qa("Intern/MO", "Antibiotic combination?", "Penicillin + clindamycin.")}
${qa("Specialist", "Spontaneous form suggests?", "C. septicum — colon cancer/neutropenia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls — Gas gangrene (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK500002/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MSD Manual — Clostridial soft-tissue infections (via search summary). <a href="https://www.msdmanuals.com/professional/infectious-diseases/anaerobic-bacteria/clostridial-soft-tissue-infections" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Antibiotics, HBO, mortality", "<span class='warn'>Search summary</span>", "StatPearls, MSD"],["Signs, doses, causes", "<span class='warn'>Recalled</span>", "Review doses"],["Calculator", "<span class='pass'>Tested</span>", "ggcalc"]], "qc")}
` }
]
});
