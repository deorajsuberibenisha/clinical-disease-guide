/* Wandering spleen and splenic torsion — NEW (batch N-298, 22 Dec 2026). Related: splenectomy-asplenia, splenic-infarct-abscess, splenomegaly-approach, ovarian-torsion, testicular-torsion, abdominal-pain-pregnancy, bowel-obstruction-adult, abdominal-wall-child, functional-abdominal-pain-child, sigmoid-volvulus. Sources: no search run this batch — recalled from surgical reviews of wandering spleen (Puranik AK et al. 2015; Lombardi R et al. 2014 wandering spleen in children; Soleimani M et al. 2007 systematic review; torsion rate up to 65%), BSH/ASPEN splenectomy vaccination guidance, marked. Calculator: wspleencalc. */
registerPage({
id: "wandering-spleen",
title: "Wandering spleen and splenic torsion",
subtitle: "A rare condition (under 0.5% of splenectomies, recalled) in which a spleen lacking or with lax ligaments (gastrosplenic, splenorenal) migrates on a long vascular pedicle and can twist. Congenital, or acquired through multiparity, splenomegaly or connective tissue laxity. Commonest in children (especially under 10) and women aged 20–40. Clinical: Asymptomatic mobile abdominal or pelvic mass; Intermittent abdominal pain (partial torsion); Acute abdomen (torsion with infarction); Other presentations: gastric volvulus, pancreatic tail torsion, hypersplenism; Imaging: ultrasound with Doppler (absent spleen in the left upper quadrant, flow); contrast CT is diagnostic. Look for the \"whorled\" pedicle (twisted vascular pedicle), ectopic spleen, poor enhancement (infarction) and ascites. Management: Surgery is recommended even if asymptomatic, because torsion risk is high (recalled; up to 65%); Viable spleen: laparoscopic splenopexy (retroperitoneal pouch, mesh or omental sling), especially in children, to preserve immune function; Infarcted, thrombosed or ruptured spleen, or massive splenomegaly: splenectomy, then vaccinations and antibiotic prophylaxis;",
age: "Children and women of reproductive age", specs: ["surg","paeds"],
keywords: ["wandering spleen","ectopic spleen splenic torsion","mobile abdominal mass child","whorl sign splenic pedicle CT","lax splenic ligaments","splenopexy laparoscopic","splenic infarction torsion acute abdomen","splenectomy vaccinations","gastric volvulus wandering spleen","pelvic spleen multiparity","Doppler absent flow spleen","preserve splenic function children"],
related: ["splenectomy-asplenia","splenic-infarct-abscess","splenomegaly-approach","ovarian-torsion","testicular-torsion","abdominal-pain-pregnancy","bowel-obstruction-adult","abdominal-wall-child","functional-abdominal-pain-child","sigmoid-volvulus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A mobile abdominal or pelvic mass with intermittent pain in a child or young woman — or an acute abdomen with no spleen in the left upper quadrant — suggests a wandering spleen with torsion; confirm with Doppler US/CT (whorled pedicle, poor enhancement), perform laparoscopic splenopexy for a viable spleen (even if asymptomatic) and splenectomy with vaccination for an infarcted one.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Lax ligaments.</p></div>
<div><h4>Who</h4><p>Children, young women.</p></div>
<div><h4>Risk</h4><p>Torsion.</p></div>
<div><h4>CT</h4><p>Whorl sign.</p></div>
<div><h4>Viable</h4><p>Splenopexy.</p></div>
<div><h4>Infarcted</h4><p>Splenectomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CT is available at JDWNRH and regional referral hospitals; consider splenic torsion in an acute abdomen with an unusual mass — after splenectomy, ensure pneumococcal, Hib and meningococcal vaccination and penicillin prophylaxis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, frequently misdiagnosed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failure of dorsal mesogastrium fusion or acquired laxity → long pedicle → torsion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgery for asymptomatic cases.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Mobile mass, intermittent pain, acute abdomen, signs of hypersplenism.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ovarian torsion/mass, intussusception, mesenteric cyst, renal mass.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, Doppler US, contrast CT.</li></ul>
` },

{ id: "staging", title: "Wandering spleen tool", html: `
<p>Tick findings: the tool suggests the plan.</p>
<div class="calc" data-calc="wspleencalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Splenopexy vs splenectomy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Post-splenectomy: ${dr("benzylpenicillin")}/phenoxymethylpenicillin prophylaxis; vaccines.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: torsion risk; surgery.</li><li>Children: preserve spleen.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Incidental pelvic spleen in child", "Elective splenopexy"],["Acute abdomen, non-enhancing spleen", "Splenectomy"],["Gastric volvulus + absent LUQ spleen", "Reduce volvulus + splenopexy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infarction, rupture, gastric volvulus, pancreatitis, OPSI after splenectomy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>US after splenopexy; vaccination records.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Mobile mass / empty LUQ", [F.s("Doppler US/CT"), F.a, F.d("Spleen viable?"), F.b([["Yes", F.e("Laparoscopic splenopexy")], ["No", F.e("Splenectomy + vaccines")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Watchful waiting", "Torsion", "Elective surgery"],["Splenectomy in viable child spleen", "OPSI risk", "Splenopexy"],["Forgetting vaccines", "Sepsis", "Vaccinate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Anatomical defect?", "Absent/lax splenic ligaments.")}
${qa("Intern/MO", "CT sign?", "Whorled pedicle.")}
${qa("Specialist", "Surgery for viable spleen?", "Splenopexy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Soleimani M et al. Wandering spleen systematic review (2007) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Lombardi R et al. Wandering spleen in children (2014) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Puranik AK et al. Wandering spleen review (2015) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "wspleencalc"]], "qc")}
` }
]
});
