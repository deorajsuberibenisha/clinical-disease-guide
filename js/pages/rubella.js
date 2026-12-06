/* Rubella and congenital rubella syndrome. NEW disease (batch N-53, 6 Dec 2026).
   Sources read: Bhutan STG 2024 §8.5.5 Rubella (droplet spread; incubation 2–3 weeks; malaise, low fever, post-auricular and
   posterior cervical lymphadenopathy, arthralgia; conjunctival congestion; Forchheimer spots; serology and throat-swab RT-PCR;
   analgesic for arthritis; active immunisation). NEML 2025 and Bhutan schedule: MMR vaccine. WHO Rubella fact sheet (Jul 2026:
   rash in 50–80%; up to 90% chance of passing to fetus early in pregnancy; ~100,000 CRS births a year; 17,865 cases reported 2022,
   97% fewer than 2000; highest in African and SE Asian regions; single dose > 95% long-lasting immunity). CDC Rubella clinical
   overview (Jul 2024: incubation average 17 days, range 12–23; 25–50% asymptomatic; rash face then body, median 3 days; lymph
   nodes post-auricular/suboccipital; arthralgia/arthritis up to 70% of adult women; encephalitis ~1 in 6,000; infectious 7 days
   before to 7 days after rash; RT-PCR and IgM; isolate 7 days after rash onset) and CDC Rubella in pregnancy (Jul 2025: highest
   risk first 12 weeks; avoid pregnancy for 4 weeks after MMR; MMR contraindicated in pregnancy; postpartum vaccination). Merck
   Manual Professional Rubella (Oct 2026: 1 dose 93–97%, 2 doses ~100%; immune globulin post-exposure not routine; exclusion of
   non-immune contacts 23 days in outbreaks) and Congenital Rubella (May 2026: cataract, deafness, PDA, pulmonary stenosis,
   microcephaly, growth restriction, hepatosplenomegaly, blueberry-muffin purpura, later diabetes; infant diagnosis — IgM, RT-PCR,
   persisting IgG at 6–12 months; infants shed virus for months). */
registerPage({
id: "rubella",
title: "Rubella (German Measles) and Congenital Rubella Syndrome",
subtitle: "A mild 3-day rash illness in children — but a devastating infection in early pregnancy, when the virus can cause deafness, cataracts, heart defects and brain damage in the baby (congenital rubella syndrome). Two doses of MMR vaccine almost abolish it, and checking that every girl and woman is immune before pregnancy is the whole point.",
age: "Children and young adults; the danger is to the fetus in the first 12 weeks", specs: ["paeds", "obg", "medicine"],
keywords: ["rubella", "german measles", "three day measles", "congenital rubella syndrome", "CRS", "MMR", "MR vaccine", "rash in pregnancy", "post-auricular lymph nodes", "Forchheimer spots", "blueberry muffin baby", "congenital cataract", "congenital deafness", "rubella IgM"],
related: ["measles-child", "immunisation-schedule", "antenatal-care", "rash-approach", "cataract", "hearing-loss", "chd-child", "roseola-fifth-disease"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">If a pregnant woman has a rash or contact with rubella, act the same day: check immunity, test, and counsel — the first 12 weeks carry the highest risk to the baby (CDC).${r(3)}</p>
<div class="glance">
<div><h4>Illness</h4><p>Low fever, fine pink rash face → body for ~3 days, nodes behind the ears (STG; CDC).</p></div>
<div><h4>Silent</h4><p>25–50% have no symptoms (CDC).</p></div>
<div><h4>Infectious</h4><p>7 days before to 7 days after rash (CDC).</p></div>
<div><h4>Pregnancy</h4><p>Up to 90% passes to fetus early in pregnancy (WHO).</p></div>
<div><h4>Diagnose</h4><p>IgM serology and throat-swab RT-PCR (STG; CDC).</p></div>
<div><h4>Prevent</h4><p>MMR: 1 dose 93–97%, 2 doses ~100% (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG §8.5.5 covers rubella: diagnosis by serology and throat-swab RT-PCR, analgesics for arthritis, and active immunisation. MMR vaccine is on the NEML and in the national schedule. Report suspected rubella and CRS to the surveillance system — every case matters for elimination. Check rubella immunity (vaccine record) in girls and women of child-bearing age.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Virus", "Rubella virus; spread by droplets (STG)"],
["Incubation", "Average 17 days (12–23) (CDC); 2–3 weeks (STG)"],
["Infectious period", "7 days before to 7 days after rash (CDC); most infectious 1–5 days after rash (WHO)"],
["Burden", "~100,000 CRS births a year worldwide; highest in African and SE Asian regions (WHO)"],
["Trend", "17,865 cases reported in 2022, 97% fewer than in 2000 (WHO)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Rubella", [F.s("Droplet infection"), F.a, F.e("Viraemia; nodes enlarge"), F.a, F.b([["Child/adult", F.ok("Rash, arthralgia — recovers")], ["Early pregnancy", F.e("Placenta → fetal organ damage (CRS)")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "WHO", "CDC", "Merck", "This guide"], [
["Most infectious", "1–5 days after rash", "7 days before to 7 after", "7 before to 7 after", "Isolate 7 days after rash onset"],
["Rash duration", "1–3 days", "Median 3 days", "~3 days", "About 3 days"],
["Vaccine efficacy", "1 dose > 95%", "Not stated", "1 dose 93–97%, 2 ~100%", "Give 2 doses (MMR schedule)"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Prodrome", "Malaise, low fever (STG); conjunctival congestion (STG)"],
["Lymph nodes", "Post-auricular, posterior cervical, suboccipital (STG; CDC)"],
["Rash", "Fine pink maculopapular, face then body, ~3 days (CDC); present in 50–80% (WHO)"],
["Forchheimer spots", "Petechiae on soft palate (STG)"],
["Arthralgia/arthritis", "Up to 70% of adult women (CDC)"],
["Rare", "Encephalitis ~1 in 6,000; thrombocytopenia (CDC)"]])}
<h4>Congenital rubella syndrome (Merck)</h4>
${tbl(["System", "Features"], [
["Eye", "Cataract, glaucoma, retinopathy"],
["Ear", "Sensorineural deafness"],
["Heart", "PDA, pulmonary artery stenosis"],
["Brain", "Microcephaly, developmental delay"],
["Other", "Growth restriction, hepatosplenomegaly, blueberry-muffin purpura; later diabetes"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Measles", "High fever, cough, coryza, conjunctivitis, Koplik spots"],
["Parvovirus B19", "Slapped cheek; also risky in pregnancy"],
["Roseola", "High fever first, rash after fever falls"],
["Dengue", "Severe aches, low platelets"],
["Drug rash", "New medicine"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Rubella IgM", "Confirms recent infection; false positives occur — confirm in pregnancy (CDC)"],
["Throat/nasal swab RT-PCR (± urine)", "Best in first days of rash (STG; CDC)"],
["Paired IgG", "4-fold rise confirms (CDC)"],
["Pregnant contact", "IgG immunity check same day; repeat serology if non-immune (CDC)"],
["Infant (CRS)", "IgM, RT-PCR; IgG persisting at 6–12 months (Merck)"]])}
` },

{ id: "staging", title: "Rubella in pregnancy check", html: `
<p>Enter the weeks of pregnancy at exposure or rash, the woman's immune status and test results. The tool gives fetal risk band, the next tests and counselling points, using CDC/WHO/Merck statements only.</p>
<div class="calc" data-calc="rubellapreg"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Supportive: rest, fluids, ${dr("paracetamol")} for fever; analgesic for arthritis (STG).${r(1)}</li>
<li><b>Isolate</b> for 7 days after rash onset — away from school, work and pregnant women (CDC).</li>
<li><b>Pregnant woman with rash or exposure</b>: check immunity and test; refer to obstetrics for counselling (CDC).</li>
<li>Immune globulin after exposure is not routinely recommended (Merck).</li>
<li><b>Notify</b> suspected rubella and CRS.</li>
<li><b>Outbreak</b>: exclude non-immune contacts for 23 days; vaccinate (Merck).</li>
<li><b>CRS infant</b>: eye, hearing and heart assessment; isolate — infants shed virus for months (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines and vaccine", html: `${tbl(["Item", "Use", "Notes"], [
["MMR vaccine", "Routine schedule; non-immune women before pregnancy or postpartum", "NEML; live — not in pregnancy or immunodeficiency; avoid pregnancy for 4 weeks after (CDC)"],
[dr("paracetamol"), "Fever, pain", "Weight-based"],
[dr("ibuprofen"), "Arthritis", "Not in late pregnancy"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy < 12 weeks", "Highest fetal risk (CDC)"],
["Women of child-bearing age", "Check vaccine record; MMR if not immune and not pregnant"],
["Postpartum", "Vaccinate non-immune women (CDC)"],
["Health workers", "Check immunity; vaccinate if not immune"],
["Immunodeficiency", "MMR contraindicated"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman 8 weeks pregnant, sister has rubella", "Check IgG immunity today; if non-immune, follow-up serology; counsel (CDC)"],
["Positive IgM at booking, no illness", "May be false positive — confirm with specialist tests"],
["MMR given, then pregnancy found", "Vaccine contraindicated in pregnancy (CDC); counsel and refer — no source here gives a fetal risk figure"],
["Baby with cataracts and deafness", "Test for CRS; isolate; notify"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Congenital rubella syndrome", "Highest risk in first 12 weeks (CDC)"],
["Arthritis", "Adult women (CDC)"],
["Encephalitis", "~1 in 6,000 (CDC)"],
["Thrombocytopenia", "Rare (CDC)"],
["Miscarriage, stillbirth", "Early pregnancy infection (WHO)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>CRS babies need repeated eye, hearing, heart and development checks, and later screening for diabetes (Merck). After the illness, make sure the family's MMR doses are complete.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Rubella rash", src: "images/rubella-rash.jpg", mod: "Clinical photograph", ctx: "Child with rubella", loc: "Back", find: "Fine, pink, spotty (maculopapular) rash spread over the back", interp: "Typical rubella rash: mild, pink, spreads from face to body and lasts about 3 days (CDC)", by: "CDC Public Health Image Library", page: "https://commons.wikimedia.org/wiki/File:Rash_of_rubella_on_skin_of_child%27s_back.JPG", lic: "Public domain" })}
${fig({ title: "Cataracts from congenital rubella syndrome", src: "images/crs-cataract.jpg", mod: "Clinical photograph", ctx: "Infant with CRS (CDC PHIL 4284)", loc: "Both eyes", find: "White, cloudy pupils in both eyes", interp: "Bilateral cataracts are a classic CRS sign — test for CRS and check hearing and heart (Merck)", by: "CDC Public Health Image Library (PHIL 4284)", page: "https://commons.wikimedia.org/wiki/File:Cataracts_due_to_Congenital_Rubella_Syndrome_(CRS)_PHIL_4284_lores.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rash in a pregnant woman or exposure", [F.e("Vaccine record; IgG and IgM; swab RT-PCR if rash"), F.a, F.d("Immune before exposure?"), F.a, F.b([["Yes", F.ok("Reassure; routine care")], ["No / unknown", F.e("Repeat serology; obstetric referral")]]), F.a, F.d("Infection confirmed, < 12 weeks?"), F.a, F.e("Counsel on high CRS risk; notify")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling every pink rash 'viral'", "Rubella in pregnancy missed", "Ask about pregnant contacts"],
["Trusting one IgM result", "False positives (CDC)", "Confirm"],
["Giving MMR in pregnancy", "Contraindicated", "Ask about pregnancy first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic lymph nodes in rubella?", "Post-auricular and suboccipital (CDC; STG).")}
${qa("Intern/MO", "How long to isolate?", "7 days after rash onset (CDC).")}
${qa("Specialist", "Classic CRS triad?", "Cataract, deafness, congenital heart disease (PDA/pulmonary stenosis) (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §8.5.5 Rubella. National Essential Medicines List 2025.</li>
<li id="ref-2">World Health Organization. Rubella — fact sheet. Jul 2026. <a href="https://www.who.int/news-room/fact-sheets/detail/rubella" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-3">Centers for Disease Control and Prevention. Clinical overview of rubella (Jul 2024) and Rubella and pregnancy (Jul 2025). <a href="https://www.cdc.gov/rubella/hcp/clinical-overview/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-4">Merck Manual Professional. Rubella (Oct 2026) and Congenital Rubella (May 2026). <a href="https://www.merckmanuals.com/professional/pediatrics/miscellaneous-viral-infections-in-infants-and-children/rubella" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read directly</span>", "§8.5.5; MMR"],
["WHO", "<span class='pass'>Read directly</span>", "Jul 2026"],
["CDC", "<span class='pass'>Read directly</span>", "2024, 2025"],
["Merck", "<span class='pass'>Read directly</span>", "2026"],
["Calculator", "<span class='pass'>Tested</span>", "rubellapreg"]], "qc")}` }
]
});
