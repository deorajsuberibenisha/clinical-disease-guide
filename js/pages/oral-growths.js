/* Oral growths — lumps, cysts, tori, papillomas, mucoceles, salivary tumours and potentially malignant lesions; children and adults.
   NEW page (batch N-69, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Oral Growths (Hennessy; Full Review Mar 2026, updated Oct 2026): from any
   tissue; commonest on lips, sides of tongue, floor of mouth, soft palate; benign, premalignant (dysplastic) or malignant; most benign;
   irritation fibroma — chronic irritation, excise, recurs if irritant remains, long irritation may lead to dysplasia; warts/squamous
   papilloma — finger warts sucked/chewed, HPV genital warts via oral sex, regress slowly, excise; thrush — white cheesy plaques leaving
   red erosions (diabetes, immunocompromise, antibiotics); cysts — jaw pain/swelling, often with impacted wisdom tooth, can destroy
   mandible, some recur; floor-of-mouth cysts removed; mucoceles — painless, bluish translucent, inner lower lip from lip biting, minor
   salivary gland obstruction, most disappear in 1–2 weeks; ranula — large bluish mucocele floor of mouth, excise; torus palatinus
   (midline hard palate) and mandibularis (inner mandible) — benign bone, leave unless traumatised or denture needed; osteomas — multiple
   → Gardner syndrome (FAP); keratoacanthoma — lips/sun-exposed skin, 1–3 cm in 1–2 months, may regress; possibly early SCC — excise and
   biopsy if not resolving; odontoma — misshapen extra tooth tissue, blocks eruption, removed; salivary tumours mostly benign, slow,
   painless, soft movable; pleomorphic adenoma commonest (women > 40; palate commonest intraoral site), can become malignant — complete
   excision; OPMD — white, red or mixed areas not wiped away, > 2 weeks, not otherwise defined; proliferative verrucous leukoplakia
   (gingiva, older women, high transformation); leukoplakia more in men, mostly benign; erythroplakia much more ominous; mixed lesions;
   oral cancer — tobacco and alcohol; chewing tobacco/snuff → cheeks and lips; otherwise lateral tongue, floor of mouth, oropharynx;
   HPV-16 → tonsils, tongue base; rare metastases (lung, breast, prostate); evaluation — duration, pain, injury, weight loss, malaise,
   candida risks, alcohol and tobacco; examine all mouth incl. under tongue; palpate neck; red flags — weight loss, neck mass, persistent
   sore throat, dysphagia; do not mistake cancer for benign — biopsy if not resolved in a few weeks; immediate biopsy if non-homogeneous,
   rapid growth, friable; KOH for candida; most lesions > a few weeks or of unknown duration → biopsy.
   Bhutan STG 2024 17.6 premalignant lesions — leukoplakia, erythroplakia, OSMF, oral lichen planus; causes sharp/rough teeth, chronic
   smoking or chewing tobacco, prolonged alcohol; painless, unnoticed; thickened/hardened areas with raised red lesions more likely
   precancerous; vitamin A, B-complex, iron supplements; refer to dentist; self-examination; OSMF — betel nut and quid, tobacco, spicy food,
   HPV; blanching, recurrent ulcer, burning with spicy food, xerostomia, reduced soft palate mobility; vitamins A, C, iron; quit habit;
   physiotherapy for mouth opening; 17.8 oral cancer — 90% SCC, ~5% verrucous; tobacco any kind, heavy alcohol, lip sun exposure, HPV,
   weak immunity; non-healing ulcer > 2 weeks, white/red patch or lump, bleeding painless ulcer or growth, nodes, weight loss, loose
   tooth, mouth pain; symptomatic treatment and referral; screening, quit habit. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "oral-growths",
title: "Oral Growths — Lumps, Cysts and Patches in the Mouth",
subtitle: "Most mouth lumps are benign (fibroma, wart, mucocele, torus) — but a white, red or mixed patch, or any lump or ulcer that has not gone in 2 weeks, needs a biopsy, especially in tobacco, betel or alcohol users",
age: "All ages", specs: ["dental", "ent", "onc", "medicine"],
keywords: ["oral growth", "mouth lump", "oral mass", "irritation fibroma", "squamous papilloma", "oral wart", "mucocele", "ranula", "torus palatinus", "torus mandibularis", "osteoma jaw", "Gardner syndrome", "keratoacanthoma lip", "odontoma", "pleomorphic adenoma palate", "salivary gland tumour", "leukoplakia", "erythroplakia", "proliferative verrucous leukoplakia", "oral potentially malignant disorder", "OPMD", "oral cancer screening", "jaw cyst", "dentigerous cyst"],
related: ["oral-lesions", "salivary-gland-disorders", "oral-candidiasis", "lip-disorders", "tongue-disorders", "gingival-enlargement", "skin-cancer", "stomatitis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Oct 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Usually benign</h4><p>Irritation fibroma, wart/papilloma, mucocele (bluish, inner lower lip), ranula, torus (hard bony midline palate / inner mandible), pleomorphic adenoma, odontoma ${r(1)}.</p></div>
<div><h4>Potentially malignant</h4><p>White (leukoplakia), red (erythroplakia — more ominous) or mixed patches not wiped away and persisting &gt; 2 weeks; OSMF; lichen planus ${r(1)} ${r(2)}.</p></div>
<div><h4>Red flags</h4><p>Weight loss, neck mass, persistent sore throat, dysphagia; rapid growth, friable or non-homogeneous lesion; tobacco/betel/alcohol ${r(1)} ${r(2)}.</p></div>
<div><h4>Rule</h4><p>Biopsy anything not resolved in a few weeks or of unknown duration — cancer cannot be excluded by looking ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG 17.6 and 17.8: chewing tobacco, betel nut/quid (doma), smoking and alcohol cause leukoplakia, erythroplakia and oral submucous fibrosis — refer to the dentist, encourage quitting and self-examination; non-healing ulcer &gt; 2 weeks, a red/white patch or a lump = possible oral cancer ${r(2)} ${P("oral-lesions", "Oral lesions")}. Merck notes chewing tobacco and snuff produce cancers inside the cheeks and lips — the sites betel quid is held ${r(1)}. STG also suggests vitamin A, B-complex and iron supplements for premalignant lesions; these do not replace biopsy ${r(2)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Growth", "Key features", "Action"], [
["Irritation fibroma", "Firm pink lump at a bite line, sharp tooth or denture edge", "Remove irritant; excise " + r(1)],
["Squamous papilloma / wart", "Cauliflower surface; finger warts, HPV via oral sex", "Excise " + r(1)],
["Mucocele", "Painless bluish translucent swelling, inner lower lip, after lip biting", "Most resolve 1–2 weeks; excise if persistent " + r(1)],
["Ranula", "Large bluish mucocele in floor of mouth", "Excise " + r(1)],
["Torus palatinus / mandibularis", "Hard bony midline palate / inner mandible", "Leave alone unless traumatised or denture needed " + r(1)],
["Osteoma", "Bony jaw lump; multiple → Gardner syndrome (FAP)", "Evaluate for polyposis " + r(1)],
["Keratoacanthoma", "Lip/sun-exposed, 1–3 cm in 1–2 months", "Excise and biopsy if not regressing " + r(1)],
["Odontoma", "Misshapen extra tooth tissue; blocks eruption", "Remove " + r(1)],
["Jaw cyst", "Pain, swelling; often with impacted wisdom tooth", "Surgical removal " + r(1)],
["Pleomorphic adenoma", "Soft, movable, painless; palate; women > 40", "Complete excision (can become malignant) " + r(1)],
["Leukoplakia / erythroplakia / mixed", "Not wiped away, > 2 weeks", "Biopsy " + r(1)],
["Squamous cell carcinoma", "Ulcer, lump or patch; tobacco, alcohol, HPV-16", "Biopsy, oncology " + r(1) + " " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Chronic friction stimulates reactive fibrous hyperplasia (fibroma); minor salivary duct injury spills mucus into tissue (mucocele); bone overgrowth produces tori; HPV causes papillomas. Tobacco (smoked and chewed), betel/areca nut, alcohol and HPV-16 damage epithelial DNA, producing dysplasia that can progress to squamous cell carcinoma; erythroplakia carries a much higher risk than leukoplakia, and proliferative verrucous leukoplakia transforms frequently ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Supplements for premalignant lesions", "STG: vitamin A, B-complex, iron (OSMF: A, C, iron); Merck: none — biopsy and remove risk factors " + r(2) + " " + r(1)],
["Observation period", "Merck: acute trauma-related lesions may be observed a few weeks; STG: refer ulcers > 2 weeks " + r(1) + " " + r(2)],
["Keratoacanthoma", "Some consider it an early SCC — excise if not regressing " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Painless lump noticed by patient or at a dental check; some cause irritation or pain ${r(1)}.</li>
<li>Commonest sites: lips, lateral tongue, floor of mouth, soft palate ${r(1)}.</li>
<li>Premalignant lesions are often painless and unnoticed; thickened or hard areas with raised red parts are more worrying ${r(2)}.</li>
<li>Cancer: non-healing ulcer, bleeding painless growth, loose tooth, neck nodes, weight loss, poor appetite ${r(2)}.</li>
<li>OSMF: blanched stiff mucosa, burning with spicy food, reduced mouth opening ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["White, wipes off", "Candida " + r(1) + " " + P("oral-candidiasis", "Candidiasis")],
["White, does not wipe off", "Leukoplakia, lichen planus, frictional keratosis " + r(1) + " " + P("lichen-planus", "Lichen planus")],
["Red velvety", "Erythroplakia " + r(1)],
["Bluish soft lip swelling", "Mucocele; haemangioma " + r(1) + " " + LB.exp("HAEMANGIOMA VS MUCOCELE")],
["Hard bony midline", "Torus " + r(1)],
["Parotid or palatal mass", "Salivary tumour " + r(1) + " " + P("salivary-gland-disorders", "Salivary glands")],
["Gum lump in pregnancy", "Pyogenic granuloma " + P("gingival-enlargement", "Gingival enlargement")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>History: duration, pain, injury, weight loss; tobacco, betel, alcohol; candida risks ${r(1)}.</li>
<li>Examine the whole mouth (including under the tongue) and palpate the neck ${r(1)}.</li>
<li>KOH wet mount if candida suspected ${r(1)}.</li>
<li><b>Biopsy</b>: lesions persisting more than a few weeks, of unknown duration, or suspicious (non-homogeneous, rapidly growing, friable) — immediately ${r(1)}.</li>
<li>Radiographs for jaw cysts, odontomas, osteomas ${r(1)} ${LB.exp("OPG JAW LESIONS")}.</li>
</ul>
` },

{ id: "staging", title: "Mouth lump biopsy decision", html: `<div class="calc" data-calc="ogrowth"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treatment depends on cause, function, appearance, pain and malignant potential ${r(1)}.</li>
<li><b>Remove irritants</b> (sharp teeth, rough fillings, dentures) — fibromas recur otherwise ${r(1)}.</li>
<li><b>Excise</b>: fibromas, warts, persistent mucoceles, ranulas, odontomas, cysts, pleomorphic adenoma (completely) ${r(1)}.</li>
<li><b>Leave</b>: tori unless traumatised or a denture is needed ${r(1)}.</li>
<li><b>Potentially malignant lesions</b>: biopsy; stop tobacco, betel and alcohol; regular review; self-examination ${r(1)} ${r(2)}.</li>
<li><b>OSMF</b>: quit habit; mouth-opening physiotherapy; refer ${r(2)}.</li>
<li><b>Cancer</b>: referral to oral-maxillofacial / head and neck oncology ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("nystatin") + " / " + dr("fluconazole"), "Candida mimicking a growth " + r(2)],
["Vitamin A, B-complex, iron (STG)", "Supportive in premalignant lesions — not a substitute for biopsy " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> warts from finger sucking, mucoceles from lip biting, odontomas blocking eruption ${r(1)}.</li>
<li><b>Older women:</b> proliferative verrucous leukoplakia on gingiva; pleomorphic adenoma (&gt; 40) ${r(1)}.</li>
<li><b>Tobacco, betel, alcohol users:</b> highest risk — opportunistic oral screening ${r(1)} ${r(2)}.</li>
<li><b>Denture wearers:</b> fibrous growths at denture edges; tori obstruct dentures ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Teen with bluish lip bubble after biting lip", "Mucocele — wait 1–2 weeks; excise if it persists " + r(1)],
["Betel chewer, 50, white patch inside cheek for 2 months", "Leukoplakia — biopsy; quit betel/tobacco " + r(1) + " " + r(2)],
["Red velvety patch on floor of mouth in a drinker and smoker", "Erythroplakia — urgent biopsy " + r(1)],
["Hard bony lump in midline palate, asymptomatic", "Torus palatinus — reassure " + r(1)],
["Several jaw osteomas in a young adult", "Evaluate for Gardner syndrome (colonoscopy) " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Irritation fibromas recur while irritants persist; long irritation can lead to dysplasia ${r(1)}.</li>
<li>Jaw cysts can destroy large areas of mandible; some recur ${r(1)}.</li>
<li>Pleomorphic adenoma recurs if incompletely removed; may turn malignant ${r(1)}.</li>
<li>Dysplastic lesions may become malignant if not removed ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Review any observed lesion within 2 weeks ${r(2)}.</li>
<li>Regular oral screening for high-risk users ${r(2)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Lump or patch in mouth", [F.s("Duration, pain, injury, tobacco/betel/alcohol, weight loss"), F.a, F.d("Red flags or suspicious (red/mixed, rapid, friable)?"), F.a, F.b([["Yes", F.s("Immediate biopsy / referral")], ["No", F.s("Clear benign pattern? (torus, mucocele, trauma)")]]), F.a, F.d("Gone within 2 weeks?"), F.a, F.b([["Yes", F.s("Reassure")], ["No", F.s("Biopsy")]]), F.a, F.e("Remove irritants; stop tobacco/betel; screening")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling a persistent white patch 'thrush'", "Leukoplakia/cancer missed", "Wipe test; biopsy if persists " + r(1)],
["Vitamins instead of biopsy", "Delayed cancer diagnosis", "Biopsy first " + r(1)],
["Excising a torus routinely", "Needless surgery", "Leave unless needed " + r(1)],
["Not palpating the neck", "Metastatic nodes missed", "Examine neck " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Which red-white lesion is more ominous?", "Erythroplakia.")}
${qa("Intern/MO", "Typical site of a mucocele?", "Inner lower lip after lip biting.")}
${qa("Registrar", "Commonest intraoral benign neoplasm and its site?", "Pleomorphic adenoma; palate.")}
${qa("Specialist", "Multiple jaw osteomas suggest?", "Gardner syndrome (familial adenomatous polyposis).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Oral Growths. Hennessy BJ. Mar 2026 (updated Oct 2026). <a href="https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/oral-growths" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.6 Premalignant lesions; 17.8 Oral cancer.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck oral growths", "<span class='pass'>Read</span>", "Oct 2026"],
["Bhutan STG 17.6, 17.8", "<span class='pass'>Read</span>", "Premalignant, cancer"],
["Imaging choice, haemangioma", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
