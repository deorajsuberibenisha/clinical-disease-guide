/* Enterocutaneous fistula — NEW (batch N-377, 22 Dec 2026). Related: anastomotic-leak, crohns-adult, short-bowel-syndrome, parenteral-nutrition, enteral-tube-feeding, stoma-care, wound-dehiscence, sepsis-adult, radiation-therapy-toxicity, nutrition-adult. Sources (search summaries): ECF reviews (PMC4882173, PMC2780046, PMC3221113 — SNAP, sepsis mandatory, 50% abscess, nutrition doubles closure, EN vs PN by output, octreotide variable); ASPEN three-phase nutrition approach (PubMed 22033622); Virginia GI nutrition article; VUMC ECF guideline. Causes, output classes, FRIENDS factors, fluid care, skin protection, timing of surgery recalled, marked. Calculator: ecfcalc. */
registerPage({
id: "enterocutaneous-fistula",
title: "Enterocutaneous fistula",
subtitle: "SNAP approach — Sepsis control and Skin care, Nutrition, Anatomy definition, Plan surgery; resolving sepsis is mandatory for spontaneous closure; about half have intra-abdominal abscesses, mostly drainable percutaneously; adequate nutrition doubles closure rates; enteral nutrition for low/moderate output, parenteral nutrition and nil by mouth for high output; reduce output with octreotide and bowel rest (variable benefit); spontaneous healing unlikely with abscess or active infection (reviews PMC4882173, PMC2780046, ASPEN three-phase approach; via search summary). Recalled: most follow surgery (anastomotic leak, enterotomy), also Crohn disease, radiation, trauma, malignancy; output — low < 200, moderate 200–500, high > 500 mL/day; factors against closure (FRIENDS: foreign body, radiation, IBD/infection, epithelialisation, neoplasm, distal obstruction, short tract < 2 cm/steroids); fluid and electrolyte (Na, K, Mg) replacement, oral rehydration solution, loperamide, PPI; stoma appliance or wound VAC to protect skin; definitive surgery usually after 3–6 (to 12) months when nutritionally replete;",
age: "Adults (mostly after abdominal surgery)", specs: ["surg","gi"],
keywords: ["enterocutaneous fistula","ECF","intestinal fistula","bowel fistula wound","high output fistula","fistula after surgery","SNAP fistula","Crohn fistula","fistula output","wound VAC fistula"],
related: ["anastomotic-leak","crohns-adult","short-bowel-syndrome","parenteral-nutrition","enteral-tube-feeding","stoma-care","wound-dehiscence","sepsis-adult","radiation-therapy-toxicity","nutrition-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bowel contents leaking through the skin, usually from a wound after abdominal surgery, is an enterocutaneous fistula; follow SNAP — treat sepsis (drain abscesses) and protect the skin, replace fluids and salts and feed the patient (enterally if output is low, intravenously if high), define the anatomy with imaging, and plan — many close on their own within weeks, but those that do not need surgery months later once the patient is well nourished.${r(1,2)}</p>
<div class="glance">
<div><h4>S</h4><p>Sepsis, skin.</p></div>
<div><h4>N</h4><p>Nutrition.</p></div>
<div><h4>A</h4><p>Anatomy.</p></div>
<div><h4>P</h4><p>Plan.</p></div>
<div><h4>High output</h4><p>&gt; 500 mL/day.</p></div>
<div><h4>Surgery</h4><p>After months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, parenteral nutrition is available mainly at JDWNRH; for fistulas at district hospitals, start fluid/electrolyte replacement, skin protection with stoma bags and early referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mortality 5–20%, mainly from sepsis and malnutrition (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tract forms from bowel to skin after leak; output causes fluid, electrolyte and protein loss and skin damage.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Benefit of octreotide; timing of definitive surgery.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Enteric content from wound/drain; fever, ileus.</li><li>Dehydration, AKI, hypokalaemia, hypomagnesaemia; skin excoriation; weight loss.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Wound infection, seroma, abscess, urinary or biliary leak.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Daily output, fluid balance, U&amp;E, Mg, albumin.</li><li>CT abdomen (abscess); fistulogram/contrast study for anatomy, distal obstruction.</li></ul>
` },

{ id: "staging", title: "Fistula tool", html: `
<p>Enter output and features: the tool classifies and plans.</p>
<div class="calc" data-calc="ecfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitate; drain abscesses; antibiotics for sepsis.${r(1,2)}</li><li>Skin: stoma appliance, barrier, wound VAC.</li><li>Fluids: replace losses; restrict hypotonic drinks; ORS; loperamide, PPI; octreotide for high output.</li><li>Nutrition: EN (low/moderate output), PN (high output or intolerance).</li><li>Definitive surgery after 3–6+ months if not closed.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("loperamide")}; ${dr("omeprazole")}; ${dr("octreotide")}; antibiotics per sepsis source.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Crohn disease: medical therapy (anti-TNF) may close fistula.</li><li>Malignancy/radiation: low spontaneous closure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Output 1.2 L/day, Na 128", "PN, IV saline, octreotide, restrict hypotonic fluids"],["Fever, CT collection", "Percutaneous drainage"],["No closure at 4 months, well nourished", "Plan definitive surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sepsis, AKI, malnutrition, skin breakdown, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weekly weight, bloods; output trend; surgical planning.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bowel content from wound", [F.s("Resuscitate; CT for abscess"), F.a, F.d("Sepsis controlled?"), F.b([["Yes", F.e("Nutrition, skin care, anatomy")], ["No", F.e("Drain, antibiotics")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Early re-operation in hostile abdomen", "More fistulas", "Wait months"],["Free oral water with high output", "Hyponatraemia, more output", "Restrict hypotonic, ORS"],["Ignoring magnesium", "Refractory hypokalaemia", "Check Mg"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "SNAP stands for?", "Sepsis/skin, Nutrition, Anatomy, Plan.")}
${qa("Intern/MO", "High-output definition?", "> 500 mL/day.")}
${qa("Specialist", "Factors preventing closure?", "FRIENDS — foreign body, radiation, IBD, epithelialisation, neoplasm, distal obstruction, short tract/steroids.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Enterocutaneous fistula review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4882173/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Metabolic and nutritional support of the ECF patient (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/22033622/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SNAP, sepsis, nutrition, octreotide", "<span class='warn'>Search summary</span>", "Reviews"],["Output classes, FRIENDS, surgery timing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ecfcalc"]], "qc")}
` }
]
});
