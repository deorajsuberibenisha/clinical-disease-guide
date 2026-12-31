/* Eosinophilic gastritis and gastroenteritis — NEW (batch N-382, 22 Dec 2026). Related: eosinophilic-oesophagitis, eosinophilia-approach, hypereosinophilic-syndrome, food-allergy, strongyloidiasis, coeliac-malabsorption, ibd-child, mastocytosis, chronic-diarrhoea-adult, bowel-obstruction-adult. Sources (search summaries): EGE reviews (PMC4130565, PMC6556468, StatPearls NBK547729 — biopsy thresholds, sampling, steroids, obstruction dosing); paediatric budesonide/prednisolone vs diet study (Pediatric Research 2019); ascites sampling case report. Klein subtypes, atopy, exclusions (Strongyloides first), steroid dose/taper, relapse, biologics recalled, marked. Calculator: egecalc. */
registerPage({
id: "eosinophilic-gastroenteritis",
title: "Eosinophilic gastritis and gastroenteritis",
subtitle: "Reviews (via search summary): diagnosis needs symptoms plus dense eosinophilic infiltration on biopsy — proposed thresholds about ≥ 30 eosinophils/hpf in stomach, ≥ 50 duodenum, > 60 ileum, > 80–100 colon (other authors use ≥ 20 or lower; no consensus); take 5–6 biopsies per affected organ to avoid false negatives; muscular involvement and eosinophilic ascites support diagnosis — sample ascitic fluid; corticosteroids are the mainstay (IV methylprednisolone 1–2 mg/kg for obstruction); paediatric study — budesonide or prednisolone with diet better than diet alone for histological response; elimination diet useful when limited food allergies identified. Recalled: rare (EGIDs beyond oesophagus); atopy in about half; peripheral eosinophilia common but not universal; Klein classification — mucosal (pain, vomiting, diarrhoea, anaemia, protein-losing enteropathy), muscular (obstruction), serosal (eosinophilic ascites); exclude parasites (Strongyloides — before steroids), drugs, IBD, coeliac, vasculitis (EGPA), hypereosinophilic syndrome, mastocytosis, lymphoma; prednisolone 0.5–1 mg/kg tapered over 6–8 weeks; relapse common — budesonide, steroid-sparing, biologics (dupilumab, anti-IL-5) in trials;",
age: "Children and adults", specs: ["gi","paeds","medicine"],
keywords: ["eosinophilic gastroenteritis","eosinophilic gastritis","eosinophilic duodenitis","eosinophilic colitis","EGID","eosinophilic ascites","eosinophils stomach biopsy","non-EoE eosinophilic disease","protein-losing enteropathy eosinophil","food allergy gut"],
related: ["eosinophilic-oesophagitis","eosinophilia-approach","hypereosinophilic-syndrome","food-allergy","strongyloidiasis","coeliac-malabsorption","ibd-child","mastocytosis","chronic-diarrhoea-adult","bowel-obstruction-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Eosinophilic gastroenteritis is a rare allergic-type inflammation of the stomach or bowel causing pain, vomiting, diarrhoea, anaemia, low protein, bowel obstruction or eosinophil-rich ascites, often in people with asthma or allergies; it is diagnosed by multiple biopsies showing many eosinophils after excluding parasites (especially Strongyloides, before any steroid), drugs and other diseases, and treated with steroids (prednisolone or budesonide) and sometimes elimination diets, with relapses common.${r(1,2)}</p>
<div class="glance">
<div><h4>Clues</h4><p>Atopy, eosinophilia.</p></div>
<div><h4>Types</h4><p>Mucosal, muscle, serosal.</p></div>
<div><h4>Biopsy</h4><p>Many sites.</p></div>
<div><h4>Exclude</h4><p>Strongyloides.</p></div>
<div><h4>Treat</h4><p>Steroids.</p></div>
<div><h4>Also</h4><p>Elimination diet.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, intestinal parasites are a far commoner cause of gut eosinophilia; check stool and treat empirically with albendazole/ivermectin before any steroid, and refer for endoscopy and biopsy if symptoms persist ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Estimated 5–8 per 100,000 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Th2-driven eosinophil infiltration of gut wall layers, often triggered by food antigens.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic eosinophil thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Mucosal: pain, nausea, vomiting, diarrhoea, iron deficiency, hypoalbuminaemia.</li><li>Muscular: obstruction, gastric outlet obstruction.</li><li>Serosal: ascites with eosinophils.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Parasites (Strongyloides, hookworm, Anisakis), drug reaction, IBD, coeliac, EGPA, HES, lymphoma, mastocytosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC (eosinophils), albumin, IgE, stool O&amp;P, Strongyloides serology.</li><li>Endoscopy with 5–6 biopsies per segment.</li><li>CT; ascitic tap (eosinophils).</li></ul>
` },

{ id: "staging", title: "EGE tool", html: `
<p>Enter counts and features: the tool checks thresholds and plan.</p>
<div class="calc" data-calc="egecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exclude/treat parasites first.${r(1,2)}</li><li>Prednisolone 0.5–1 mg/kg (max 40 mg) tapered over 6–8 weeks; IV methylprednisolone for obstruction.</li><li>Budesonide for maintenance/mild disease.</li><li>Elimination or elemental diet with dietitian.</li><li>Refractory: specialist steroid-sparing/biologics.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("budesonide_oral")}; ${dr("methylprednisolone")}; ${dr("albendazole")} before steroids; ${dr("montelukast")}/${dr("cetirizine")} adjuncts.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: diet often first-line with allergist.</li><li>Pregnancy: budesonide/prednisolone acceptable.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Eosinophilic ascites", "Serosal EGE — steroids"],["Starting steroids from endemic area", "Ivermectin cover/serology first"],["Relapse on steroid taper", "Budesonide maintenance, diet"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Obstruction, perforation (rare), malnutrition, growth failure, steroid side effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptoms, eosinophil count, albumin; repeat endoscopy if relapse.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("GI symptoms + eosinophilia", [F.s("Stool, Strongyloides"), F.a, F.d("Parasite excluded?"), F.b([["Yes", F.e("Endoscopy, biopsies; steroids")], ["No", F.e("Treat parasite")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids before excluding Strongyloides", "Hyperinfection", "Test/treat first"],["Few biopsies", "Missed diagnosis", "5–6 per segment"],["Normal blood eosinophils excludes it", "Missed", "Biopsy anyway"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three Klein subtypes?", "Mucosal, muscular, serosal.")}
${qa("Intern/MO", "Exclude before steroids?", "Strongyloides.")}
${qa("Specialist", "Gastric threshold proposed?", "≥ 30 eosinophils/hpf.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Eosinophilic gastroenteritis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6556468/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">StatPearls — Eosinophilic gastroenteritis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK547729/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, sampling, steroids", "<span class='warn'>Search summary</span>", "Reviews"],["Subtypes, exclusions, dosing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "egecalc"]], "qc")}
` }
]
});
