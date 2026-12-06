/* Cytomegalovirus (CMV) infection — adult, immunocompromised and congenital. NEW disease (batch N-54, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (CMV named only as a cause in other sections; no section). NEML 2025: no ganciclovir or
   valganciclovir. Merck Manual Professional, CMV infection (Jan 2026, updated Oct 2026: blood, body fluids incl. breast milk,
   transplanted organs, transplacental, birth, sexual; ~80% of adults infected worldwide (50–80% latent); CMV mononucleosis with
   hepatitis and atypical lymphocytes, no pharyngitis, heterophile negative; post-transfusion 2–4 weeks; immunocompromised — major
   cause of morbidity, lungs, GI (colonic and oesophageal ulcers), CNS; HIV retinitis; histopathology gold standard, owl's-eye
   inclusions; PCR alone does not confirm disease; valganciclovir and ganciclovir first line, foscarnet/cidofovir second line
   (nephrotoxic), maribavir for refractory post-transplant; stop maintenance in HIV after 3 months if CD4 ≥ 100 for 3 months on ART;
   letermovir prophylaxis only). CDC Clinical overview (Nov 2024: 1 in 3 US children infected by 5 years; over half of adults by 40;
   urine, saliva, blood, tears, semen, breast milk; primary infection in pregnancy transmits 30–40% in first/second trimester, 40–70%
   in third; non-primary ~3%; about 10% of congenitally infected babies have signs at birth; 40–60% of those have long-term problems;
   newborn test within 2–3 weeks — saliva PCR preferred, confirm on urine; antibodies cannot diagnose congenital CMV; healthy people
   need no treatment; ganciclovir/valganciclovir may improve hearing and development in babies with signs; avoid young children's
   saliva and urine in pregnancy; routine prenatal screening not recommended; breastfeeding not discouraged; preterm < 30 weeks
   and < 1500 g risk late sepsis-like illness from milk). Merck Congenital and perinatal CMV (Apr/May 2026: ~5 in 1000 live births
   worldwide; ~13% symptomatic; IUGR, microcephaly, jaundice, petechiae, hepatosplenomegaly, periventricular calcification,
   chorioretinitis, SNHL; 30–65% of symptomatic survivors develop SNHL; 5–15% of asymptomatic develop sequelae; diagnose within 3
   weeks; valganciclovir 6 months for symptomatic neonates; main toxicity neutropenia; mortality up to 5–10% in symptomatic).
   FDA labels (DailyMed): Valcyte (Nov 2026) retinitis 900 mg twice daily × 21 days then 900 mg daily, renal adjustment, avoid if
   ANC < 500, platelets < 25,000 or Hb < 8; ganciclovir injection (Jan 2025) 5 mg/kg IV over 1 h every 12 h × 14–21 days, then 5 mg/kg
   daily 7 days/week or 6 mg/kg 5 days/week; same cytopenia thresholds; boxed warning haematological toxicity. */
registerPage({
id: "cytomegalovirus",
title: "Cytomegalovirus (CMV) Infection",
subtitle: "A herpesvirus most of us carry silently for life. In healthy adults it may cause a glandular-fever-like illness; in people with advanced HIV or transplants it can blind (retinitis) or attack the gut, lungs and brain; and passed to a baby in the womb it is a leading infectious cause of hearing loss and brain damage. Ganciclovir and valganciclovir treat serious disease; simple hygiene in pregnancy prevents much of it.",
age: "All ages; danger groups — fetus/newborn, transplant, advanced HIV", specs: ["medicine", "paeds", "obg"],
keywords: ["cytomegalovirus", "CMV", "congenital CMV", "cCMV", "CMV retinitis", "CMV colitis", "CMV pneumonitis", "CMV mononucleosis", "owl eye inclusion", "ganciclovir", "valganciclovir", "foscarnet", "letermovir", "hearing loss newborn", "TORCH"],
related: ["hiv-adult", "hiv-child", "kidney-transplant-adult", "hearing-loss", "antenatal-care", "rubella", "toxoplasmosis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">About 5 in every 1000 babies worldwide are born with CMV (Merck);${r(4)} most look normal, so hearing and eyes must be checked in every infected baby.</p>
<div class="glance">
<div><h4>Healthy adult</h4><p>Silent, or mono-like fever with hepatitis; no treatment (CDC; Merck).</p></div>
<div><h4>HIV / transplant</h4><p>Retinitis, colitis, oesophagitis, pneumonitis (Merck).</p></div>
<div><h4>Pregnancy</h4><p>Primary infection passes to fetus 30–40% early, 40–70% late (CDC).</p></div>
<div><h4>Newborn test</h4><p>Saliva PCR within 2–3 weeks, confirm on urine (CDC).</p></div>
<div><h4>Treat</h4><p>Ganciclovir IV or valganciclovir oral (Merck).</p></div>
<div><h4>Watch</h4><p>Neutropenia — avoid if ANC &lt; 500 (FDA).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section, and ganciclovir/valganciclovir are not on the NEML — patients with CMV retinitis, transplant CMV disease or symptomatic congenital CMV need referral. Simple prevention costs nothing: pregnant women should wash hands after nappies, feeding and wiping young children's noses (Merck; CDC).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Virus", "Human herpesvirus 5; lifelong latency (Merck)"],
["How common", "~80% of adults worldwide (Merck); over half of US adults by 40 (CDC)"],
["Spread", "Saliva, urine, blood, tears, semen, breast milk, sex, transplant, transfusion, placenta, birth (CDC; Merck)"],
["Congenital", "~5 per 1000 births; ~13% symptomatic (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("CMV", [F.s("Primary infection"), F.a, F.e("Latency for life"), F.a, F.b([["Healthy", F.ok("Silent or mono-like")], ["Immunosuppressed", F.e("Reactivation: eye, gut, lung, brain")], ["Pregnancy", F.e("Placenta → fetal brain, ear, eye")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "CDC", "This guide"], [
["Symptomatic at birth", "~13%", "~10%", "About 1 in 10"],
["Newborn test window", "First 3 weeks", "2–3 weeks", "As early as possible, by 3 weeks"],
["Treat asymptomatic newborn", "Not stated", "Evidence limited", "Specialist decision"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Group", "Features"], [
["Healthy adult", "Fever, hepatitis, atypical lymphocytes; usually no sore throat; heterophile negative (Merck)"],
["After transfusion", "Fever 2–4 weeks later, lasting 2–3 weeks (Merck)"],
["HIV", "Retinitis; incidence much lower since ART (Merck)"],
["Transplant", "Pneumonitis, GI ulcers, hepatitis, graft dysfunction (Merck)"],
["Congenital", "IUGR, microcephaly, jaundice, petechiae, hepatosplenomegaly, calcifications, chorioretinitis, hearing loss (Merck; CDC)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["EBV glandular fever", "Pharyngitis, heterophile positive (Merck)"],
["Toxoplasmosis", "Congenital calcifications, chorioretinitis"],
["Rubella (CRS)", "Cataract, heart defects"],
["HIV seroconversion", "Rash, ulcers — test"],
["Toxoplasma/HSV retinitis", "Ophthalmology"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["CMV PCR (blood)", "Viral load; rising load guides pre-emptive therapy (Merck); PCR alone does not prove disease"],
["Biopsy histology", "Gold standard for tissue disease; owl's-eye inclusions (Merck)"],
["Serology", "IgM/seroconversion = new infection; reactivation possible (Merck)"],
["Newborn saliva PCR", "Within 2–3 weeks; confirm on urine (CDC)"],
["Newborn antibodies", "Cannot diagnose congenital CMV (CDC)"],
["Dilated fundoscopy", "Retinitis in advanced HIV"],
["Hearing test", "At birth in all infected babies (Merck)"]])}
` },

{ id: "staging", title: "CMV antiviral dose helper", html: `
<p>Choose the indication and enter weight and creatinine clearance; the tool gives FDA-label ganciclovir or valganciclovir doses with renal adjustment and blood-count stop rules.</p>
<div class="calc" data-calc="cmvdose"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Healthy people</b>: no treatment (CDC).${r(3)}</li>
<li><b>Serious disease</b> (immunocompromised, sight- or life-threatening): oral valganciclovir or IV ganciclovir first line (Merck).${r(2)}</li>
<li>Retinitis (FDA): valganciclovir 900 mg twice daily × 21 days then 900 mg daily; or ganciclovir 5 mg/kg IV every 12 h × 14–21 days then 5 mg/kg daily.${r(5)}</li>
<li>Second line: foscarnet, cidofovir (nephrotoxic); maribavir for resistant post-transplant CMV (Merck).</li>
<li>HIV: start/optimise ART; stop maintenance after 3 months if CD4 ≥ 100 for 3 months (Merck).</li>
<li>Transplant: reduce immunosuppression; prophylaxis or pre-emptive therapy (Merck).</li>
<li><b>Congenital CMV with signs</b>: valganciclovir for 6 months (Merck) — specialist; watch neutrophils.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose (FDA label)", "Notes"], [
["Ganciclovir IV", "5 mg/kg over 1 h every 12 h × 14–21 days; then 5 mg/kg daily (or 6 mg/kg 5 days/week)", "Renal adjustment; not on NEML"],
["Valganciclovir", "900 mg twice daily × 21 days; then 900 mg daily, with food", "Renal adjustment; not on NEML"],
["Both", "Avoid if ANC &lt; 500, platelets &lt; 25,000 or Hb &lt; 8 g/dL", "Boxed warning: blood toxicity"],
["Newborn valganciclovir", "6-month course (Merck); dose not in sources read", "Specialist only"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Hygiene; routine screening not recommended (CDC)"],
["Breastfeeding", "Not discouraged; very preterm (&lt; 30 wk, &lt; 1500 g) may get sepsis-like illness from milk (CDC)"],
["Advanced HIV", "Retinitis — eye checks"],
["Transplant", "Prophylaxis per transplant centre (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Newborn fails hearing screen at 10 days", "Saliva CMV PCR now — before 3 weeks (CDC)"],
["Pregnant nursery teacher worried", "Handwashing; avoid children's saliva/urine (CDC)"],
["HIV, CD4 30, floaters", "Urgent eye exam; ganciclovir/valganciclovir"],
["ANC 400 on valganciclovir", "Hold — below FDA threshold; specialist"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Blindness", "Retinitis"],
["Hearing loss", "30–65% of symptomatic congenital survivors (Merck)"],
["Developmental delay, seizures", "Congenital (CDC)"],
["GI bleeding, perforation", "Colitis (Merck)"],
["Drug neutropenia", "Main toxicity (Merck)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Babies with congenital CMV need regular hearing and vision tests — hearing loss can appear later (CDC). On antivirals, check blood counts and kidney function regularly (FDA).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "CMV retinitis", src: "images/cmv-retinitis.jpg", mod: "Fundus photograph", ctx: "Immunocompromised patient", loc: "Retina near the optic disc", find: "Pale, whitish patch of retina with bleeding near the disc", interp: "Necrotising retinitis — urgent antiviral treatment to save sight (Merck)", by: "National Eye Institute (EDA07)", page: "https://commons.wikimedia.org/wiki/File:Fundus_photograph-CMV_retinitis_EDA07.JPG", lic: "Public domain" })}
${fig({ title: "CMV owl's-eye inclusion", src: "images/cmv-owleye.jpg", mod: "Histology (H&amp;E)", ctx: "CMV encephalitis", loc: "Brain lining (ependyma)", find: "An enlarged cell with a large nuclear inclusion among normal cells", interp: "Owl's-eye inclusions on biopsy prove tissue-invasive CMV (Merck)", by: "Jensflorian", page: "https://commons.wikimedia.org/wiki/File:CMV_encephalitis_owl_eye_inclusions_HE_stain.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected CMV", [F.d("Who?"), F.a, F.b([["Healthy adult", F.ok("Supportive")], ["HIV/transplant", F.e("PCR load, biopsy, eye exam → ganciclovir/valganciclovir")], ["Newborn", F.e("Saliva PCR < 3 weeks; hearing/eye tests")]]), F.a, F.e("On treatment: blood counts, creatinine")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Testing newborn after 3 weeks", "Cannot separate congenital from postnatal (CDC)", "Test early"],
["IgM in newborn to diagnose", "Not valid (CDC)", "PCR"],
["Treating a PCR result alone", "PCR alone does not confirm disease (Merck)", "Clinical/histology"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic histology of CMV?", "Owl's-eye intranuclear inclusions (Merck).")}
${qa("Intern/MO", "Best newborn test?", "Saliva PCR within 2–3 weeks, confirmed on urine (CDC).")}
${qa("Specialist", "Valganciclovir retinitis induction?", "900 mg twice daily for 21 days (FDA).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. National Essential Medicines List 2025 (no STG section).</li>
<li id="ref-2">Merck Manual Professional. Cytomegalovirus (CMV) infection. Jan 2026, updated Oct 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/herpesviruses/cytomegalovirus-cmv-infection" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Centers for Disease Control and Prevention. Clinical overview of CMV and congenital CMV. Nov 2024. <a href="https://www.cdc.gov/cytomegalovirus/hcp/clinical-overview/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-4">Merck Manual Professional. Congenital and perinatal CMV infection. Apr 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/infections-in-neonates/congenital-and-perinatal-cytomegalovirus-infection-cmv" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-5">US FDA labels via DailyMed: Valcyte (valganciclovir), Nov 2026; ganciclovir injection, Jan 2025. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4c517a39-2ded-4c5a-8d56-276853414b31" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; drugs not listed"],
["Merck", "<span class='pass'>Read directly</span>", "2 pages, 2026"],
["CDC", "<span class='pass'>Read directly</span>", "Nov 2024"],
["Antiviral doses", "<span class='unv'>1 source</span>", "FDA labels (Merck names drugs only)"],
["Neonatal dose", "<span class='unv'>Not read</span>", "Duration only"],
["Calculator", "<span class='pass'>Tested</span>", "cmvdose"]], "qc")}` }
]
});
