/* Juvenile xanthogranuloma — NEW (batch N-418, 22 Dec 2026). Related: langerhans-cell-histiocytosis, neurocutaneous-syndromes, mastocytosis, birthmarks, xanthelasma-xanthomas, melanocytic-naevi, uveitis, congenital-glaucoma, glaucoma, leukaemia-lymphoma. Sources (search summaries): PMC5710043 (iris JXG infant — hyphema, glaucoma, 75% first 9 months, Touton cells, ocular 0.3–0.4%, iris 68%, steroids mainstay); EyeWiki Juvenile xanthogranuloma (ocular features, diffuse JXG); PMC10265478, PMC7841722 (NF1, Niemann–Pick, urticaria pigmentosa; 20–32-fold JMML risk; triple disease); PubMed 40666774; QxMD 29450403; SAGE Open Med Case Rep 2022; PMC2074636 (NF1 leukaemia). Lesion appearance, sites, natural regression, dermoscopy, immunohistochemistry, eye exam indications, systemic JXG, differential, lipids, management recalled, marked. Calculator: jxgcalc. */
registerPage({
id: "juvenile-xanthogranuloma",
title: "Juvenile xanthogranuloma",
subtitle: "Reviews and case reports (via search summary): benign non-Langerhans histiocytic skin disorder of infants and children, 75% in first 9 months; Touton giant cells; ocular JXG in 0.3–0.4% of cutaneous cases; iris most common intraocular site (68%) — iris nodule, spontaneous hyphema, high IOP; bilateral uveitis/hyphema/glaucoma in infants should prompt diffuse JXG consideration; corticosteroids mainstay for iris JXG; prompt treatment prevents recurrent hyphema, glaucoma and vision loss; associations NF1, Niemann–Pick, urticaria pigmentosa; NF1 + JXG — 20–32-fold higher JMML risk than NF1 alone — screening suggested; \"triple disease\". Recalled: firm yellow-orange-red dome papules/nodules 0.5–2 cm, head/neck/trunk, solitary (most) or multiple; may be present at birth; spontaneous regression over 1–6 years leaving atrophy/pigmentation; dermoscopy \"setting sun\" yellow centre with erythematous rim; biopsy if uncertain (CD68+, factor XIIIa+, CD1a−, S100−); multiple lesions in child < 2 years → eye exam (risk of ocular involvement higher); systemic JXG (liver, lung, CNS) rare — may need chemotherapy; check café-au-lait macules (NF1); differential — Spitz naevus, mastocytoma (Darier sign), molluscum, Langerhans cell histiocytosis, xanthomas (check lipids — normal in JXG); management — reassurance, no treatment for skin lesions, excision if diagnostic doubt/cosmetic; FBC if NF1.",
age: "Infants and young children", specs: ["derm","paeds","eye"],
keywords: ["juvenile xanthogranuloma","jxg","yellow papule infant","orange nodule baby skin","touton giant cell","non langerhans histiocytosis","iris xanthogranuloma hyphema infant","nf1 jxg jmml"],
related: ["langerhans-cell-histiocytosis","neurocutaneous-syndromes","mastocytosis","birthmarks","xanthelasma-xanthomas","melanocytic-naevi","uveitis","congenital-glaucoma","glaucoma","leukaemia-lymphoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A firm yellow-orange dome-shaped papule or nodule on the head, neck or trunk of an infant is usually juvenile xanthogranuloma — benign and fading by itself over a few years; reassure and leave it, but examine the eyes (especially with multiple lesions under 2 years — iris lesions can bleed and cause glaucoma), look for café-au-lait spots, and if NF1 is present watch the blood count for the rare leukaemia JMML.${r(1,2)}</p>
<div class="glance">
<div><h4>Lesion</h4><p>Yellow-orange.</p></div>
<div><h4>Age</h4><p>&lt; 1 year.</p></div>
<div><h4>Course</h4><p>Regresses.</p></div>
<div><h4>Eye</h4><p>Iris, hyphema.</p></div>
<div><h4>NF1</h4><p>JMML risk.</p></div>
<div><h4>Treat</h4><p>Observe.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, infants with yellow skin nodules can be reassured by paediatrics/dermatology; arrange an eye examination at JDWNRH for multiple lesions or any red eye/hyphaema, and a blood count if café-au-lait spots suggest NF1 ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most common non-Langerhans histiocytosis (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Benign proliferation of dermal dendritic/macrophage-lineage histiocytes that become lipid-laden (foam and Touton cells) without lipid abnormality.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for routine eye screening in solitary lesions varies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Red-brown then yellow papules/nodules; solitary or multiple.</li><li>Ocular: iris nodule, heterochromia, hyphema, glaucoma.</li><li>Rare systemic lesions.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Spitz naevus", "Pink-red, dermoscopy pattern"],["Mastocytoma", "Darier sign (urticates)"],["Langerhans cell histiocytosis", "Scaly, seborrhoeic, CD1a+"],["Molluscum", "Umbilicated, pearly"],["Xanthomas", "Abnormal lipids"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical/dermoscopy; biopsy if doubt.</li><li>Eye exam (slit lamp) — multiple lesions, under 2 years.</li><li>FBC if NF1; imaging if systemic symptoms.</li></ul>
` },

{ id: "staging", title: "JXG tool", html: `
<p>Enter age and lesion count: the tool suggests screening.</p>
<div class="calc" data-calc="jxgcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Skin: observe; excise only if diagnostic doubt.${r(1,2)}</li><li>Iris JXG: topical/periocular steroids, IOP control (${dr("timolol")}).</li><li>Systemic JXG: oncology (chemotherapy rarely).</li><li>NF1 + JXG: FBC monitoring.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical steroids for eye under ophthalmology.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>NF1: higher JMML risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Infant with spontaneous hyphaema", "Consider iris JXG — ophthalmology"],["Many lesions, café-au-lait spots", "NF1 evaluation, FBC, eye exam"],["Parent wants removal", "Reassure; regression expected"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hyphaema, glaucoma, vision loss; rare systemic disease; JMML in NF1.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 6–12 months until regression.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Yellow nodule in infant", [F.s("Dermoscopy; count lesions"), F.a, F.d("Multiple or eye symptoms or NF1?"), F.b([["Yes", F.e("Eye exam ± FBC")], ["No", F.e("Reassure, observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Excising all lesions", "Unnecessary scars", "Observe"],["No eye exam with multiple lesions", "Missed glaucoma", "Ophthalmology"],["Ignoring café-au-lait", "Missed NF1/JMML", "Full skin exam"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical lesion colour?", "Yellow-orange.")}
${qa("Intern/MO", "Commonest eye site?", "Iris.")}
${qa("Specialist", "Triple association?", "JXG, NF1 and JMML.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Iris juvenile xanthogranuloma in an infant (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5710043/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">EyeWiki. Juvenile xanthogranuloma (via search summary). <a href="https://eyewiki.aao.org/Juvenile_Xanthogranuloma" target="_blank" rel="noopener">EyeWiki</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Age, ocular frequency, NF1/JMML risk, steroids", "<span class='warn'>Search summary</span>", "Reviews/case reports"],["Appearance, regression, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "jxgcalc"]], "qc")}
` }
]
});
