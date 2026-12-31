/* Ménétrier disease (hypertrophic protein-losing gastropathy) — NEW (batch N-415, 22 Dec 2026). Related: protein-losing-enteropathy, hypoalbuminaemia-approach, gastric-cancer-adult, gastric-polyps, functional-dyspepsia, perforated-peptic-ulcer, gastric-outlet-obstruction, proteinuria-approach, ugib-adult, cytomegalovirus. Sources (search summaries): PMC3638759 (cetuximab trial — 9 patients, 4 near-complete remission, only formal drug study); PMC3540591, PMC3020399 (TGF-α/EGFR mechanism, cetuximab first-line); StatPearls (statpearls 120608 — features, children self-limited, CMV/H. pylori, cancer risk); Curr Gastroenterol Rep 2011 (s11894-011-0222-8); PMC2988900, PMC7355377; Cureus review (PMC10586083 — clinical and radiological features). Demographics, symptoms, endoscopic appearance, biopsy, protein-loss testing, differential, supportive measures, H. pylori eradication, ganciclovir, gastrectomy, surveillance recalled, marked. Calculator: menecalc. */
registerPage({
id: "menetrier-disease",
title: "Ménétrier disease (hypertrophic protein-losing gastropathy)",
subtitle: "Reviews, StatPearls, trial (via search summary): rare acquired disorder — giant gastric folds of fundus and body with antral sparing, excess mucus, hypochlorhydria, hypoproteinaemia; TGF-α overexpression (EGFR ligand) causes similar disease in mice and increased TGF-α immunoreactivity in patients' mucosa; cetuximab (anti-EGFR) single-arm trial in 9 patients — all 7 completing 1 month continued, 4 near-complete histological remission; considered first-line by one review and the only formal drug evaluation; children — similar features but usually self-limited, often after respiratory infection, associated with CMV, resolving in weeks; adults associated with H. pylori; increased gastric adenocarcinoma risk in adults. Recalled: adults 30–60, men more; epigastric pain, nausea, vomiting, anorexia, weight loss, peripheral oedema (hypoalbuminaemia), GI bleeding, diarrhoea; endoscopy — giant rugal folds not flattening with insufflation, thick mucus; diagnosis — full-thickness/snare biopsy showing foveolar hyperplasia with glandular atrophy, reduced parietal/chief cells; low albumin with normal liver/kidney (protein-losing — alpha-1-antitrypsin clearance); differential — gastric lymphoma, linitis plastica/adenocarcinoma, Zollinger–Ellison (high acid, gastrin), lymphocytic/hypertrophic gastritis, polyposis syndromes, amyloid, eosinophilic gastritis; management — high-protein diet, PPI/anticholinergics, octreotide, H. pylori eradication (remission reported), ganciclovir for severe paediatric CMV, cetuximab, total gastrectomy for refractory protein loss/bleeding/dysplasia; endoscopic surveillance.",
age: "Adults 30–60; children (transient, CMV)", specs: ["gi","medicine","paeds"],
keywords: ["menetrier disease","menetriers disease","giant gastric folds","hypertrophic gastropathy","protein losing gastropathy","hypochlorhydria hypoalbuminaemia","thick gastric folds oedema","foveolar hyperplasia","cmv gastropathy child"],
related: ["protein-losing-enteropathy","hypoalbuminaemia-approach","gastric-cancer-adult","gastric-polyps","functional-dyspepsia","perforated-peptic-ulcer","gastric-outlet-obstruction","proteinuria-approach","ugib-adult","cytomegalovirus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Epigastric pain, vomiting, weight loss and leg swelling from very low albumin — with normal liver and kidney function — plus huge gastric folds in the body/fundus (sparing the antrum) on endoscopy suggests Ménétrier disease; a deep (snare) biopsy confirms foveolar hyperplasia and excludes lymphoma/cancer; treat H. pylori, give protein-rich diet and acid suppression, consider cetuximab or gastrectomy for severe disease, and survey for gastric cancer; in children it usually follows CMV and resolves.${r(1,2)}</p>
<div class="glance">
<div><h4>Folds</h4><p>Giant, body.</p></div>
<div><h4>Albumin</h4><p>Low.</p></div>
<div><h4>Acid</h4><p>Low.</p></div>
<div><h4>Biopsy</h4><p>Snare/deep.</p></div>
<div><h4>Treat</h4><p>Cetuximab.</p></div>
<div><h4>Child</h4><p>CMV, transient.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, giant gastric folds with hypoalbuminaemia need deep biopsies at JDWNRH endoscopy to exclude gastric cancer and lymphoma (common in Bhutan); eradicate H. pylori with ${dr("omeprazole")}, ${dr("amoxicillin")} and ${dr("clarithromycin")}; cetuximab and surgery need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare; adult disease chronic and progressive (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Excess TGF-α–EGFR signalling expands mucus-secreting foveolar cells and depletes parietal cells, causing hypochlorhydria and protein leakage through widened tight junctions.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Cetuximab vs gastrectomy as definitive therapy; cancer risk magnitude.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Epigastric pain, nausea, vomiting, anorexia, weight loss.</li><li>Oedema, ascites (hypoalbuminaemia).</li><li>GI bleeding, anaemia; diarrhoea.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Gastric lymphoma", "Infiltrate on biopsy"],["Linitis plastica/adenocarcinoma", "Signet-ring cells, rigid stomach"],["Zollinger–Ellison", "High gastrin and acid, ulcers"],["Nephrotic syndrome", "Proteinuria"],["Eosinophilic gastritis", "Eosinophils, allergy"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Endoscopy with snare or deep biopsy; CMV and H. pylori testing.</li><li>Albumin, urine protein, LFTs; stool alpha-1-antitrypsin.</li><li>Gastric pH, gastrin; CT/EUS.</li></ul>
` },

{ id: "staging", title: "Ménétrier tool", html: `
<p>Enter albumin and findings: the tool suggests severity and management.</p>
<div class="calc" data-calc="menecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>High-protein diet; ${dr("omeprazole")}; ${dr("octreotide")} in selected.${r(1,2)}</li><li>H. pylori eradication.</li><li>Cetuximab (anti-EGFR) for severe adult disease.</li><li>Total gastrectomy for refractory protein loss, bleeding or dysplasia.</li><li>Children: supportive; ganciclovir for severe CMV.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Cetuximab: acneiform rash, hypomagnesaemia, infusion reactions.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: usually resolves in weeks.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Superficial biopsies non-diagnostic", "Snare/EUS-guided deep biopsy"],["Albumin 15 g/L, oedema", "Nutrition, IV albumin, cetuximab/surgery"],["Dysplasia found", "Gastrectomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe hypoalbuminaemia, thrombosis, bleeding, gastric adenocarcinoma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Endoscopy every 1–2 years in adults.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypoalbuminaemia + giant gastric folds", [F.s("Deep biopsy, H. pylori, CMV"), F.a, F.d("Foveolar hyperplasia, no tumour?"), F.b([["Yes", F.e("Ménétrier: eradicate, support, cetuximab")], ["No", F.e("Lymphoma/cancer pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Biopsy too shallow", "Missed diagnosis", "Snare biopsy"],["Hunting liver/kidney only for low albumin", "Missed gut loss", "Think protein-losing gastropathy"],["No surveillance", "Missed cancer", "Endoscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gastric region spared?", "Antrum.")}
${qa("Intern/MO", "Why oedema?", "Protein loss from stomach — hypoalbuminaemia.")}
${qa("Specialist", "Targeted drug?", "Cetuximab (anti-EGFR).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cetuximab for Ménétrier disease trial (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3638759" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Ménétrier disease clinical and radiological features review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10586083/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, TGF-α, cetuximab, paediatric CMV, cancer risk", "<span class='warn'>Search summary</span>", "Reviews/trial"],["Symptoms, biopsy, differential, gastrectomy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "menecalc"]], "qc")}
` }
]
});
