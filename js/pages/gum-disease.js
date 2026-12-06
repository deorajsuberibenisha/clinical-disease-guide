/* Gum disease (gingivitis and periodontitis) — all ages. NEW page (batch N-18, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Periodontitis' (Apr 2024: chronic inflammatory destruction of tooth support; worsening of
   gingivitis → loosening and loss of teeth; pain rare unless abscess or HIV; plaque/calculus below gum margin, deep pockets with anaerobes; risk factors
   plaque, smoking, obesity, diabetes (esp. type 1), stress, vitamin C deficiency; AAP 2018 classes: necrotizing, manifestation of systemic disease,
   periodontitis staged I–IV and graded A–C; necrotizing form in immunosuppression/HIV, 9–12 mm attachment loss in 6 months, noma; systemic causes
   neutropenia, leukaemia, Down syndrome etc.; ~47% of US adults, 64% ≥65 y moderate/severe; pockets >4 mm = periodontitis; x-ray bone loss; scaling and
   root planing, home hygiene ± chlorhexidine, re-evaluate at 3 weeks; persisting deep pockets → amoxicillin 500 mg tds 10 days, local doxycycline gel or
   minocycline microspheres; surgery, splinting, extraction; control systemic factors first; HIV necrotizing: scaling, povidone-iodine irrigation,
   chlorhexidine, metronidazole 250 mg tds 14 days; localized aggressive: surgery + amoxicillin 500 mg qds or metronidazole 250 mg tds 14 days) and
   'Gingivitis' (Apr 2024: plaque-induced vs non-plaque; hormonal (puberty, pregnancy, contraceptives), diabetes, HIV, leukaemia; drugs ciclosporin,
   nifedipine; scurvy, pellagra; lead/bismuth line; treatment hygiene ± antibacterial rinse, scaling, fix restorations; stop hyperplasia-causing drug or
   cleaning ≥3-monthly; pregnancy tumours excised; pericoronitis: debris removal, saline/1.5% peroxide/0.12% chlorhexidine bd, extraction, amoxicillin
   500 mg 6-hourly 10 days if severe; prevention brushing, floss, cleaning every 6–12 months, every 2 weeks–3 months if systemic disease).
   Bhutan STG 2024 §17.1 Toothache (periodontitis, periodontal pocket and gingivitis listed as causes; amoxicillin 250–500 mg 8-hourly 5 days if infected;
   paracetamol; refer to dentist/dental hygienist; salt-water rinse). NEML 2025: amoxicillin, metronidazole listed; chlorhexidine not found.
   Diabetes–periodontitis two-way link and ANUG details beyond Merck text are marked LB.exp. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "gum-disease",
title: "Gum Disease — Gingivitis and Periodontitis",
subtitle: "Bleeding gums are plaque disease until proven otherwise; untreated gingivitis becomes periodontitis and tooth loss — scaling, home hygiene and risk-factor control (smoking, diabetes)",
age: "All ages", specs: ["dental", "ent", "medicine", "paeds"],
keywords: ["gum disease", "gingivitis", "periodontitis", "pyorrhoea", "pyorrhea", "bleeding gums", "loose teeth", "periodontal pocket", "periodontal abscess", "scaling and root planing", "necrotizing gingivitis", "ANUG", "trench mouth", "noma", "cancrum oris", "pericoronitis", "gingival hyperplasia", "pregnancy gingivitis", "chlorhexidine mouthwash", "bad breath"],
related: ["oral-health", "toothache", "oral-lesions", "dental-trauma", "dm-adult", "hiv-adult", "leukaemia-lymphoma", "nutrition-adult", "deep-neck-infection"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Gingivitis is inflammation of the gums from plaque; it bleeds, swells and reddens but is reversible. Periodontitis follows when gingivitis is not treated: the gum and bone detach from the tooth, pockets deepen, and teeth loosen and fall out ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Look for</h4><p>Bleeding on brushing, red swollen gums, bad breath, receding gums, loose or drifting teeth ${r(1)} ${r(2)}.</p></div>
<div><h4>Risk factors</h4><p>Plaque, smoking, diabetes, obesity, stress, vitamin C deficiency; HIV and blood disorders ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Dental scaling (and root planing), daily brushing + flossing, ± chlorhexidine rinse; antibiotics only for deep persistent pockets, abscess or necrotizing disease ${r(1)} ${r(2)}.</p></div>
<div><h4>Danger</h4><p>Painful necrotic gums with fever (necrotizing disease) — check HIV, neutropenia, leukaemia; spreading facial/neck swelling ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG lists gingivitis, periodontitis and periodontal pockets as causes of toothache: amoxicillin only if infected, paracetamol, salt-water rinses, and referral to the dentist or dental hygienist ${r(3)}. Doma (areca nut) chewing and smoking are common and worsen gum and mouth disease ${LB.loc()} ${LB.exp("ARECA–PERIODONTITIS LINK NOT IN SOURCE")}.</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features " + r(1) + " " + r(2)], [
["Plaque-induced gingivitis", "Red, swollen gums that bleed; no bone loss; reversible. Worse in puberty, pregnancy, on contraceptives, in diabetes, HIV, leukaemia"],
["Drug-induced gum overgrowth", "Ciclosporin, nifedipine (also phenytoin " + LB.exp("PHENYTOIN NOT IN MERCK TEXT") + ")"],
["Periodontitis (stage I–IV, grade A–C)", "Pockets &gt;4 mm, attachment and bone loss, recession, loose teeth"],
["Necrotizing gingivitis/periodontitis", "Painful ulcerated, punched-out papillae, bleeding; in HIV/immunosuppression; can progress to noma (cancrum oris)"],
["Periodontitis from systemic disease", "Neutropenia, agranulocytosis, leukaemia, Down syndrome, leukocyte adhesion defects — inflammation out of proportion to plaque"],
["Periodontal abscess", "Pus in a pocket; pain and swelling; rapid tooth loss risk"],
["Pericoronitis", "Inflamed gum flap over a partly erupted wisdom tooth"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("From plaque to tooth loss", [F.s("Plaque and calculus at and below the gum margin"), F.a, F.s("Gingivitis: inflamed, bleeding gums, deeper sulcus"), F.a, F.s("Anaerobes in deep pockets (P. gingivalis, A. actinomycetemcomitans)"), F.a, F.s("Cytokines, enzymes → ligament, cementum and bone destroyed"), F.a, F.e("Recession, mobility, drifting, tooth loss")])} <p>${r(1)} ${r(2)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Antibiotics", "Merck: not for simple gingivitis; systemic amoxicillin only for deep pockets persisting after scaling, necrotizing or aggressive disease " + r(1) + " " + r(2) + ". Bhutan STG: amoxicillin 5 days if the tooth is infected " + r(3)],
["Antibiotic duration", "Merck periodontitis 10–14 days vs STG toothache 5 days — different indications " + r(1) + " " + r(3)],
["Professional cleaning interval", "Every 6–12 months; every 2 weeks–3 months with systemic disease or drug-induced overgrowth " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Gingivitis: red band along the gum margin, swelling, bleeding when brushing or with a tongue depressor, loss of the fine pointed papillae ${r(2)}.</li>
<li>Periodontitis: usually painless; plaque, redness, exudate, tender bleeding gums, foul breath, receding gums, food impaction pain, loose and drifting teeth, painful chewing ${r(1)}.</li>
<li>Necrotizing disease: pain, ulcerated necrotic papillae, bleeding, often HIV/immunosuppression ${r(1)}.</li>
<li>Dark gum-margin line: lead or bismuth exposure ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 48-year-old smoker with type 2 diabetes (HbA1c 9.5%) has bleeding gums for years, bad breath and now a loose lower incisor. Gums are red and receded; probing shows 6 mm pockets. → Periodontitis: refer for scaling and root planing, smoking cessation, improve glucose control, re-evaluate pockets at 3 weeks ${r(1)} ${P("dm-adult", "Diabetes")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Leukaemia", "Swollen bleeding gums, bruising, fever, pallor — FBC " + P("leukaemia-lymphoma", "Leukaemia")],
["Scurvy", "Swollen haemorrhagic gums, poor diet " + r(1)],
["Drug-induced overgrowth", "Ciclosporin, nifedipine " + r(2)],
["Pregnancy gingivitis / pyogenic granuloma", "Pregnant woman; red lump on the gum " + r(2) + " " + P("oral-health", "Oral health")],
["Herpetic gingivostomatitis", "Child, fever, vesicles and ulcers " + P("oral-lesions", "Mouth lesions")],
["Lichen planus / pemphigoid", "Desquamative gingivitis " + r(2)],
["Dental abscess", "Localised severe pain, tender tooth " + P("toothache", "Toothache")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Inspect gums, plaque and calculus; probe pockets — depth &gt;4 mm indicates periodontitis ${r(1)}.</li>
<li>Dental x-ray: alveolar bone loss next to pockets ${r(1)}.</li>
<li>Look for systemic drivers: blood glucose/HbA1c, HIV test if necrotizing or severe disease, FBC if bleeding out of proportion or necrosis ${r(1)} ${r(2)}.</li>
<li>Drug history: ciclosporin, nifedipine, oral contraceptives ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Gum disease check", html: `<div class="calc" data-calc="gumcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Gingivitis ${r(2)}</h3>
<ul>
<li>Brush twice daily and floss daily; antibacterial mouth rinse optional; professional scaling.</li>
<li>Fix poorly contoured fillings; remove irritants.</li>
<li>Drug-induced overgrowth: stop the drug if possible; otherwise better home care and cleaning at least every 3 months.</li>
<li>Pregnancy tumours: excision.</li>
</ul>
<h3>Periodontitis ${r(1)}</h3>
<ul>
<li>Control risk factors first: stop smoking, control diabetes.</li>
<li>Scaling and root planing + hygienist-taught home care; chlorhexidine rinses or swabs.</li>
<li>Re-evaluate after 3 weeks: pockets ≤4 mm → regular cleaning only.</li>
<li>Persistent deep pockets: ${dr("amoxicillin")} 500 mg orally three times daily for 10 days; local doxycycline gel or minocycline microspheres in isolated pockets.</li>
<li>Surgery (pocket reduction, regeneration, bone graft), splinting, extraction in advanced disease.</li>
</ul>
<h3>Necrotizing disease (HIV) ${r(1)}</h3>
<ul><li>Scaling and planing, povidone-iodine irrigation, chlorhexidine rinses, ${dr("metronidazole")} 250 mg three times daily for 14 days; test and treat HIV ${P("hiv-adult", "HIV")}.</li></ul>
<h3>Pericoronitis ${r(2)}</h3>
<ul><li>Clean under the flap; saline, 1.5% hydrogen peroxide or 0.12% chlorhexidine rinses twice daily; extraction if recurrent; severe infection: amoxicillin 500 mg 6-hourly for 10 days.</li></ul>
<h3>Primary care (Bhutan STG) ${r(3)}</h3>
<ul><li>If infected: amoxicillin 250–500 mg 8-hourly for 5 days; ${dr("paracetamol")} for pain; warm salt-water rinses; refer to dentist/dental hygienist.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["Chlorhexidine", "0.12% rinse; adjunct to cleaning " + r(1) + " " + r(2), "Not found " + r(4)],
[dr("amoxicillin"), "Deep persistent pockets 500 mg tds 10 d; STG 250–500 mg 8-hourly 5 d " + r(1) + " " + r(3), "Listed " + r(4)],
[dr("metronidazole"), "Necrotizing/aggressive disease 250 mg tds 14 d " + r(1), "Listed " + r(4)],
["Doxycycline gel / minocycline microspheres", "Local, isolated recalcitrant pockets " + r(1), "Not found"]
])}
<p>Chlorhexidine can stain teeth with long use ${LB.exp("STAINING NOT IN SOURCE")}.</p>
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> gingivitis worsens with hormones; pregnancy tumours; keep up hygiene and dental care ${r(2)} ${P("oral-health", "Oral health")}.</li>
<li><b>Diabetes:</b> risk factor; glucose control improves periodontal outcomes ${r(1)} ${P("dm-adult", "Diabetes")}.</li>
<li><b>HIV:</b> necrotizing periodontitis, attachment loss of 9–12 mm in 6 months possible ${r(1)}.</li>
<li><b>Children with severe periodontitis:</b> think neutropenia, Down syndrome, leukocyte adhesion deficiency, Papillon–Lefèvre ${r(1)}.</li>
<li><b>Transplant patients on ciclosporin, hypertension on nifedipine:</b> gum overgrowth ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Malnourished child with foul necrotic gum ulcer spreading to the cheek", "Noma — urgent IV antibiotics, nutrition, referral " + r(1) + " " + LB.exp("NOMA MANAGEMENT NOT IN SOURCE")],
["Gum swelling and bleeding with fever and bruising", "FBC urgently — leukaemia " + r(2)],
["Gum infection with floor-of-mouth or neck swelling", "Deep neck infection / Ludwig angina — airway " + P("deep-neck-infection", "Deep neck infection")],
["Patient on nifedipine with gum overgrowth", "Discuss switching antihypertensive; frequent cleaning " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Tooth loosening and loss, periodontal abscess, drifting teeth, painful chewing; necrotizing stomatitis and noma in immunosuppression; spread to deep neck spaces ${r(1)} ${r(5)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Re-check pockets 3 weeks after scaling ${r(1)}.</li><li>Professional cleaning every 6–12 months; every 2 weeks–3 months if systemic disease ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Bleeding gums", [F.s("Inspect, probe pockets, history: smoking, diabetes, drugs, pregnancy"), F.a, F.d("Necrosis, fever, bruising or neck swelling?"), F.a, F.b([["Yes", F.s("FBC, HIV test, urgent dental/medical care")], ["No", F.s("Scaling + home hygiene ± chlorhexidine")]]), F.a, F.d("Pockets &gt;4 mm at 3 weeks?"), F.a, F.b([["No", F.s("Routine cleaning")], ["Yes", F.s("Amoxicillin / local agents / surgery")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antibiotics for simple gingivitis", "No benefit, resistance", "Cleaning and hygiene " + r(2)],
["Ignoring necrotic, painful gums", "Missed HIV, leukaemia, noma", "FBC + HIV test " + r(1)],
["Treating gums but not diabetes/smoking", "Disease progresses", "Risk-factor control first " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Pocket depth indicating periodontitis?", "More than 4 mm.")}
${qa("Intern/MO", "Two drugs that cause gum overgrowth?", "Ciclosporin and nifedipine.")}
${qa("Registrar", "Antibiotic for HIV-associated necrotizing periodontitis?", "Metronidazole 250 mg three times daily for 14 days, with scaling, povidone-iodine irrigation and chlorhexidine.")}
${qa("Specialist", "Periodontitis classification (AAP 2018)?", "Stage I–IV by severity and grade A–C by rate of progression; plus necrotizing and systemic-disease forms.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Periodontitis. Last updated Apr 2024. <a href="https://www.merckmanuals.com/professional/dental-disorders/periodontal-disorders/periodontitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Gingivitis. Last updated Apr 2024. <a href="https://www.merckmanuals.com/professional/dental-disorders/periodontal-disorders/gingivitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §17.1 Toothache.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-5">Merck Manual Professional. Submandibular space infection. Last updated Jun 2026.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck periodontitis + gingivitis", "<span class='pass'>Read</span>", "Apr 2024"], ["Bhutan STG §17.1", "<span class='pass'>Read</span>", "Toothache"], ["ANUG / noma detail", "<span class='unv'>Not read</span>", "Marked"]], "qc")}` }
]
});
})();
