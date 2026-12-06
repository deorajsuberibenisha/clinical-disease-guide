/* Stomatitis — approach to oral inflammation and ulcers, children and adults.
   NEW page (batch N-68, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Stomatitis (Hennessy; Full Review Mar 2026): oral inflammation and
   ulcers, mild/localised to severe/widespread, invariably painful; swelling/redness or discrete ulcers, less often white lesions; normal
   mouth with symptoms → burning mouth syndrome; hinders eating → dehydration, undernutrition; secondary infection in immunocompromise;
   causes local infection, systemic disease, physical/chemical irritant, allergy, many idiopathic; xerostomia predisposes; commonest —
   RAS, herpes simplex and zoster, Candida and bacteria, trauma, tobacco/irritating foods/chemicals, chemotherapy and radiation, systemic
   disorders; table — bacterial (actinomycosis, ANUG, gonorrhoea, syphilis, TB), fungal (candida commonest; blastomycosis, coccidioido,
   cryptococcus, mucormycosis esp. diabetes), viral (primary HSV young children, secondary HSV lips/palate, varicella, zoster,
   coxsackie, CMV, EBV, HIV, condyloma, influenza, measles), systemic (Behçet, coeliac, cyclic neutropenia, erythema multiforme, folate,
   IBD, iron, Kawasaki, leukaemia, pemphigoid, pemphigus, platelet disorders, SJS, TTP, pellagra, scurvy, B12, zinc), drugs
   (antibiotics, antiseizure, barbiturates, chemotherapy, gold, iodides, NSAIDs), physical (ill-fitting dentures, jagged teeth,
   cheek/lip biting), irritants/allergens (acidic food, nickel/palladium, occupational dusts, tobacco — nicotinic stomatitis/pipe
   smoker's palate, type IV hypersensitivity to sodium lauryl sulfate etc., topical aspirin), other (lichen planus, RAS, radiation);
   history — duration, recurrence, pain, foods, drugs, oral products, occupational exposure; ROS diarrhoea, genital lesions, eye,
   weight loss, fever; PMH immunocompromise, chemo/radiation, tobacco, sexual history incl. oral sex; exam — fever, general appearance,
   mouth, skin and other mucosae including genitals, Nikolsky sign; red flags — fever, cutaneous bullae, ocular inflammation,
   immunocompromise; interpretation — recurrent: RAS, HSV, Behçet; diabetes/HIV/antibiotics → candida; recent sulfa/antibiotics/
   antiseizure → SJS; GI → IBD/coeliac; eye → Behçet, SJS; genital → Behçet, syphilis; bullae → SJS, pemphigus (oral first, flaccid),
   pemphigoid (tense); Nikolsky positive SJS and pemphigus; dermatomal vesicles → zoster; Kawasaki < 5 y; HFMD, EM, secondary syphilis;
   isolated oral — RAS, viruses, ANUG, primary syphilis, gonorrhoea, candida; interdental ulcers — primary HSV or ANUG; keratinised
   surfaces — HSV or trauma; aspirin burn, pizza burn; primary HSV always involves gingiva; noma — full-thickness destruction in frail/
   undernourished; hairy leukoplakia in advanced HIV; candida plaques wipe off leaving erosions, or flat erythema; tests — none for acute
   isolated stomatitis; recurrent: viral/bacterial cultures, CBC, iron, ferritin, B12, folate, zinc, endomysial antibody; biopsy at
   edge of persistent unexplained lesion; elimination of foods/toothpaste/gum/mouthwash; treatment — treat cause, stop causative agents,
   no ethanol mouthwash, soft toothbrush, salt-water rinses, soft non-acidic non-salty diet; lidocaine 2% viscous 15 mL 2-min rinse
   every 3 h PRN, spit (swallow only if pharynx involved); sucralfate 1 g in 15 mL water + 30 mL Al-Mg antacid; if certainly
   non-infective — dexamethasone elixir 0.5 mg/5 mL rinse and spit after meals, triamcinolone 0.1% in oral emollient, amlexanox;
   cautery not routine; silver nitrate no longer recommended; low-power CO2 laser.
   Bhutan STG 2024 ch 17: 17.4.1 oral candidiasis (nystatin, itraconazole/fluconazole); 17.5 aphthous ulcer (no topical steroid for
   viral ulcers; refer > 2 weeks); 17.8 oral cancer non-healing ulcer > 2 weeks. NEML 2025: lignocaine 2% gel, triamcinolone 0.1% oral
   paste, nystatin, fluconazole, aciclovir, dexamethasone injection/tablets listed; sucralfate, viscous lidocaine not confirmed. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "stomatitis",
title: "Stomatitis — Sore Mouth and Oral Ulcers (Approach)",
subtitle: "Most isolated sore mouths are viral or aphthous; fever, skin blisters, red eyes or immunosuppression mean a systemic cause — keep the patient drinking while you find it",
age: "All ages", specs: ["dental", "medicine", "paeds", "ent", "derm"],
keywords: ["stomatitis", "sore mouth", "mouth ulcers", "oral ulcers", "oral inflammation", "mucositis", "herpetic gingivostomatitis", "denture stomatitis", "nicotinic stomatitis", "pipe smoker's palate", "aspirin burn", "Nikolsky sign", "magic mouthwash", "viscous lidocaine", "sucralfate rinse", "dexamethasone mouth rinse", "contact stomatitis", "oral pemphigus", "oral syphilis"],
related: ["recurrent-aphthous-stomatitis", "oral-candidiasis", "necrotising-gingivitis-noma", "oral-lesions", "behcet-disease", "sjs-adult", "sjs-child", "hfmd-child", "kawasaki-child", "chickenpox-child", "chemo-symptoms", "hiv-adult", "burning-mouth-syndrome", "xerostomia"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Common causes</h4><p>Aphthous ulcers, herpes simplex/zoster, candida, trauma (dentures, sharp teeth, biting), tobacco and irritants, chemotherapy and radiotherapy ${r(1)}.</p></div>
<div><h4>Red flags</h4><p>Fever, skin blisters, red eyes, immunocompromise, positive Nikolsky sign → SJS, pemphigus, Behçet, leukaemia, HIV ${r(1)}.</p></div>
<div><h4>Clues</h4><p>Gums always involved in primary herpes; punched-out papillae in ANUG; wipe-off white plaques in candida; ulcer near a sharp tooth = trauma ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Cause; soft brush, salt-water rinses, soft bland diet, no alcohol mouthwash; lidocaine rinse, sucralfate-antacid coating; steroid rinse only if not infective ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG chapter 17 covers oral candidiasis (${dr("nystatin")} 100,000 IU/mL 6-hourly 7–14 days; ${dr("fluconazole")} 150 mg or itraconazole 100–200 mg daily for 7 days if severe/immunocompromised), aphthous ulcers (topical steroids contraindicated in viral ulcers) and oral cancer (refer any ulcer not healing in 2 weeks) ${r(2)} ${P("oral-candidiasis", "Oral candidiasis")} ${P("recurrent-aphthous-stomatitis", "Aphthous ulcers")}. NEML 2025 lists lignocaine 2% gel, triamcinolone 0.1% oral paste, ${dr("aciclovir")}, nystatin and fluconazole ${r(3)}. Children with painful stomatitis (herpes, hand-foot-mouth) mainly need fluids and paracetamol — check hydration ${r(1)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Item", "Detail"], [
["Definition", "Inflammation of the oral mucosa — redness, swelling, single or multiple painful ulcers; less often white lesions " + r(1)],
["Severity", "Mild and localised to severe and widespread; always painful " + r(1)],
["Effects", "Poor eating and drinking → dehydration, undernutrition; secondary infection in immunocompromise " + r(1)],
["Recurrent", "RAS, herpes simplex, Behçet " + r(1)],
["Predisposition", "Dry mouth (loss of saliva's protection) " + r(1) + " " + P("xerostomia", "Xerostomia")],
["Normal-looking mouth with burning", "Burning mouth syndrome " + r(1) + " " + P("burning-mouth-syndrome", "Burning mouth")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>The oral mucosa is a thin, rapidly renewing epithelium protected by saliva. It is damaged directly (trauma, heat, chemicals, topical aspirin, tobacco), by infection (viral cytolysis, fungal overgrowth when flora or immunity is disturbed, anaerobic necrotising infection), by immune mechanisms (aphthae, erythema multiforme, SJS, pemphigus, pemphigoid, lichen planus, type IV hypersensitivity to toothpaste ingredients or dental metals) and by failure of renewal (chemotherapy, radiation, deficiency of iron, folate, B12, zinc, niacin, vitamin C; neutropenia, leukaemia) ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Topical steroids", "Only when infection is excluded (Merck); STG: contraindicated for viral ulcers " + r(1) + " " + r(2)],
["Silver nitrate cautery", "No longer recommended; chemical cautery not routine " + r(1)],
["Testing in acute isolated stomatitis", "None needed if no systemic features " + r(1)],
["'Magic mouthwash' formulations", "Vary between institutions; may add an antihistamine " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features by pattern", html: `
${tbl(["Pattern", "Suggests"], [
["Vesicles → ulcers on gums + keratinised and non-keratinised mucosa, febrile child", "Primary herpes simplex " + r(1)],
["Cold sore at lip border, rarely hard palate (from puberty)", "Secondary herpes simplex " + r(1)],
["Unilateral vesicles in a dermatome", "Herpes zoster " + r(1)],
["Punched-out ulcers of interdental papillae, grey slough, foul breath", "ANUG " + r(1) + " " + P("necrotising-gingivitis-noma", "ANUG / noma")],
["Spreading necrosis through cheek or lip in a malnourished child", "Noma " + r(1)],
["White cheesy plaques wiping off to raw base; or red flat patches", "Candida " + r(1) + " " + P("oral-candidiasis", "Candidiasis")],
["Irregular ulcer by a sharp tooth, denture or bite line; burn on palate", "Trauma, aspirin or pizza burn " + r(1)],
["Painless chancre", "Primary syphilis " + r(1)],
["Vertical white lines lateral tongue", "Hairy leukoplakia — advanced HIV " + r(1)],
["Hyperkeratotic palate with red dots", "Nicotinic stomatitis (pipe smoker's palate) " + r(1)],
["Oral erosions + target rash + conjunctivitis after a new drug", "SJS / erythema multiforme " + r(1) + " " + P("sjs-adult", "SJS")],
["Oral erosions first, later flaccid skin bullae; Nikolsky +", "Pemphigus vulgaris " + r(1)],
["Red cracked lips, strawberry tongue, rash, child < 5", "Kawasaki disease " + r(1) + " " + P("kawasaki-child", "Kawasaki")]
])}
` },

{ id: "ddx", title: "Causes (Merck table)", html: `
${tbl(["Category", "Examples"], [
["Bacterial", "ANUG, gonorrhoea, syphilis; rare actinomycosis, TB " + r(1)],
["Fungal", "Candida (commonest); rare mucormycosis (diabetes), cryptococcus " + r(1)],
["Viral", "HSV primary/secondary, varicella, zoster, coxsackie (HFMD), CMV, EBV, HIV, measles, influenza " + r(1) + " " + P("hfmd-child", "HFMD")],
["Systemic", "Behçet, coeliac, IBD, cyclic neutropenia, erythema multiforme, SJS, pemphigus/pemphigoid, leukaemia, platelet disorders, TTP, Kawasaki; deficiency of iron, folate, B12, zinc, niacin, vitamin C " + r(1)],
["Medicines", "Chemotherapy; rare antibiotics, antiseizure drugs, barbiturates, gold, iodides, NSAIDs " + r(1)],
["Physical", "Ill-fitting dentures, broken teeth, cheek/lip biting " + r(1)],
["Irritants/allergens", "Acidic foods, nickel/palladium, occupational dusts/fumes, tobacco, toothpaste (sodium lauryl sulfate), mouthwash, gum, lipstick, topical aspirin " + r(1)],
["Other", "Lichen planus, RAS, head and neck radiation " + r(1) + " " + P("lichen-planus", "Lichen planus")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Acute isolated stomatitis without systemic features:</b> usually no tests ${r(1)}.</li>
<li><b>Recurrent:</b> viral and bacterial cultures; full blood count; iron, ferritin, B12, folate, zinc; endomysial antibody (coeliac) ${r(1)}.</li>
<li><b>Persistent unexplained lesion:</b> biopsy at the edge of normal and abnormal tissue ${r(1)}; STG — any ulcer not healing in 2 weeks ${r(2)}.</li>
<li><b>Suspected allergy:</b> eliminate foods; change toothpaste, gum, mouthwash brands ${r(1)}.</li>
<li>Examine skin, eyes and genitals; test Nikolsky sign on any blister ${r(1)}.</li>
<li>HIV test, syphilis serology when risk factors ${r(1)} ${LB.exp("SYPHILIS HIV TESTING STOMATITIS")}.</li>
</ul>
` },

{ id: "staging", title: "Sore mouth pattern and treatment helper", html: `<div class="calc" data-calc="stomdx"></div>` },

{ id: "manage", title: "Management", html: `
<h4>1. Treat the cause</h4>
<ul><li>Specific therapy (antiviral, antifungal, ANUG debridement, deficiency replacement, stop offending drug or product) ${r(1)}.</li></ul>
<h4>2. General care</h4>
<ul>
<li>Soft toothbrush, salt-water rinses to prevent secondary infection ${r(1)}.</li>
<li>Soft diet without acidic or salty foods; plenty of fluids ${r(1)}.</li>
<li><b>No alcohol-containing mouthwash</b> — causes or worsens stomatitis ${r(1)}.</li>
</ul>
<h4>3. Topical anaesthetic and coating</h4>
<ul>
<li>2% viscous lidocaine 15 mL as a 2-minute rinse every 3 hours as needed; spit out — swallow only if the pharynx is involved ${r(1)} ${LB.exp("VISCOUS LIDOCAINE CHILD SAFETY")}.</li>
<li>Coating: sucralfate 1 g dissolved in 15 mL water + 30 mL aluminium-magnesium antacid; rinse with or without swallowing ${r(1)}.</li>
</ul>
<h4>4. Anti-inflammatory (only if infection excluded)</h4>
<ul>
<li>${dr("dexamethasone")} elixir 0.5 mg/5 mL — rinse 5 mL and spit after meals ${r(1)}.</li>
<li>Triamcinolone 0.1% oral paste (NEML); amlexanox ${r(1)} ${r(3)}.</li>
</ul>
<h4>5. Physical</h4>
<ul><li>Low-power defocused pulsed CO<sub>2</sub> laser for localised lesions; chemical cautery not routine; no silver nitrate ${r(1)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Lidocaine 2% viscous / lignocaine 2% gel (NEML)", "Pain before meals " + r(1) + " " + r(3)],
["Sucralfate + Al-Mg antacid", "Protective coating " + r(1)],
[dr("dexamethasone") + " elixir 0.5 mg/5 mL", "Non-infective inflammation " + r(1)],
["Triamcinolone 0.1% oral paste (NEML)", "Aphthae, non-infective lesions " + r(1) + " " + r(3)],
[dr("aciclovir"), "Herpes (see herpes guidance) " + LB.exp("ACICLOVIR GINGIVOSTOMATITIS DOSE")],
[dr("nystatin") + ", " + dr("fluconazole"), "Candida " + r(2)],
[dr("paracetamol"), "Pain, fever " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Young children:</b> primary herpes, HFMD, Kawasaki (&lt; 5 years) — watch hydration ${r(1)} ${P("hfmd-child", "HFMD")}.</li>
<li><b>Immunocompromised, chemotherapy, radiotherapy:</b> candida, HSV, mucositis; secondary infection ${r(1)} ${P("chemo-symptoms", "Chemo symptoms")}.</li>
<li><b>Denture wearers:</b> denture stomatitis (candida); poor fit ulcers ${r(1)}.</li>
<li><b>Malnourished children:</b> ANUG can progress to noma — urgent ${r(1)} ${P("necrotising-gingivitis-noma", "Noma")}.</li>
<li><b>Sexually active adults:</b> oral syphilis, gonorrhoea, HIV ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["2-year-old, fever, drooling, refuses drinks, swollen bleeding gums with ulcers", "Primary herpetic gingivostomatitis: fluids, analgesia, lidocaine caution; antiviral early; no steroid " + r(1) + " " + r(2)],
["Adult started co-trimoxazole 10 days ago; mouth erosions, red eyes, target lesions", "SJS — stop drug, admit " + r(1)],
["Older woman: oral erosions for months, now flaccid blisters on trunk", "Pemphigus vulgaris — dermatology, biopsy " + r(1)],
["Patient on chemotherapy with sore mouth", "Mucositis ± candida/HSV: swabs, coating rinse, antifungal if candida " + r(1)],
["Recurrent ulcers + diarrhoea + weight loss", "Coeliac or IBD: endomysial antibody, FBC, ferritin " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Dehydration and undernutrition from painful eating ${r(1)}.</li>
<li>Secondary infection, especially in immunocompromise ${r(1)}.</li>
<li>Noma from untreated ANUG in malnourished patients ${r(1)}.</li>
<li>Most viral and aphthous stomatitis heals without scarring ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Review any lesion persisting beyond 2 weeks — biopsy ${r(2)}.</li>
<li>Recurrent: track triggers, deficiency correction ${r(1)}.</li>
<li>Children: daily review of fluid intake while severe ${LB.exp("HYDRATION REVIEW")}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Sore mouth / stomatitis", [F.s("Fever? skin, eye, genital lesions? immunocompromise? new drug?"), F.a, F.d("Any red flag?"), F.a, F.b([["Yes", F.s("Systemic cause: SJS, pemphigus, Behçet, leukaemia, HIV — urgent")], ["No", F.s("Look at pattern: gums, vesicles, plaques, trauma site")]]), F.a, F.d("Recurrent?"), F.a, F.b([["Yes", F.s("Cultures, FBC, iron, B12, folate, zinc, coeliac")], ["No", F.s("Treat cause; supportive")]]), F.a, F.e("Salt rinses, soft diet, lidocaine/sucralfate; steroid only if not infective; biopsy if > 2 weeks")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Steroid rinse for herpes", "Viral spread", "Exclude infection first " + r(1)],
["Alcohol mouthwash for sore mouth", "Worsens stomatitis", "Salt water " + r(1)],
["Not looking at skin and eyes", "SJS/pemphigus missed", "Full skin and mucosa exam " + r(1)],
["Aspirin tablet held against a sore tooth", "Chemical burn", "Swallow analgesics " + r(1)],
["Ignoring fluids in a child", "Dehydration", "Analgesia before drinks " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Which stomatitis always involves the gingiva?", "Primary herpes simplex.")}
${qa("Intern/MO", "Recipe for a coating rinse?", "Sucralfate 1 g in 15 mL water + 30 mL Al-Mg antacid.")}
${qa("Registrar", "Tests for recurrent stomatitis?", "Viral/bacterial cultures, FBC, iron, ferritin, B12, folate, zinc, endomysial antibody.")}
${qa("Specialist", "Nikolsky sign is positive in which two conditions?", "SJS and pemphigus vulgaris.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Stomatitis. Hennessy BJ. Mar 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/stomatitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.4.1 Oral candidiasis; 17.5 Aphthous ulceration; 17.8 Oral cancer.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck stomatitis", "<span class='pass'>Read</span>", "Mar 2026"],
["Bhutan STG ch 17 / NEML", "<span class='pass'>Read</span>", "Candida, aphthae, cancer sections"],
["Aciclovir dosing, viscous lidocaine in children", "<span class='warn'>Open</span>", "Not in source; marked"]
])}` }
]
});
})();
