/* Caecal volvulus — NEW (batch N-399, 22 Dec 2026). Related: sigmoid-volvulus, bowel-obstruction-adult, acute-abdomen-adult, gastric-volvulus, colorectal-cancer-adult, constipation-adult, acute-colonic-pseudo-obstruction, abdominal-pain-pregnancy, perforated-peptic-ulcer, stercoral-colitis. Sources (search summaries): PMC3998522, PMC7982489, PMC5331133, PMC5696952, PMC8744366, PMC10914306 reviews and series (CT whirl sign, focal dilatation, 30% atypical; colonoscopic reduction ~30% success; detorsion ± caecopexy vs resection; recurrence 20–75% with detorsion alone; right hemicolectomy lowest recurrence); J Surg Case Rep 2014, 2021. Demographics, risk factors, bascule type, X-ray appearance, 12 cm threshold, anastomosis/ileostomy choice and ASCRS position recalled (ASCRS not confirmed in search), marked. Calculator: cvolcalc. */
registerPage({
id: "caecal-volvulus",
title: "Caecal volvulus",
subtitle: "Reviews and case series (via search summary): contrast CT is the reference test — whirl sign, focal caecal dilatation, loss of haustra; whirl sign accurate for separating caecal from sigmoid volvulus; about 30% lack classic signs; colonoscopic reduction succeeds in only about 30% and is generally considered ineffective (isolated successes reported); management mainly surgical — detorsion with caecopexy if viable, resection if ischaemia/gangrene; conservative care risky; detorsion alone recurrence 20–75%; right hemicolectomy had lowest recurrence and complications in one series. Recalled: younger than sigmoid volvulus patients (often 30–60), associated with a mobile caecum, previous surgery, pregnancy, distal obstruction, colonoscopy; types — axial twist, caecal bascule (caecum folds anteriorly); presentation — acute or intermittent colicky pain, distension, vomiting, constipation; X-ray — dilated caecum displaced to left upper quadrant (\"coffee bean\"/kidney shape), small bowel dilatation; caecum over 12 cm diameter risks perforation; right hemicolectomy with primary anastomosis usually when stable (ileostomy if unstable/contaminated); ASCRS 2021 volvulus guideline recommends resection over detorsion/caecopexy (recalled, not confirmed by search).",
age: "Adults (typically 30–60 years); pregnant women", specs: ["surg","gi","emerg"],
keywords: ["caecal volvulus","cecal volvulus","twisted caecum","caecal bascule","right colon volvulus","whirl sign ct","mobile caecum","coffee bean caecum left upper quadrant","large bowel obstruction young adult"],
related: ["sigmoid-volvulus","bowel-obstruction-adult","acute-abdomen-adult","gastric-volvulus","colorectal-cancer-adult","constipation-adult","acute-colonic-pseudo-obstruction","abdominal-pain-pregnancy","perforated-peptic-ulcer","stercoral-colitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Colicky abdominal pain, swelling and vomiting with a hugely dilated caecum lying in the left upper abdomen on X-ray, and a "whirl" of twisted mesentery on CT, means caecal volvulus — unlike sigmoid volvulus it rarely untwists with a scope, so resuscitate, decompress the stomach, and arrange surgery promptly (usually right hemicolectomy, which prevents recurrence); signs of peritonitis, shock or a caecum over about 12 cm mean emergency theatre.${r(1,2)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Colicky, distension.</p></div>
<div><h4>X-ray</h4><p>Caecum in LUQ.</p></div>
<div><h4>CT</h4><p>Whirl sign.</p></div>
<div><h4>Scope</h4><p>Rarely works.</p></div>
<div><h4>Treat</h4><p>Right hemicolectomy.</p></div>
<div><h4>Danger</h4><p>&gt; 12 cm, ischaemia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, sigmoid volvulus is common among highland adults, but a twisted caecum behaves differently — do not rely on sigmoidoscopic decompression; refer for CT and surgery at JDWNRH or regional referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1–3% of large bowel obstructions; second commonest colonic volvulus after sigmoid (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A congenitally mobile caecum and ascending colon (failure of fixation) twists around its mesentery (axial) or folds upward (bascule), causing closed-loop obstruction and risk of ischaemia and perforation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Detorsion with caecopexy vs resection: resection gives lower recurrence; practice and guidance increasingly favour right hemicolectomy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Acute colicky abdominal pain, distension (often asymmetric), vomiting, absolute constipation.</li><li>Intermittent episodes before acute presentation in some.</li><li>Peritonism, fever, tachycardia, shock: ischaemia or perforation.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Sigmoid volvulus", "Older, bent-tube sign from pelvis, CT apex in pelvis"],["Colonic pseudo-obstruction", "No transition point, older inpatients"],["Obstructing colon cancer", "Mass, weight loss, transition at tumour"],["Small bowel obstruction", "Small bowel dilatation only"],["Gastric volvulus", "Stomach in chest/abdomen, retching"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Abdominal X-ray: dilated caecum displaced to the left upper quadrant, small bowel dilatation.</li><li>Contrast CT: whirl sign, bird-beak, caecal diameter, ischaemia (pneumatosis, portal gas), perforation.</li><li>Lactate, blood count, electrolytes, renal function, group and save; pregnancy test.</li></ul>
` },

{ id: "staging", title: "Caecal volvulus tool", html: `
<p>Enter caecal diameter and findings: the tool sets urgency and operation choice.</p>
<div class="calc" data-calc="cvolcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitation: IV fluids, nasogastric decompression, analgesia, correct electrolytes.${r(1,2)}</li><li>Surgery: right hemicolectomy (primary anastomosis if stable, ileostomy if unstable or contaminated).</li><li>Detorsion ± caecopexy only in selected viable cases unfit for resection (high recurrence).</li><li>Colonoscopic decompression generally not recommended.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antibiotics if ischaemia/perforation (${dr("ceftriaxone")} plus ${dr("metronidazole")} or ${dr("piptazo")}); VTE prophylaxis after surgery.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: rare but serious — early surgical and obstetric involvement; MRI if CT avoided.</li><li>Older frail patients: still needs surgery; discuss risks.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Caecum 14 cm with tenderness", "Emergency surgery — perforation risk"],["Team suggests colonoscopic untwisting", "Low success — surgery preferred"],["Intermittent right-sided pain and distension episodes", "CT during episode; elective resection"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Gangrene, perforation, faecal peritonitis, sepsis, death, recurrence after detorsion.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-operative review; colonoscopy if malignancy not excluded.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Large bowel obstruction, caecum in LUQ", [F.s("Resuscitate, NG, contrast CT"), F.a, F.d("Peritonitis/ischaemia/caecum > 12 cm?"), F.b([["Yes", F.e("Emergency right hemicolectomy")], ["No", F.e("Urgent right hemicolectomy (same admission)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating like sigmoid volvulus with scope", "Delay, perforation", "Surgery for caecal volvulus"],["Detorsion alone", "High recurrence", "Resection"],["Missing on X-ray", "Delay", "CT for unclear obstruction"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical X-ray position of the twisted caecum?", "Left upper quadrant.")}
${qa("Intern/MO", "Best imaging?", "Contrast CT (whirl sign).")}
${qa("Specialist", "Preferred operation?", "Right hemicolectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Caecal volvulus review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3998522" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Caecal volvulus: diagnosis and management review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7982489" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CT signs, scope failure, surgery and recurrence", "<span class='warn'>Search summary</span>", "Reviews/series"],["Risk factors, X-ray, 12 cm threshold, ASCRS stance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cvolcalc"]], "qc")}
` }
]
});
