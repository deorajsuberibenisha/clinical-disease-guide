/* Neural tube defects (spina bifida, myelomeningocele, anencephaly) — newborn first care, long-term issues, prevention with folic acid. NEW page (batch N-21, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Bhutan IMNCI 2024 §6.12.4 'Neural tube defects' (myelomeningocele most common — herniation of defective cord through
   dura, bone, soft tissue; lumbar commonest; hydrocephalus in ~two-thirds; bowel, bladder and leg deficits; anencephaly incompatible with life; causes:
   folic acid deficiency, carbamazepine, valproate, folate antagonists incl. some antimalarials, maternal hyperthermia, irradiation; recurrence 2–3% with
   one affected pregnancy, higher if more; affected individuals 3–5% offspring risk; multivitamins ≥3 months before conception + first month reduce NTD
   50–70%; women able to become pregnant: folic acid 0.4 mg/day; treatment: sterile dressing, consult paediatric surgeon or refer to neurosurgeon,
   ampicillin 50 mg/kg/dose IV 12-hourly (<7 days old) or 8-hourly (>7 days) + gentamicin 4 mg/kg/dose IV once daily; counsel family).
   Merck Manual Professional 'Spina bifida' (last updated Jul 2026: ~1/2875 US births; lower thoracic/lumbar/sacral over 3–6 segments; occult (skin
   discoloration, hair tuft, dimple, sinus, asymmetric cleft — cord lipoma/tethering → spinal US/MRI) vs cystica (meningocele, myelocele,
   myelomeningocele; rupture → meningitis); Chiari II → hydrocephalus; syringomyelia; folate deficiency, genetics, valproate, maternal diabetes;
   paralysis and sensory loss below lesion, low rectal tone; brainstem: stridor, swallowing problems, apnoea; clubfoot, arthrogryposis, hip dislocation,
   kyphosis, later scoliosis (above L3); neurogenic bladder → reflux, hydronephrosis, UTIs, kidney damage; cranial US/CT/MRI; urinalysis, culture,
   creatinine, renal US, urodynamics; prenatal US + maternal serum AFP at 16–18 weeks; surgical repair (incl. fetal surgery), shunt; multidisciplinary).
   Second source for newborn antibiotic doses: IMNCI only (Merck gives none) — marked. NEML 2025: folic acid 5 mg tablet; ferrous sulphate + folic acid
   0.4 mg; ampicillin and gentamicin. High-risk dose: Merck Evaluation of the obstetric patient (Oct 2026) — 4 mg daily after a previous NTD, from 3 months before conception to 12 weeks (added 4 Dec, ref 4); other high-risk groups (epilepsy drugs, diabetes, obesity) not stated — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "neural-tube-defects",
title: "Neural Tube Defects — Spina Bifida and Anencephaly",
subtitle: "Cover the lesion with a sterile moist dressing, nurse prone, start ampicillin + gentamicin and refer to neurosurgery — and prevent the next one with folic acid before conception",
age: "Newborn, Child", specs: ["neo", "paeds", "nsurg", "obg", "ph"],
keywords: ["neural tube defect", "NTD", "spina bifida", "myelomeningocele", "meningomyelocele", "meningocele", "anencephaly", "spina bifida occulta", "occult spinal dysraphism", "sacral dimple", "hair tuft back", "tethered cord", "hydrocephalus", "Chiari II", "neurogenic bladder", "folic acid prevention", "valproate pregnancy", "alpha-fetoprotein"],
related: ["neolocal-child", "neosepsis-child", "meningitis-child", "clubfoot-child", "uti-child", "icp-child", "devdelay-child", "epilepsy-adult", "dm-pregnancy", "anaemia-preg", "cleft-child", "palliative-child"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Neural tube defects happen when the neural tube fails to close in the first month of pregnancy. Myelomeningocele is the commonest; anencephaly is not compatible with life. Most are preventable with folic acid taken before conception ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>At birth</h4><p>Sterile dressing, keep warm, nurse prone, IV ampicillin + gentamicin, refer to neurosurgery ${r(1)}.</p></div>
<div><h4>Check</h4><p>Leg movement, anal tone, bladder, head size (hydrocephalus in ~2/3), feet and hips ${r(1)} ${r(2)}.</p></div>
<div><h4>Occult signs</h4><p>Hair tuft, dimple, sinus, birthmark or asymmetric cleft over the lower spine → spinal ultrasound/MRI ${r(2)}.</p></div>
<div><h4>Prevent</h4><p>Folic acid 0.4 mg daily for all women who could become pregnant ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>IMNCI 2024: sterile dressing, consult a paediatric surgeon or refer to a centre with a neurosurgeon, ampicillin + gentamicin, and counsel the family ${r(1)}. Folic acid 5 mg and iron–folic acid (0.4 mg) are on the NEML 2025 ${r(3)}. Neurosurgery is at JDWNRH ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features"], [
["Anencephaly", "Absent skull vault and brain; not compatible with life " + r(1)],
["Myelomeningocele", "Sac with spinal cord/nerves, usually lumbar; leg weakness, bladder/bowel problems; hydrocephalus ~2/3 " + r(1) + " " + r(2)],
["Meningocele", "Sac of meninges only; often fewer deficits " + r(2)],
["Occult spinal dysraphism", "Skin marker over lower spine; cord lipoma or tethering may cause later deficits " + r(2)],
["Encephalocele", "Sac through skull defect " + LB.exp("NOT IN SOURCES READ")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Failed closure", [F.s("Neural tube closes by ~day 28 of pregnancy"), F.a, F.s("Folate deficiency, valproate/carbamazepine, diabetes, fever, genetics"), F.a, F.s("Open defect → cord exposed and damaged"), F.a, F.e("Paralysis below lesion, neurogenic bladder/bowel, Chiari II → hydrocephalus")])} <p>${r(1)} ${r(2)} ${LB.exp("DAY 28 NOT IN SOURCES")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Folic acid dose", "IMNCI: 0.4 mg/day for women able to become pregnant " + r(1) + "; Merck: 4 mg daily after a previous NTD, from 3 months before conception to 12 weeks " + r(4) + "; epilepsy drugs, diabetes, obesity " + LB.exp("HIGHER DOSE NOT IN SOURCES READ")],
["Fetal surgery", "Open/fetoscopic repair in selected centres " + r(2) + "; not available locally " + LB.loc()],
["Timing of closure", "Early surgical closure; occult lesions need surgery before damage progresses " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Visible sac or open lesion on the back, usually lumbar; may leak CSF ${r(1)} ${r(2)}.</li>
<li>Reduced leg movement and sensation below the lesion; patulous anus/low rectal tone; dribbling urine ${r(2)}.</li>
<li>Large or growing head, bulging fontanelle (hydrocephalus); stridor, poor swallowing, apnoea (brainstem/Chiari) ${r(2)}.</li>
<li>Clubfoot, dislocated hips, joint contractures, kyphosis ${r(2)} ${P("clubfoot-child", "Clubfoot")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A baby born at a district hospital has a 4 cm open lumbar sac; the legs move weakly and the head circumference is normal. The mother took no folic acid. → Sterile saline-moistened dressing, nurse prone, keep warm, IV ampicillin + gentamicin, refer to neurosurgery; counsel the family and advise folic acid before the next pregnancy ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Sacrococcygeal teratoma", "Mass at coccyx, often large, below the spine " + LB.exp("NOT IN SOURCE")],
["Simple sacral dimple", "Shallow, within the cleft, bottom visible — usually benign; deep/off-midline → image " + r(2)],
["Lipoma / haemangioma over spine", "May hide occult dysraphism → image " + r(2)],
["Other causes of leg weakness at birth", "Birth injury, arthrogryposis " + P("birth-injury", "Birth injury")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Head circumference daily; cranial ultrasound (or CT/MRI) for hydrocephalus ${r(2)}.</li>
<li>Spinal ultrasound/MRI for occult dysraphism (not needed for obvious open lesions) ${r(2)}.</li>
<li>Kidneys and bladder: urinalysis, urine culture, creatinine, renal/bladder ultrasound; urodynamics later ${r(2)}.</li>
<li>X-rays of spine and hips (and legs if deformed) ${r(2)}.</li>
<li>Antenatal: ultrasound + maternal serum AFP at 16–18 weeks ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "NTD newborn plan and antibiotic doses", html: `<div class="calc" data-calc="ntdcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>First care at birth ${r(1)}</h3>
<ul>
<li>Cover with a sterile dressing (moist with warm normal saline, covered with plastic film) ${LB.exp("MOIST/FILM DETAIL NOT IN IMNCI")}; nurse prone or on the side; keep warm ${P("neotherm-child", "Thermal care")}.</li>
<li>${dr("ampicillin")} 50 mg/kg/dose IV 12-hourly (&lt;7 days) or 8-hourly (&gt;7 days) + ${dr("gentamicin")} 4 mg/kg/dose IV once daily.</li>
<li>Consult a paediatric surgeon or refer to a centre with a neurosurgeon; basic counselling for the family.</li>
<li>Breastfeed or give expressed milk if able ${P("breastfeeding", "Breastfeeding")}.</li>
</ul>
<h3>Specialist care ${r(2)}</h3>
<ul>
<li>Surgical closure of the lesion; ventriculoperitoneal shunt for hydrocephalus.</li>
<li>Multidisciplinary follow-up: neurosurgery, urology (clean intermittent catheterisation for neurogenic bladder), orthopaedics, physiotherapy, psychology, social work.</li>
</ul>
<h3>Anencephaly ${r(1)}</h3><ul><li>Comfort care; support the family ${P("palliative-child", "Palliative care for children")}.</li></ul>
<h3>Prevention ${r(1)}</h3>
<ul>
<li>All women who could become pregnant: folic acid 0.4 mg daily, ideally from ≥3 months before conception through the first month (50–70% fewer NTDs).</li>
<li>Previous NTD: 4 mg daily from 3 months before conception to 12 weeks ${r(4)}; valproate/carbamazepine, diabetes: specialist advice on dose ${LB.exp("NOT IN SOURCES READ")}; review antiepileptic choice before pregnancy ${r(1)} ${P("epilepsy-adult", "Epilepsy")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "NEML 2025 " + r(3)], [
[dr("ampicillin"), "50 mg/kg/dose IV, 12-hourly &lt;7 days, 8-hourly &gt;7 days " + r(1), "Listed"],
[dr("gentamicin"), "4 mg/kg/dose IV once daily " + r(1), "Listed"],
["Folic acid", "0.4 mg daily before conception (prevention) " + r(1) + "; 4 mg after a previous NTD " + r(4), "5 mg tablet; iron + folic acid 0.4 mg"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Women on valproate or carbamazepine:</b> higher NTD risk — plan pregnancy, review drugs ${r(1)} ${r(2)}.</li>
<li><b>Diabetes in pregnancy:</b> raises risk ${r(2)} ${P("dm-pregnancy", "Diabetes in pregnancy")}.</li>
<li><b>Couples with one affected pregnancy:</b> recurrence 2–3%; affected adults 3–5% risk for their children ${r(1)}.</li>
<li><b>Older children/adults with spina bifida:</b> latex allergy, pressure sores, UTIs, kidney damage, shunt failure ${r(2)} ${LB.exp("LATEX/PRESSURE NOT IN SOURCE")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Sac has ruptured, CSF leaking", "Meningitis risk — sterile dressing, IV antibiotics, urgent neurosurgery " + r(1) + " " + r(2)],
["Shunted child with vomiting, drowsiness, headache", "Shunt blockage/infection — emergency referral " + LB.exp("NOT IN SOURCE") + " " + P("icp-child", "Raised ICP")],
["Family cannot travel for weeks", "Daily dressings, antibiotics, head circumference, counselling; arrange referral support " + LB.loc()]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Meningitis/ventriculitis, hydrocephalus and shunt problems, Chiari II symptoms (stridor, swallowing problems, apnoea), syringomyelia, paralysis, neurogenic bladder with reflux, hydronephrosis, recurrent UTIs and kidney damage, clubfoot, hip dislocation, scoliosis/kyphosis, tethered cord ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Lifelong multidisciplinary care: kidney function and urine, head growth/shunt, orthopaedics, mobility aids, school support ${r(2)}.</li><li>Pre-conception folic acid counselling for the mother ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Newborn with a back lesion", [F.d("Open sac / CSF leak?"), F.a, F.b([["Yes", F.s("Sterile dressing, prone, warm, ampicillin + gentamicin, refer neurosurgery")], ["Skin marker only", F.s("Spinal ultrasound/MRI; refer if abnormal")]]), F.a, F.s("Head circumference, cranial US; kidneys/bladder US, urine"), F.a, F.e("Closure ± shunt; lifelong team care; folic acid counselling")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Dry gauze stuck to the sac", "Ruptures sac, infection", "Sterile moist non-adherent cover " + LB.exp("NOT IN IMNCI")],
["Lying baby on the back", "Pressure on sac", "Prone/side " + LB.exp("NOT IN IMNCI")],
["Ignoring a hair tuft over the sacrum", "Missed tethered cord", "Image " + r(2)],
["Starting folic acid after the pregnancy test", "Tube closes in the first month", "Start before conception " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Most common neural tube defect?", "Myelomeningocele.")}
${qa("Intern/MO", "Folic acid dose for NTD prevention in women who may become pregnant (IMNCI)?", "0.4 mg daily.")}
${qa("Registrar", "Newborn antibiotics for open myelomeningocele (IMNCI)?", "Ampicillin 50 mg/kg/dose IV 12-hourly (&lt;7 days) + gentamicin 4 mg/kg/dose IV daily.")}
${qa("Specialist", "Why do children with myelomeningocele get hydrocephalus?", "Chiari II malformation obstructs CSF flow.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Integrated Management of Neonatal and Childhood Illness (IMNCI) 2024, §6.12.4 Neural tube defects.</li>
<li id="ref-2">Merck Manual Professional. Spina bifida. Last updated Jul 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-neurologic-anomalies/spina-bifida" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-4">Merck Manual Professional. Evaluation of the obstetric patient. Last updated Oct 2026.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Bhutan IMNCI 2024 §6.12.4", "<span class='pass'>Read</span>", "Care + doses"], ["Merck spina bifida", "<span class='pass'>Read</span>", "Jul 2026"], ["Newborn antibiotic doses", "<span class='unv'>Single source</span>", "IMNCI only"], ["High-risk folic acid", "<span class='pass'>Read</span>", "Merck: 4 mg after previous NTD"]], "qc")}` }
]
});
})();
