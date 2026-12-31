/* Neonatal intestinal obstruction: malrotation, atresias and meconium ileus — NEW (batch N-368, 22 Dec 2026). Related: acute-abdomen-child, hirschsprung-child, pyloric-stenosis, oesophageal-atresia-child, anorectal-child, abdominal-wall-child, intuss-child, neonatal-fluids, neonatal-transport, sepsis-child. Sources (search summaries): Managing neonatal bowel obstruction, Research and Reports in Neonatology 2018 (RRN.S125760 — incidence, specialist centres, volvulus first week, Ladd procedure, atresia timing, temperature, early PN); AAFP 2000 bilious vomiting (decompression, surgical cause); Safer Care Victoria neonatal bowel obstruction (meconium ileus 50% volvulus/atresia); Early Hum Dev 2016 (PubMed 27634337). Associations, imaging, Hirschsprung features recalled, marked. Calculator: niocalc. */
registerPage({
id: "neonatal-intestinal-obstruction",
title: "Neonatal intestinal obstruction: malrotation, atresias and meconium ileus",
subtitle: "About 1 in 2,000 births; best managed in a high-volume neonatal surgical centre; bilious vomiting = surgical until proven otherwise — decompress with a nasogastric/orogastric tube; duodenal atresia gives a \"double bubble\"; most malrotation volvulus presents in the first week and can strangulate at any age (Ladd procedure); meconium ileus: about half have volvulus or atresia; if malrotation with volvulus is excluded, atresia repair is not immediate (Research and Reports in Neonatology 2018; AAFP; via search summary). Recalled: Upper GI contrast is the test for malrotation; Down syndrome with duodenal atresia; meconium ileus suggests cystic fibrosis; Hirschsprung delayed meconium > 48 h; Keep warm, IV fluids, no feeds;",
age: "Newborns", specs: ["neo","surg","paeds"],
keywords: ["neonatal bowel obstruction","bilious vomiting newborn","green vomit baby","malrotation","midgut volvulus","duodenal atresia","double bubble","jejunal atresia","ileal atresia","meconium ileus","Ladd procedure","upper GI contrast newborn","delayed meconium"],
related: ["acute-abdomen-child","hirschsprung-child","pyloric-stenosis","oesophageal-atresia-child","anorectal-child","abdominal-wall-child","intuss-child","neonatal-fluids","neonatal-transport","sepsis-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn who vomits green (bile-stained) fluid has a surgical bowel obstruction until proven otherwise, and malrotation with volvulus can kill the gut within hours — so stop feeds, pass a nasogastric tube on free drainage, start IV fluids, keep the baby warm, take an abdominal X-ray and arrange urgent transfer to a neonatal surgeon for an upper GI contrast study; other causes include duodenal and small-bowel atresia, meconium ileus and Hirschsprung disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Red flag</h4><p>Green vomit.</p></div>
<div><h4>Do</h4><p>NG tube, IV fluids.</p></div>
<div><h4>Fear</h4><p>Volvulus.</p></div>
<div><h4>Test</h4><p>Upper GI contrast.</p></div>
<div><h4>X-ray</h4><p>Double bubble.</p></div>
<div><h4>Send</h4><p>Neonatal surgeon.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, neonatal surgery is done at JDWNRH; district hospitals should stabilise (NG tube, IV dextrose-saline, warmth) and call the paediatric surgeon before transfer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Causes by level: duodenal (atresia, malrotation), jejunoileal atresia, meconium ileus, Hirschsprung, anorectal malformation (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failure of gut rotation, vascular accidents in utero (atresia), thick meconium (CF), absent ganglion cells.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of transfer for well-appearing term infants with bilious vomiting.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Bilious vomiting; distension (low obstruction); failure to pass meconium in 24–48 h.</li><li>Volvulus: sudden bilious vomiting, blood per rectum, shock, tender abdomen (late).</li><li>Polyhydramnios on antenatal scan.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis with ileus, NEC, feeding intolerance in preterm, pyloric stenosis (non-bilious, later).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Abdominal X-ray: double bubble (duodenal), few dilated loops (jejunal), many loops (distal), soap-bubble (meconium ileus).</li><li>Upper GI contrast: malrotation (duodenojejunal flexure position).</li><li>Contrast enema for low obstruction; sweat test/CF genetics for meconium ileus; rectal biopsy for Hirschsprung.</li><li>Glucose, electrolytes, blood gas, FBC, cultures.</li></ul>
` },

{ id: "staging", title: "Obstruction tool", html: `
<p>Enter findings: the tool gives urgency and next steps.</p>
<div class="calc" data-calc="niocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>NBM, NG/OG tube on free drainage with hourly aspiration, replace losses with 0.9% saline + KCl.${r(1,2,3)}</li><li>Maintenance IV dextrose; warmth; antibiotics if sick.</li><li>Suspected volvulus: emergency laparotomy (Ladd).</li><li>Atresia: repair after stabilisation; parenteral nutrition.</li><li>Meconium ileus: contrast enema may relieve; surgery if fails.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dextrose")} maintenance; ${dr("ampicillin")} + ${dr("gentamicin")} if sepsis or perforation suspected.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Down syndrome: check heart (echo) before surgery.</li><li>Preterm: NEC is commoner than mechanical obstruction.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Well term baby, one green vomit", "Still NG tube + urgent surgical review"],["Bilious vomit + blood per rectum + shock", "Volvulus — resuscitate, theatre"],["No meconium at 48 h, distended", "Hirschsprung/meconium ileus — enema, biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Gut necrosis, short bowel syndrome, sepsis, aspiration.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Growth, feeding; CF care if meconium ileus; adhesive obstruction risk lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bilious vomiting in a newborn", [F.s("NBM, NG tube, IV fluids, X-ray"), F.a, F.d("Shock, blood PR or peritonitis?"), F.b([["Yes", F.e("Emergency surgery")], ["No", F.e("Urgent upper GI contrast")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling green vomit 'reflux'", "Volvulus missed", "Surgical review"],["Normal X-ray reassures", "Early volvulus can look normal", "Contrast study"],["No NG tube for transfer", "Aspiration", "Decompress first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "X-ray sign of duodenal atresia?", "Double bubble.")}
${qa("Intern/MO", "First step for bilious vomiting?", "NBM, NG tube, IV fluids, surgeon.")}
${qa("Specialist", "Operation for malrotation?", "Ladd procedure.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Managing neonatal bowel obstruction, RRN 2018 (via search summary). <a href="https://www.dovepress.com/managing-neonatal-bowel-obstruction-clinical-perspectives-peer-reviewed-fulltext-article-RRN" target="_blank" rel="noopener">Dove</a></li>
<li id="ref-2">Bilious vomiting in the newborn, AAFP (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2000/0501/p2791.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">Safer Care Victoria — bowel obstruction in neonates (via search summary). <a href="https://www.safercare.vic.gov.au/clinical-guidance/neonatal/bowel-obstruction-in-neonates" target="_blank" rel="noopener">SCV</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Red flags, decompression, timing", "<span class='warn'>Search summary</span>", "RRN, AAFP, SCV"],["Imaging, associations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "niocalc"]], "qc")}
` }
]
});
