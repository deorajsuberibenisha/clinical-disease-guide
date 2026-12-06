/* Nasopharyngeal carcinoma — EBV-linked, neck node presentation, unilateral middle-ear effusion in adults, cranial nerve palsies;
   endoscopic biopsy (not open node biopsy), MRI + CT + PET, AJCC 8 staging, IMRT ± cisplatin, induction chemo; follow-up.
   NEW page (batch N-73, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026:
   - Merck Manual Professional — Nasopharyngeal Cancer (Schiff; Full Review Sept 2024): SCC commonest; any age incl. adolescents;
     common in South China/Southeast Asia; nitrites, salted fish; EBV; hereditary predisposition; other histologies listed; neck node
     metastases common first sign; hearing loss from eustachian obstruction/middle-ear effusion; ear pain, bloody purulent rhinorrhoea,
     epistaxis; cranial nerve palsies VI, IV, III (cavernous sinus via foramen lacerum); bilateral nodes common; nasopharyngoscopy +
     biopsy; open cervical node biopsy should not be first (needle biopsy acceptable); gadolinium MRI with fat suppression, CT for skull
     base bone, PET; AJCC 8 staging table — T1 nasopharynx ± oropharynx/nasal cavity without parapharyngeal; T2 parapharyngeal/adjacent
     soft tissue; T3 skull base bone, cervical vertebrae, pterygoid, sinuses; T4 intracranial, cranial nerves, hypopharynx, orbit,
     parotid, extensive soft tissue; N1 unilateral cervical or bilateral retropharyngeal ≤ 6 cm; N2 bilateral cervical ≤ 6 cm; N3 > 6 cm
     and/or below cricoid; stages I T1N0, II T1N1/T2N0-1, III T1-2N2/T3N0-2, IVA T4N0-2 or any N3, IVB M1; chemoRT often + adjuvant
     chemo; recurrent — re-irradiation/brachytherapy (skull base radionecrosis), skull base resection; localised 5-year survival ~80%.
   - Rueda Domínguez A, Cirauqui B, García Castaño A, et al. SEOM-TTCC clinical guideline for nasopharyngeal carcinoma (update 2025).
     Clin Transl Oncol 2026;28:1151–1164 (PMC13009139, Europe PMC): 120,434 new cases 2022, 83.5% in Southeast Asia; EBV, genetics,
     smoke, alcohol, wood dust; endemic peak 40–59 y; low-incidence bimodal (adolescents/young adults, 65+); men 2–3×; 5-year OS 82%
     stage I, 72% II, 49% IV; endoscopic biopsy; avoid neck node dissection/open biopsy (core biopsy if primary not visible); EBV by
     ISH; WHO types — keratinising (I), non-keratinising differentiated (II)/undifferentiated (III), basaloid; pretreatment plasma EBV
     DNA prognostic; MDT, high-volume centres; IMRT 70 Gy/33–35 fractions over 7 weeks to tumour and nodes, both necks II–V +
     retropharyngeal; stage I–II RT alone; CRT considered in N1, bulky T2 or EBV DNA > 4000 copies/mL; III–IVA concurrent cisplatin
     100 mg/m² 3-weekly (weekly cisplatin or carboplatin if contraindicated); induction gemcitabine–cisplatin then CRT improves OS;
     adjuvant chemo controversial, capecitabine in high risk; recurrence — endoscopic nasopharyngectomy (rT1–2) or re-irradiation;
     metastatic — cisplatin–gemcitabine + anti-PD-1; follow-up — assessment 2–3 months after treatment (fibroscopy, PET/MRI), exam
     every 3–4 months year 1, 6-monthly years 2–5; CT/MRI 6-monthly years 1–3; yearly chest X-ray and thyroid function; EBV DNA. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "nasopharyngeal-cancer",
title: "Nasopharyngeal Cancer",
subtitle: "A painless neck lump, one-sided blocked ear with fluid, or nosebleeds with diplopia in an adult — look behind the nose; biopsy the nasopharynx (not the node); radiotherapy ± cisplatin cures most localised cases",
age: "Adolescents and adults", specs: ["ent", "onc"],
keywords: ["nasopharyngeal cancer", "nasopharyngeal carcinoma", "NPC", "Epstein-Barr virus cancer", "EBV DNA", "neck lump adult", "unilateral otitis media with effusion adult", "glue ear adult", "nasal obstruction blood", "sixth nerve palsy cancer", "cranial nerve palsy nose", "IMRT nasopharynx", "salted fish", "nasopharyngoscopy"],
related: ["lymphnode-adult", "otitis-adult", "hearing-loss", "epistaxis-adult", "oropharyngeal-cancer", "infectious-mononucleosis", "rhinosinusitis-adult", "oral-mucositis", "palliative-care"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Clues</h4><p>Neck node (often bilateral), unilateral glue ear in an adult, blood-stained nasal discharge, diplopia (CN VI) ${r(1)}.</p></div>
<div><h4>Diagnose</h4><p>Nasendoscopy + biopsy of nasopharynx; needle (not open) node biopsy; MRI + CT skull base, PET ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Stage I: IMRT alone. II: RT ± cisplatin. III–IVA: induction chemo + cisplatin chemoradiation ${r(2)}.</p></div>
<div><h4>Outcome</h4><p>5-year survival 82% stage I, 72% II, 49% IV ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NPC is endemic in Southeast Asia and parts of Northeast India; an adult with unilateral middle-ear effusion or a firm upper neck node needs nasendoscopy by ENT, not repeated antibiotics ${r(1)} ${LB.loc()}. Do not excise the neck node in a district hospital — open biopsy worsens cure; refer to JDWNRH ENT ${r(2)}. Radiotherapy requires referral to India ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Burden", "120,434 cases in 2022; 83.5% Southeast Asia " + r(2)],
["Risks", "EBV, genetics, salted fish/nitrites, smoke, alcohol, wood dust " + r(1) + " " + r(2)],
["Age/sex", "Endemic peak 40–59; also adolescents; men 2–3× " + r(2)],
["Histology", "WHO I keratinising; II non-keratinising differentiated; III undifferentiated (> 94% in endemic areas, EBV-linked); basaloid " + r(2)],
["Spread", "Bilateral neck nodes; skull base, cavernous sinus " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>EBV latent infection of nasopharyngeal epithelium plus genetic susceptibility and dietary nitrosamines drives non-keratinising carcinoma. Tumours arise in the fossa of Rosenmüller near the eustachian tube (hence effusion), spread to retropharyngeal and both sides of the neck, and upwards through the foramen lacerum to the cavernous sinus (CN III, IV, VI) ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Stage II", "RT alone; CRT if N1, bulky T2 or EBV DNA > 4000 copies/mL " + r(2)],
["Adjuvant chemo", "Merck: often after CRT; SEOM: controversial, capecitabine in high risk " + r(1) + " " + r(2)],
["Induction chemo", "Gemcitabine–cisplatin then CRT improves survival in high-risk III–IVA " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Painless upper neck mass — commonest ${r(1)}.</li>
<li>Unilateral hearing loss, ear fullness, effusion; ear pain ${r(1)}.</li>
<li>Nasal obstruction, blood-stained discharge, epistaxis, blood in saliva ${r(1)}.</li>
<li>Diplopia (CN VI), facial numbness, headache — advanced ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Neck node + fever, tonsillitis, young", "Infectious mononucleosis " + P("infectious-mononucleosis", "Glandular fever")],
["Matted nodes, night sweats", "TB/lymphoma " + P("lymphnode-adult", "Lymph node")],
["Adult glue ear after flight/URTI", "Benign effusion — but scope if persistent " + P("otitis-adult", "Otitis")],
["Child with snoring and nasal block", "Adenoids " + P("adenoid-snoring-child", "Adenoids")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Nasopharyngoscopy and biopsy; EBV by ISH ${r(1)} ${r(2)}.</li>
<li>Neck node: FNA/core needle only if primary not seen ${r(1)} ${r(2)}.</li>
<li>Gadolinium MRI (nasopharynx, skull base); CT for bone; PET-CT ${r(1)}.</li>
<li>Plasma EBV DNA — prognostic, follow-up ${r(2)}.</li>
<li>Audiology, dental review, TSH before RT ${LB.exp("PRE-RT")}.</li>
</ul>
` },

{ id: "staging", title: "AJCC 8 stage and treatment", html: `<div class="calc" data-calc="npcstage"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>MDT in a high-volume centre ${r(2)}.</li>
<li><b>IMRT</b> 70 Gy in 33–35 fractions over 7 weeks to tumour and nodes; both necks (II–V) and retropharyngeal nodes ${r(2)}.</li>
<li><b>Stage I:</b> RT alone. <b>Stage II:</b> RT; add cisplatin if N1, bulky T2, high EBV DNA ${r(2)}.</li>
<li><b>Stage III–IVA:</b> concurrent cisplatin 100 mg/m² 3-weekly; induction gemcitabine–cisplatin for high risk; adjuvant capecitabine in selected ${r(2)}.</li>
<li><b>Recurrence:</b> endoscopic nasopharyngectomy (small rT1–2) or re-irradiation; neck dissection for nodal recurrence ${r(2)}.</li>
<li><b>Metastatic:</b> gemcitabine–cisplatin + anti-PD-1 ${r(2)}.</li>
<li>Supportive: mucositis, nutrition, dental care ${P("oral-mucositis", "Oral mucositis")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Cisplatin", "100 mg/m² 3-weekly with RT; weekly or carboplatin if unfit " + r(2)],
["Gemcitabine + cisplatin", "Induction; metastatic first line " + r(2)],
["Capecitabine", "Adjuvant in high-risk " + r(2)],
[dr("thyroxine"), "Post-RT hypothyroidism " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Adolescents/young adults:</b> occurs; neck node in a teen needs ENT exam ${r(1)} ${r(2)}.</li>
<li><b>Older:</b> lower survival (36% at 65–74 vs 72% at 15–45) ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["45-year-old, unilateral glue ear, no URTI", "Nasendoscopy " + r(1)],
["Upper neck node, nasopharynx looks normal", "MRI/PET-guided biopsy; core node biopsy, not excision " + r(2)],
["T2N1M0", "Stage II — RT ± cisplatin " + r(2)],
["Diplopia + neck nodes", "T4 — stage IVA " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Disease: cranial neuropathies, skull base erosion, distant metastases ${r(1)}.</li><li>Treatment: mucositis, xerostomia, hearing loss, hypothyroidism, skull base radionecrosis after re-irradiation ${r(1)} ${r(2)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Response assessment 2–3 months after treatment: fibroscopy + PET/MRI ${r(2)}.</li><li>Exam every 3–4 months year 1, 6-monthly years 2–5; CT/MRI 6-monthly years 1–3; yearly chest X-ray and thyroid function; EBV DNA yearly ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Neck node / unilateral effusion in adult", [F.s("Nasendoscopy"), F.a, F.d("Nasopharyngeal mass?"), F.a, F.b([["Yes", F.s("Biopsy + EBV ISH")], ["No", F.s("MRI/PET-guided biopsy; core node")]]), F.a, F.d("Stage I–II?"), F.a, F.b([["Yes", F.s("IMRT ± cisplatin")], ["No", F.s("Induction + chemoradiation")]]), F.a, F.e("Follow-up + EBV DNA")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Excising the neck node first", "Lower cure, late morbidity", "Scope + needle biopsy " + r(2)],
["Grommet only for adult unilateral effusion", "Missed cancer", "Look in the nasopharynx " + r(1)],
["Ignoring CN VI palsy with nasal symptoms", "Late stage", "Image skull base " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Most common presenting sign of NPC?", "Neck lymph node.")}
${qa("Intern/MO", "Why does NPC cause unilateral hearing loss?", "Eustachian tube obstruction → middle-ear effusion.")}
${qa("Registrar", "Standard for stage III–IVA?", "Concurrent cisplatin with IMRT, often with induction gemcitabine–cisplatin.")}
${qa("Specialist", "AJCC 8 N3?", "Node > 6 cm and/or extension below the cricoid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Nasopharyngeal Cancer. Schiff BA. Sept 2024. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/tumors-of-the-head-and-neck/nasopharyngeal-cancer" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Rueda Domínguez A, Cirauqui B, García Castaño A, et al. SEOM-TTCC clinical guideline for nasopharyngeal carcinoma (update 2025). Clin Transl Oncol 2026;28:1151–1164. <a href="https://europepmc.org/article/PMC/PMC13009139" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck NPC incl. AJCC 8 table", "<span class='pass'>Read</span>", "Sept 2024"],
["SEOM-TTCC 2025", "<span class='pass'>Read</span>", "Treatment, follow-up"],
["Pre-RT work-up list", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
