/* Hereditary spherocytosis — NEW (batch N-186, 22 Dec 2026). Related: haemolytic-anaemia, neojaundice-child, splenectomy-asplenia, gallstones-adult, anaemia-child, roseola-fifth-disease, peripheral-blood-film, splenomegaly-approach, anaemia-adult. Sources (search summaries): Bolton-Maggs PHB, et al. BCSH guidelines for diagnosis and management of hereditary spherocytosis (2011 update; Gloucestershire NHS PDF; PubMed 15287938 2004): EMA binding test validated; cryohaemolysis and EMA binding recommended screening (1A); membrane gel electrophoresis for atypical cases; genetic testing not needed for diagnosis; mild HS can be managed without folate and does not require splenectomy; moderate/severe likely benefit from splenectomy after age 6 with infection counselling; pneumococcal, Hib, meningococcal vaccination before. BMJ Best Practice, AMBOSS, NORD: folate supplementation, ultrasound for gallstones, haemolytic/aplastic/megaloblastic crises. Severity classification by Hb, reticulocytes, bilirubin; partial splenectomy in young; cholecystectomy with splenectomy if stones; lifelong antibiotic prophylaxis debate; neonatal exchange transfusion; parvovirus — transfusion; DAT negative; autosomal recessive ~25% recalled, marked. Calculator: hscheck. */
registerPage({
id: "hereditary-spherocytosis",
title: "Hereditary spherocytosis",
subtitle: "Hereditary spherocytosis is the commonest inherited red cell membrane disorder (about 1 in 2,000 in northern Europeans, seen worldwide). It is usually autosomal dominant, from ankyrin, band 3, spectrin or protein 4.2 defects. Spherical, rigid red cells are destroyed in the spleen, causing haemolytic anaemia, jaundice (including neonatal), splenomegaly and pigment gallstones. Aplastic crises occur with parvovirus B19. Diagnose from family history, spherocytes, a raised MCHC and reticulocytes, and a negative DAT, confirmed by the EMA binding test. Severity guides care: mild disease needs no splenectomy, while moderate–severe disease may benefit from splenectomy after age 6 with vaccination.",
age: "Any age; often neonatal jaundice or childhood", specs: ["paeds","medicine"],
keywords: ["hereditary spherocytosis","HS","spherocytes","EMA binding test","osmotic fragility","haemolytic anaemia inherited","splenectomy","pigment gallstones","parvovirus aplastic crisis","raised MCHC","neonatal jaundice haemolysis","red cell membrane disorder"],
related: ["haemolytic-anaemia","neojaundice-child","splenectomy-asplenia","gallstones-adult","anaemia-child","roseola-fifth-disease","peripheral-blood-film","splenomegaly-approach","anaemia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">EMA binding test validated for diagnosis;${r(1)} mild HS: no splenectomy;${r(1)} moderate–severe: splenectomy after age 6 with vaccination.${r(1)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Family history.</p></div>
<div><h4>Film</h4><p>Spherocytes.</p></div>
<div><h4>Labs</h4><p>MCHC ↑, retics ↑, DAT −.</p></div>
<div><h4>Confirm</h4><p>EMA test.</p></div>
<div><h4>Crisis</h4><p>Parvovirus.</p></div>
<div><h4>Spleen</h4><p>If moderate–severe.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In a jaundiced child with anaemia, splenomegaly and a family history, ask for a blood film and DAT at JDWNRH; folic acid and gallstone ultrasound are simple, available steps ${LB.loc()}. Before any splenectomy ensure pneumococcal, Hib and meningococcal vaccines and teach fever action ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most cases mild to moderate; ~25% recessive/de novo with no family history ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Membrane protein deficiency → loss of membrane surface → spherocytes → splenic trapping and destruction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Total vs partial splenectomy; lifelong antibiotic prophylaxis after splenectomy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Neonatal jaundice (may need phototherapy/exchange), pallor, intermittent jaundice, splenomegaly, gallstones (biliary colic), fatigue; crises — haemolytic (infection), aplastic (parvovirus B19), megaloblastic (folate deficiency).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Autoimmune haemolytic anaemia (DAT positive), ABO haemolytic disease of newborn, G6PD deficiency, other membranopathies, thalassaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC (raised MCHC), reticulocytes, film (spherocytes), bilirubin, LDH, DAT negative.${r(1)}</li><li>EMA binding (flow cytometry) or cryohaemolysis; gel electrophoresis if atypical.${r(1)}</li><li>Gallbladder ultrasound; family studies.</li></ul>
` },

{ id: "staging", title: "HS severity tool", html: `
<p>Enter values: the tool estimates severity and management.</p>
<div class="calc" data-calc="hscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Mild: observation; folate not essential.${r(1)}</li><li>Moderate–severe: folic acid; transfusion for crises; splenectomy (partial in younger) after age 6 with vaccination and counselling.${r(1)}</li><li>Gallstones: cholecystectomy (consider with splenectomy).${r(2)}</li><li>Parvovirus aplastic crisis: transfusion; check siblings.</li><li>Post-splenectomy: vaccines, antibiotic prophylaxis/standby, fever plan.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("folic_acid")}; penicillin V prophylaxis (plain text) after splenectomy; vaccines per schedule.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: monitor bilirubin and Hb closely for weeks (late anaemia).</li><li>Pregnancy: anaemia may worsen; folic acid.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child with HS, fever and Hb 45, retics near zero", "Parvovirus aplastic crisis — transfuse"],["Teen with HS and biliary colic", "Ultrasound; cholecystectomy"],["Splenectomised adult with fever", "Emergency antibiotics — OPSI risk"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aplastic crisis, gallstones/cholecystitis, growth delay (severe), iron overload (transfused), overwhelming post-splenectomy infection, thrombosis post-splenectomy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb, growth, spleen size, gallstone surveillance (ultrasound every few years).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Haemolysis with spherocytes", [F.s("DAT"), F.a, F.d("DAT negative?"), F.b([["Yes", F.e("EMA test, family history → HS severity plan")], ["No", F.e("Autoimmune haemolysis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No DAT before labelling HS", "Missed AIHA", "DAT"],["Splenectomy under 6", "OPSI risk", "Delay if possible"],["Ignoring parvovirus in sick HS child", "Severe anaemia", "Retics, transfuse"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "Usually autosomal dominant.")}
${qa("Intern/MO", "Confirmatory test?", "EMA binding test.")}
${qa("Specialist", "Splenectomy timing?", "After age 6 in moderate–severe disease, with vaccination.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BCSH. Guidelines for the diagnosis and management of hereditary spherocytosis (via search summary). <a href="https://www.gloshospitals.nhs.uk/documents/1896/BCSH_Guidelines_for_Hereditary_Spherocytosis.pdf" target="_blank" rel="noopener">BCSH</a></li>
<li id="ref-2">BMJ Best Practice. Hereditary spherocytosis (via search summary). <a href="https://bestpractice.bmj.com/topics/en-gb/1143" target="_blank" rel="noopener">BMJ</a></li>
<li id="ref-3">Bolton-Maggs PHB, et al. HS guidelines 2004 (PubMed 15287938) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/15287938/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["EMA test, splenectomy indications, vaccines", "<span class='warn'>Search summary</span>", "BCSH"],["Severity classes, crises management", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hscheck"]], "qc")}
` }
]
});
