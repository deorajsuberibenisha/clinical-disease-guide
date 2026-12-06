/* Oropharyngeal cancer — tonsil, base of tongue, soft palate, pharyngeal wall squamous cell carcinoma; HPV (p16) positive and negative.
   NEW page (batch N-71, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Oropharyngeal Squamous Cell Carcinoma (Schiff; Full Review Sept 2024):
   tonsil, base/posterior third of tongue, soft palate, posterior and lateral pharyngeal walls; > 95% SCC; tobacco and alcohol, but HPV
   causes most; male:female > 2:1; HPV-16 majority; younger patients; number of partners and oral sex; HPV 16-fold risk; 70–80% HPV in
   Europe/North America; non-HPV older men median 61; > 1.5 packs/day ~3-fold, ≥ 4 drinks/day ~7-fold, both heavy ~30-fold; symptoms sore
   throat, dysphagia, odynophagia, dysarthria, otalgia; often cystic neck mass; mimics URTI → months of delay; diagnosis — direct
   laryngoscopy and biopsy (second primary), neck CT with contrast, PET neck/chest; HPV DNA PCR, p16 IHC surrogate; AJCC 8 pathologic
   staging p16+ (I T0–2 pN0–1; II T0–2 pN2 or T3–4 pN0–1; III T0–4 pN2; IV M1; T1 ≤ 2 cm, T2 2–4, T3 > 4 or lingual epiglottis, T4 larynx,
   extrinsic tongue muscles, medial pterygoid, hard palate, mandible; pN1 ≤ 4 nodes, pN2 > 4) and p16− (I T1N0; II T2N0; III T3N0 or
   T1–3 N1; IVA T4a N0–1 or T1–4a N2; IVB T4b any N or any T N3; IVC M1); treatment — surgery more used: transoral laser microsurgery,
   transoral robotic surgery; RT ± chemo primary or postoperative; IMRT; nodal metastasis common — neck treated; neck dissection if node
   persists after (chemo)RT; same treatment regardless of HPV (de-intensification under study); overall 5-year survival ~52%; HPV-positive
   5-year disease-free survival > 80%, much better than HPV-negative.
   Merck — Overview of Head and Neck Tumors (Schiff; Sept 2024): HPV vaccine expected to lower oropharyngeal cancer; referred otalgia;
   symptoms > 2–3 weeks → ENT with flexible laryngoscopy; FNA for neck mass; oropharynx rich in lymphatics → nodal radiation regardless
   of stage; all oropharyngeal tumours tested for HPV; RT effects (xerostomia ~40 Gy, osteoradionecrosis > 60 Gy) — dental care first.
   Bhutan STG 2024: no oropharyngeal section (17.8 oral cancer — HPV a risk; referral). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "oropharyngeal-cancer",
title: "Oropharyngeal Cancer (Tonsil and Tongue-Base Cancer, HPV-Related)",
subtitle: "A one-sided sore throat, ear pain or a painless (often cystic) neck lump lasting more than 2–3 weeks needs an ENT look and FNA — HPV now causes most of these cancers, and HPV-positive tumours do much better",
age: "Adults", specs: ["onc", "ent", "dental"],
keywords: ["oropharyngeal cancer", "tonsil cancer", "base of tongue cancer", "throat cancer", "HPV throat cancer", "HPV-16", "p16 positive", "soft palate cancer", "pharyngeal wall cancer", "cystic neck mass adult", "referred otalgia", "transoral robotic surgery", "TORS", "oropharyngeal staging", "HPV vaccine boys"],
related: ["oral-cancer", "peritonsillar-abscess", "hoarseness-laryngeal", "salivary-gland-disorders", "systemic-disease-mouth", "xerostomia", "cervical-cancer-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Sept 2024",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Causes</h4><p>HPV-16 (younger, non-smokers, oral sex) and tobacco + alcohol (older men) ${r(1)}.</p></div>
<div><h4>Presents</h4><p>Sore throat, painful/difficult swallowing, ear pain, change in speech, cystic neck lump — mistaken for infection for months ${r(1)}.</p></div>
<div><h4>Diagnose</h4><p>&gt; 2–3 weeks → ENT; FNA neck lump; endoscopic biopsy; p16/HPV testing; CT ± PET ${r(1)} ${r(2)}.</p></div>
<div><h4>Outlook</h4><p>HPV-positive: 5-year disease-free survival &gt; 80%; overall ~52% ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section; manage as suspected head and neck cancer — ENT at the national referral hospital, radiotherapy usually through referral abroad ${LB.loc()} ${LB.exp("BHUTAN RADIOTHERAPY AVAILABILITY")}. Bhutan's HPV vaccination programme (girls since 2010, extended to boys) is aimed at cervical cancer but should also lower HPV-related throat cancer ${r(2)} ${LB.loc()} ${LB.exp("BHUTAN HPV BOYS YEAR")} ${P("cervical-cancer-adult", "Cervical cancer")}. Doma and tobacco users remain at risk of the HPV-negative type ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Feature", "HPV-positive (p16+)", "HPV-negative"], [
["Who", "Younger; partners/oral sex", "Older men (median 61); smokers, drinkers " + r(1)],
["Risk size", "~16-fold with oral HPV", "Smoking ~3×, ≥ 4 drinks/day ~7×, both ~30× " + r(1)],
["Nodes", "Often early, cystic", "Common " + r(1)],
["Prognosis", "> 80% 5-year disease-free", "Worse " + r(1)],
["Treatment", "Same (de-intensification under study)", "Same " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>HPV-16 infects the crypts of the tonsil and tongue base; viral oncoproteins drive carcinogenesis by a pathway distinct from tobacco, with p16 over-expression as a marker. Tobacco/alcohol-related tumours arise from field damage. The oropharynx is rich in lymphatics, so neck nodes are often involved at presentation ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Primary treatment", "Transoral surgery increasingly used vs radiation/chemoradiation traditionally " + r(1)],
["De-intensifying HPV+ treatment", "Under study — not standard " + r(1)],
["Staging", "Separate AJCC 8 systems for p16+ and p16− " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Sore throat, dysphagia, odynophagia, dysarthria ${r(1)}.</li>
<li>Referred ear pain with a normal ear ${r(1)} ${r(2)}.</li>
<li>Neck mass, often cystic — may be the only sign ${r(1)}.</li>
<li>Later: trismus, weight loss, halitosis ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Unilateral tonsil swelling with fever, trismus", "Peritonsillar abscess " + P("peritonsillar-abscess", "Peritonsillar abscess")],
["Cystic lateral neck mass in adult", "Branchial cyst — but HPV nodal metastasis until proved otherwise " + r(1) + " " + LB.exp("BRANCHIAL CYST ADULT")],
["Hoarseness", "Laryngeal cancer " + P("hoarseness-laryngeal", "Hoarseness")],
["Persistent pharyngitis", "Infection, but refer if > 2–3 weeks " + r(2)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Flexible laryngoscopy by ENT ${r(2)}.</li>
<li>FNA of neck mass ${r(2)}.</li>
<li>Direct laryngoscopy and biopsy (second primary) ${r(1)}.</li>
<li>p16 immunohistochemistry / HPV PCR on every oropharyngeal tumour ${r(1)} ${r(2)}.</li>
<li>Contrast CT neck; PET neck and chest ${r(1)}.</li>
<li>Dental assessment before radiotherapy ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "AJCC 8 oropharyngeal staging (p16+ / p16−)", html: `<div class="calc" data-calc="ophtnm"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Primary care:</b> refer throat or ear pain, dysphagia or neck lump lasting &gt; 2–3 weeks; avoid repeated antibiotics without examination ${r(2)}.</li>
<li><b>Surgery:</b> transoral laser microsurgery or transoral robotic surgery for selected tumours; postoperative RT or chemoradiation when advanced ${r(1)}.</li>
<li><b>Radiotherapy:</b> primary (early) or chemoradiation (advanced); IMRT spares tissue; neck nodes always treated ${r(1)} ${r(2)}.</li>
<li>Neck dissection if a node persists after (chemo)radiation ${r(1)}.</li>
<li>Multidisciplinary team including dentist, speech therapist, nutritionist ${r(2)}.</li>
<li>Stop smoking and alcohol ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Cisplatin", "Concurrent chemoradiation " + r(2)],
["Cetuximab", "Selected patients " + r(2)],
["Pembrolizumab, nivolumab", "Recurrent/metastatic after platinum " + r(2)],
["HPV vaccine", "Prevention " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Younger non-smokers:</b> do not dismiss a neck lump — HPV cancer ${r(1)}.</li>
<li><b>Older smokers/drinkers:</b> HPV-negative, worse outlook ${r(1)}.</li>
<li><b>Adolescents:</b> HPV vaccination ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["35-year-old non-smoker with painless cystic neck lump", "FNA, ENT endoscopy, p16 — not simple excision " + r(1) + " " + r(2)],
["Third antibiotic course for one-sided sore throat", "Stop — examine and refer " + r(1)],
["Ear pain, normal ear, smoker", "Examine throat; refer " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Overall 5-year survival ~52%; HPV-positive &gt; 80% disease-free ${r(1)}.</li>
<li>RT: xerostomia, caries, osteoradionecrosis, mucositis, taste loss ${r(2)} ${P("xerostomia", "Xerostomia")}.</li>
<li>Chemoradiation doubles acute toxicity, especially dysphagia ${r(2)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>ENT/oncology surveillance; new mass or pain → CT/MRI ${r(2)}.</li>
<li>Dental review every 3–6 months after RT ${P("systemic-disease-mouth", "Dental care")}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Throat symptoms or neck lump", [F.s("Sore throat, dysphagia, ear pain, neck lump"), F.a, F.d("Lasting > 2–3 weeks or neck mass?"), F.a, F.b([["Yes", F.s("ENT: laryngoscopy, FNA")], ["No", F.s("Treat; review")]]), F.a, F.d("Carcinoma?"), F.a, F.b([["Yes", F.s("p16, CT/PET, stage; dental check")], ["No", F.s("Follow up")]]), F.a, F.e("TLM/TORS ± RT, or (chemo)RT")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating months of sore throat as infection", "Late diagnosis", "Refer at 2–3 weeks " + r(1)],
["Excising an adult cystic neck mass", "Seeds tumour", "FNA first " + r(2)],
["Not testing HPV/p16", "Wrong stage and prognosis", "Test all " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Main cause of oropharyngeal cancer in high-income countries?", "HPV (mainly HPV-16).")}
${qa("Intern/MO", "Common presenting sign?", "A (often cystic) neck mass.")}
${qa("Registrar", "Surrogate marker for HPV?", "p16 immunohistochemistry.")}
${qa("Specialist", "p16+ pathologic stage of T2 with 5 positive nodes?", "Stage II (T0–2, pN2).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Oropharyngeal Squamous Cell Carcinoma. Schiff BA. Sept 2024. <a href="https://www.merckmanuals.com/professional/oncology/tumors-of-the-head-and-neck/oropharyngeal-squamous-cell-carcinoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Overview of Head and Neck Tumors. Schiff BA. Sept 2024. <a href="https://www.merckmanuals.com/professional/oncology/tumors-of-the-head-and-neck/overview-of-head-and-neck-tumors" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck oropharyngeal SCC + overview", "<span class='pass'>Read</span>", "Sept 2024"],
["Bhutan STG", "<span class='pass'>Checked</span>", "No section"],
["HPV boys year, radiotherapy access", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
