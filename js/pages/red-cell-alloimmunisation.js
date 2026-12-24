/* Red cell alloimmunisation in pregnancy (haemolytic disease of the fetus and newborn) — NEW (batch N-303, 22 Dec 2026). Related: antenatal-care, prenatal-screening, neonatal-anaemia, neojaundice-child, non-immune-hydrops, transfusion-reactions, stillbirth, fetal-growth-restriction, miscarriage-preg, neonatal-thrombocytopenia. Sources (search summaries): Moise KJ. Management of red cell alloimmunization in pregnancy (Obstet Gynecol 2024, PubMed 39146538 — routine antibody screen at first visit; IUT mainstay); Dodd/Birmingham UOG 2017 and TOG review (MCA-PSV > 1.5 MoM; 70% invasive tests avoided; post-IUT thresholds 1.69 MoM; reduced reliability after ≥ 2 IUTs); PMC6794826 / PMC5024842 (serial MCA protocols). Antibody specifics, critical titres, cffDNA, delivery timing, neonatal care recalled (RCOG Green-top 65, BSH 2016), marked. Calculator: hdfncalc. */
registerPage({
id: "red-cell-alloimmunisation",
title: "Red cell alloimmunisation in pregnancy (haemolytic disease of the fetus and newborn)",
subtitle: "Maternal IgG antibodies to fetal red cell antigens cross the placenta and cause fetal haemolysis, anaemia, hydrops and neonatal jaundice. Antibodies: Anti-D: commonest serious cause, though much reduced by anti-D prophylaxis; Anti-c: can be severe; Anti-Kell: suppresses erythropoiesis, so titres correlate poorly; refer at any titre (recalled); Anti-E, anti-Fya and others: usually milder; Anti-Lewis and anti-I: IgM, clinically insignificant; Screening (via search summary): blood group and antibody screen at booking for all women, repeated at 28 weeks (recalled). Assessment (recalled except where marked): Antibody titre or quantification; critical titre about 1:16 for anti-D (quantification over 4 IU/mL; over 15 IU/mL high risk); Paternal genotype, or cell-free fetal DNA for fetal RHD, K or c status; Fetal anaemia surveillance: middle cerebral artery peak systolic velocity (MCA-PSV) every 1–2 weeks. MCA-PSV over 1.5 MoM predicts moderate to severe anaemia and avoids invasive testing in about 70% (via search summary). Thresholds are less reliable after 2 or more transfusions; Treatment (via search summary): intrauterine transfusion (IUT) via ultrasound-guided cordocentesis at a fetal medicine centre. Delivery is planned around 34–37 weeks (recalled). IVIG or plasma exchange for early severe disease is specialist practice (recalled). Neonate (recalled): cord blood Hb, bilirubin and DAT; phototherapy; exchange transfusion; IVIG; late anaemia up to 3 months (top-up transfusion). Prevention: anti-D immunoglobulin for RhD-negative women after sensitising events and routinely antenatally (own page).",
age: "Pregnant women and neonates", specs: ["obg","neo"],
keywords: ["red cell alloimmunisation pregnancy","haemolytic disease of the fetus and newborn HDFN","anti-D anti-c anti-Kell antibodies","antibody screen booking 28 weeks","critical titre anti-D","MCA peak systolic velocity 1.5 MoM","fetal anaemia hydrops","intrauterine transfusion cordocentesis","cell-free fetal DNA RHD genotyping","neonatal jaundice exchange transfusion","late anaemia after IUT","Kell suppression erythropoiesis"],
related: ["antenatal-care","prenatal-screening","neonatal-anaemia","neojaundice-child","non-immune-hydrops","transfusion-reactions","stillbirth","fetal-growth-restriction","miscarriage-preg","neonatal-thrombocytopenia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Every pregnant woman needs a booking antibody screen — if clinically significant antibodies (anti-D, anti-c, anti-Kell) are found, measure titres/quantification, determine fetal antigen status (cell-free DNA or paternal typing), refer early (anti-Kell at any level), and monitor MCA-PSV every 1–2 weeks once above threshold; MCA-PSV over 1.5 MoM signals moderate–severe anaemia needing intrauterine transfusion at a fetal medicine centre.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Screen</h4><p>Booking + 28 wk.</p></div>
<div><h4>Antibodies</h4><p>D, c, Kell.</p></div>
<div><h4>Monitor</h4><p>MCA-PSV.</p></div>
<div><h4>Threshold</h4><p>&gt; 1.5 MoM.</p></div>
<div><h4>Treat</h4><p>IUT.</p></div>
<div><h4>Newborn</h4><p>Jaundice, late anaemia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, RhD-negative prevalence is low but alloimmunisation still occurs; antibody screening and anti-D are available at JDWNRH — IUT is not available, so refer sensitised women with rising MCA-PSV early to fetal medicine centres abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Preventable cause of fetal loss ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fetomaternal haemorrhage → maternal sensitisation → IgG crosses placenta → haemolysis (or erythroid suppression with Kell).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Titre thresholds; post-IUT MCA cut-offs.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually none in mother; fetal hydrops on scan; neonatal jaundice/anaemia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Non-immune hydrops, parvovirus anaemia, fetomaternal haemorrhage, alpha-thalassaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Antibody screen/titre, cffDNA, MCA Doppler, fetal blood sampling at IUT, neonatal DAT, bilirubin.</li></ul>
` },

{ id: "staging", title: "HDFN risk tool", html: `
<p>Enter results: the tool suggests monitoring and referral.</p>
<div class="calc" data-calc="hdfncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surveillance, IUT, timed delivery, neonatal care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Anti-D immunoglobulin (prevention); ${dr("ivig")} (neonatal/fetal specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Previous affected pregnancy: earlier, more severe disease.</li><li>Neonates after IUT: weekly Hb for late anaemia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Anti-Kell 1:4 at booking", "Refer fetal medicine now"],["Anti-D 1:64, fetus RHD positive", "MCA-PSV weekly from 16–18 weeks"],["MCA-PSV 1.6 MoM at 26 weeks", "IUT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hydrops, fetal death, kernicterus, IUT complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neonatal Hb for 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Antibody detected at booking", [F.s("Clinically significant? fetus antigen positive?"), F.a, F.d("Above critical titre (or Kell)?"), F.b([["Yes", F.e("Fetal medicine: MCA-PSV, IUT if > 1.5 MoM")], ["No", F.e("Repeat titres every 4 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on Kell titre", "Missed anaemia", "Refer any titre"],["No paternal/cffDNA testing", "Unneeded monitoring", "Test fetus"],["Forgetting late neonatal anaemia", "Severe anaemia", "Weekly Hb"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest significant antibody?", "Anti-D.")}
${qa("Intern/MO", "Fetal anaemia test?", "MCA-PSV Doppler.")}
${qa("Specialist", "MCA threshold for anaemia?", "> 1.5 MoM.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Moise KJ. Red cell alloimmunization (Obstet Gynecol 2024) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39146538/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Fetal MCA Doppler and IUT timing (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6794826/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">RCOG Green-top 65 (recalled). <a href="https://www.rcog.org.uk/" target="_blank" rel="noopener">RCOG</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Screening, MCA-PSV, IUT", "<span class='warn'>Search summary</span>", "Reviews"],["Titres, cffDNA, neonatal", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hdfncalc"]], "qc")}
` }
]
});
