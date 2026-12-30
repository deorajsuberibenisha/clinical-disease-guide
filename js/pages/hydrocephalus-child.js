/* Hydrocephalus in infants and children, including shunt problems.
   NEW page (batch N-42, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Congenital hydrocephalus (Oct 2025: excess CSF → ventricular enlargement and/or
   raised ICP; commonest cause of large head in neonates; after fontanelle closure no head growth but rapid ICP rise; obstructive (aqueductal
   stenosis — primary/X-linked or secondary to tumour, haemorrhage, infection; Dandy-Walker 5–10% of congenital cases; Chiari II with spina
   bifida) vs communicating (impaired resorption after meningitis or subarachnoid/intraventricular haemorrhage, especially preterm);
   genes SLC12A6/7, L1CAM, AP1S2, CCDC88C, MPDZ; infants — irritability, high-pitched cry, vomiting, lethargy, strabismus, bulging fontanelle,
   seizures; older — headache, reduced vision; papilloedema late — its absence does not exclude; chronic — precocious puberty in girls,
   learning and executive problems, epilepsy, vision loss; diagnosis — prenatal ultrasound, cranial ultrasound if fontanelle open, CT/MRI
   older; DDx subdural haematoma, porencephalic cyst, tumour, Alexander/Canavan, benign familial macrocephaly; treatment — observe mild
   non-progressive with serial imaging and head size; ventricular taps or serial LPs (communicating) e.g. post-haemorrhagic; progressive →
   VP shunt (VA rarely); early decision before fontanelle closure; rapid drainage with closed fontanelle → subdural bleed; ETV ± choroid
   plexus cauterisation — useful where neurosurgical follow-up is limited; aqueductal stenosis; subgaleal shunt temporary; fetal surgery for
   myelomeningocele; shunt complications — infection (fever, lethargy, irritability, headache, seizures, redness over tubing; antibiotics,
   usually remove/replace) and malfunction (obstruction, fracture: headache, vomiting, lethargy, irritability, esotropia, upward gaze palsy,
   seizures; gradual → school decline); shunt series + neuroimaging; pumping the bulb is unreliable; follow head circumference, development,
   periodic imaging). Bhutan: STG/IMNCI 2024 §6.12.4 neural tube defects mentions hydrocephalus (cover defect, refer, folic acid);
   no hydrocephalus section (grep 5 Dec 2026). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "hydrocephalus-child",
title: "Hydrocephalus in Children (and Shunt Problems)",
subtitle: "A head that is growing too fast, a bulging fontanelle or 'sunsetting' eyes needs imaging today — and any child with a shunt who has headache, vomiting and drowsiness has a blocked shunt until proven otherwise",
age: "Child (neonate to adolescent)", specs: ["paeds", "neo", "nsurg", "neuro"],
keywords: ["hydrocephalus", "congenital hydrocephalus", "big head", "macrocephaly", "head circumference", "bulging fontanelle", "sunsetting eyes", "raised intracranial pressure child", "aqueductal stenosis", "Dandy-Walker", "Chiari II", "myelomeningocele", "post-haemorrhagic hydrocephalus", "intraventricular haemorrhage preterm", "post-meningitic hydrocephalus", "VP shunt", "ventriculoperitoneal shunt", "shunt blockage", "shunt malfunction", "shunt infection", "ETV", "endoscopic third ventriculostomy", "choroid plexus cauterisation", "ventricular tap", "water on the brain"],
related: ["neural-tube-defects", "preterm-child", "meningitis-child", "headache-child", "headinjury-child", "neoseizure-child", "neurocysticercosis"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Oct 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Head circumference crossing centiles upward, bulging fontanelle, split sutures; irritability, vomiting, lethargy, high-pitched cry, squint, seizures. Older child: headache, poor vision ${r(1)}.</p></div>
<div><h4>Image</h4><p>Cranial ultrasound while the fontanelle is open; CT or MRI in older infants and children ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Observe mild, non-progressive cases; progressive hydrocephalus needs a VP shunt or endoscopic third ventriculostomy (ETV) ${r(1)}.</p></div>
<div><h4>Shunt alarm</h4><p>Headache, vomiting, drowsiness, upward-gaze palsy or seizures = possible blockage — emergency neurosurgery; fever ± redness over the tubing = possible infection ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan guidance on neural tube defects says: cover the open defect with warm sterile dressings, refer to a higher centre, and advise folic acid before the next pregnancy; it notes hydrocephalus as an association ${r(2)} ${P("neural-tube-defects", "Neural tube defects")}. Shunt and ETV surgery are done at the national referral hospital or abroad ${LB.exp("BHUTAN PAEDIATRIC NEUROSURGERY ACCESS")}. Measure and plot head circumference at every infant visit ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Type", "Causes"], [
["Obstructive (non-communicating)", "Aqueductal stenosis (primary, sometimes X-linked; or secondary to tumour, haemorrhage, infection); Dandy-Walker malformation (5–10% of congenital cases); Chiari II with spina bifida " + r(1)],
["Communicating", "Impaired CSF absorption after meningitis or subarachnoid/intraventricular haemorrhage — especially in preterm babies " + r(1) + " " + P("preterm-child", "Preterm") + " " + P("meningitis-child", "Meningitis")],
["Genetic", "Growing list: L1CAM and AP1S2 (X-linked), SLC12A6/7, CCDC88C, MPDZ — often with other neurodevelopmental problems " + r(1)]
])}
<p>Hydrocephalus is the commonest cause of an abnormally large head in newborns. If it develops after the fontanelles close, the head does not enlarge, but pressure rises quickly and dangerously ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>CSF is made mainly by the choroid plexus, flows from the lateral ventricles through the third ventricle, the aqueduct of Sylvius and the fourth-ventricle foramina (Luschka and Magendie) into the subarachnoid space, and is absorbed into venous blood. A block along this path (obstructive) or failure of absorption (communicating) makes the ventricles enlarge. In infants the open sutures let the skull expand, buffering pressure; once sutures fuse, intracranial pressure rises fast ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["VP shunt vs ETV", "ETV (± choroid plexus cauterisation) avoids lifelong hardware and is useful where neurosurgical follow-up is limited; ETV alone may suffice for aqueductal stenosis " + r(1)],
["Timing of shunt in infants", "Some favour an early decision so the shunt is placed before the fontanelle closes " + r(1)],
["Post-haemorrhagic hydrocephalus", "Ventricular taps, serial LPs or temporary subgaleal shunt first; many need a permanent shunt later " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Infants:</b> rapidly enlarging head, bulging fontanelle, widely separated sutures, irritability, high-pitched cry, vomiting, lethargy, strabismus, seizures ${r(1)}.</li>
<li><b>Older children:</b> headache, vomiting, reduced vision ${r(1)}.</li>
<li><b>Papilloedema</b> is a late sign — its absence does not exclude hydrocephalus ${r(1)}.</li>
<li><b>Chronic:</b> learning and attention problems, impaired executive function, epilepsy, vision loss, precocious puberty in girls ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis of a large head", html: `
${tbl(["Condition", "Clue"], [
["Benign familial macrocephaly / benign enlarged subarachnoid spaces", "Normal development, large parental heads; extra CSF around a normal brain " + r(1)],
["Subdural haematoma or effusion", "Trauma (consider abuse), post-meningitis " + r(1) + " " + P("headinjury-child", "Head injury")],
["Porencephalic cyst, tumour", "Focal signs; imaging " + r(1)],
["Metabolic/leukodystrophy (Alexander, Canavan)", "Developmental regression " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Plot head circumference serially on a centile chart ${r(1)}.</li>
<li>Prenatal ultrasound often makes the diagnosis ${r(1)}.</li>
<li><b>Cranial ultrasound</b> (open fontanelle); <b>CT or MRI</b> for older infants and children; CT or ultrasound to follow progression ${r(1)}.</li>
<li>EEG if seizures ${r(1)}.</li>
<li>Suspected shunt problem: <b>shunt series</b> (X-rays along the tubing) plus neuroimaging; CSF culture by neurosurgeon if infection suspected ${r(1)}.</li>
<li>Genetic testing when syndromic or X-linked pattern ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Large head / shunt problem helper", html: `<div class="calc" data-calc="shuntcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Without a shunt</h4>
<ul>
<li>Mild, non-progressive: observe with serial head circumference and imaging ${r(1)}.</li>
<li>Temporary relief in infants: ventricular taps, or serial lumbar punctures if communicating (often used after intraventricular haemorrhage) ${r(1)}.</li>
<li>Progressive: <b>VP shunt</b> (right lateral ventricle to peritoneum, one-way valve; atrial shunts rarely) or <b>ETV</b> ± choroid plexus cauterisation ${r(1)}.</li>
<li>Rapid drainage when sutures are closed can cause subdural bleeding as the brain shrinks away from the skull ${r(1)}.</li>
<li>Myelomeningocele: fetal surgery in selected centres improves outcomes ${r(1)} ${P("neural-tube-defects", "NTD")}.</li>
</ul>
<h4>Shunt emergencies</h4>
<ul>
<li><b>Malfunction</b> (blockage — usually at the ventricular end — or tubing fracture): headache, vomiting, lethargy, irritability, esotropia, upward-gaze palsy, seizures. Sudden rise in pressure is an emergency: ABC, keep head up, urgent neurosurgical referral; treat seizures ${r(1)} ${LB.exp("PRE-TRANSFER ICP MEASURES")}.</li>
<li><b>Infection:</b> fever, lethargy, irritability, headache, seizures, redness along the tubing. Antibiotics against the organism (often skin flora); the shunt usually needs removal and replacement ${r(1)}.</li>
<li>Pumping the shunt bulb is <b>not</b> a reliable test of function ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("vancomycin") + " + " + dr("cefotaxime"), "Empirical cover for suspected shunt infection until cultures (skin flora incl. staphylococci) — neurosurgical advice " + LB.exp("EMPIRICAL SHUNT INFECTION REGIMEN")],
[dr("levetiracetam") + ", " + dr("phenobarbital"), "Seizures " + r(1)],
[dr("paracetamol"), "Headache — never let analgesia mask a blocked shunt"],
[dr("acetazolamide"), "Sometimes used as a temporising measure — evidence weak " + LB.exp("ACETAZOLAMIDE IN INFANT HYDROCEPHALUS")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Preterm babies:</b> screen with cranial ultrasound after intraventricular haemorrhage; post-haemorrhagic hydrocephalus ${r(1)} ${P("preterm-child", "Preterm")}.</li>
<li><b>Spina bifida:</b> most have Chiari II and hydrocephalus ${r(1)}.</li>
<li><b>School-age children with shunts:</b> slow blockage can present as falling school performance or 'depression' ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Shunted child with vomiting — told it is gastroenteritis", "Check for headache, drowsiness, eye signs; low threshold for imaging and neurosurgical call " + r(1)],
["Big head, normal development, big-headed father", "Likely benign familial macrocephaly — but still image once if crossing centiles " + r(1)],
["Infant with closed fontanelle and new shunt", "Watch for subdural bleeding from over-drainage " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Blindness, epilepsy, learning and executive difficulties, precocious puberty; shunt infection and malfunction (repeated revisions are common); subdural haematoma from over-drainage. Shunts are rarely removed even if no longer needed ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Head circumference and development at every visit; periodic imaging ${r(1)}.</li><li>Vision checks; school support ${r(1)}.</li><li>Give parents written warning signs of shunt failure ${LB.loc()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Large or fast-growing head / shunt concern", [F.s("Plot OFC · fontanelle · eyes · development · shunt present?"), F.a, F.b([["No shunt", F.s("US (open fontanelle) or CT/MRI")], ["Shunt + raised ICP signs", F.s("Emergency: imaging + shunt series, neurosurgery")], ["Shunt + fever / red tract", F.s("Infection: cultures, antibiotics, neurosurgery")]]), F.a, F.e("Progressive → VP shunt or ETV")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not plotting head circumference", "Hydrocephalus missed until late", "Measure and plot every visit " + r(1)],
["Waiting for papilloedema", "Late sign", "Image on clinical suspicion " + r(1)],
["Trusting a shunt bulb that 'pumps fine'", "False reassurance", "Image + shunt series " + r(1)],
["Labelling shunt-child vomiting as gastro", "Death from blocked shunt", "Think shunt first " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Imaging for suspected hydrocephalus in a 2-month-old?", "Cranial ultrasound through the open fontanelle.")}
${qa("Intern/MO", "Commonest site of obstruction?", "Aqueduct of Sylvius.")}
${qa("Registrar", "Two main shunt complications?", "Infection and malfunction (blockage or fracture).")}
${qa("Specialist", "When is ETV alone often adequate?", "Primary aqueductal stenosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Congenital hydrocephalus. Oct 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-neurologic-anomalies/congenital-hydrocephalus" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Integrated Management of Neonatal and Childhood Illness (IMNCI) 2024, §6.12.4 Neural tube defects.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck congenital hydrocephalus", "<span class='pass'>Read</span>", "Oct 2025"], ["Bhutan NTD guidance", "<span class='pass'>Read</span>", "No hydrocephalus section"], ["Empirical antibiotics, acetazolamide, pre-transfer ICP", "<span class='unv'>Not in source read</span>", "Marked LB.exp"]], "qc")}` }
]
});
})();
