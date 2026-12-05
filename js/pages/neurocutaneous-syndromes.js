/* Neurocutaneous syndromes — neurofibromatosis (NF1, NF2-related schwannomatosis, non-NF2 schwannomatosis) and tuberous sclerosis complex.
   NEW page (batch N-44, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Neurofibromatosis (Victorio, Feb 2026, updated Oct 2026: 3 types; NF1 ~96%
   of NF, birth incidence ~1/2600, NF1 gene 17q11.2 (neurofibromin), autosomal dominant, ~50% de novo; NF2 ~3%, ~1/28 000, 22q12.2
   (merlin), about half inherited; schwannomatosis ~1/69 000, SMARCB1/LZTR1, 15–25% familial; neurofibromas — cutaneous (soft), subcutaneous
   (firm), nodular plexiform (dumbbell spinal), diffuse plexiform (disfiguring, main precursor of MPNST); optic gliomas (pilocytic) usually by
   age 5, rarely after 10; vestibular schwannomas define NF2; meningiomas; NF1 signs — ≥ 6 café-au-lait macules (> 5 mm prepubertal, > 15 mm
   postpubertal), cutaneous neurofibromas from late childhood, plexiform neurofibromas (cranial nerves V, IX, X), bone — fibrous dysplasia,
   sphenoid wing dysplasia with pulsating exophthalmos, subperiosteal cysts, vertebral scalloping, scoliosis, tibial bowing, pseudarthrosis;
   optic glioma, Lisch nodules; moyamoya, intracranial aneurysm; cognitive deficits, learning disability, macrocephaly; JMML, CMML,
   rhabdomyosarcoma, phaeochromocytoma; gliomas and MPNST; café-au-lait DDx Legius, McCune-Albright, Noonan, TSC, Fanconi; NF2 — bilateral
   vestibular schwannomas in childhood/early adulthood (hearing loss, imbalance, tinnitus, facial weakness), juvenile cataract, retinal
   hamartoma, epiretinal membrane; schwannomatosis — painful schwannomas, no vestibular tumours or hearing loss; diagnosis clinical (2021/2022
   consensus criteria table); MRI if neurological signs or young child meeting NF1 criteria who cannot do vision tests; genetic testing if
   criteria not met or to separate Legius; treatment — surgery/laser for symptomatic neurofibromas; MEK inhibitors selumetinib (≥ 1 y) and
   mirdametinib (≥ 2 y) for inoperable symptomatic plexiform neurofibromas; optic glioma monitoring every 6–12 months until age 8 then
   annually; chemotherapy for progressive optic glioma and malignant CNS lesions; vestibular schwannoma surgery, bevacizumab for rapid
   growth; audiology for all NF2; schwannomatosis pain management; genetic counselling (50% risk to children if a parent affected)).
   Merck — Tuberous Sclerosis Complex (Victorio, Feb 2026: 1 in 6000–10 000 births; TSC1 (hamartin, 9q34) or TSC2 (tuberin, 16p13.3);
   one-third inherited AD, two-thirds de novo; mTOR overactivity → hamartomas in brain, heart, eyes, kidneys, lungs, skin; cortical tubers →
   developmental delay, seizures incl. infantile spasms, unilateral hydrocephalus, SEGA; cardiac rhabdomyomas prenatally, may cause neonatal
   heart failure, usually regress; renal angiomyolipomas in adults, polycystic kidneys, hypertension; LAM especially in adolescent girls/
   women; intellectual disability, autism, learning and behaviour problems; retinal achromic patches and hamartomas; dental enamel pits; skin —
   ash-leaf macules > 90% (infancy), confetti lesions, facial angiofibromas (later childhood), fibrous cephalic plaques ~30%, shagreen patch,
   subcutaneous nodules, café-au-lait, ungual fibromas; 2021 international criteria — definite = TSC1/TSC2 pathogenic variant or 2 major or 1
   major + 2 minor; possible = 1 major or ≥ 2 minor; LAM + AML alone not definite; fundoscopy; suspect with fetal rhabdomyoma or infantile
   spasms; MRI/ultrasound; baseline awake + asleep EEG; treatment — antiseizure drugs (vigabatrin for infantile spasms), epilepsy surgery;
   topical sirolimus, laser for angiofibromas; antihypertensives/surgery for renal disease; mTOR inhibitors (everolimus, sirolimus) for SEGA,
   TSC seizures, angiofibromas, AML, LAM — stomatitis main side effect; genetic counselling; surveillance — brain MRI at least every 3 years,
   renal imaging every 3 years in school-age children and every 1–2 years in adults, women ≥ 18 annual dyspnoea screen and HRCT every 5–10
   years, neuropsychological testing, echo every ≤ 3 years while rhabdomyomas persist; new headache, skill loss or seizure type → imaging;
   prognosis depends on severity).
   Bhutan STG 2024: no neurofibromatosis or TSC section (grep 5 Dec 2026). NEML 2025: no vigabatrin, everolimus, sirolimus or selumetinib
   listed (grep 5 Dec 2026). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "neurocutaneous-syndromes",
title: "Neurofibromatosis and Tuberous Sclerosis Complex",
subtitle: "A child with six or more café-au-lait spots, or with pale ash-leaf patches and infantile spasms — use the clinical criteria, screen eyes, brain, kidneys and blood pressure on schedule, and counsel the family",
age: "Child + adult", specs: ["paeds", "neuro", "derm", "onc", "eye", "ent"],
keywords: ["neurofibromatosis", "NF1", "von Recklinghausen", "NF2", "NF2-related schwannomatosis", "schwannomatosis", "cafe au lait spots", "café-au-lait macules", "axillary freckling", "Lisch nodules", "neurofibroma", "plexiform neurofibroma", "optic glioma", "optic pathway glioma", "vestibular schwannoma", "acoustic neuroma bilateral", "MPNST", "selumetinib", "tuberous sclerosis", "tuberous sclerosis complex", "TSC", "ash leaf macules", "adenoma sebaceum", "facial angiofibroma", "shagreen patch", "Koenen tumour", "SEGA", "cardiac rhabdomyoma", "angiomyolipoma", "lymphangioleiomyomatosis", "everolimus", "vigabatrin", "neurocutaneous syndrome", "phakomatosis"],
related: ["infspasm-child", "epilepsy-child", "devdelay-child", "adhd-autism-child", "hearing-loss", "childhood-solid-tumours", "brain-tumour-adult", "scoliosis", "htn-child", "endocrine-htn", "stroke-child", "hydrocephalus-child"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Oct 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>NF1</h4><p>≥ 2 of: ≥ 6 café-au-lait macules (&gt; 5 mm before puberty, &gt; 15 mm after), axillary/inguinal freckling, ≥ 2 neurofibromas or 1 plexiform, optic glioma, ≥ 2 Lisch nodules, typical bone lesion, NF1 variant ${r(1)}.</p></div>
<div><h4>NF2</h4><p>Bilateral vestibular schwannomas → hearing loss, tinnitus, imbalance in youth; juvenile cataract. Refer to audiology ${r(1)}.</p></div>
<div><h4>TSC</h4><p>Ash-leaf macules, facial angiofibromas, shagreen patch, ungual fibromas; infantile spasms, autism, intellectual disability; cardiac rhabdomyoma, renal AML, LAM ${r(2)}.</p></div>
<div><h4>Act</h4><p>NF1: eye checks every 6–12 months to age 8 for optic glioma. TSC: EEG baseline; vigabatrin for spasms; brain MRI ≥ 3-yearly, renal imaging. Genetic counselling for both ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on neurofibromatosis or TSC ${r(3)}. NEML 2025 does not list vigabatrin, everolimus, sirolimus or MEK inhibitors ${r(4)} ${LB.loc()} — infantile spasms in TSC need urgent paediatric neurology referral ${P("infspasm-child", "Infantile spasms")}. Genetic testing, MRI surveillance and slit-lamp examination are available only at the national referral hospital or abroad ${LB.exp("BHUTAN NF/TSC REFERRAL PATHWAY")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Condition", "Frequency", "Gene", "Key lesions"], [
["NF1 (von Recklinghausen)", "~1 in 2600 births; ~96% of NF", "<i>NF1</i> 17q11.2 (neurofibromin); ~50% de novo", "Café-au-lait, freckling, neurofibromas, optic glioma " + r(1)],
["NF2-related schwannomatosis", "~1 in 28 000", "<i>NF2</i> 22q12.2 (merlin)", "Bilateral vestibular schwannomas, meningiomas " + r(1)],
["Non-NF2 schwannomatosis", "~1 in 69 000", "<i>SMARCB1</i>, <i>LZTR1</i>", "Painful schwannomas; no hearing loss " + r(1)],
["Tuberous sclerosis complex", "1 in 6000–10 000", "<i>TSC1</i> (hamartin) / <i>TSC2</i> (tuberin); 2/3 de novo", "Hamartomas: brain, skin, heart, kidney, lung, eye " + r(2)]
])}
<p>All are autosomal dominant; a child of an affected parent has a 50% risk ${r(1)} ${r(2)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Each gene is a tumour suppressor. Loss of neurofibromin (NF1) activates Ras/MAPK and PI3K/mTOR signalling; loss of merlin (NF2) removes contact inhibition of Schwann cells. Neurofibromas mix Schwann cells, fibroblasts and mast cells; diffuse plexiform neurofibromas are the usual precursor of malignant peripheral nerve sheath tumour ${r(1)}.</p>
<p>Hamartin and tuberin together restrain mTOR. When either fails, mTOR is constantly active and benign hamartomas grow in many organs at different ages — which is why mTOR inhibitors (everolimus, sirolimus) shrink several TSC lesions ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Routine brain MRI in NF1", "Only for neurological signs, or young children meeting criteria who cannot do reliable vision tests " + r(1)],
["Genetic testing", "Diagnosis is clinical; test when criteria are incomplete or to separate NF1 from Legius syndrome " + r(1)],
["Nomenclature", "'NF2' is now 'NF2-related schwannomatosis' (2022 consensus) " + r(1)],
["LAM + angiomyolipoma alone", "Two major features but NOT a definite TSC diagnosis " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h4>NF1</h4>
<ul>
<li>Café-au-lait macules from birth/infancy over trunk, pelvis, flexures; freckles in axillae and groins ${r(1)}.</li>
<li>Cutaneous neurofibromas from late childhood — a few to thousands; plexiform neurofibromas can be large and disfiguring and compress nerves ${r(1)}.</li>
<li>Optic glioma (usually by age 5): often silent; can cause visual loss; Lisch nodules on the iris ${r(1)}.</li>
<li>Bone: scoliosis, tibial bowing, pseudarthrosis, sphenoid wing dysplasia with pulsating exophthalmos ${r(1)} ${P("scoliosis", "Scoliosis")}.</li>
<li>Learning disability, cognitive deficits, macrocephaly ${r(1)}.</li>
<li>Vascular: moyamoya, intracranial aneurysm ${r(1)} ${P("stroke-child", "Stroke (child)")}.</li>
<li>Tumours: JMML, CMML, rhabdomyosarcoma in children; phaeochromocytoma at any age; gliomas; MPNST ${r(1)}.</li>
</ul>
<h4>NF2-related schwannomatosis</h4>
<ul><li>Bilateral vestibular schwannomas in childhood or early adulthood: hearing loss, tinnitus, vertigo, unsteadiness, headache, facial weakness; juvenile cataract, retinal hamartoma; meningiomas, ependymomas ${r(1)}.</li></ul>
<h4>Schwannomatosis</h4>
<ul><li>Pain (often chronic, severe) from multiple schwannomas; no vestibular tumours or hearing loss ${r(1)}.</li></ul>
<h4>Tuberous sclerosis complex</h4>
<ul>
<li><b>Skin:</b> ash-leaf macules (&gt; 90%, infancy), confetti lesions, facial angiofibromas (later childhood), fibrous cephalic plaques (~30%), shagreen patch, ungual fibromas ${r(2)}.</li>
<li><b>Brain:</b> infantile spasms and other seizures, developmental delay, intellectual disability, autism, behaviour problems; SEGA, hydrocephalus ${r(2)} ${P("adhd-autism-child", "Autism")}.</li>
<li><b>Heart:</b> rhabdomyomas found prenatally; may cause neonatal heart failure; usually regress ${r(2)}.</li>
<li><b>Kidney:</b> angiomyolipomas (adults), cysts, hypertension; <b>lung:</b> LAM in adolescent girls and women ${r(2)}.</li>
<li>Eye: retinal hamartomas, achromic patches; teeth: enamel pits ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Legius syndrome", "Café-au-lait spots mimic NF1 — genetic testing separates them " + r(1)],
["McCune-Albright syndrome", "Café-au-lait in another syndrome " + r(1) + " " + LB.exp("MCCUNE-ALBRIGHT FEATURES")],
["Noonan syndrome, Fanconi anaemia", "Café-au-lait with other syndromic features " + r(1)],
["Vitiligo / naevus depigmentosus", "Look for other TSC features (angiofibromas, shagreen patch, seizures) " + LB.exp("HYPOPIGMENTED MACULE DIFFERENTIAL") + " " + P("vitiligo", "Vitiligo")],
["Acne", "Facial angiofibromas start in childhood, do not respond to acne treatment " + LB.exp("ANGIOFIBROMA VS ACNE")],
["Sporadic vestibular schwannoma", "Unilateral, no other NF2 features " + LB.exp("SPORADIC VESTIBULAR SCHWANNOMA") + " " + P("hearing-loss", "Hearing loss")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<h4>NF</h4>
<ul>
<li>Full skin, skeletal and neurological examination; slit-lamp for Lisch nodules; vision testing ${r(1)}.</li>
<li>Brain MRI if neurological signs, or in young children who meet criteria and cannot do detailed vision testing ${r(1)}.</li>
<li>NF2: MRI for vestibular schwannomas/meningiomas; CT petrous ridge shows a widened canal; audiology ${r(1)}.</li>
<li>Genetic testing if criteria are not met ${r(1)}.</li>
<li>Blood pressure (phaeochromocytoma, renal artery disease) ${LB.exp("BP IN NF1")} ${P("endocrine-htn", "Endocrine hypertension")}.</li>
</ul>
<h4>TSC</h4>
<ul>
<li>Skin examination (Wood lamp helps see ash-leaf macules); fundoscopy ${r(2)}.</li>
<li>Brain MRI; echocardiogram; renal ultrasound/MRI ${r(2)}.</li>
<li><b>Baseline awake and asleep EEG</b> — hypsarrhythmia in infantile spasms ${r(2)}.</li>
<li><i>TSC1</i>/<i>TSC2</i> testing ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "NF1 and TSC criteria helper", html: `<div class="calc" data-calc="ncscrit"></div>` },

{ id: "manage", title: "Management", html: `
<h4>NF1</h4>
<ul>
<li>Symptomatic neurofibromas: surgery, or laser/electrocautery for small ones; plexiform tumours tend to recur and surgery may sacrifice the nerve ${r(1)}.</li>
<li>Inoperable symptomatic plexiform neurofibromas: MEK inhibitors — selumetinib (≥ 1 year), mirdametinib (≥ 2 years) ${r(1)}.</li>
<li>Optic glioma: monitor every 6–12 months until age 8, then yearly; chemotherapy if progressive ${r(1)}.</li>
<li>Malignant tumours: chemotherapy (oncology) ${r(1)} ${P("childhood-solid-tumours", "Childhood tumours")}.</li>
<li>School support for learning problems ${r(1)} ${P("devdelay-child", "Development")}.</li>
</ul>
<h4>NF2 and schwannomatosis</h4>
<ul>
<li>Vestibular schwannoma: surgery; observe slow growers; bevacizumab for rapid growth; audiology for every patient ${r(1)}.</li>
<li>Schwannomatosis: long-term pain management (analgesics, physiotherapy, nerve blocks); surgery for uncontrolled pain or deficit ${r(1)}.</li>
</ul>
<h4>TSC</h4>
<ul>
<li>Seizures: antiseizure drugs — ${dr("vigabatrin")} for infantile spasms; epilepsy surgery in some ${r(2)} ${P("epilepsy-child", "Epilepsy")}.</li>
<li>mTOR inhibitors (everolimus, sirolimus) for SEGA, TSC-related focal seizures, angiofibromas, renal angiomyolipoma and LAM; main side effect stomatitis ${r(2)}.</li>
<li>Facial angiofibromas: topical sirolimus, laser, dermabrasion ${r(2)}.</li>
<li>Renal hypertension: antihypertensives or removal of growing tumours ${r(2)} ${P("htn-child", "Hypertension (child)")}.</li>
<li>Developmental delay and behaviour: special schooling, occupational therapy, behaviour management ${r(2)}.</li>
</ul>
<h4>Both</h4>
<ul><li>Genetic counselling — 50% risk to children of an affected parent; recurrence for unaffected parents is unclear because new mutations are common ${r(1)} ${r(2)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("vigabatrin"), "Infantile spasms in TSC " + r(2)],
["Everolimus / sirolimus", "SEGA, seizures, AML, LAM, angiofibromas (topical sirolimus) " + r(2)],
["Selumetinib / mirdametinib", "Inoperable symptomatic plexiform neurofibroma " + r(1)],
["Bevacizumab", "Rapidly growing vestibular schwannomas " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Fetus/newborn:</b> cardiac rhabdomyoma on scan suggests TSC; may cause neonatal heart failure ${r(2)}.</li>
<li><b>Infants:</b> infantile spasms may be the first sign of TSC ${r(2)} ${P("infspasm-child", "Infantile spasms")}.</li>
<li><b>Young children with NF1:</b> optic glioma window (usually by 5, rare after 10) ${r(1)}.</li>
<li><b>Women with TSC ≥ 18 years:</b> yearly breathlessness screen, HRCT every 5–10 years for LAM ${r(2)}.</li>
<li><b>Pregnancy in NF1:</b> neurofibromas and blood pressure may change ${LB.exp("NF1 PREGNANCY")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Infant with 7 café-au-lait spots, no other signs", "Monitor for NF1; genetic test if criteria not met (Legius possible) " + r(1)],
["NF1 child with falling vision", "Urgent MRI for optic glioma " + r(1)],
["Painful, enlarging plexiform neurofibroma", "Urgent imaging — plexiform tumours can turn malignant " + r(1) + " " + LB.exp("MPNST RED FLAGS")],
["Infant clusters of jerks with ash-leaf spots", "Same-day EEG; vigabatrin; neurology " + r(2)],
["TSC teenager with new headache and skill loss", "MRI for SEGA/hydrocephalus " + r(2)],
["Young adult with bilateral hearing loss and cataract history", "MRI internal auditory canals for NF2 " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>NF1: disfigurement, nerve compression, visual loss, scoliosis, learning problems, malignancy (MPNST, gliomas, leukaemia), hypertension ${r(1)}.</li>
<li>NF2: deafness, imbalance, facial palsy ${r(1)}.</li>
<li>TSC: refractory epilepsy, intellectual disability, hydrocephalus, renal bleeding/failure, LAM; prognosis depends on severity — mild cases live long productive lives; most children keep making progress ${r(2)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `
${tbl(["Condition", "Surveillance"], [
["NF1 optic glioma", "Clinical/vision check every 6–12 months until age 8, then yearly " + r(1)],
["NF2", "Audiology; MRI per specialist " + r(1)],
["TSC brain", "MRI at least every 3 years; sooner if headache, skill loss or new seizures " + r(2)],
["TSC kidney", "Ultrasound/MRI every 3 years in school-age children; every 1–2 years for life in adults " + r(2)],
["TSC lung (women ≥ 18)", "Yearly symptom screen; HRCT every 5–10 years " + r(2)],
["TSC heart", "Echo at least every 3 years until rhabdomyomas regress " + r(2)],
["TSC development", "Periodic neuropsychological and behavioural assessment " + r(2)]
])}
` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Child with pigment changes or tumours", [F.d("Café-au-lait ≥ 6 or hypopigmented macules?"), F.a, F.b([["Café-au-lait", F.s("NF1 criteria (≥ 2) · eyes 6–12-monthly to age 8 · BP · learning")], ["Ash-leaf / angiofibroma", F.s("TSC criteria · EEG · MRI · echo · renal imaging")]]), F.a, F.s("Genetic counselling; criteria unmet → genetic test"), F.a, F.e("Scheduled surveillance; genetic counselling")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Measuring café-au-lait spots without age context", "Wrong count", "> 5 mm prepubertal, > 15 mm after " + r(1)],
["Ignoring a painful, growing plexiform tumour", "Missed MPNST", "Image urgently " + r(1)],
["No eye checks in a young NF1 child", "Silent optic glioma", "6–12-monthly to age 8 " + r(1)],
["Treating angiofibromas as acne", "Missed TSC and its seizures/kidneys", "Look for ash-leaf macules " + r(2)],
["No EEG in an infant with TSC", "Missed spasms", "Baseline awake + asleep EEG " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Café-au-lait criterion for NF1 in a 4-year-old?", "≥ 6 macules > 5 mm.")}
${qa("Intern/MO", "Hallmark of NF2-related schwannomatosis?", "Bilateral vestibular schwannomas.")}
${qa("Registrar", "Definite TSC by clinical criteria?", "2 major features, or 1 major + 2 minor (or a TSC1/TSC2 pathogenic variant).")}
${qa("Registrar", "Drug of choice for infantile spasms in TSC?", "Vigabatrin.")}
${qa("Specialist", "Main side effect of mTOR inhibitors?", "Stomatitis.")}
${qa("Specialist", "Usual precursor of MPNST in NF1?", "Diffuse plexiform neurofibroma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Neurofibromatosis. Feb 2026, updated Oct 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/neurocutaneous-syndromes/neurofibromatosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Tuberous Sclerosis Complex (TSC). Feb 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/neurocutaneous-syndromes/tuberous-sclerosis-complex-tsc" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no neurofibromatosis or TSC section.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck neurofibromatosis", "<span class='pass'>Read</span>", "Oct 2026 update; 2021/2022 consensus criteria"],
["Merck TSC", "<span class='pass'>Read</span>", "Feb 2026; 2021 international criteria"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; no vigabatrin or mTOR inhibitors listed"],
["NF2 minor-criteria detail", "<span class='warn'>Summarised</span>", "Full table in source; calc covers NF1 and TSC only"]
])}` }
]
});
})();
