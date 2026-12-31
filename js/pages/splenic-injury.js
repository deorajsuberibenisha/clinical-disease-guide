/* Splenic injury — NEW (batch N-378, 22 Dec 2026). Related: abdominal-trauma, splenectomy-asplenia, trauma-adult, trauma-child, shock-adult, transfusion-adult, rib-fractures, infectious-mononucleosis, abdominal-compartment-syndrome, diaphragmatic-injury. Sources (search summaries): WSES splenic trauma classification and guidelines 2017 (PMC5562999 — NOM, contraindications, CT features not predictive, paediatric blush); WSES 2022 consensus (PubMed 36224617 — angioembolisation adjunct, splenectomy if NOM/AE fails); CU Anschutz spleen trauma protocol 2018 (vaccination ≥ 14 days). Kehr sign, AAST grades, monitoring, children, activity restriction, asplenia care recalled, marked. Calculator: splcalc. */
registerPage({
id: "splenic-injury",
title: "Splenic injury",
subtitle: "WSES 2017 classification and guideline, 2022 consensus (via search summary): non-operative management (NOM) is the norm in haemodynamically stable patients (85–90%), including high-grade injuries; splenic angioembolisation is an effective adjunct reducing NOM failure in stable high-grade injuries; in adults CT grade, free fluid, contrast blush and pseudoaneurysm do not by themselves predict NOM failure; in children contrast blush is not an absolute indication for splenectomy or embolisation; NOM contraindicated with peritonitis, bowel evisceration, impalement or other laparotomy indications; operate for instability; splenectomy if NOM/AE fails with instability, falling haematocrit or ongoing transfusion; vaccinate against encapsulated organisms (pneumococcus, meningococcus, Hib) from 14 days after splenectomy (protocol). Recalled: commonest solid organ injury in blunt trauma; left upper quadrant pain, left shoulder tip pain (Kehr sign), left lower rib fractures; FAST in unstable, CT with contrast in stable; AAST grades I–V; NOM needs monitoring capability, serial Hb and exam, theatre available; children — NOM almost always; delayed rupture; avoid contact sports for weeks–months; infectious mononucleosis spleen rupture risk; post-splenectomy — vaccines, antibiotic prophylaxis, standby amoxicillin;",
age: "Children and adults", specs: ["surg","emerg","paeds"],
keywords: ["splenic injury","ruptured spleen","spleen trauma","splenic laceration","Kehr sign","splenic embolisation","non-operative management spleen","AAST spleen grade","delayed splenic rupture","post-splenectomy vaccination"],
related: ["abdominal-trauma","splenectomy-asplenia","trauma-adult","trauma-child","shock-adult","transfusion-adult","rib-fractures","infectious-mononucleosis","abdominal-compartment-syndrome","diaphragmatic-injury"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">The spleen is the organ most often injured in blunt abdominal trauma — suspect it with left upper abdominal pain, left shoulder tip pain, left lower rib fractures or unexplained shock; unstable patients with free fluid on FAST go to theatre, while most stable patients (including children and many high-grade injuries) are managed without surgery, with close monitoring, embolisation where needed, and vaccination if the spleen is removed or fully embolised.${r(1,2)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>LUQ, Kehr sign.</p></div>
<div><h4>Unstable</h4><p>FAST, theatre.</p></div>
<div><h4>Stable</h4><p>CT, NOM.</p></div>
<div><h4>Adjunct</h4><p>Embolisation.</p></div>
<div><h4>Children</h4><p>NOM.</p></div>
<div><h4>Splenectomy</h4><p>Vaccines.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, NOM requires a hospital with CT, blood bank and a surgeon ready to operate; at smaller centres stabilise and refer early, and angioembolisation may not be available — splenectomy remains the fallback ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Present in about a third to half of blunt abdominal solid-organ injuries (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Friable vascular organ; capsular tears bleed; subcapsular haematoma may rupture later.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Indications for prophylactic angioembolisation by CT findings.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>LUQ pain, tenderness, left shoulder pain.</li><li>Tachycardia, hypotension; abdominal distension.</li><li>Left lower rib fractures.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Liver, kidney, pancreas injury; diaphragmatic injury; retroperitoneal haematoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FAST (unstable); contrast CT (stable).</li><li>FBC, crossmatch, coagulation, lactate.</li><li>Serial Hb.</li></ul>
` },

{ id: "staging", title: "Spleen tool", html: `
<p>Enter findings: the tool suggests a management pathway.</p>
<div class="calc" data-calc="splcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ATLS resuscitation; balanced transfusion; tranexamic acid early.${r(1,2)}</li><li>Unstable: laparotomy/splenectomy.</li><li>Stable: NOM — monitored bed, serial exam and Hb, bed rest short.</li><li>Angioembolisation for blush/pseudoaneurysm or high grade (adults).</li><li>Vaccinate after splenectomy or total embolisation; prophylactic antibiotics.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tranexamic_acid")}; ${dr("amoxicillin")} prophylaxis after splenectomy.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: NOM in nearly all.</li><li>Elderly/anticoagulated: higher NOM failure.</li><li>Mononucleosis: no contact sport 3–4 weeks.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stable grade IV with blush", "Angioembolisation, monitor"],["Hb falling on NOM", "Repeat CT/AE or splenectomy"],["Hypotensive, positive FAST", "Laparotomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Delayed rupture, abscess, OPSI after splenectomy, pancreatic injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Activity restriction (weeks–months by grade); vaccination; asplenia card.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected splenic injury", [F.s("Resuscitate"), F.a, F.d("Haemodynamically stable?"), F.b([["Yes", F.e("CT; NOM ± embolisation")], ["No", F.e("FAST, laparotomy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["CT in unstable patient", "Death in scanner", "Theatre"],["NOM without theatre available", "Unsafe failure", "Refer"],["Forgetting vaccines", "OPSI", "Asplenia bundle"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Kehr sign?", "Left shoulder tip pain from diaphragmatic irritation.")}
${qa("Intern/MO", "Management in stable patient?", "Non-operative management with monitoring.")}
${qa("Specialist", "Adjunct to NOM for high-grade injuries?", "Splenic angioembolisation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WSES splenic trauma guidelines (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5562999/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">WSES 2022 consensus on splenic injury (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36224617/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NOM, AE, splenectomy indications", "<span class='warn'>Search summary</span>", "WSES"],["Signs, grades, activity", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "splcalc"]], "qc")}
` }
]
});
