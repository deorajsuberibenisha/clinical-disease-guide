/* Dentures, bridges and implants — denture stomatitis, ill-fitting dentures, peri-implant mucositis and peri-implantitis; dentures and anaesthesia.
   NEW page (batch N-70, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Dental Appliances (Hennessy; Full Review Aug 2026): teeth lost to caries,
   periodontal disease, trauma; missing teeth cause cosmetic, speech and bite problems and drifting of remaining teeth; appliances — fixed
   bridges (cemented to abutment crowns, not removed), removable partial dentures (clasps, removed for cleaning and sleep), complete
   dentures (no teeth; less efficient; mandible resorbs → ill fit → reline/rebase or replacement; ridge surgery or implants), osseo-
   integrated implants (titanium screw replacing a root; teeth attached immediately or up to 6 months later; scrupulous hygiene); removable
   appliances usually removed before general anaesthesia, throat surgery or convulsive therapy (breakage, aspiration) and stored in water;
   some anaesthetists leave them in (mask fit, airway passage); denture sore mouth / inflammatory papillary hyperplasia — often painless,
   red velvety mucosa; candida, poor fit, poor hygiene, excess movement, and most often wearing 24 h/day; new well-made denture almost
   always helps; improve hygiene, refit, remove for extended periods, antifungal; biopsy and rule out systemic disease if persists;
   candida confirmed by hyphae; soak denture in cleanser; nystatin suspension on denture fitting surface or clotrimazole troches; oral
   fluconazole if local measures fail. Merck — Peri-Implant Diseases and Conditions (Ubertalli, Apr 2024): AAP classification —
   peri-implant mucositis (bleeding on probing, swelling, plaque; reversible with plaque removal), peri-implantitis (plaque-associated
   inflammation with progressive bone loss; poor plaque control, history of severe periodontitis; treat as periodontitis), peri-implant
   soft/hard tissue deficiencies (grafting).
   Bhutan STG 2024 17.4.1 — denture wearing is a candidiasis risk; redness, irritation and pain under dentures; disinfect dentures;
   nystatin 100,000 IU/mL 6-hourly 7–14 days; fluconazole 150 mg daily 7 days for severe cases. 17.12 hygiene. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "dental-appliances-dentures",
title: "Dentures, Bridges and Implants — Problems and Care",
subtitle: "Red velvety mucosa under a denture is usually from wearing it day and night, poor fit and candida — take it out at night, clean and soak it, treat candida and refit; implants need periodontitis-level hygiene to prevent peri-implantitis",
age: "Adults (mostly older)", specs: ["dental", "medicine"],
keywords: ["denture", "dentures", "denture stomatitis", "denture sore mouth", "inflammatory papillary hyperplasia", "ill-fitting denture", "denture reline", "bridge", "fixed partial denture", "dental implant", "peri-implantitis", "peri-implant mucositis", "dentures before anaesthesia", "edentulous", "missing teeth", "tooth loss", "denture hygiene"],
related: ["oral-candidiasis", "gum-disease", "oral-growths", "lip-disorders", "oral-health", "dental-caries", "xerostomia"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Aug 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Types</h4><p>Fixed bridge, removable partial denture, complete denture, implant-supported teeth ${r(1)}.</p></div>
<div><h4>Denture sore mouth</h4><p>Red velvety mucosa under the denture, often painless; main cause is wearing it 24 h/day; candida, poor fit, poor hygiene ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Out at night, clean and soak, nystatin on the fitting surface, refit or new denture; biopsy if it persists ${r(1)} ${r(3)}.</p></div>
<div><h4>Implants</h4><p>Mucositis (reversible) → peri-implantitis (bone loss); plaque control, treat like periodontitis ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG lists denture wearing as a cause of oral candidiasis with pain and redness under dentures; it advises disinfecting dentures and ${dr("nystatin")} 100,000 IU/mL 6-hourly for 7–14 days, or ${dr("fluconazole")} 150 mg daily for 7 days in severe cases ${r(3)}. Complete and partial dentures are made at the national referral hospital's dental department and some regional hospitals; implants are limited ${LB.loc()}. Older people in villages often wear one denture for many years without relining — mandibular bone resorbs and the fit worsens ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Appliance", "What it is", "Notes"], [
["Fixed bridge", "False teeth joined to crowns on neighbouring (abutment) teeth; cemented", "Not removed; abutment teeth carry the load " + r(1)],
["Removable partial denture", "Plate with clasps on remaining teeth", "Removed for cleaning and sleep " + r(1)],
["Complete denture", "Full plate when no teeth remain", "Bone resorbs → needs reline/rebase or replacement " + r(1)],
["Implant", "Titanium screw integrated in bone; crown or denture attached", "Needs scrupulous hygiene " + r(1)]
])}
<p>Teeth are lost to caries, periodontal disease and trauma; gaps cause cosmetic, speech and bite problems and let remaining teeth drift ${r(1)} ${P("dental-caries", "Caries")} ${P("gum-disease", "Gum disease")}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>A denture covering the palate or ridge all day and night traps plaque and <i>Candida</i> against the mucosa, deprives it of saliva's cleansing, and rubs it when loose — producing red velvety inflammation (denture stomatitis) and later papillary hyperplasia. After tooth loss the alveolar bone slowly resorbs, so dentures loosen with time. Around implants, plaque causes reversible mucosal inflammation (peri-implant mucositis) which, untreated — especially in people with past severe periodontitis — progresses to bone loss (peri-implantitis) ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Dentures during general anaesthesia", "Usually removed (breakage, aspiration); some anaesthetists leave them in to aid mask fit and airway passage " + r(1)],
["Role of Candida in papillary hyperplasia", "Uncertain cause, but correlated with inflammation — treatment generally recommended " + r(1)],
["Antifungal choice", "Merck: nystatin on the denture or clotrimazole troche, fluconazole if failing; STG: nystatin, fluconazole/itraconazole for severe " + r(1) + " " + r(3)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Denture stomatitis:</b> red velvety palate or ridge outlined by the denture; often painless; cotton-like patches or erosions with candida ${r(1)}.</li>
<li><b>Ill-fitting denture:</b> loose, rocking, sore spots, ulcers at edges, fibrous folds at denture margins ${r(1)} ${P("oral-growths", "Oral growths")}.</li>
<li><b>Angular cheilitis</b> at mouth corners with over-closed dentures ${P("lip-disorders", "Lip disorders")} ${LB.exp("ANGULAR CHEILITIS DENTURE OVERCLOSURE")}.</li>
<li><b>Peri-implant mucositis:</b> red swollen gum around implant, bleeding on probing ${r(2)}.</li>
<li><b>Peri-implantitis:</b> as above plus pus and bone loss on radiograph; implant may loosen ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Red palate under denture", "Denture stomatitis; erythroplakia if outside denture area or persistent " + r(1) + " " + P("oral-growths", "Oral growths")],
["Ulcer at denture edge > 2 weeks after adjustment", "Squamous cell carcinoma — biopsy " + r(3) + " " + P("oral-lesions", "Oral lesions")],
["White patches", "Candida (wipes off) vs leukoplakia " + P("oral-candidiasis", "Candidiasis")],
["Burning without visible lesion", "Burning mouth syndrome " + P("burning-mouth-syndrome", "Burning mouth")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Usually clinical. KOH/smear for hyphae if candida unclear ${r(1)}.</li>
<li>Persistent inflammation despite treatment: biopsy and look for systemic causes (diabetes, immunosuppression, nutritional deficiency) ${r(1)} ${LB.exp("SYSTEMIC WORKUP DENTURE STOMATITIS")}.</li>
<li>Implant problems: probing and radiographs for bone loss ${r(2)} ${LB.exp("IMPLANT RADIOGRAPH")}.</li>
</ul>
` },

{ id: "staging", title: "Denture and implant problem plan", html: `<div class="calc" data-calc="dentplan"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Denture stomatitis ${r(1)} ${r(3)}</h4>
<ol>
<li>Remove the denture at night and for extended periods.</li>
<li>Brush the denture and soak it in a denture cleanser; brush gums and tongue.</li>
<li>Antifungal: ${dr("nystatin")} suspension applied to the fitting surface (or as STG 6-hourly for 7–14 days); ${dr("clotrimazole")} troche; ${dr("fluconazole")} if local measures fail.</li>
<li>Refit (reline/rebase) or make a new well-made denture — this almost always improves it.</li>
<li>Persisting: biopsy; check for systemic disease.</li>
</ol>
<h4>Implants ${r(2)}</h4>
<ul>
<li>Mucositis: professional plaque removal and home hygiene — reversible.</li>
<li>Peri-implantitis: treat as periodontitis (debridement, surgery as needed) ${P("gum-disease", "Periodontitis")}.</li>
<li>Soft/hard tissue deficiencies: grafting.</li>
</ul>
<h4>Before anaesthesia or ECT ${r(1)}</h4>
<p>Remove removable appliances, label and store in water; record fixed bridges and implants; follow local anaesthetic policy if they are left in.</p>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("nystatin"), "100,000 IU/mL — on denture surface / 6-hourly × 7–14 days " + r(1) + " " + r(3)],
[dr("clotrimazole"), "Troche (Merck) " + r(1)],
[dr("fluconazole"), "150 mg daily × 7 days if severe or failing " + r(3)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Older and frail people:</b> carers should remove and clean dentures daily; dentures out at night ${r(1)} ${LB.exp("CARE HOME DENTURE CARE")}.</li>
<li><b>Diabetes, inhaled steroids, immunosuppression:</b> higher candida risk ${r(3)}.</li>
<li><b>Hospital patients:</b> lost or broken dentures impair nutrition — label and store in water ${r(1)}.</li>
<li><b>Past severe periodontitis:</b> higher peri-implantitis risk ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Grandmother wears 15-year-old denture night and day; red palate", "Out at night, clean and soak, nystatin, new denture " + r(1)],
["Ulcer at denture flange, persisting 3 weeks after trimming", "Biopsy — exclude cancer " + r(3)],
["Emergency intubation in a denture wearer", "Remove removable denture, store in water, record " + r(1)],
["Bleeding swollen gum around implant", "Mucositis — hygiene; check bone for peri-implantitis " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Untreated denture stomatitis progresses to papillary hyperplasia ${r(1)}.</li>
<li>Ill fit causes ulcers and fibrous hyperplasia; bone keeps resorbing ${r(1)}.</li>
<li>Aspiration or breakage of dentures during anaesthesia ${r(1)}.</li>
<li>Peri-implantitis can lead to implant loss ${r(2)} ${LB.exp("IMPLANT LOSS")}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Dental review every 6 months (STG), sooner if denture loose or sore ${r(3)}.</li>
<li>Review stomatitis after 2 weeks of treatment; biopsy if no response ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Sore or red mouth with a denture", [F.s("Examine under the denture"), F.a, F.d("Ulcer or patch outside denture area, or > 2 weeks after adjustment?"), F.a, F.b([["Yes", F.s("Biopsy / refer")], ["No", F.s("Denture stomatitis or friction")]]), F.a, F.s("Out at night, clean + soak, nystatin, refit"), F.a, F.d("Improved in 2 weeks?"), F.a, F.b([["Yes", F.s("Maintain hygiene; 6-monthly checks")], ["No", F.s("Biopsy; systemic screen; fluconazole")]]), F.a, F.e("New well-made denture almost always helps")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating the mouth but not the denture", "Candida recolonises", "Treat denture surface too " + r(1)],
["Denture worn 24 h", "Commonest cause of stomatitis", "Out at night " + r(1)],
["Dentures lost in hospital", "Malnutrition", "Label and store in water " + r(1)],
["Ignoring bleeding around implant", "Bone loss", "Early plaque removal " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest cause of denture stomatitis?", "Wearing the denture 24 hours a day.")}
${qa("Intern/MO", "Where should removed dentures be stored?", "In water, to keep their shape.")}
${qa("Registrar", "Difference between peri-implant mucositis and peri-implantitis?", "Mucositis is reversible soft tissue inflammation; peri-implantitis adds progressive bone loss.")}
${qa("Specialist", "Denture stomatitis persisting despite treatment?", "Biopsy and rule out systemic disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Dental Appliances. Hennessy BJ. Aug 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/common-dental-disorders/dental-appliances" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Peri-Implant Diseases and Conditions. Ubertalli JT. Apr 2024. <a href="https://www.merckmanuals.com/professional/dental-disorders/periodontal-disorders/peri-implant-diseases-and-conditions" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.4.1 Oral candidiasis; 17.12 Oral hygiene.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck appliances, peri-implant", "<span class='pass'>Read</span>", "2026, 2024"],
["Bhutan STG 17.4.1", "<span class='pass'>Read</span>", "Candidiasis"],
["Systemic workup, implant imaging", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
