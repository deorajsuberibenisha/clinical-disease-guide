/* Hantavirus infection — haemorrhagic fever with renal syndrome (HFRS) and hantavirus (cardio)pulmonary syndrome (HPS). NEW disease
   (batch N-97, 11 Dec 2026). Related: leptospirosis, scrub-adult, dengue-adult, aki-adult, ards-adult, fever-approach.
   Sources read: Bhutan STG 2024 and NEML 2025 — no hantavirus section; ribavirin not on NEML (grep). Merck Manual Professional,
   Hantavirus infection (full review Aug 2025, updated Sept 2026: rodent reservoirs, inhalation of excreta, Andes virus person-to-person;
   HFRS in Europe/Asia — Hantaan (Korea, China, Russia), Seoul (worldwide rats), Puumala (mild), Dobrava; incubation ~2 weeks (to 6);
   5 phases febrile, hypotensive, oliguric, polyuric, convalescent; hypotension 11–40%; thrombocytopenia early; IV ribavirin; dialysis;
   mortality 1–15%; HPS in the Americas — non-cardiogenic pulmonary oedema 2–15 days after prodrome; supportive, ECMO; ribavirin not
   effective; fatality up to ~40–50%; serology/RT-PCR). Di Maria S, Provenzani A. Front Pharmacol 2026 (PMC13631434: Huggins 1991 RCT
   ribavirin 33 mg/kg load, 16 mg/kg q6h × 4 days, 8 mg/kg q8h × 3 days, ~7-fold lower mortality; reversible haemolytic anaemia;
   benefit only early, off-label; methylprednisolone RCT in HPS negative; no licensed vaccine outside Asia; supportive care, RRT).
   Sehgal A et al. Viruses 2023 (PMC9966805: HFRS in Asia; India — Thottapalayam virus Vellore 1964, seropositivity in Cochin/Chennai;
   ribavirin early benefit; no benefit in Puumala). Ribavirin dose: ONE trial regimen read in a 2026 review (Huggins primary paper not
   read) + Merck (drug, no dose) — marked. Image: CDC deer mouse (public domain). */
registerPage({
id: "hantavirus",
title: "Hantavirus infection (HFRS and HPS)",
subtitle: "A rodent-borne virus caught by breathing dust from rat or mouse urine and droppings. In Asia and Europe it causes haemorrhagic fever with renal syndrome — fever, low platelets, shock and kidney failure in phases; in the Americas it causes a rapidly fatal lung-leak syndrome. Diagnosis is by serology or PCR; care is mainly supportive (fluids balanced carefully, dialysis, ventilation), with early IV ribavirin for HFRS.",
age: "Adults mainly; children occasionally", specs: ["id", "neph", "medicine"],
keywords: ["hantavirus", "HFRS", "haemorrhagic fever with renal syndrome", "hemorrhagic fever with renal syndrome", "Korean haemorrhagic fever", "nephropathia epidemica", "Hantaan virus", "Seoul virus", "Puumala", "Thottapalayam", "hantavirus pulmonary syndrome", "HPS", "HCPS", "Sin Nombre", "Andes virus", "rodent-borne", "ribavirin"],
related: ["leptospirosis","scrub-adult","dengue-adult","aki-adult","ards-adult","fever-approach"],
updated: "11 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever + low platelets + acute kidney injury with proteinuria and haematuria after rodent exposure = think HFRS; fever followed within days by pulmonary oedema and shock (Americas) = HPS (Merck).${r(1)} Care is supportive; IV ribavirin started early helps HFRS but not HPS (Merck; Di Maria 2026).${r(1, 2)}</p>
<div class="glance">
<div><h4>Catch</h4><p>Inhaled rodent urine/droppings dust.</p></div>
<div><h4>Incubation</h4><p>About 2 weeks (up to 6).</p></div>
<div><h4>HFRS</h4><p>Fever → shock → oliguria → polyuria.</p></div>
<div><h4>HPS</h4><p>Flu-like → lung leak in 2–15 days.</p></div>
<div><h4>Test</h4><p>IgM serology or RT-PCR (reference lab).</p></div>
<div><h4>Treat</h4><p>Fluid balance, dialysis; early ribavirin (HFRS).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No hantavirus section in the Bhutan STG 2024 and ribavirin is not on the NEML 2025 ${r(4)}. Hantaviruses are endemic in India (Thottapalayam virus, Vellore; antibodies in Cochin and Chennai) and China (Sehgal 2023) ${r(3)}. In Bhutan, a febrile patient with low platelets and kidney injury is far more likely to have <b>leptospirosis, scrub typhus, dengue or malaria</b> — treat those (doxycycline covers leptospirosis and scrub) while hantavirus serology is sent through the Royal Centre for Disease Control ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Virus", "Hantaviridae — enveloped RNA viruses; > 50 species (Merck)"],
["Reservoir", "Wild rodents shed virus lifelong in saliva, urine and faeces (Merck)"],
["Spread", "Inhaled aerosols of excreta; rarely bites; person-to-person only with Andes virus (South America) (Merck)"],
["HFRS viruses", "Hantaan (Korea, China, Russia — severe), Seoul (rats worldwide — moderate), Dobrava (Balkans — severe), Puumala (Europe — mild)"],
["HPS viruses", "Sin Nombre (North America), Andes (Chile, Argentina), Choclo (Panama) and others"],
["Mortality", "HFRS 1–15%; HPS up to 40–50% (Merck)"],
["Risk groups", "Farmers, grain-store workers, soldiers, people cleaning closed rodent-infested buildings, laboratory staff"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Hantavirus infection", [F.s("Inhaled virus infects endothelial cells (lungs, kidneys)"), F.a, F.e("Immune activation → capillary leak; platelets consumed"), F.a, F.b([["HFRS", F.e("Kidney: interstitial nephritis, proteinuria, AKI; bleeding")], ["HPS", F.e("Lung: non-cardiogenic oedema; myocardial depression, shock")]])])}
<p>The degree of thrombocytopenia tracks systemic inflammation and the risk of severe kidney injury (Merck) ${r(1)}. The virus is not directly cytopathic — damage comes from the immune response and leak.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Ribavirin in HFRS", "IV ribavirin is the treatment (Merck)", "Benefit only if started early; no benefit for Puumala; off-label (Di Maria 2026; Sehgal 2023)", "Give early (first days) in moderate–severe HFRS if obtainable"],
["Ribavirin in HPS", "Not effective (Merck)", "Not effective (Di Maria 2026)", "Do not use"],
["Corticosteroids", "—", "RCT in HPS showed no benefit (Di Maria 2026)", "Do not use"],
["Vaccine", "None in most countries (Merck)", "Inactivated vaccines used in China/Korea only (Di Maria 2026)", "Prevention by rodent control"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Phase / syndrome", "Features (Merck)"], [
["HFRS — febrile (3–7 days)", "Sudden high fever, headache, backache, nausea, vomiting, abdominal pain; flushing; relative bradycardia; thrombocytopenia"],
["HFRS — hypotensive", "Hypotension in 11–40%, shock in about one-third of those; haemoconcentration, leucocytosis"],
["HFRS — oliguric", "Kidney failure, proteinuria, haematuria; highest risk of death; bleeding (epistaxis, petechiae, GI bleed, haematuria)"],
["HFRS — polyuric", "Large urine volumes — volume depletion and electrolyte loss can kill"],
["HFRS — convalescent", "Recovery over 3–6 weeks, sometimes 6 months"],
["HPS — prodrome", "Fever, myalgia, headache, red eyes, retro-orbital pain, GI upset"],
["HPS — cardiopulmonary (2–15 days, median 4)", "Rapid pulmonary oedema, hypotension; chest X-ray Kerley B lines, bilateral infiltrates, effusions"],
["Neurological", "Seizures or focal signs in about 1% (HFRS)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Leptospirosis", "Water/mud exposure, conjunctival suffusion, jaundice + AKI — doxycycline (see leptospirosis)"],
["Scrub typhus", "Eschar, nodes; doxycycline response (Bhutan STG)"],
["Dengue (severe)", "Plasma leak, platelets low, NS1/IgM; kidney less affected"],
["Malaria", "Smear/RDT"],
["Sepsis with DIC", "Source, cultures"],
["Kyasanur forest disease / other VHF", "Monkey deaths, forest exposure (India)"],
["Viral pneumonia / ARDS (for HPS)", "Influenza, COVID-19 tests"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Finding / use", "Source"], [
["CBC", "Thrombocytopenia (early), leucocytosis, rising haematocrit in leak phase", "Merck"],
["Urine", "Proteinuria, microscopic haematuria, casts (days 2–5)", "Merck"],
["Creatinine, electrolytes", "AKI; electrolyte shifts in polyuria", "Merck"],
["Albumin, LFT, LDH", "Low albumin; modest transaminase and LDH rise", "Merck"],
["Coagulation", "DIC screen if bleeding", "Merck"],
["Hantavirus IgM ELISA / immunoblot; RT-PCR", "Definitive diagnosis — reference laboratory", "Merck"],
["Chest X-ray, echocardiography", "HPS: oedema; exclude cardiac cause", "Merck"],
["Tests for look-alikes", "Leptospira, scrub typhus, dengue, malaria", LB.loc()]])}
<p>Viral culture needs biosafety level 3 — not for routine use (Merck) ${r(1)}.</p>
` },

{ id: "staging", title: "Syndrome and ribavirin tool", html: `
<p>Choose the syndrome and enter weight and day of illness; the tool lists the work-up and the Huggins IV ribavirin regimen for HFRS (Merck; Di Maria 2026).</p>
<div class="calc" data-calc="hantacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Admit</b> suspected cases with thrombocytopenia, AKI, hypotension or breathlessness; HPS cases to ICU (Merck; Di Maria 2026).${r(1, 2)}</li>
<li><b>Fluids:</b> balanced and closely monitored — leak means over-filling causes pulmonary oedema; vasopressors for shock rather than large volumes ${LB.exp()}.</li>
<li><b>Kidney:</b> dialysis for fluid overload, hyperkalaemia, acidosis, uraemia; in the polyuric phase replace volume and electrolytes (Merck).</li>
<li><b>HFRS antiviral:</b> IV ribavirin early — loading 33 mg/kg, 16 mg/kg every 6 h for 4 days, then 8 mg/kg every 8 h for 3 days (Huggins trial via Di Maria 2026); not in pregnancy (teratogenic).</li>
<li><b>HPS:</b> oxygen, early ventilation, vasopressors and inotropes; ECMO for refractory shock (Merck).</li>
<li>Platelets and blood products for bleeding; treat secondary bacterial infection (Di Maria 2026).</li>
<li>Until other causes are excluded, give empirical doxycycline (leptospirosis, scrub typhus) ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
["Ribavirin (IV)", "33 mg/kg load; 16 mg/kg q6h × 4 days; 8 mg/kg q8h × 3 days", "HFRS only, early; haemolytic anaemia; teratogenic; not on NEML"],
[dr("doxycycline"), "100 mg BD (empirical for leptospirosis/scrub typhus)", "Bhutan STG; NEML E"],
["Norepinephrine / vasopressors", "Titrate to MAP", "Shock"],
["Avoid", "NSAIDs (kidney, bleeding); routine steroids (no benefit)", "Di Maria 2026"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Ribavirin contraindicated (teratogen) — supportive care " + LB.exp() + ""],
["Children", "Milder in general; same supportive principles; ribavirin by weight as above " + LB.exp() + ""],
["Laboratory and pest-control workers", "Higher risk — protective equipment"],
["Kidney transplant / CKD", "Severe AKI more likely; early nephrology"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Farmer, fever 5 days, platelets 40, creatinine rising, proteinuria 3+", "Treat as leptospirosis/scrub (doxycycline), send hantavirus serology, fluid balance, nephrology"],
["Polyuria 6 L/day on day 12", "Polyuric phase — replace losses, check K, Na, Mg twice daily"],
["Traveller from Chile with fever, then hypoxia", "HPS (Andes virus) — ICU, droplet/contact precautions (person-to-person spread possible)"],
["Ribavirin started; Hb falls 3 g/dL", "Haemolysis — reduce or stop, transfuse if needed"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Shock, DIC, bleeding", "Merck"],
["AKI needing dialysis; rarely chronic kidney damage (Dobrava)", "Merck"],
["Pulmonary oedema, respiratory failure (HPS)", "Merck"],
["Seizures, focal neurology (~1%)", "Merck"],
["Secondary infection, volume depletion in polyuric phase", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Creatinine, urine protein and blood pressure at 1 and 3 months ${LB.exp()}.</li>
<li>Fatigue may last weeks to months (Merck).</li>
<li>Notify the district/national surveillance unit and look for others exposed to the same building ${LB.loc()}.</li>
</ul>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Deer mouse — reservoir of Sin Nombre virus", src: "images/hantavirus-deer-mouse.jpg", mod: "Photograph", ctx: "Hantavirus pulmonary syndrome reservoir (Americas)", loc: "Whole animal", find: "Small brown mouse with white underside and large ears", interp: "Hantaviruses are rodent-specific: in Asia the hosts are field mice (Hantaan) and rats (Seoul) — exposure to rodent droppings is the key history (Merck)", by: "CDC / James Gathany (PHIL 8360)", page: "https://commons.wikimedia.org/wiki/File:Deer_mouse,_Peromyscus_maniculatus_8360_lores.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + low platelets + AKI (or lung leak)", [F.e("Rodent exposure? Send leptospira, scrub, dengue, malaria tests + hantavirus serology/PCR"), F.a, F.e("Start doxycycline empirically; careful fluids"), F.a, F.d("Which syndrome?"), F.a, F.b([["HFRS", F.e("Early IV ribavirin if available; dialysis as needed")], ["HPS", F.e("ICU, ventilation, vasopressors, ECMO — no ribavirin")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Aggressive fluid boluses in shock", "Leak → pulmonary oedema", "Small boluses, early vasopressor, monitor"],
["Relaxing in the polyuric phase", "Deaths from volume and electrolyte loss (Merck)", "Strict input/output"],
["Ribavirin for HPS", "No benefit (Merck)", "Supportive care"],
["Sweeping dry rodent droppings", "Aerosol infection", "Wet with bleach, then wipe, with gloves and mask"],
["Missing leptospirosis/scrub", "Treatable look-alikes", "Doxycycline while testing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How is hantavirus caught?", "Inhaling aerosols of rodent urine, droppings or saliva (Merck).")}
${qa("Student", "Five phases of HFRS?", "Febrile, hypotensive, oliguric, polyuric, convalescent (Merck).")}
${qa("Intern/MO", "Which phase carries the highest mortality?", "Oliguric (Merck); deaths also occur in the polyuric phase from volume loss.")}
${qa("Intern/MO", "Ribavirin for hantavirus pulmonary syndrome?", "No — not effective; supportive care (Merck).")}
${qa("Specialist", "Huggins ribavirin regimen?", "33 mg/kg load, 16 mg/kg q6h × 4 days, 8 mg/kg q8h × 3 days (Di Maria 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Carmona S. Hantavirus infection. Merck Manual Professional Version. Full review Aug 2025; updated Sept 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/arboviruses-arenaviridae-and-filoviridae/hantavirus-infection" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Di Maria S, Provenzani A. Hantavirus as a persistent zoonotic risk: epidemiology and current pharmacological management. Front Pharmacol 2026;17. doi:10.3389/fphar.2026.1925640. <a href="https://europepmc.org/article/PMC/PMC13631434" target="_blank" rel="noopener">PMC13631434</a></li>
<li id="ref-3">Sehgal A, Mehta S, Sahay K, et al. Hemorrhagic fever with renal syndrome in Asia: history, pathogenesis, diagnosis, treatment, and prevention. Viruses 2023;15(2):561. doi:10.3390/v15020561. <a href="https://europepmc.org/article/PMC/PMC9966805" target="_blank" rel="noopener">PMC9966805</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025 (no hantavirus section; ribavirin not listed).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "Not covered; ribavirin not listed"],
["Merck (2025–2026), Di Maria 2026, Sehgal 2023", "<span class='pass'>Read directly</span>", "Full text"],
["Ribavirin dose", "<span class='warn'>One source</span>", "Huggins 1991 regimen as quoted in Di Maria 2026; Huggins paper Not read; Merck gives drug only"],
["Fluid strategy, follow-up, pregnancy, children", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "hantaplan"]], "qc")}` }
]
});
