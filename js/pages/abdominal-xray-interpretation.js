/* Abdominal X-ray interpretation: a systematic approach — NEW (batch N-170, 22 Dec 2026). Related: bowel-obstruction-adult, acute-abdomen-adult, acute-abdomen-child, chest-xray-interpretation, imaging-radiation-safety, crohns-adult, swallowed-foreign-body, stones-adult, pocus-basics, malignant-bowel-obstruction. Sources (search summaries): LITFL CCC — Abdominal X-ray and CT: coffee bean = distended folded large bowel with central double wall. PMC3913410 (SBO imaging review): more dilated loops = more distal obstruction; ileus lacks discrete cut-off; adhesions ~75% of SBO. PMC4317068: coffee bean, whirl and bird's beak signs in sigmoid volvulus. Undergraduate imaging (pressbooks): 3 cm small bowel, 6 cm colon, 9 cm caecum; Rigler sign reliable for free air, mimicked by contiguous loops; football sign massive pneumoperitoneum. Erect CXR superiority for free air, CT replacing AXR for acute abdomen (RCR iRefer), button battery/magnet, stones 90% renal radio-opaque recalled, marked. Calculator: axrcheck. */
registerPage({
id: "abdominal-xray-interpretation",
title: "Abdominal X-ray interpretation: a systematic approach",
subtitle: "Plain abdominal films have limited but definite uses. They show bowel dilatation (the 3-6-9 rule), sigmoid and caecal volvulus, toxic megacolon, free air (Rigler sign, though an erect chest X-ray is better), swallowed foreign bodies, some stones, and the position of tubes and lines. CT has replaced the abdominal X-ray for most acute abdominal pain. Read the film systematically and do not let a normal film reassure you.",
age: "All ages", specs: ["emerg","surg","medicine","paeds"],
keywords: ["abdominal x-ray","AXR","plain abdominal film","3-6-9 rule","bowel dilatation x-ray","coffee bean sign","sigmoid volvulus x-ray","Rigler sign","pneumoperitoneum x-ray","toxic megacolon x-ray","foreign body x-ray abdomen","valvulae conniventes","haustra"],
related: ["bowel-obstruction-adult","acute-abdomen-adult","acute-abdomen-child","chest-xray-interpretation","imaging-radiation-safety","crohns-adult","stones-adult","pocus-basics"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Normal maximum diameters: small bowel 3 cm, colon 6 cm, caecum 9 cm;${r(3)} coffee bean = sigmoid volvulus;${r(2)} Rigler sign indicates free air but can be mimicked.${r(3)}</p>
<div class="glance">
<div><h4>3-6-9</h4><p>SB / colon / caecum.</p></div>
<div><h4>SB</h4><p>Central, valvulae.</p></div>
<div><h4>Colon</h4><p>Peripheral, haustra.</p></div>
<div><h4>Free air</h4><p>Erect CXR better.</p></div>
<div><h4>Volvulus</h4><p>Coffee bean.</p></div>
<div><h4>CT</h4><p>Usually better.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Plain X-ray is available at all district hospitals while CT is limited to JDWNRH and regional referral hospitals — AXR plus erect CXR and ultrasound remain important first tests ${LB.loc()}. Sigmoid volvulus is relatively common in highland populations ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>AXR exposes about 35 chest X-rays of radiation; request only when it will change management ${LB.exp()}.</p>
` },

{ id: "patho", title: "Systematic review", html: `
<ol><li>Patient, date, projection (supine standard).</li><li>Bowel gas pattern: distribution, diameter, wall.</li><li>Extraluminal gas: free air, retroperitoneal, portal venous, biliary (pneumobilia).</li><li>Soft tissues and organs: liver, spleen, kidneys, psoas, bladder.</li><li>Bones: spine, pelvis, hips (metastases, fractures).</li><li>Calcifications and foreign bodies, tubes and lines.</li></ol>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>There are no firm guidelines on when to request AXR; many centres favour CT for acute abdomen.${r(1)}</p>
` },

{ id: "presentation", title: "Small vs large bowel", html: `
${tbl(["Feature", "Small bowel", "Large bowel"], [["Position", "Central", "Peripheral"],["Folds", "Valvulae conniventes cross whole width", "Haustra partly across"],["Max normal", "3 cm", "6 cm (caecum 9 cm)"],["Content", "Gas/fluid", "Faeces"]])}
` },

{ id: "ddx", title: "Key patterns", html: `
${tbl(["Pattern", "Signs"], [["Small bowel obstruction", "Multiple dilated central loops; collapsed colon"],["Large bowel obstruction", "Dilated colon to cut-off; competent valve risks caecal perforation"],["Sigmoid volvulus", "Coffee bean arising from pelvis"],["Caecal volvulus", "Dilated caecum displaced to left upper quadrant"],["Toxic megacolon", "Transverse colon &gt; 6 cm, loss of haustra, mucosal islands"],["Pneumoperitoneum", "Rigler sign, football sign, falciform ligament"],["Ileus", "Diffuse dilatation without cut-off"]])}
` },

{ id: "invest", title: "Differential of dilated bowel", html: `
<p>Mechanical obstruction, ileus (post-op, electrolytes, opioids), pseudo-obstruction (Ogilvie), toxic megacolon, volvulus.</p>
<h4>Foreign bodies and stones</h4>
<ul><li>Button battery in oesophagus = emergency; multiple magnets need surgical review.</li><li>Most renal stones are radio-opaque; gallstones usually not.</li></ul>
` },

{ id: "staging", title: "AXR findings interpreter", html: `
<p>Enter diameters and tick findings: the tool suggests diagnosis and action.</p>
<div class="calc" data-calc="axrcheck"></div>
` },

{ id: "manage", title: "Management by finding", html: `
<ul><li>SBO: drip and suck, CT to find cause/strangulation; surgery if ischaemia.</li><li>Sigmoid volvulus: endoscopic decompression then elective resection; surgery if ischaemia.</li><li>Free air: urgent surgical review; CT if stable.</li><li>Toxic megacolon: IV steroids (IBD), surgical team.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("morphine")} for analgesia; ${dr("ondansetron")} for vomiting; correct ${dr("kcl")} in ileus. ${dr("neostigmine")} for pseudo-obstruction (monitored).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: intussusception (target), NEC (pneumatosis), foreign bodies.</li><li>Pregnancy: avoid; use ultrasound/MRI.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Elderly, distension, coffee bean", "Sigmoid volvulus — flexible sigmoidoscopy decompression"],["Post-op day 3, diffuse dilated gas", "Ileus — electrolytes, reduce opioids"],["Child swallowed coin vs battery", "Look for double-ring halo (battery) — urgent removal"]])}
` },

{ id: "complications", title: "Complications of missed findings", html: `
<p>Perforation, strangulation, ischaemia, battery burns.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial films for sigmoid volvulus decompression or toxic megacolon.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute abdomen", [F.s("Erect CXR + AXR / CT"), F.a, F.d("Free air or closed-loop/volvulus?"), F.b([["Yes", F.e("Urgent surgical team")], ["No", F.e("Interpret gas pattern; CT if unclear")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal AXR excludes obstruction", "Fluid-filled loops invisible", "CT"],["Not checking erect CXR for free air", "Missed perforation", "Erect CXR"],["Missing button battery", "Oesophageal burns", "Look for halo"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Upper normal caecal diameter?", "9 cm.")}
${qa("Intern/MO", "Coffee bean sign?", "Sigmoid volvulus.")}
${qa("Specialist", "Rigler sign?", "Gas on both sides of bowel wall — pneumoperitoneum.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">LITFL. Abdominal X-ray and CT (via search summary). <a href="https://litfl.com/abdominal-x-ray-and-ct/" target="_blank" rel="noopener">LITFL</a></li>
<li id="ref-2">Coffee bean, whirl and bird's beak signs in sigmoid volvulus (PMC4317068) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4317068/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Undergraduate diagnostic imaging fundamentals — abdominal radiograph (via search summary). <a href="https://pressbooks.pub/undergradimaging/?p=150" target="_blank" rel="noopener">Pressbooks</a></li>
<li id="ref-4">Small bowel obstruction imaging review (PMC3913410) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3913410" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["3-6-9, SBO, volvulus, Rigler", "<span class='warn'>Search summary</span>", "LITFL/PMC"],["Indications, foreign bodies, radiation dose", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "axrcheck"]], "qc")}
` }
]
});
