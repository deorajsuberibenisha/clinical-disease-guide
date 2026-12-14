/* Vitamin K deficiency bleeding (VKDB, haemorrhagic disease of the newborn) and newborn vitamin K prophylaxis — NEW (batch N-112, 14 Dec 2026).
   Related: neojaundice-child, biliary-atresia, birth-injury, preterm-child, haemophilia-vwd, child-abuse, neosepsis-child.
   Sources read: Merck Manual Professional, Vitamin K deficiency (neonates prone — poor placental transfer, sterile gut, low breast-milk vitamin K;
   common in breastfed infants; haemorrhagic disease of the newborn; late form 2–12 weeks in breastfed infants without supplements; cutaneous, GI,
   intrathoracic or intracranial bleeding; failure to give vitamin K increases neonatal bleeds incl. ICH; prolonged PT/INR correcting after
   phytonadione; 1 mg SC/IM once in infants; antibiotics, liver disease). Bhutan practice: vitamin K 0.5 mg for preterm (this guide's preterm-child,
   Bhutan emergency booklet). NEML 2025: phytomenadione 10 mg/mL (checked). Marked: classification by timing, preterm dose, FFP, home-birth
   catch-up, maternal drugs (expert/local). No image used. */
registerPage({
id: "vitamin-k-deficiency-bleeding",
title: "Vitamin K deficiency bleeding in infants",
subtitle: "Newborns are born short of vitamin K, and breast milk contains little. Without a vitamin K injection at birth, a few babies bleed — sometimes into the brain at 1–3 months of age, without warning. One injection prevents it; a baby who bleeds needs vitamin K at once.",
age: "Newborns and infants up to 6 months", specs: ["neo", "paeds", "nicu"],
keywords: ["vitamin K deficiency bleeding", "VKDB", "haemorrhagic disease of the newborn", "HDN", "late VKDB", "vitamin K prophylaxis", "phytomenadione newborn", "intracranial haemorrhage infant", "bleeding newborn", "home birth vitamin K"],
related: ["neojaundice-child", "biliary-atresia", "birth-injury", "preterm-child", "haemophilia-vwd", "child-abuse", "neosepsis-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Neonates are prone to vitamin K deficiency, especially if <b>breastfed</b> (Merck).${r(1)} <b>Late VKDB at 2–12 weeks</b> occurs in breastfed infants not given vitamin K and can cause intracranial haemorrhage (Merck).${r(1)} Prevent with <b>vitamin K 1 mg IM at birth</b>; treat bleeding with 1 mg IM/SC/IV — PT corrects within hours (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Prevent</h4><p>1 mg IM at birth.</p></div>
<div><h4>Preterm</h4><p>0.5 mg.</p></div>
<div><h4>Late</h4><p>2–12 weeks.</p></div>
<div><h4>ICH</h4><p>Bulging fontanelle.</p></div>
<div><h4>Test</h4><p>PT/INR.</p></div>
<div><h4>Treat</h4><p>Vitamin K now.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NEML 2025 lists phytomenadione (${dr("vitamin_k")}) 10 mg/mL — 1 mg is <b>0.1 mL</b>; draw up with a 1 mL syringe ${r(2)}. Babies born at home or on the way to hospital may miss the injection — check at the first visit and immunisation (BCG) contact ${LB.loc()}. Bhutanese preterm practice uses 0.5 mg IM ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types (expert)", html: `
${tbl(["Type", "Timing", "Cause"], [
["Early", "First 24 h", "Maternal anticonvulsants, rifampicin, warfarin"],
["Classic", "Days 2–7", "Low stores, delayed feeding"],
["Late", "2–12 weeks (to 6 months)", "Breastfed, no prophylaxis, cholestasis (Merck)"]])}
` },

{ id: "patho", title: "Why newborns lack vitamin K (Merck)", html: `
<ul>
<li>Poor placental transfer of lipids and vitamin K.</li>
<li>Sterile gut — no bacterial vitamin K synthesis initially.</li>
<li>Breast milk low in vitamin K.</li>
<li>Cholestasis (biliary atresia) prevents absorption.</li>
</ul>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Route", "IM single dose", "Oral repeated doses", "IM (oral needs repeated doses, less reliable) " + LB.exp()],
["Preterm dose", "1 mg", "0.5 mg", "0.5 mg if < 1.5 kg " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features (Merck)", html: `
<ul>
<li>Bleeding: umbilical stump, GI (melaena, haematemesis), skin bruising, injection/circumcision sites, nose ${r(1)}.</li>
<li>Intracranial: bulging fontanelle, vomiting, seizures, pallor, drowsiness, apnoea.</li>
<li>Late VKDB: often a well, breastfed baby with prolonged jaundice.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Swallowed maternal blood", "Apt test, well baby"],
["Haemophilia", "Normal PT, prolonged APTT, male (see haemophilia-vwd)"],
["Sepsis with DIC", "Unwell, low platelets (see neosepsis-child)"],
["Thrombocytopenia", "Petechiae, low platelets"],
["Non-accidental injury", "Bruises in odd places (see child-abuse)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Result"], [
["PT/INR", "Prolonged; corrects within 2–6 h of vitamin K (Merck)"],
["APTT", "Prolonged"],
["Platelets, fibrinogen", "Normal (vs DIC)"],
["Bilirubin (conjugated), LFT", "Cholestasis in late VKDB " + LB.exp()],
["Cranial ultrasound/CT", "ICH"]])}
` },

{ id: "staging", title: "Vitamin K tool", html: `
<p>Enter birth weight and age and tick features: the tool gives prophylaxis catch-up or treatment (Merck).</p>
<div class="calc" data-calc="vkdbcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Prophylaxis: ${dr("vitamin_k")} 1 mg IM at birth (0.5 mg if &lt; 1.5 kg) ${LB.exp()}.</li>
<li>Bleeding: 1 mg IM/SC or slow IV (Merck) ${r(1)}; FFP 10–15 mL/kg for severe bleeding/ICH ${LB.exp()}.</li>
<li>ICH: resuscitate, neurosurgical referral, seizure control.</li>
<li>Investigate cholestasis in late VKDB.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("vitamin_k"), "1 mg IM at birth (0.1 mL of 10 mg/mL)", "0.5 mg if < 1.5 kg"],
[dr("vitamin_k"), "1 mg IM/SC/IV for bleeding", "Merck"],
["Fresh frozen plasma", "10–15 mL/kg", "Severe bleeding " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Home births", "Catch-up dose at first contact " + LB.loc()],
["Maternal anticonvulsants/rifampicin", "Early VKDB — give at birth promptly " + LB.exp()],
["Cholestatic infants", "Repeated vitamin K (see biliary-atresia)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["6-week breastfed baby, home birth, seizures, bulging fontanelle", "Vitamin K + FFP, CT, neurosurgery"],
["Day-3 baby oozing from cord, no vitamin K", "Vitamin K 1 mg, PT"],
["Parents decline injection", "Explain ICH risk; oral regimen as fallback " + LB.exp()]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Intracranial haemorrhage, death, disability", "Merck"],
["Severe anaemia", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>After ICH: neurodevelopmental follow-up ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant", [F.s("Vitamin K given at birth?"), F.a, F.b([["No", F.e("Give now")], ["Yes", F.e("Protected")]]), F.a, F.d("Bleeding?"), F.a, F.b([["Yes", F.e("PT; vitamin K; FFP if severe; scan if neuro")], ["No", F.e("Routine care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Giving 1 mL (10 mg) instead of 0.1 mL", "10× overdose", "Use 1 mL syringe, 0.1 mL"],
["Not checking home-born babies", "Late VKDB", "Ask at first visit"],
["Waiting for PT before vitamin K", "Delay", "Give, then test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When does late VKDB occur?", "2–12 weeks, breastfed, no prophylaxis (Merck).")}
${qa("Intern/MO", "Prophylactic dose?", "1 mg IM (0.5 mg preterm < 1.5 kg).")}
${qa("Specialist", "How is VKDB confirmed?", "Prolonged PT correcting after vitamin K (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Vitamin K deficiency. <a href="https://www.merckmanuals.com/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/vitamin-k-deficiency" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025; Standard Treatment Guidelines 2024.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck vitamin K deficiency", "<span class='pass'>Read directly</span>", "Late VKDB, treatment"],
["NEML 2025", "<span class='pass'>Checked</span>", "10 mg/mL ampoule"],
["Types by timing, preterm dose, FFP", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "vkdbcheck"]], "qc")}` }
]
});
