/* Patent ductus arteriosus (PDA) in preterm and term infants — NEW (batch N-210, 22 Dec 2026). Related: preterm-child, rds-child, bronchopulmonary-dysplasia, nec-child, chd-child, innocent-murmur, pphn-child, neoshock-child, rubella, neonatal-transport. Sources (search summaries): Hundscheid T, et al. Expectant management or early ibuprofen for PDA in extremely preterm infants (BeNeDuctus; NEJM 2023) and protocol/statistical analysis plan (PMC6090763; PMC8444433; BMC Pediatr s12887-018-1215-7; Leiden and UCLouvain repositories): infants &lt; 28 weeks with echocardiographic PDA &gt; 1.5 mm randomised at 24–72 h to early ibuprofen vs expectant management; expectant management non-inferior for composite NEC, BPD or death at 36 weeks PMA; paracetamol closure data limited with safety concerns at high doses; 2024 Pakistan RCT suggests paracetamol more effective than ibuprofen (retrospectively registered). PMC11762024; PMC6513618 table. Incidence, signs, echo markers, indomethacin, catheter closure, duct-dependent lesions, PGE1 recalled, marked. Calculator: pdacalc. */
registerPage({
id: "patent-ductus-arteriosus",
title: "Patent ductus arteriosus (PDA) in preterm and term infants",
subtitle: "The ductus arteriosus normally closes within 72 hours of term birth. Persistent patency is common in preterm infants: the more preterm, the more likely, at over half of infants under 28 weeks. Some term infants have a PDA from congenital heart disease, and maternal rubella is a cause. A haemodynamically significant PDA causes a left-to-right shunt with pulmonary overcirculation and systemic steal. Signs: continuous (\"machinery\") or systolic murmur, bounding pulses, wide pulse pressure, hyperdynamic precordium, increasing ventilatory or oxygen need, and hypotension. Associations include BPD, NEC, intraventricular haemorrhage and death. Echocardiography confirms the duct and assesses size (e.g. > 1.5 mm), flow pattern and volume load. The BeNeDuctus trial (NEJM 2023) found expectant management non-inferior to early ibuprofen in infants under 28 weeks with a PDA over 1.5 mm, for the composite of death, NEC or BPD. Management therefore increasingly avoids routine treatment: fluid optimisation (avoid excess), PEEP and supportive care. Reserve pharmacological closure (ibuprofen, paracetamol or indomethacin) for selected symptomatic infants. Catheter or surgical closure is used for persistent significant PDA. In older infants and children, close a persistent PDA by catheter device to prevent endocarditis and heart failure. Do not close a PDA in duct-dependent congenital heart disease, where prostaglandin E1 keeps it open.",
age: "Neonates and infants", specs: ["neo","paeds","cardio"],
keywords: ["patent ductus arteriosus","PDA preterm","haemodynamically significant PDA","machinery murmur","ibuprofen PDA closure","paracetamol PDA","indomethacin","BeNeDuctus","expectant management PDA","duct-dependent","prostaglandin E1","bounding pulses neonate"],
related: ["preterm-child","rds-child","bronchopulmonary-dysplasia","nec-child","chd-child","innocent-murmur","pphn-child","neoshock-child","rubella"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">BeNeDuctus: in &lt; 28 weeks with PDA &gt; 1.5 mm, expectant management non-inferior to early ibuprofen for death/NEC/BPD;${r(1,2)} paracetamol evidence limited.${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Preterm &lt; 28 wk.</p></div>
<div><h4>Signs</h4><p>Bounding pulses.</p></div>
<div><h4>Confirm</h4><p>Echo.</p></div>
<div><h4>Default</h4><p>Expectant.</p></div>
<div><h4>Selected</h4><p>Ibuprofen/paracetamol.</p></div>
<div><h4>Never close</h4><p>Duct-dependent CHD.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The JDWNRH NICU cares for preterm infants; echocardiography may need a paediatric cardiologist — avoid fluid overload, and use paracetamol or ibuprofen only for clearly symptomatic infants after discussion ${LB.loc()}. Rubella vaccination prevents congenital rubella PDA ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Many preterm PDAs close spontaneously ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Low oxygen tension, high prostaglandin levels and immature ductal muscle keep it open; falling pulmonary resistance increases left-to-right shunt.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Paracetamol vs ibuprofen; whether any group benefits from early treatment.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Murmur, bounding pulses, wide pulse pressure, hyperactive precordium, hypotension, rising FiO₂/ventilation, feed intolerance.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other CHD (VSD, AP window), sepsis, anaemia (flow murmur).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echocardiogram: duct size, flow direction, LA:Ao ratio, diastolic flow reversal.</li><li>CXR (plethora, cardiomegaly); renal function and platelets before NSAIDs.</li></ul>
` },

{ id: "staging", title: "PDA tool", html: `
<p>Enter findings: the tool summarises approach.</p>
<div class="calc" data-calc="pdacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive: avoid fluid overload, appropriate PEEP, haematocrit, oxygen targets.</li><li>Expectant management as default in many units.${r(1)}</li><li>Pharmacological closure for selected symptomatic infants (ibuprofen; paracetamol if NSAID contraindicated).</li><li>Catheter or surgical closure for persistent significant PDA.</li><li>Term/older child: catheter device closure.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")}; ${dr("paracetamol")}; ${dr("furosemide")} (cautious); indomethacin, prostaglandin E1 (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Duct-dependent CHD: keep open with PGE1.</li><li>Congenital rubella: PDA with cataract and deafness.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ventilated 26-weeker, large PDA, hypotension", "Supportive; consider treatment after discussion"],["NSAID with low platelets/oliguria", "Avoid; paracetamol option"],["Cyanotic neonate with closing duct", "PGE1, cardiology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>BPD, NEC, IVH, heart failure, endocarditis, pulmonary hypertension.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo follow-up; cardiology for persistent PDA.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Preterm with suspected PDA", [F.s("Echo; exclude duct-dependent CHD"), F.a, F.d("Haemodynamically significant?"), F.b([["Yes", F.e("Supportive ± selected closure")], ["No", F.e("Expectant, monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Closing duct in duct-dependent CHD", "Death", "Echo first"],["Routine early ibuprofen", "No benefit, side-effects", "Expectant"],["Fluid overload", "Worse shunt", "Restrict fluids"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic murmur?", "Continuous machinery murmur.")}
${qa("Intern/MO", "Drug to keep duct open?", "Prostaglandin E1.")}
${qa("Specialist", "BeNeDuctus result?", "Expectant management non-inferior to early ibuprofen.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BeNeDuctus trial protocol (PMC6090763) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6090763" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">BeNeDuctus statistical analysis plan (PMC8444433) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8444433" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">PDA treatment review (PMC11762024) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11762024" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["BeNeDuctus design and result, paracetamol evidence", "<span class='warn'>Search summary</span>", "NEJM 2023"],["Incidence, echo markers, PGE1", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pdacalc"]], "qc")}
` }
]
});
