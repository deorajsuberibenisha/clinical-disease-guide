/* Lip disorders — lip swelling, lip ulcers and cheilitis (angular, actinic, eczematous); children and adults.
   NEW page (batch N-69, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Lip Swelling (Hennessy; Apr 2026): spontaneous swelling usually painless,
   ± itch; not dangerous alone but angioedema with oropharyngeal/airway swelling can be fatal; acute — allergy (foods, medicines, illicit
   drugs, lipstick, airborne irritants, nickel), cold dry weather, sunburn, hereditary angioedema, non-allergic drugs (ACE inhibitors,
   calcium channel blockers, some fibrinolytics); chronic — acromegaly, hypothyroidism; rare — unsuspected allergen, cheilitis
   granulomatosa, Crohn disease; first assess and secure airway; remove cause, treat disease; glucocorticoid ointment or antihistamines
   (diphenhydramine) for allergic swelling; surgical reduction for chronic excess tissue.
   Merck — Lip Ulcers and Cheilitis (Apr 2026): ulcer = loss of epithelium, fibrin base, red border; herpes labialis (vesicle cluster on
   vermilion → ulcer); erythema multiforme (bullae → crusted haemorrhagic labial ulcers, usually HSV-triggered); primary syphilis chancre
   (painless, hard edges; upper lip in males, lower in females); major aphthae on labial mucosa (weeks–months); drugs (chemotherapy,
   alendronate; SJS, DRESS); Behçet, IBD, coeliac, PFAPA; pemphigus, pemphigoid; trauma; mimics — wart (autoinoculation), actinic
   cheilitis (premalignant, UV), leukoplakia/erythroplakia (rare on lips), SCC (hyperkeratotic nodule/plaque, hard-edged ulcer),
   Peutz-Jeghers (pigmented macules, GI hamartomas, cancer risk); cheilitis — vermilion inflammation: redness, swelling, pain, cracks,
   fissures, erosions, crusts, scale; angular cheilitis commonest — worn teeth/dentures (folds where saliva pools), Candida (or S. aureus),
   iron or B-complex deficiency (riboflavin, cobalamin); treat — replace dentures/restore vertical dimension, antifungal (clotrimazole
   cream), antibiotic (mupirocin ointment), iron/vitamin B; actinic cheilitis — premalignant, chronic sun; men > 50, light skin, outdoor
   workers; mostly lower lip; dryness, scaling, blurred vermilion border; redness/ulceration → biopsy; treat as actinic keratosis; hats,
   sunscreen; eczematous cheilitis — chapped lips from irritants/allergens/atopy; rare cheilitis glandularis, granulomatosa, plasma
   cell; Kawasaki — red, dry, swollen, cracked lips + strawberry tongue — urgent.
   Bhutan STG 2024 ch 17: 17.4.1 candidiasis — cracking and redness at corners of mouth; 17.5 aphthous; 17.8 oral cancer risk — excessive
   sun exposure to lips, tobacco, alcohol; non-healing ulcer > 2 weeks. NEML 2025: clotrimazole, miconazole 2% cream, mupirocin,
   aciclovir, cetirizine, hydrocortisone, adrenaline listed. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "lip-disorders",
title: "Lip Disorders — Swelling, Ulcers and Cheilitis",
subtitle: "Swollen lips: check the airway first (angioedema — think ACE inhibitor). Cracked corners: dentures, candida, iron or B deficiency. Scaly sun-damaged lower lip or a hard-edged ulcer: biopsy",
age: "All ages", specs: ["dental", "derm", "medicine", "emerg", "paeds"],
keywords: ["lip swelling", "swollen lips", "angioedema lips", "ACE inhibitor angioedema", "lip ulcer", "cold sore", "herpes labialis", "cheilitis", "angular cheilitis", "angular stomatitis", "perleche", "actinic cheilitis", "solar cheilosis", "chapped lips", "eczematous cheilitis", "cheilitis granulomatosa", "lip chancre", "Peutz-Jeghers lips", "lip cancer", "cracked lips"],
related: ["anaphylaxis-adult", "hereditary-angioedema", "urticaria", "oral-candidiasis", "recurrent-aphthous-stomatitis", "skin-cancer", "kawasaki-child", "sti-adult", "eczema", "tongue-disorders", "stomatitis", "thyroid-adult", "acromegaly"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Apr 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Swelling</h4><p>Acute: allergy, ACE inhibitor or calcium channel blocker, hereditary angioedema, cold/sunburn. Chronic: hypothyroidism, acromegaly, Crohn, cheilitis granulomatosa. <b>Airway first</b> ${r(1)}.</p></div>
<div><h4>Ulcers</h4><p>Cold sore, erythema multiforme, aphthae, trauma, drugs (SJS), syphilis chancre (painless, hard), squamous cell carcinoma ${r(2)}.</p></div>
<div><h4>Cheilitis</h4><p>Angular (dentures, candida, iron/B deficiency), actinic (sun — premalignant), eczematous (chapped, irritants) ${r(2)}.</p></div>
<div><h4>Refer / biopsy</h4><p>Actinic cheilitis with red or ulcerated areas; hard-edged or non-healing ulcer &gt; 2 weeks ${r(2)} ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG lists excessive sun exposure to the lips, tobacco and alcohol as oral cancer risks and asks for referral of any ulcer not healing in 2 weeks ${r(3)}. High-altitude farmers and herders have strong UV exposure — advise wide-brim hats and lip sunscreen ${r(2)} ${LB.loc()}. NEML 2025 lists ${dr("clotrimazole")} and miconazole creams, ${dr("mupirocin")}, ${dr("aciclovir")}, ${dr("cetirizine")} and adrenaline ${r(4)}. Angioedema on ${dr("enalapril")}: stop the ACE inhibitor permanently ${r(1)} ${LB.exp("ACE ANGIOEDEMA NO ANTIHISTAMINE RESPONSE")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Problem", "Key causes"], [
["Acute swelling", "Allergy (foods, drugs, lipstick, nickel, airborne), ACE inhibitors, CCBs, fibrinolytics, hereditary angioedema, cold, sunburn " + r(1)],
["Chronic swelling", "Hypothyroidism, acromegaly; rarely ongoing allergen, cheilitis granulomatosa, Crohn " + r(1)],
["Lip ulcer", "HSV, erythema multiforme, syphilis, aphthae, drugs (chemo, alendronate, SJS, DRESS), Behçet, IBD, coeliac, PFAPA, pemphigus/pemphigoid, trauma " + r(2)],
["Mimics", "Wart, actinic cheilitis, leukoplakia/erythroplakia, SCC, Peutz-Jeghers pigmentation " + r(2)],
["Cheilitis", "Angular (commonest), actinic, eczematous; rare glandularis, granulomatosa, plasma cell " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Lip swelling reflects dermal/submucosal oedema: histamine-mediated in allergy (often itchy, with urticaria) or bradykinin-mediated with ACE inhibitors and hereditary angioedema (non-itchy, may involve tongue and larynx) ${r(1)} ${LB.exp("BRADYKININ VS HISTAMINE")}. Angular cheilitis develops where loss of vertical jaw height (worn teeth, poor dentures) creates skin folds that stay wet with saliva and are colonised by Candida or S. aureus; iron and B-vitamin deficiency impair epithelial repair ${r(2)}. Chronic ultraviolet exposure damages lip epithelium (actinic cheilitis), a precursor of squamous cell carcinoma ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Antihistamines for lip swelling", "Useful for allergic swelling; not effective for ACE inhibitor or hereditary angioedema " + r(1) + " " + LB.exp("NON-HISTAMINE ANGIOEDEMA")],
["Actinic cheilitis biopsy", "Usually recommended to confirm and exclude SCC " + r(2)],
["Supplements", "Iron/B only if deficient " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Angioedema:</b> sudden, often asymmetric lip swelling; may involve tongue and throat — hoarse voice, stridor, drooling ${r(1)}.</li>
<li><b>Herpes labialis:</b> tingling, then vesicle cluster on the vermilion border, crusting ulcer ${r(2)}.</li>
<li><b>Erythema multiforme:</b> bullae → crusted haemorrhagic lip ulcers, target lesions ${r(2)}.</li>
<li><b>Chancre:</b> painless ulcer with hard edges ${r(2)}.</li>
<li><b>Angular cheilitis:</b> red, crusted, painful fissures and maceration at the corners ${r(2)}.</li>
<li><b>Actinic cheilitis:</b> dry, scaly lower lip; blurred vermilion border; men &gt; 50, outdoor work ${r(2)}.</li>
<li><b>Kawasaki:</b> red, dry, swollen, cracked lips + strawberry tongue in a febrile child ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Finding", "Think of"], [
["Lip + tongue swelling on ACE inhibitor, no itch", "Drug angioedema " + r(1)],
["Recurrent swelling, family history, no urticaria", "Hereditary angioedema " + r(1) + " " + P("hereditary-angioedema", "HAE")],
["Itchy swelling + hives after food", "Allergy/anaphylaxis " + r(1) + " " + P("anaphylaxis-adult", "Anaphylaxis")],
["Persistent firm swelling + facial palsy + fissured tongue", "Melkersson-Rosenthal / cheilitis granulomatosa " + r(1) + " " + LB.exp("MRS TRIAD")],
["Lip pigmented macules + GI polyps", "Peutz-Jeghers " + r(2)],
["Painless indurated ulcer", "Syphilis or SCC " + r(2) + " " + P("sti-adult", "STI")],
["Coarse features, big tongue", "Acromegaly, hypothyroidism " + r(1) + " " + P("thyroid-adult", "Thyroid")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Airway assessment first in any acute swelling ${r(1)}.</li>
<li>Drug history (ACE inhibitors, CCBs), food and product exposures ${r(1)}.</li>
<li>Thyroid function; acromegaly testing if chronic swelling with other features ${r(1)}.</li>
<li>Swab for candida/S. aureus at angular cheilitis; FBC, ferritin, B12 ${r(2)} ${LB.exp("ANGULAR CHEILITIS TESTS")}.</li>
<li>Syphilis serology for hard-edged ulcer ${r(2)}.</li>
<li>Biopsy: actinic cheilitis (especially red/ulcerated), any persistent ulcer or nodule ${r(2)} ${r(3)}.</li>
</ul>
` },

{ id: "staging", title: "Lip problem helper", html: `<div class="calc" data-calc="lipdx"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Lip swelling</h4>
<ul>
<li>Airway: if tongue/throat involved, stridor or voice change → emergency (anaphylaxis protocol if allergic) ${r(1)} ${P("anaphylaxis-adult", "Anaphylaxis")}.</li>
<li>Remove cause (stop ACE inhibitor, avoid allergen) and treat underlying disease ${r(1)}.</li>
<li>Allergic swelling: glucocorticoid ointment or antihistamine (e.g. ${dr("cetirizine")}) ${r(1)}.</li>
<li>Chronic excess lip tissue: surgical reduction for cosmesis ${r(1)}.</li>
</ul>
<h4>Lip ulcers</h4>
<ul>
<li>Herpes labialis: antiviral (${dr("aciclovir")}) early ${LB.exp("ACICLOVIR COLD SORE DOSE")}.</li>
<li>Trauma: smooth teeth, adjust appliances ${r(2)}.</li>
<li>Drug-induced (SJS/DRESS): stop drug, urgent care ${r(2)}.</li>
<li>Aphthae on labial mucosa: topical steroid ${P("recurrent-aphthous-stomatitis", "RAS")}.</li>
<li>Hard-edged or persistent ulcer: syphilis serology and biopsy ${r(2)} ${r(3)}.</li>
</ul>
<h4>Angular cheilitis</h4>
<ul>
<li>Replace or reline dentures / restore tooth height (partial dentures, crowns, implants) to remove the skin fold ${r(2)}.</li>
<li>Antifungal (${dr("clotrimazole")} cream) or antibacterial (${dr("mupirocin")} ointment); iron or vitamin B if deficient ${r(2)}.</li>
</ul>
<h4>Actinic cheilitis</h4>
<ul><li>Biopsy to exclude SCC; treat as actinic keratosis; wide-brim hat and lip sunscreen ${r(2)} ${P("skin-cancer", "Skin cancer")}.</li></ul>
<h4>Eczematous cheilitis</h4>
<ul><li>Stop irritants/allergens (lip products, toothpaste); emollient ${r(2)} ${LB.exp("EMOLLIENT CHEILITIS")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("cetirizine") + " / antihistamine", "Allergic lip swelling " + r(1)],
["Glucocorticoid ointment", "Allergic swelling " + r(1)],
[dr("clotrimazole") + " / miconazole cream", "Candidal angular cheilitis " + r(2) + " " + r(4)],
[dr("mupirocin"), "S. aureus angular cheilitis " + r(2)],
[dr("aciclovir"), "Herpes labialis " + LB.exp("ACICLOVIR")],
["Iron, vitamin B complex", "Deficiency " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> Kawasaki lips; cold sores; lip-licking angular cheilitis ${r(2)} ${P("kawasaki-child", "Kawasaki")}.</li>
<li><b>Denture wearers:</b> angular cheilitis ${r(2)}.</li>
<li><b>Outdoor workers, high altitude:</b> actinic cheilitis ${r(2)}.</li>
<li><b>Patients on ACE inhibitors:</b> angioedema can start even after years ${r(1)} ${LB.exp("ACE LATE ONSET")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Man on enalapril 3 years wakes with huge lip and tongue swelling, no itch", "Airway; stop ACE inhibitor permanently; antihistamine may not help " + r(1)],
["Elderly denture wearer with painful cracked corners", "New denture/reline; antifungal cream; check iron/B12 " + r(2)],
["Farmer, 60, scaly lower lip with a small ulcer", "Biopsy — actinic cheilitis vs SCC " + r(2)],
["Painless hard ulcer on upper lip in a young man", "Syphilis serology; biopsy if negative " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Angioedema — airway obstruction, death ${r(1)}.</li>
<li>Actinic cheilitis → squamous cell carcinoma ${r(2)}.</li>
<li>Angular cheilitis recurs if denture problem persists ${r(2)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Review ulcers at 2 weeks ${r(3)}.</li>
<li>Actinic cheilitis — long-term surveillance ${LB.exp("AC SURVEILLANCE")}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Lip problem", [F.s("Swelling, ulcer or inflammation?"), F.a, F.d("Swelling with tongue/throat involvement or stridor?"), F.a, F.b([["Yes", F.s("Airway emergency; anaphylaxis / angioedema care")], ["No", F.s("Find cause: drug, allergen, disease")]]), F.a, F.d("Ulcer hard-edged, persistent > 2 weeks, or sun-damaged lip?"), F.a, F.b([["Yes", F.s("Serology + biopsy")], ["No", F.s("Treat HSV, trauma, angular cheilitis cause")]]), F.a, F.e("Sun protection; denture repair; review")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Continuing ACE inhibitor after angioedema", "Recurrence, airway risk", "Stop permanently " + r(1)],
["Antifungal cream only for angular cheilitis in a denture wearer", "Recurs", "Fix denture height " + r(2)],
["Treating a scaly lower lip with moisturiser for years", "Cancer missed", "Biopsy " + r(2)],
["Missing a chancre", "Syphilis spreads", "Serology for painless hard ulcer " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Three causes of angular cheilitis?", "Denture/tooth wear folds, Candida (or S. aureus), iron or B-vitamin deficiency.")}
${qa("Intern/MO", "First step in acute lip swelling?", "Assess and secure the airway.")}
${qa("Registrar", "Who gets actinic cheilitis?", "Men over 50, light skin, outdoor workers; lower lip.")}
${qa("Specialist", "Which drug classes cause non-allergic lip angioedema?", "ACE inhibitors, calcium channel blockers, some fibrinolytics.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Lip Swelling. Hennessy BJ. Apr 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/lip-and-tongue-disorders/lip-swelling" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Lip Ulcers and Cheilitis (Lip Inflammation). Hennessy BJ. Apr 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/lip-and-tongue-disorders/lip-ulcers-and-cheilitis-lip-inflammation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.4.1 Candidiasis; 17.8 Oral cancer.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck lip swelling; lip ulcers and cheilitis", "<span class='pass'>Read</span>", "Apr 2026"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "Oral cancer risk incl. sun"],
["Aciclovir dose, bradykinin mechanism detail", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
