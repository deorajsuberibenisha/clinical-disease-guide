/* Chronic intestinal pseudo-obstruction (CIPO / PIPO) — NEW (batch N-317, 22 Dec 2026). Related: acute-colonic-pseudo-obstruction, short-bowel-syndrome, parenteral-nutrition, bowel-obstruction-adult, postoperative-ileus, scleroderma-ctd, mitochondrial-disease, constipation-child, gastroparesis, hirschsprung-child. Sources (search summaries): Thapar N et al. Paediatric Intestinal Pseudo-obstruction: ESPGHAN-led evidence and consensus recommendations (JPGN 2018; PubMed 29570554 — PIPO term; diagnostic criteria; red flags; expert-centre MDT; GRADE); PIPO review (Eur J Pediatr 2021, s00431-021-04365-9 — diagnosis definition; PN mainstay; line sepsis, IFALD, thrombosis; prokinetic cardiac effects; transplantation only cure); PMC10697283. Causes, surgery avoidance, venting, SIBO recalled, marked. Calculator: cipocalc. */
registerPage({
id: "chronic-intestinal-pseudo-obstruction",
title: "Chronic intestinal pseudo-obstruction (CIPO / PIPO)",
subtitle: "A severe gut motility failure: chronic and recurrent obstructive symptoms with dilated bowel and air-fluid levels on imaging, but no occluding lesion (via search summary). In children the ESPGHAN 2018 term is paediatric intestinal pseudo-obstruction (PIPO), with its own criteria and red flags. Causes (recalled): Neuropathic or myopathic (primary or genetic, e.g. ACTG2, MNGIE); Secondary: systemic sclerosis, amyloid, paraneoplastic, diabetes, hypothyroidism, Parkinson's, drugs (opioids, anticholinergics); Management (via search summary): Early referral to an expert centre; multidisciplinary nutritional, medical and surgical care; Parenteral nutrition is often the mainstay, with risks of line sepsis, thrombosis and intestinal-failure liver disease; Prokinetics may have cardiac side effects; Intestinal transplantation is the only definitive cure; Recalled: avoid repeated laparotomy (adhesions confuse the picture); stop opioids; venting gastrostomy or ileostomy; antibiotics for SIBO; enteral feeding if tolerated.",
age: "Children (often neonatal onset) and adults", specs: ["gi","paeds","surg"],
keywords: ["chronic intestinal pseudo-obstruction","paediatric intestinal pseudo-obstruction PIPO","dilated bowel no obstruction","recurrent obstruction negative laparotomy","myopathic neuropathic motility","ACTG2 megacystis","systemic sclerosis gut dysmotility","venting gastrostomy","parenteral nutrition intestinal failure","intestinal transplantation","SIBO pseudo-obstruction","avoid opioids motility"],
related: ["acute-colonic-pseudo-obstruction","short-bowel-syndrome","parenteral-nutrition","bowel-obstruction-adult","postoperative-ileus","scleroderma-ctd","mitochondrial-disease","constipation-child","gastroparesis","hirschsprung-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent episodes of obstruction with dilated bowel but no mechanical cause — especially after a negative laparotomy — suggest chronic intestinal pseudo-obstruction: avoid further surgery, stop opioids and anticholinergics, look for secondary causes (scleroderma, diabetes, hypothyroidism, paraneoplastic, mitochondrial), treat bacterial overgrowth, decompress (venting gastrostomy/ileostomy), support nutrition (enteral if possible, parenteral often), and refer to an intestinal failure centre.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Picture</h4><p>Obstruction, no lesion.</p></div>
<div><h4>Avoid</h4><p>Laparotomy.</p></div>
<div><h4>Stop</h4><p>Opioids.</p></div>
<div><h4>Nutrition</h4><p>PN often.</p></div>
<div><h4>Decompress</h4><p>Venting stoma.</p></div>
<div><h4>Cure</h4><p>Transplant.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, long-term parenteral nutrition and motility testing are not available — refer early abroad; avoid repeated laparotomy for unexplained recurrent obstruction ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, high morbidity ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Enteric neuropathy, myopathy or ICC loss → ineffective propulsion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of surgery; prokinetic choice.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Distension, vomiting, pain, constipation/diarrhoea, weight loss; urinary retention (myopathic).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Mechanical obstruction, Hirschsprung, ACPO (acute), severe constipation, gastroparesis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT to exclude obstruction, TFT, glucose, autoantibodies, paraneoplastic panel, manometry, full-thickness biopsy (expert).</li></ul>
` },

{ id: "staging", title: "CIPO tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="cipocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>MDT; nutrition; decompression.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("neostigmine")} (acute, selected); ${dr("octreotide")}; ${dr("metronidazole")}/${dr("rifaximin")} for SIBO.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: megacystis — genetic testing.</li><li>Adults: screen secondary causes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Third admission, previous negative laparotomy", "No surgery; CIPO workup"],["On opioids for pain", "Taper; non-opioid analgesia"],["PN line sepsis", "Line care, cultures"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition, SIBO, line sepsis, IFALD, volvulus.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Intestinal failure team; growth in children.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent obstructive episodes", [F.s("CT: mechanical cause?"), F.a, F.d("No lesion?"), F.b([["Yes", F.e("CIPO: stop opioids, nutrition, refer")], ["No", F.e("Treat obstruction")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated laparotomy", "Adhesions, worse", "Consider CIPO"],["Opioids for pain", "Worse motility", "Avoid"],["Late nutrition", "Malnutrition", "Early dietitian"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "Obstruction without mechanical lesion.")}
${qa("Intern/MO", "Drug to avoid?", "Opioids.")}
${qa("Specialist", "Only definitive cure?", "Intestinal transplantation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESPGHAN PIPO recommendations (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29570554/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">PIPO review (via search summary). <a href="https://link.springer.com/article/10.1007/s00431-021-04365-9" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">CIPO review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10697283/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, PN, transplant", "<span class='warn'>Search summary</span>", "ESPGHAN"],["Causes, surgery, SIBO", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cipocalc"]], "qc")}
` }
]
});
