/* Acute colonic pseudo-obstruction (Ogilvie syndrome) — NEW (batch N-249, 22 Dec 2026). Related: bowel-obstruction-adult, postoperative-ileus, sigmoid-volvulus, acute-abdomen-adult, abdominal-xray-interpretation, potassium-adult, magnesium-adult, colorectal-cancer-adult, hipfx-adult, opioid-use-disorder. Sources: the batch search did not return ACPO content — content recalled from ASGE 2020 guideline on management of ACPO and colonic volvulus (Naveed et al., GIE 2020), ASCRS 2021 clinical practice guideline for colonic volvulus and ACPO, neostigmine RCT (Ponec, NEJM 1999), marked. Calculator: acpocalc. */
registerPage({
id: "acute-colonic-pseudo-obstruction",
title: "Acute colonic pseudo-obstruction (Ogilvie syndrome)",
subtitle: "Acute colonic pseudo-obstruction (ACPO, Ogilvie syndrome) is massive colonic dilatation (usually caecum and right colon) without mechanical obstruction. Typical patient: an older, hospitalised, immobile person after surgery (orthopaedic, caesarean, cardiac), trauma, or severe illness (sepsis, MI, stroke). Drug contributors: opioids, anticholinergics, calcium channel blockers, antipsychotics. Electrolyte contributors: low potassium, magnesium or calcium; hypothyroidism. Features: progressive abdominal distension over 3–5 days, often with some flatus or stool. Pain and tenderness suggest ischaemia or perforation. Diagnosis: abdominal X-ray, then CT with contrast to exclude mechanical obstruction (cancer, volvulus) and assess for perforation or ischaemia. Perforation risk rises with caecal diameter over 10–12 cm and duration over 6 days. Management (ASGE 2020, ASCRS 2021): Conservative first, for 24–48 hours if caecum is under 12 cm and there is no peritonitis: nil by mouth, IV fluids, correct K, Mg and Ca, stop opioids and anticholinergics, NG tube if vomiting, rectal tube, mobilise, prone or knee-chest positioning, serial examinations and X-rays (every 12–24 hours); Failure or caecum 12 cm or more: neostigmine 2 mg IV over 3–5 minutes with cardiac monitoring and atropine available. Contraindicated in bradycardia, recent MI, asthma (relative), mechanical obstruction, renal failure (reduce dose). Expect response within 30 minutes in up to about 90%; Failure of neostigmine: colonoscopic decompression ± decompression tube; Perforation, ischaemia or failure of all measures: surgery (caecostomy or resection);",
age: "Adults", specs: ["surg","gi","medicine"],
keywords: ["acute colonic pseudo-obstruction","Ogilvie syndrome","caecal diameter 12 cm","neostigmine pseudo-obstruction","colonoscopic decompression","massive colonic dilatation postoperative","opioid induced colonic dilatation","electrolytes potassium magnesium ileus","CT exclude mechanical obstruction","caecal perforation risk","ASGE 2020 ACPO","rectal tube decompression"],
related: ["bowel-obstruction-adult","postoperative-ileus","sigmoid-volvulus","acute-abdomen-adult","abdominal-xray-interpretation","potassium-adult","magnesium-adult","colorectal-cancer-adult","hipfx-adult","opioid-use-disorder"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Massive (usually right-sided) colonic dilatation in a hospitalised older patient without obstruction: CT to exclude mechanical cause and perforation; conservative care for 24–48 h (stop opioids/anticholinergics, correct K/Mg, rectal tube, mobilise) if caecum &lt; 12 cm; caecum ≥ 12 cm or failure → neostigmine 2 mg IV with monitoring; then colonoscopic decompression; surgery for perforation/ischaemia.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Exclude</h4><p>Mechanical (CT).</p></div>
<div><h4>First</h4><p>Conservative.</p></div>
<div><h4>Correct</h4><p>K, Mg.</p></div>
<div><h4>≥ 12 cm</h4><p>Neostigmine.</p></div>
<div><h4>Fails</h4><p>Colonoscopy.</p></div>
<div><h4>Peritonitis</h4><p>Surgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Seen after hip fracture surgery and caesarean section in Bhutanese hospitals — neostigmine is available as a reversal agent in theatres; colonoscopic decompression mainly at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Recognise early to prevent caecal perforation ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Autonomic imbalance — reduced parasympathetic tone to the colon.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of neostigmine vs conservative period.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Distension, tympany, minimal pain early.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Mechanical obstruction, volvulus, toxic megacolon, ileus.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>AXR, CT, U&amp;E, Mg, Ca, TFT.</li></ul>
` },

{ id: "staging", title: "ACPO tool", html: `
<p>Enter caecal diameter and features: the tool suggests the next step.</p>
<div class="calc" data-calc="acpocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stepwise per ASGE/ASCRS.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("neostigmine")}; atropine (bradycardia); stop opioids and anticholinergics; potassium/magnesium replacement.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-caesarean: young, often settles.</li><li>Elderly post-hip fracture: high risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Caecum 13 cm, day 3 after hip surgery", "Neostigmine with monitoring"],["Caecum 9 cm, no pain", "Conservative, serial X-rays"],["Rising lactate, tenderness RIF", "Ischaemia/perforation — surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Ischaemia, perforation, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>X-ray every 12–24 h until resolved.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Colonic dilatation", [F.s("CT: mechanical? perforation?"), F.a, F.d("Caecum ≥ 12 cm or failed 24–48 h?"), F.b([["Yes", F.e("Neostigmine → colonoscopy")], ["No", F.e("Conservative care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Continuing opioids", "Persistence", "Stop/reduce"],["Neostigmine before excluding obstruction", "Perforation", "CT first"],["Neostigmine without monitoring", "Bradycardia", "ECG, atropine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Ogilvie syndrome?", "Colonic dilatation without obstruction.")}
${qa("Intern/MO", "Perforation threshold?", "Caecum &gt; 12 cm.")}
${qa("Specialist", "Neostigmine dose?", "2 mg IV slowly with monitoring.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Naveed M, et al. ASGE guideline on ACPO and colonic volvulus (GIE 2020) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/32204938/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ASCRS 2021 clinical practice guideline for colonic volvulus and ACPO (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/34397394/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Ponec RJ, et al. Neostigmine for ACPO (NEJM 1999) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/10403850/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, steps, neostigmine", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "acpocalc"]], "qc")}
` }
]
});
