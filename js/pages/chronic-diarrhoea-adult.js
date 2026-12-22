/* Chronic diarrhoea in adults — approach — NEW (batch N-138, 22 Dec 2026). Related: ibs-adult, coeliac-malabsorption, giardiasis, strongyloidiasis, crohns-adult, uc-adult, microscopic-colitis, colorectal-cancer-adult, hiv-adult, chronic-pancreatitis-adult, thyroid-adult. Sources (search summaries): Arasaradnam RP et al. BSG guidelines for the investigation of chronic diarrhoea in adults, 3rd edition, Gut 2018 (PMC6204957): detailed history; FIT to rule out bleeding/prioritise; faecal calprotectin to detect inflammation (&lt; 40 years, cancer not suspected); SeHCAT/7αC4 for bile acid diarrhoea; MRI for chronic pancreatitis; consider immunodeficiency and overflow. Marked: Bhutan parasite/TB emphasis (local), thresholds (expert). Calculator: chrdiarrhoea. */
registerPage({
id: "chronic-diarrhoea-adult",
title: "Chronic diarrhoea in adults — approach",
subtitle: "Diarrhoea for more than 4 weeks. Separate functional (IBS) from organic disease with alarm features, faecal calprotectin, coeliac serology and FIT; in Bhutan always think of parasites (Giardia, Strongyloides), TB and HIV.",
age: "Adults", specs: ["gi","medicine"],
keywords: ["chronic diarrhoea","persistent diarrhoea","loose stools","faecal calprotectin","malabsorption","steatorrhoea"],
related:["ibs-adult","coeliac-malabsorption","giardiasis","strongyloidiasis","crohns-adult","uc-adult","microscopic-colitis","colorectal-cancer-adult","hiv-adult","chronic-pancreatitis-adult","thyroid-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic diarrhoea = looser stools for &gt; 4 weeks. A <b>careful history</b> guides investigation; calprotectin, coeliac serology and FIT separate inflammatory, malabsorptive and neoplastic causes from IBS.${r(1)}</p>
<div class="glance">
<div><h4>&gt; 4 weeks</h4><p>Definition.</p></div>
<div><h4>Alarm</h4><p>Blood, weight loss, age.</p></div>
<div><h4>Calprotectin</h4><p>Inflammation.</p></div>
<div><h4>Coeliac</h4><p>tTG-IgA.</p></div>
<div><h4>Stool</h4><p>Ova, Giardia.</p></div>
<div><h4>HIV</h4><p>Test.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Stool microscopy for ova, cysts and parasites, HIV testing and TB assessment come first in Bhutan; calprotectin and colonoscopy are mainly at the national referral hospital ${LB.loc()}. Empirical treatment for Giardia or worms is common practice when tests are unavailable ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Type", "Examples"], [["Functional", "IBS-D, functional diarrhoea"],["Inflammatory", "Crohn's, UC, microscopic colitis, intestinal TB"],["Infective", "Giardia, Strongyloides, amoebiasis, C. difficile, HIV-related"],["Malabsorptive", "Coeliac, pancreatic insufficiency, bile acid diarrhoea, lactose intolerance"],["Neoplastic", "Colorectal cancer, neuroendocrine tumours"],["Other", "Thyrotoxicosis, diabetes, drugs (metformin, PPI, magnesium), alcohol, overflow"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Osmotic (stops with fasting), secretory (continues at night and with fasting), inflammatory (blood, pus), or altered motility.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>BSG uses calprotectin mainly in people &lt; 40 without suspected cancer;${r(1)} in TB-endemic settings raised calprotectin also suggests intestinal TB ${LB.exp()}. SeHCAT is rarely available outside the UK — a trial of bile acid binder is often used instead ${LB.exp()}.</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Blood, nocturnal stools, weight loss, fever.</li><li>Steatorrhoea (pale, floating, hard to flush).</li><li>Drugs, alcohol, travel, HIV risk, family history of IBD/cancer/coeliac.</li><li>Examine: weight, pallor, mouth ulcers, thyroid, abdominal mass, perianal disease, rectal exam (overflow).</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["Bloody, young adult", "IBD, amoebiasis"],["Watery, older woman, NSAID/PPI", "Microscopic colitis"],["Greasy stools, alcohol", "Chronic pancreatitis"],["Anaemia, short stature, dermatitis herpetiformis", "Coeliac"],["Fever, weight loss, ileocaecal mass", "Intestinal TB, Crohn's"],["Pain relieved by defecation, no alarms", "IBS"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, CRP, U&amp;E, LFT, albumin, ferritin, B12/folate, TSH, coeliac serology (tTG-IgA + total IgA), HIV.</li><li>Stool: microscopy for ova/cysts/parasites (×3), C. difficile if recent antibiotics.</li><li>Faecal calprotectin; FIT.${r(1)}</li><li>Colonoscopy with biopsies if alarm features, raised calprotectin or age &gt; 50 ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "Work-up tool", html: `
<p>Enter features: the tool sorts the likely pathway (BSG 2018; cut-offs expert).</p>
<div class="calc" data-calc="chrdiarrhoea"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat the cause: antiparasitic, gluten-free diet, pancreatic enzymes, IBD therapy.</li><li>IBS-D: diet (low FODMAP), loperamide, low-dose amitriptyline (see ibs-adult).</li><li>Correct dehydration, potassium, nutrition.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("metronidazole")} for Giardia/amoebiasis; ${dr("loperamide")} for functional diarrhoea only after infection and IBD excluded; ${dr("amitriptyline")} 10 mg at night for IBS-D ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: Cryptosporidium, Isospora, CMV, MAC — see hiv-adult.</li><li>Older adults: overflow from impaction, microscopic colitis, cancer.</li><li>Post-cholecystectomy: bile acid diarrhoea.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman, 30, 3 months loose stools, normal bloods, calprotectin normal", "IBS-D likely; diet, loperamide"],["Man, 62, new loose stools, anaemia", "Colonoscopy"],["Farmer, 40, diarrhoea, eosinophilia, on steroids", "Strongyloides — ivermectin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dehydration, hypokalaemia, malnutrition, anaemia, missed cancer.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review results at 4–6 weeks; persistent symptoms with normal tests → gastroenterology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic diarrhoea", [F.s("History, exam, bloods, stool, HIV"), F.a, F.d("Alarm features or raised calprotectin?"), F.b([["Yes", F.e("Colonoscopy + biopsies")], ["No", F.e("Coeliac negative → IBS-D management")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Loperamide without excluding infection", "Toxic megacolon", "Stool tests first"],["Missing overflow diarrhoea", "Wrong treatment", "Rectal exam"],["Steroids before Strongyloides excluded", "Hyperinfection", "Serology/empirical ivermectin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "Looser stools for more than 4 weeks.")}
${qa("Intern/MO", "Test for inflammation?", "Faecal calprotectin.")}
${qa("Specialist", "Bile acid diarrhoea test?", "SeHCAT or serum 7α-hydroxy-4-cholesten-3-one.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Arasaradnam RP et al. Guidelines for the investigation of chronic diarrhoea in adults: British Society of Gastroenterology, 3rd edition. Gut 2018 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6204957" target="_blank" rel="noopener">PMC6204957</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["BSG 2018", "<span class='warn'>Search summary</span>", "Key recommendations"],["Bhutan parasites/TB", "<span class='warn'>Local</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "chrdiarrhoea"]], "qc")}
` }
]
});
