/* Meconium aspiration syndrome (MAS) — NEW (batch N-202, 22 Dec 2026). Related: pphn-child, rds-child, asphyxia-child, transient-tachypnoea-newborn, neosepsis-child, induction-prolonged-pregnancy, cpap-child, neonatal-transport, pneumothorax-child, neoseizure-child. Sources (search summaries): Delivery room management of meconium-stained newborns (PubMed 30385640); StatPearls Meconium aspiration syndrome (NBK557425); J Perinatol 2023 multicentre cohort (s41372-023-01708-2): NRP change not associated with more MAS but with more NICU respiratory admissions, ventilation, oxygen, surfactant; AAP SONPM management of non-vigorous MSAF newborns; NRP steering committee against routine suctioning for non-vigorous infants (harm avoidance, RCT needed); routine tracheal suction not indicated in vigorous infants; WA CAHS MAS guideline (ANZCOR 2023): routine intubation for suction not recommended in vigorous or non-vigorous, initiate ventilation rapidly, rarely intubate for obstruction; iNO selective pulmonary vasodilator; consider ECMO for refractory failure; reviews (PubMed 38576961; PMC10990371; Medscape; OpenAnesthesia): surfactant, iNO, HFV improved outcomes; PPHN early identification. MSAF 10–15%, MAS 3–5%, CXR patchy hyperinflation, antibiotics, therapeutic hypothermia with HIE, saturation targets recalled, marked. Calculator: mascalc. */
registerPage({
id: "meconium-aspiration-syndrome",
title: "Meconium aspiration syndrome (MAS)",
subtitle: "Meconium aspiration syndrome is respiratory distress in a newborn born through meconium-stained amniotic fluid (MSAF, 10–15% of births, mostly at term or post-term). It is unexplained by other causes. Meconium causes airway obstruction (air trapping, pneumothorax), chemical pneumonitis and surfactant inactivation, and often persistent pulmonary hypertension (PPHN). It affects about 3–5% of MSAF babies, more with fetal hypoxia or thick meconium. Current resuscitation guidance (NRP 2020, ANZCOR, ILCOR) advises against routine intubation and tracheal suction, whether the baby is vigorous or not. Start effective ventilation promptly. Intubate and suction only for suspected airway obstruction. Management: oxygen to target saturations, CPAP or ventilation (gentle, watch for air leak), surfactant (bolus or lavage) for significant disease, and early recognition of PPHN (pre/post-ductal SpO2 difference, echo), treated with iNO and inotropes. Refer for ECMO if refractory. Give antibiotics until sepsis is excluded, and consider therapeutic hypothermia if there is co-existing HIE.",
age: "Term and post-term newborns", specs: ["neo","paeds"],
keywords: ["meconium aspiration syndrome","MAS","meconium-stained amniotic fluid","non-vigorous newborn","tracheal suctioning meconium","PPHN meconium","surfactant lavage","inhaled nitric oxide newborn","post-term baby respiratory distress","air leak newborn","neonatal pneumothorax","ECMO neonate"],
related: ["pphn-child","rds-child","asphyxia-child","transient-tachypnoea-newborn","neosepsis-child","induction-prolonged-pregnancy","cpap-child","pneumothorax-child","neoseizure-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">No routine intubation/suction for vigorous or non-vigorous MSAF babies — ventilate promptly;${r(1,2)} identify and treat PPHN early; iNO and ECMO for refractory cases;${r(2,3)} surfactant improves outcomes.${r(3)}</p>
<div class="glance">
<div><h4>MSAF</h4><p>10–15%.</p></div>
<div><h4>Birth</h4><p>No routine suction.</p></div>
<div><h4>Signs</h4><p>Distress, barrel chest.</p></div>
<div><h4>Watch</h4><p>PPHN.</p></div>
<div><h4>Treat</h4><p>O₂, CPAP, surfactant.</p></div>
<div><h4>Refractory</h4><p>iNO, ECMO.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Train all birth attendants in Helping Babies Breathe/NRP: dry, stimulate and start bag-mask ventilation within the golden minute — do not delay for suction ${LB.loc()}. Ventilation, surfactant and iNO are only at JDWNRH NICU; arrange early transfer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>MAS mortality ~5–10% in severe disease, higher where advanced support is lacking ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fetal hypoxia triggers meconium passage and gasping; meconium obstructs airways (ball-valve), inactivates surfactant and causes inflammation; hypoxia/acidosis worsen pulmonary vasoconstriction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Suctioning policy history; surfactant lavage.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Meconium staining of skin/nails/cord, tachypnoea, grunting, retractions, cyanosis, barrel chest; labile hypoxaemia with PPHN.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>TTN, RDS, pneumonia/sepsis, congenital heart disease, pneumothorax, CDH.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CXR: patchy opacities, hyperinflation, air leak.</li><li>Blood gas, pre/post-ductal SpO₂, echo; FBC, CRP, blood culture.</li></ul>
` },

{ id: "staging", title: "MAS tool", html: `
<p>Enter values: the tool gives severity and actions.</p>
<div class="calc" data-calc="mascalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Delivery room: routine steps; PPV if apnoeic/ineffective breathing; intubate/suction only if obstruction.${r(1,2)}</li><li>Oxygen to SpO₂ 92–97%; CPAP; ventilation with care for air leak.</li><li>Surfactant for oxygen requirement on ventilation.${r(3)}</li><li>PPHN: optimise oxygenation, BP support, iNO; ECMO referral.${r(2)}</li><li>Antibiotics pending cultures; thermoregulation, fluids, glucose.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ampicillin")}; ${dr("gentamicin")}; ${dr("dextrose")}; ${dr("sildenafil")}; surfactant, inhaled nitric oxide, dopamine/adrenaline (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-term: higher MSAF risk.</li><li>With HIE: therapeutic hypothermia criteria.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Non-vigorous baby, thick meconium", "Start PPV — no routine suction"],["Labile SpO₂, pre-post difference 15%", "PPHN — echo, iNO"],["Sudden deterioration on ventilator", "Pneumothorax — transilluminate/drain"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pneumothorax, PPHN, HIE, chronic lung disease, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurodevelopmental follow-up for severe cases.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Born through MSAF", [F.s("Routine NRP steps"), F.a, F.d("Breathing well?"), F.b([["No", F.e("PPV promptly; intubate only if obstructed")], ["Distress later", F.e("O₂/CPAP, CXR, antibiotics, echo")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delaying PPV for suction", "Hypoxia", "Ventilate first"],["Hyperventilating", "Air leak", "Gentle settings"],["Missing PPHN", "Death", "Pre/post SpO₂"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main associated complication?", "PPHN.")}
${qa("Intern/MO", "Routine tracheal suction?", "No (vigorous or non-vigorous).")}
${qa("Specialist", "Therapy for refractory PPHN?", "Inhaled nitric oxide, ECMO.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Delivery room management of meconium-stained newborns (PubMed 30385640) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30385640/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">WA CAHS Neonatology. Meconium aspiration syndrome guideline (via search summary). <a href="https://cahs.health.wa.gov.au/-/media/HSPs/CAHS/Documents/Health-Professionals/Neonatology-guidelines/Meconium-Aspiration-Syndrome-MAS.pdf" target="_blank" rel="noopener">CAHS</a></li>
<li id="ref-3">StatPearls. Meconium aspiration syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK557425/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-4">NRP change and outcomes (J Perinatol 2023) (via search summary). <a href="https://link.springer.com/10.1038/s41372-023-01708-2" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["No routine suction, iNO, ECMO, surfactant, NRP outcomes", "<span class='warn'>Search summary</span>", "NRP/ANZCOR/reviews"],["Incidence, targets", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mascalc"]], "qc")}
` }
]
});
