/* Meckel diverticulum — children and adults.
   NEW page (batch N-47, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Meckel Diverticulum (Baum, Ching Companioni; Full Review Jun 2026): true
   diverticulum, the most common congenital GI anomaly; vitelline (omphalomesenteric) duct normally obliterated by week 6 — persistence of
   the ileal end gives the diverticulum on the antimesenteric border with all bowel layers; heterotopic gastric mucosa (up to 71%; acid-
   secreting parietal cells) and/or pancreatic tissue (up to 12%); ~4–9% become symptomatic; more common in males; complications —
   bleeding, obstruction, diverticulitis, perforation, tumours; bleeding commonest in children < 11 years (acid from ectopic gastric mucosa
   ulcerates adjacent ileum); obstruction more common in children — intussusception, adhesions, volvulus, retained foreign bodies, tumours,
   Littre hernia; diverticulitis may be commoner in adults; perforation → peritonitis; tumours (GI and pancreatic neuroendocrine) rare,
   mainly adults; obstruction — cramping pain, nausea, vomiting; diverticulitis — pain/tenderness below or beside the umbilicus with
   vomiting, like appendicitis; children classically repeated painless bright red rectal bleeding, usually not enough to cause shock;
   adults melaena; diagnosis by presentation — bleeding: Tc-99m pertechnetate (Meckel) scan detects ectopic gastric mucosa in 85–97% of
   bleeding children (misses diverticula without gastric mucosa), capsule endoscopy, enteroscopy, angiography (persistent vitelline
   artery); pain: ultrasound, CT with oral contrast; normal appendix on imaging may point to Meckel; plain films for obstruction; whenever
   a normal appendix is found at surgery, look for a Meckel diverticulum; treatment — early surgery for obstruction; bleeding with
   indurated adjacent ileum → resect that bowel with the diverticulum; without induration → diverticulum only; diverticulitis usually
   resected; small asymptomatic incidental diverticula need not be removed (controversial; some surgeons resect in children and young
   adults because heterotopic tissue cannot be predicted); 60–80% of complicated (bleeding) diverticula contain gastric tissue.
   Bhutan STG 2024: no Meckel section (grep 6 Dec 2026). NEML 2025: no specific medicine; resuscitation fluids and blood. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "meckel-diverticulum",
title: "Meckel Diverticulum",
subtitle: "A toddler passing large painless bright-red or brick-coloured stools, a child with intussusception or 'appendicitis' with a normal appendix — think of the remnant of the vitelline duct",
age: "Child + adult", specs: ["surg", "paeds", "gi", "emerg"],
keywords: ["Meckel diverticulum", "Meckel's diverticulum", "Meckel scan", "technetium pertechnetate scan", "painless rectal bleeding child", "lower GI bleeding child", "ectopic gastric mucosa", "vitelline duct", "omphalomesenteric duct", "Littre hernia", "Meckel diverticulitis", "intussusception lead point", "small bowel obstruction child", "normal appendix at surgery"],
related: ["intuss-child", "acute-abdomen-child", "appendicitis-child", "appendicitis-adult", "bowel-obstruction-adult", "hirschsprung-child", "acute-abdomen-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Jun 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Bleeding (child)</h4><p>Repeated <b>painless bright-red rectal bleeding</b>, usually not enough to cause shock; commonest under 11 years. Adults bleed as melaena ${r(1)}.</p></div>
<div><h4>Obstruction</h4><p>Colicky pain, vomiting — often intussusception with the diverticulum as lead point; also volvulus, adhesions, hernia (Littre) ${r(1)} ${P("intuss-child", "Intussusception")}.</p></div>
<div><h4>Diverticulitis</h4><p>Peri-umbilical/right lower pain and vomiting just like appendicitis — a normal appendix at surgery means look for Meckel ${r(1)}.</p></div>
<div><h4>Test and treat</h4><p>Bleeding: Tc-99m pertechnetate (Meckel) scan, 85–97% sensitive in bleeding children. Symptomatic diverticula are removed surgically ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on Meckel diverticulum ${r(2)}. A Meckel (technetium) scan needs nuclear medicine, which is not available in-country — in a bleeding child with negative upper endoscopy and no anal fissure, surgical exploration may be the practical route ${LB.exp("MECKEL SCAN ACCESS BHUTAN")} ${LB.loc()}. Resuscitate (fluids, blood) first; check haemoglobin ${P("acute-abdomen-child", "Acute abdomen (child)")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Item", "Detail"], [
["What", "True diverticulum (all bowel layers) on the antimesenteric border of the distal ileum; most common congenital GI anomaly " + r(1)],
["How often", "Present in a small percentage of people " + LB.exp("MECKEL PREVALENCE RULE OF TWOS") + "; only ~4–9% ever cause symptoms; commoner in males " + r(1)],
["Ectopic tissue", "Gastric mucosa in up to 71% (60–80% of complicated/bleeding ones), pancreatic in up to 12% " + r(1)],
["Complications", "Bleeding, obstruction, diverticulitis, perforation, rare tumours " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>The vitelline (omphalomesenteric) duct joins the midgut to the yolk sac and normally disappears by the sixth week. If its ileal end persists, a Meckel diverticulum forms. Acid from ectopic gastric mucosa ulcerates the adjacent ileum, causing painless bleeding. The diverticulum can act as a lead point for intussusception, twist (volvulus), trap foreign bodies, become inflamed, perforate, or herniate (Littre hernia) ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Incidental diverticulum at surgery", "Small asymptomatic ones need not be removed; some surgeons resect in children and young adults because ectopic tissue cannot be predicted " + r(1)],
["Negative Meckel scan", "Does not exclude a diverticulum without gastric mucosa " + r(1)],
["Diverticulitis vs bleeding age", "Bleeding mainly children; diverticulitis may be commoner in adults " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Presentation", "Features"], [
["Bleeding", "Children: repeated painless bright-red rectal bleeding, rarely enough for shock; adults: melaena " + r(1)],
["Obstruction", "Cramping abdominal pain, nausea, vomiting (intussusception, volvulus, adhesions, foreign body, Littre hernia) " + r(1) + " " + P("bowel-obstruction-adult", "Bowel obstruction")],
["Diverticulitis", "Pain and tenderness below/beside the umbilicus, vomiting — mimics appendicitis " + r(1) + " " + P("appendicitis-child", "Appendicitis")],
["Perforation", "Peritonitis " + r(1)],
["Tumour", "Rare; neuroendocrine; adults " + r(1)]
])}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Anal fissure", "Small streaks of blood with painful stools; fissure seen " + LB.exp("FISSURE VS MECKEL")],
["Juvenile polyp", "Painless bleeding, older child; seen at colonoscopy " + LB.exp("POLYP VS MECKEL")],
["Intussusception (idiopathic)", "Red-currant jelly stool, sausage mass; ultrasound target sign " + LB.exp("INTUSSUSCEPTION CLUES") + " " + P("intuss-child", "Intussusception")],
["Appendicitis", "Imaging shows inflamed appendix; normal appendix → think Meckel " + r(1) + " " + P("appendicitis-child", "Appendicitis")],
["Inflammatory bowel disease", "Chronic diarrhoea, weight loss " + LB.exp("IBD VS MECKEL") + " " + P("ibd-child", "IBD (child)")],
["Upper GI bleed", "Haematemesis or brisk melaena; endoscopy " + LB.exp("UPPER GI BLEED VS MECKEL")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<h4>Rectal bleeding</h4>
<ul>
<li><b>Tc-99m pertechnetate (Meckel) scan</b>: detects ectopic gastric mucosa in 85–97% of bleeding children ${r(1)}.</li>
<li>Capsule endoscopy, enteroscopy; angiography may show a persistent vitelline artery ${r(1)}.</li>
<li>FBC, crossmatch, coagulation ${LB.exp("MECKEL BLEED BLOOD TESTS")}.</li>
</ul>
<h4>Abdominal pain</h4>
<ul>
<li>Ultrasound or CT with oral contrast; a normal appendix on imaging may lead to the diagnosis ${r(1)}.</li>
<li>Supine and erect abdominal X-rays if obstruction is suspected ${r(1)}.</li>
</ul>
<p>Sometimes the diagnosis is made only at operation ${r(1)}.</p>
` },

{ id: "staging", title: "Meckel suspicion and plan helper", html: `<div class="calc" data-calc="meckelplan"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Resuscitate</b> bleeding or obstructed patients (IV fluids, blood as needed, nasogastric decompression for obstruction) ${LB.exp("MECKEL RESUSCITATION DETAILS")}.</li>
<li><b>Obstruction:</b> early surgery ${r(1)} ${P("bowel-obstruction-adult", "Bowel obstruction")}.</li>
<li><b>Bleeding:</b> resect the diverticulum; if the adjacent ileum is indurated, resect that segment with it ${r(1)}.</li>
<li><b>Diverticulitis:</b> usually resection ${r(1)}.</li>
<li><b>Incidental finding:</b> small asymptomatic diverticula need not be removed; many surgeons resect in children/young adults ${r(1)}.</li>
<li>At any appendicectomy with a normal appendix, inspect the distal ileum for a Meckel diverticulum ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No medicine treats the diverticulum; surgery is definitive ${r(1)}. Supportive: IV fluids, blood transfusion, analgesia (${dr("paracetamol")}), antibiotics for perforation/peritonitis per surgical protocol ${LB.exp("MECKEL PERIOPERATIVE ANTIBIOTICS")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children under 11:</b> bleeding presentation most common ${r(1)}.</li>
<li><b>Adults:</b> melaena, diverticulitis, rare neuroendocrine tumours ${r(1)}.</li>
<li><b>Males:</b> more often affected ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["2-year-old with large painless maroon stool, Hb falling, no fissure", "Resuscitate; Meckel scan if available; else surgical exploration " + r(1)],
["Negative Meckel scan but recurrent bleeding", "Diverticulum may lack gastric mucosa — capsule endoscopy/enteroscopy or laparoscopy " + r(1)],
["Appendicectomy: normal appendix", "Inspect distal ileum for Meckel " + r(1)],
["Recurrent intussusception in an older child", "Look for a pathological lead point such as Meckel " + r(1) + " " + LB.exp("RECURRENT INTUSSUSCEPTION LEAD POINT")],
["Incidental diverticulum at laparotomy in a young adult", "Optional resection — surgeon's judgement " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Haemorrhage, obstruction, perforation with peritonitis, diverticulitis, rare tumours ${r(1)}.</li>
<li>Outcome after resection is generally good ${LB.exp("MECKEL OUTCOME AFTER RESECTION")}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Post-operative review; check Hb recovery after bleeding ${LB.exp("MECKEL FOLLOW-UP")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Child with painless rectal bleeding, or obstruction, or 'appendicitis'", [F.s("Resuscitate; FBC, crossmatch"), F.a, F.d("Main presentation?"), F.a, F.b([["Painless bleeding", F.s("Meckel scan (85–97%); capsule/enteroscopy if negative")], ["Pain / obstruction", F.s("Ultrasound/CT; X-rays for obstruction")]]), F.a, F.e("Surgery: resect diverticulum (± indurated ileum); look for Meckel if appendix normal")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling large painless bleeding a fissure", "Recurrent haemorrhage", "Examine anus; consider Meckel " + r(1)],
["Trusting a negative Meckel scan", "Missed diverticulum without gastric mucosa", "Further imaging if bleeding recurs " + r(1)],
["Closing after a normal appendicectomy", "Missed Meckel diverticulitis", "Inspect ileum " + r(1)],
["Resecting only the diverticulum when ileum is indurated", "Ulcer left behind", "Resect indurated segment " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Classic paediatric presentation?", "Repeated painless bright-red rectal bleeding.")}
${qa("Intern/MO", "Why does it bleed?", "Acid from ectopic gastric mucosa ulcerates the adjacent ileum.")}
${qa("Registrar", "Best test for a bleeding Meckel in a child?", "Tc-99m pertechnetate (Meckel) scan — 85–97% sensitive.")}
${qa("Registrar", "What embryological structure persists?", "The vitelline (omphalomesenteric) duct.")}
${qa("Specialist", "What is a Littre hernia?", "A hernia containing a Meckel diverticulum.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Meckel Diverticulum. Baum JA, Ching Companioni RA. Jun 2026. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/diverticular-disease/meckel-diverticulum" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no Meckel section.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck Meckel diverticulum", "<span class='pass'>Read</span>", "Jun 2026"],
["Bhutan STG", "<span class='pass'>Read</span>", "No section"],
["Prevalence figure (unreadable in fetched text), differentials, resuscitation details", "<span class='warn'>Open</span>", "Marked for review"]
])}` }
]
});
})();
