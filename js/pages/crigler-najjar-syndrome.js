/* Crigler–Najjar syndrome — NEW (batch N-405, 22 Dec 2026). Related: gilbert-syndrome, neojaundice-child, liver-transplant-recipient, jaundice-adult-approach, dubin-johnson-syndrome, cerebral-palsy, haemolytic-anaemia, gallstones-adult, genetic-counselling, abnormal-lfts. Sources (search summaries): Scoping review 2024 (PMC11508002/PubMed 39456788 — types, phototherapy hours, transplant, gene therapy, hepatocyte transplant); PMC7909716, PMC8411811 (UGT1A1 activity levels, phenobarbital inducibility, cohort transplant outcomes); van der Veere et al. registry 1996 / Jansen 1999 review (PubMed 10603107 — bilirubin < 350 µmol/L, 26% brain damage); MedlinePlus; IJMS 2024. Inheritance, bilirubin ranges, crisis triggers, displacing drugs, exchange transfusion, adjuncts, phototherapy waning, gallstones and phenobarbital trial recalled, marked. Calculator: cnscalc. */
registerPage({
id: "crigler-najjar-syndrome",
title: "Crigler–Najjar syndrome",
subtitle: "Reviews and registry (via search summary): inherited unconjugated hyperbilirubinaemia from UGT1A1 variants; type 1 — no enzyme activity, no response to phenobarbital, bile with only traces of conjugates; type 2 — about 4–10% activity, phenobarbital induces UGT1A1 and lowers bilirubin; Gilbert syndrome is the mild end (20–30% activity); daily phototherapy is the mainstay in type 1 (severe disease often needs 7 or more hours of high-intensity phototherapy daily); keep bilirubin below about 350 µmol/L before transplant; liver transplantation cures type 1 (normalised bilirubin, ended phototherapy in a cohort); registry of 57 type 1 patients — 26% had brain damage (kernicterus); type 2 little or no kernicterus risk; gene therapy and hepatocyte transplantation emerging. Recalled: autosomal recessive; type 1 presents in first days of life with severe jaundice (bilirubin often over 340–850 µmol/L); type 2 bilirubin usually 100–350 µmol/L; triggers of crises — infection, fasting, surgery, drugs displacing bilirubin (ceftriaxone, sulfonamides, aspirin in neonates); exchange transfusion for acute crises; calcium phosphate/orlistat adjuncts; phototherapy becomes less effective with age (thicker skin, less surface area); pigment gallstones; normal liver tests otherwise; phenobarbital trial (2–3 weeks) to distinguish types.",
age: "Neonates and children (type 1); any age (type 2)", specs: ["paeds","neo","gi"],
keywords: ["crigler najjar","crigler-najjar syndrome","ugt1a1 deficiency","severe unconjugated hyperbilirubinaemia","persistent neonatal jaundice phototherapy","kernicterus genetic","phenobarbital jaundice test","congenital non haemolytic jaundice"],
related: ["gilbert-syndrome","neojaundice-child","liver-transplant-recipient","jaundice-adult-approach","dubin-johnson-syndrome","cerebral-palsy","haemolytic-anaemia","gallstones-adult","genetic-counselling","abnormal-lfts"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn with very high, persistent unconjugated (indirect) jaundice without haemolysis, needing phototherapy beyond the first weeks, may have Crigler–Najjar syndrome; a 2–3-week phenobarbital trial separates type 2 (bilirubin falls) from type 1 (no response); type 1 needs long daily phototherapy, urgent treatment of crises (infection, fasting) and early liver transplant to prevent kernicterus, while type 2 is usually controlled with phenobarbital.${r(1,2)}</p>
<div class="glance">
<div><h4>Bilirubin</h4><p>Unconjugated.</p></div>
<div><h4>Gene</h4><p>UGT1A1.</p></div>
<div><h4>Test</h4><p>Phenobarbital trial.</p></div>
<div><h4>Type 1</h4><p>Phototherapy, LT.</p></div>
<div><h4>Type 2</h4><p>Phenobarbital.</p></div>
<div><h4>Danger</h4><p>Kernicterus.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, infants with persistent high indirect jaundice despite phototherapy and no haemolysis should be referred to JDWNRH NICU; families may need home phototherapy units; liver transplant and genetic testing require referral abroad; ${dr("phenobarbital")} trial can be started on specialist advice ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare (about 1 per million births); higher with consanguinity (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Absent (type 1) or reduced (type 2) bilirubin-UDP-glucuronosyltransferase prevents bilirubin conjugation; unconjugated bilirubin crosses the blood–brain barrier and damages basal ganglia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of transplant and role of gene therapy are evolving.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Type 1: severe jaundice from first days, kernicterus risk lifelong.</li><li>Type 2: milder jaundice, often noticed in childhood; crises with illness.</li><li>Normal liver enzymes, no haemolysis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Haemolytic disease", "Anaemia, reticulocytes, DAT positive"],["Gilbert syndrome", "Mild, fasting-related, bilirubin < 85"],["Breast milk jaundice", "Well baby, resolves"],["Hypothyroidism", "TSH raised"],["Dubin–Johnson/Rotor", "Conjugated bilirubin"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Total and conjugated bilirubin, haemolysis screen, thyroid function, liver tests.</li><li>Phenobarbital trial response; UGT1A1 genetic testing.</li></ul>
` },

{ id: "staging", title: "Crigler–Najjar tool", html: `
<p>Enter bilirubin values: the tool suggests type and urgency.</p>
<div class="calc" data-calc="cnscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Type 1: 10–12 h/day high-intensity phototherapy; keep bilirubin under about 350 µmol/L; liver transplant.${r(1,2)}</li><li>Crisis: intensive phototherapy, treat trigger, exchange transfusion if neurological signs or very high levels.</li><li>Type 2: ${dr("phenobarbital")}; phototherapy during illness.</li><li>Avoid bilirubin-displacing drugs (e.g. ceftriaxone in neonates, sulfonamides).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Phenobarbital: sedation, check levels; adjuncts (calcium phosphate, orlistat) in some centres.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: phototherapy less effective — transplant planning.</li><li>Pregnancy (type 2): fetal bilirubin risk — specialist care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Type 1 child with fever and rising bilirubin", "Urgent intensive phototherapy, treat infection"],["Lethargy, high-pitched cry in jaundiced infant", "Exchange transfusion"],["Teen not adhering to phototherapy", "Transplant evaluation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Kernicterus, hearing loss, choreoathetosis, death; pigment gallstones.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular bilirubin, neurodevelopment, hearing; transplant team.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent unconjugated jaundice, no haemolysis", [F.s("Exclude haemolysis, thyroid; phenobarbital trial"), F.a, F.d("Bilirubin falls > 25%?"), F.b([["Yes", F.e("Type 2: phenobarbital")], ["No", F.e("Type 1: phototherapy, transplant")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping phototherapy too soon", "Kernicterus", "Daily phototherapy in type 1"],["Ceftriaxone in jaundiced neonate", "Bilirubin displacement", "Avoid"],["Missing crises", "Brain injury", "Urgent review with illness"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene?", "UGT1A1.")}
${qa("Intern/MO", "Test separating types?", "Phenobarbital response.")}
${qa("Specialist", "Definitive treatment of type 1?", "Liver transplantation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Therapeutic options for Crigler–Najjar syndrome: scoping review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11508002/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Diagnosis and management of Crigler–Najjar syndrome (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/10603107/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, phenobarbital, phototherapy, transplant, kernicterus", "<span class='warn'>Search summary</span>", "Reviews/registry"],["Bilirubin ranges, crisis triggers, adjuncts", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cnscalc"]], "qc")}
` }
]
});
