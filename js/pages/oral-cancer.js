/* Oral cancer (oral cavity and lip squamous cell carcinoma) — risk (tobacco, alcohol, betel quid/doma), screening, biopsy, AJCC 8 staging, treatment.
   NEW page (batch N-71, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Oral Squamous Cell Carcinoma (Schiff; Full Review Sept 2024): oral cavity =
   vermilion border to junction of hard/soft palate and posterior third of tongue; > 95% smoke, drink or both; early lesions rarely
   symptomatic → screening; surgery ± radiation; ~3% of male and 2% of female cancers (US), mostly > 50; risk — smoking (esp. > 2
   packs/day), alcohol (> 177 mL liquor, 148 mL wine, 1065 mL beer/day); heavy smoking + drinking raise risk 100-fold (women) / 38-fold
   (men); tongue SCC with chronic irritation — caries, mouthwash overuse, chewing tobacco, betel quid; HPV less often than oropharynx;
   floor of mouth, lateral/ventral tongue; lower lip — solar; lesions erythroplakia/leukoplakia, exophytic or ulcerated, indurated with
   rolled border; later pain, dysarthria, dysphagia; diagnosis — routine exam, brush/incisional biopsy; direct laryngoscopy and
   oesophagoscopy for second primary; CT head and neck, chest CT/radiograph, PET/CT; AJCC 8 lip and oral staging (T by size and depth of
   invasion; N1–N3; M); treatment — surgery first, postoperative RT or chemoRT for advanced/high-risk; selective neck dissection if nodal
   risk > 15–20% (typically DOI > ~3.5 mm); reconstruction; speech/swallow therapy; RT alternative; chemo adjuvant with RT for advanced
   nodes; lip — excision with reconstruction, lip shave/laser for diffuse premalignancy, Mohs, sunscreen; prognosis — localised tongue
   5-year > 80%, floor of mouth ~75%, lip > 90%; nodes reduce survival; spread nodes then lungs; upper lip more aggressive.
   Merck — Overview of Head and Neck Tumors (Schiff; Sept 2024): smokeless tobacco, sunlight, prior head–neck radiation, viruses,
   ill-fitting dental appliances, chronic candidiasis, poor oral hygiene; betel quid (paan) in Asia; heavy tobacco + alcohol ~40-fold;
   presentations — asymptomatic neck mass, painful ulcer, visible lesion, hoarseness, dysphagia; later pain, paraesthesia, nerve palsy,
   trismus, halitosis, referred otalgia, weight loss; symptoms > 2–3 weeks → ENT; FNA for neck mass (not open biopsy); surgery better for
   early oral cavity (RT → osteoradionecrosis); postoperative RT preferred over preoperative; chemo added to adjuvant RT improves control
   but toxicity; chemo not curative alone; cisplatin, 5-FU, bleomycin, methotrexate palliation; cetuximab; pembrolizumab/nivolumab for
   platinum-resistant recurrence; tumour board, multidisciplinary team incl. dentists and nutritionists; fibula/radial forearm flaps;
   RT ~40 Gy destroys salivary glands → xerostomia, caries; > 60 Gy mandible → osteoradionecrosis — complete dental treatment before RT;
   mucositis, dermatitis, taste loss; perineural spread worse prognosis; prevention — stop tobacco, limit alcohol, HPV vaccine, sunscreen,
   diligent oral examination.
   Bhutan STG 2024 17.8 oral cancer (90% SCC, ~5% verrucous; tobacco any kind, heavy alcohol, lip sun, HPV, immunosuppression; ulcer
   > 2 weeks, white/red patch or lump, painless bleeding growth, nodes, weight loss, loose tooth, pain; symptomatic treatment and
   referral; screening, quit habit, sun safety); 17.6 premalignant lesions. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "oral-cancer",
title: "Oral Cancer (Mouth and Lip Squamous Cell Carcinoma)",
subtitle: "An ulcer, red or white patch or lump in the mouth for more than 2 weeks in a tobacco, doma or alcohol user is cancer until a biopsy says otherwise — early lesions are painless, so look in every mouth",
age: "Adults", specs: ["onc", "dental", "ent"],
keywords: ["oral cancer", "mouth cancer", "oral squamous cell carcinoma", "tongue cancer", "floor of mouth cancer", "buccal mucosa cancer", "gingival cancer", "lip cancer", "betel quid cancer", "doma cancer", "areca nut", "chewing tobacco cancer", "oral cancer screening", "oral cancer staging", "AJCC oral cavity", "depth of invasion", "neck dissection", "erythroplakia", "leukoplakia", "verrucous carcinoma"],
related: ["oral-growths", "oral-lesions", "oral-submucous-fibrosis", "oropharyngeal-cancer", "jaw-tumours-cysts", "lip-disorders", "tongue-disorders", "systemic-disease-mouth", "xerostomia", "osteonecrosis", "skin-cancer"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Sept 2024",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Who</h4><p>&gt; 95% smoke, drink or both; betel quid/doma, chewing tobacco; usually &gt; 50 years ${r(1)} ${r(2)}.</p></div>
<div><h4>Looks like</h4><p>Painless red/white patch, ulcer with rolled indurated border, or lump — lateral tongue, floor of mouth, cheek, lower lip ${r(1)}.</p></div>
<div><h4>Do</h4><p>Ulcer/patch &gt; 2 weeks → biopsy; palpate neck; FNA neck mass; refer ${r(2)} ${r(3)}.</p></div>
<div><h4>Treat</h4><p>Surgery first ± neck dissection, postoperative radiotherapy/chemoradiation; dental work before radiotherapy ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Chewing doma (areca nut and betel leaf, often with lime and tobacco) is widespread in Bhutan; Merck notes betel quid as the reason oral cancer is more common in parts of Asia ${r(2)}. STG 17.8: tobacco of any kind, heavy alcohol, sun on the lips, HPV and low immunity; ulcer &gt; 2 weeks, red/white patch or lump, painless bleeding growth, loose tooth, neck nodes or weight loss → refer ${r(3)}. Biopsy and surgery are done at the national referral hospital; radiotherapy usually needs referral abroad ${LB.loc()} ${LB.exp("BHUTAN RADIOTHERAPY AVAILABILITY")}. Every health worker should look inside the mouth of doma users ${r(3)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `<p>The oral cavity runs from the vermilion border of the lips to the junction of hard and soft palate and the anterior two-thirds of the tongue; behind this is the oropharynx ${r(1)} ${P("oropharyngeal-cancer", "Oropharyngeal cancer")}. About 90% of oral cancers are squamous cell carcinoma ${r(3)}. Lower-lip cancers are mostly sun-related on the outer surface ${r(1)}.</p>
${tbl(["Site", "Note"], [
["Lateral/ventral tongue", "Commonest intraoral site; localised 5-year survival > 80% " + r(1)],
["Floor of mouth", "Localised ~75% 5-year survival " + r(1)],
["Buccal mucosa, gingiva", "Where quid is held; gingival tumours invade jaw through sockets " + r(2) + " " + P("jaw-tumours-cysts", "Jaw tumours")],
["Lower lip", "Sun; > 90% 5-year survival; rarely spreads " + r(1)],
["Upper lip", "More aggressive and metastatic " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Tobacco, areca nut, alcohol and chronic irritation cause field change in the oral mucosa: leukoplakia and erythroplakia, dysplasia, then invasive squamous cell carcinoma. Tumours invade locally (muscle, bone, nerves — perineural spread is a bad sign), then spread to neck nodes and later to the lungs. The whole upper aerodigestive tract is exposed, so second primaries are common ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Biopsy type", "Incisional or brush biopsy by surgeon preference " + r(1)],
["Neck dissection threshold", "No firm consensus — typically DOI > ~3.5 mm (nodal risk > 15–20%) " + r(1)],
["Supplements for premalignant lesions", "STG suggests vitamins; Merck — remove risk factors and biopsy " + r(3) + " " + r(1)],
["HBO to prevent osteoradionecrosis", "Benefit unclear " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Early: painless, often found at dental check — red or white patch, small ulcer ${r(1)}.</li>
<li>Established: exophytic or ulcerated, firm, indurated, rolled border; bleeding ${r(1)} ${r(3)}.</li>
<li>Later: pain, dysarthria, dysphagia, trismus, halitosis, numbness, referred ear pain, loose teeth ${r(1)} ${r(2)} ${r(3)}.</li>
<li>Neck mass (may be first sign); weight loss ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Lesion", "Distinguish by"], [
["Traumatic ulcer", "Clear cause; heals within 2 weeks after removing irritant " + P("tongue-disorders", "Tongue trauma")],
["Aphthous ulcer", "Recurrent, painful, heals in 1–2 weeks " + P("recurrent-aphthous-stomatitis", "Aphthae")],
["TB or syphilis ulcer", "Systemic features; biopsy " + LB.exp("TB ORAL ULCER")],
["Candida", "Wipes off " + P("oral-candidiasis", "Candidiasis")],
["Lichen planus", "Bilateral lacy striae — still biopsy if ulcerated " + P("lichen-planus", "Lichen planus")],
["Necrotising sialometaplasia, benign tumours", "Biopsy " + P("oral-growths", "Oral growths")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Biopsy</b> any suspicious area (incisional or brush) ${r(1)}.</li>
<li>Neck mass: fine-needle aspiration — not open biopsy ${r(2)}.</li>
<li>Direct laryngoscopy and oesophagoscopy for second primary ${r(1)}.</li>
<li>CT head and neck; chest CT or radiograph; PET/CT increasingly ${r(1)}.</li>
<li>Dental assessment before radiotherapy ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "AJCC 8 lip and oral cavity staging", html: `<div class="calc" data-calc="oraltnm"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Primary care:</b> recognise, biopsy or refer urgently; stop tobacco/doma/alcohol ${r(3)}.</li>
<li><b>Surgery first</b> for most oral cavity cancers — radiation as primary risks mandibular osteoradionecrosis ${r(1)} ${r(2)}.</li>
<li>Selective neck dissection when nodal risk &gt; 15–20% (DOI &gt; ~3.5 mm) ${r(1)}.</li>
<li>Reconstruction (local flaps to free flaps — fibula for mandible, radial forearm for tongue/floor); speech and swallowing therapy ${r(1)} ${r(2)}.</li>
<li>Postoperative radiotherapy or chemoradiation for advanced disease or high-risk features (multiple nodes, extranodal extension) ${r(1)} ${r(2)}.</li>
<li>Lip: excision with reconstruction; lip shave/laser for widespread premalignancy; sunscreen ${r(1)}.</li>
<li>Recurrent/metastatic: surgery if possible; platinum chemotherapy; cetuximab; pembrolizumab/nivolumab ${r(2)}.</li>
<li><b>Before radiotherapy:</b> scaling, fillings, extractions of unsalvageable teeth ${r(2)} ${P("systemic-disease-mouth", "Dental care")}.</li>
<li>Palliative care: stepwise pain control, nutrition, secretions, advance directives ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Cisplatin (with RT)", "Adjuvant chemoradiation for advanced nodes " + r(1) + " " + r(2)],
["Cisplatin, 5-FU, bleomycin, methotrexate", "Palliation " + r(2)],
["Cetuximab; pembrolizumab, nivolumab", "Selected/recurrent disease " + r(2)],
[dr("paracetamol") + ", " + dr("morphine"), "Stepwise pain control " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Doma and tobacco users:</b> opportunistic mouth examination at every visit ${r(3)}.</li>
<li><b>Farmers and outdoor workers:</b> lip cancer — sunscreen, hats ${r(1)} ${r(3)}.</li>
<li><b>Immunosuppressed:</b> higher risk ${r(3)}.</li>
<li><b>Denture wearers:</b> ill-fitting dentures and chronic candidiasis suspected causes ${r(2)} ${P("dental-appliances-dentures", "Dentures")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Doma chewer with 3-week ulcer on cheek, no pain", "Biopsy — painless does not mean benign " + r(1) + " " + r(3)],
["Firm neck lump, no visible mouth lesion", "Full head–neck exam, ENT endoscopy; FNA, not excision " + r(2)],
["Patient refuses surgery", "Radiotherapy is an alternative " + r(1)],
["Painful ear with normal ear exam in a smoker", "Referred otalgia — examine mouth and throat " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Nodal spread roughly halves survival; distant (lung) spread almost always incurable ${r(2)}.</li>
<li>Radiotherapy: xerostomia (≈ 40 Gy), caries, osteoradionecrosis (&gt; 60 Gy), mucositis, taste loss ${r(2)} ${P("xerostomia", "Xerostomia")}.</li>
<li>Surgery: speech and swallowing problems — reduced by reconstruction ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Lifelong oncology/ENT surveillance; new mass, ulcer, oedema or pain at the site → CT/MRI for recurrence ${r(2)}.</li>
<li>Stop tobacco and alcohol to prevent recurrence and second primaries ${r(2)}.</li>
<li>Dental checks every 3–6 months after radiotherapy ${P("systemic-disease-mouth", "Dental care")}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspicious mouth lesion", [F.s("Ulcer, patch or lump; risk habits; neck"), F.a, F.d("Present > 2 weeks or suspicious features?"), F.a, F.b([["Yes", F.s("Biopsy / urgent referral")], ["No", F.s("Remove irritant; review in 2 weeks")]]), F.a, F.d("Cancer confirmed?"), F.a, F.b([["Yes", F.s("CT/PET, endoscopy; tumour board; dental assessment")], ["No", F.s("Treat lesion; quit habits; surveillance")]]), F.a, F.e("Surgery ± neck dissection ± adjuvant RT/chemoRT")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated courses of antibiotics/antifungals for a persistent ulcer", "Delay", "Biopsy at 2 weeks " + r(3)],
["Open biopsy of a neck node", "Compromises treatment", "FNA " + r(2)],
["Radiotherapy without dental check", "Osteoradionecrosis", "Dental treatment first " + r(2)],
["Not examining under the tongue", "Floor of mouth cancers missed", "Full oral exam " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Two main risk factors for oral SCC?", "Tobacco (including chewed/betel) and alcohol.")}
${qa("Intern/MO", "Why scope the larynx and oesophagus?", "To exclude a second primary cancer.")}
${qa("Registrar", "What defines T1 oral cancer (AJCC 8)?", "≤ 2 cm with depth of invasion ≤ 5 mm.")}
${qa("Specialist", "Why is surgery preferred over radiotherapy for early oral cavity cancer?", "Radiation risks mandibular osteoradionecrosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Oral Squamous Cell Carcinoma. Schiff BA. Sept 2024. <a href="https://www.merckmanuals.com/professional/oncology/tumors-of-the-head-and-neck/oral-squamous-cell-carcinoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Overview of Head and Neck Tumors. Schiff BA. Sept 2024. <a href="https://www.merckmanuals.com/professional/oncology/tumors-of-the-head-and-neck/overview-of-head-and-neck-tumors" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.6 Premalignant lesions; 17.8 Oral cancer.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck oral SCC + H&N overview", "<span class='pass'>Read</span>", "Sept 2024"],
["Bhutan STG 17.6, 17.8", "<span class='pass'>Read</span>", "Referral"],
["AJCC 8 table", "<span class='pass'>From Merck</span>", "Calculator"],
["Radiotherapy access, TB ulcer", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
