/* Bromhidrosis (body odour) — NEW (batch N-118 replacement for head-lice, which duplicated pediculosis; 16 Dec 2026).
   Related: hyperhidrosis, fungal-skin, hidradenitis-suppurativa, halitosis, adolescent-health, obesity-adult.
   Sources read: Merck Manual Professional, Bromhidrosis (Jun 2026): excessive or abnormal body odour from bacterial/yeast decomposition of sweat
   and debris; apocrine secretions odourless until bacteria form volatile acids; eccrine sweat ~100% water but eccrine bromhidrosis when
   bacteria degrade sweat-softened keratin, or after foods (curry, garlic, onion, alcohol) and drugs (penicillin); association with wet earwax
   type (ABCC11 SNP); diagnosis clinical; treatment — antiseptic soap for a few days ± clindamycin or erythromycin cream, shaving axillary hair,
   prompt change of sweaty clothes, deodorants (mask) vs antiperspirants (reduce sweat); botulinum toxin, microwave devices, lasers, surgery
   variable; evidence sparse. Marked: pitted keratolysis and erythrasma (foot/groin), trimethylaminuria and metabolic odours, olfactory
   reference disorder, aluminium chloride use (expert); Bhutan context (local). */
registerPage({
id: "bromhidrosis",
title: "Body odour (bromhidrosis)",
subtitle: "Strong body odour comes from skin bacteria breaking down sweat — usually armpit (apocrine) sweat after puberty, or sweaty feet. It is common, treatable and often a source of real distress or teasing. Hygiene, antiseptic washes, antiperspirants and sometimes topical antibiotics work; think of foot infections, metabolic odours and, when no smell is present, an olfactory reference disorder.",
age: "Adolescents and adults", specs: ["derm", "medicine"],
keywords: ["body odour", "body odor", "bromhidrosis", "osmidrosis", "smelly armpits", "smelly feet", "foot odour", "axillary odour", "pitted keratolysis", "fish odour", "trimethylaminuria", "olfactory reference"],
related: ["hyperhidrosis", "fungal-skin", "hidradenitis-suppurativa", "halitosis", "adolescent-health", "obesity-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Bromhidrosis is excessive or abnormal body odour from bacteria and yeasts decomposing sweat and skin debris (Merck).${r(1)} <b>Apocrine</b> (armpit) secretions are odourless until bacteria turn them into volatile acids; <b>eccrine</b> bromhidrosis comes from bacteria degrading sweat-softened keratin (feet) or from foods and drugs (Merck).${r(1)} Treat with antiseptic washing ± topical clindamycin or erythromycin, armpit shaving, prompt change of sweaty clothes and antiperspirants (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Bacteria + sweat.</p></div>
<div><h4>Sites</h4><p>Armpits, feet.</p></div>
<div><h4>Starts</h4><p>Puberty.</p></div>
<div><h4>First</h4><p>Antiseptic wash.</p></div>
<div><h4>Reduce sweat</h4><p>Antiperspirant.</p></div>
<div><h4>No smell?</h4><p>Olfactory reference.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Wool ghos and kiras, heavy boots in cold districts and limited hot water in rural homes encourage sweat retention; breathable undergarments and daily washing help ${LB.loc()}. Teasing about odour is a common trigger for school distress — ask sensitively ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Detail"], [
["Apocrine (axillary)", "After puberty; bacteria form volatile acids (Merck); linked to wet earwax type (ABCC11) (Merck)"],
["Eccrine (feet, keratin)", "Bacteria degrade sweat-softened keratin (Merck); pitted keratolysis " + LB.exp()],
["Diet/drug-related", "Curry, garlic, onion, alcohol, penicillin (Merck)"],
["Metabolic", "Trimethylaminuria (fishy), uraemia, liver failure, diabetic ketoacidosis " + LB.exp()]])}
` },

{ id: "patho", title: "Mechanism", html: `<p>Apocrine secretions are lipid-rich, sterile and odourless; skin bacteria (corynebacteria, staphylococci) convert them into volatile fatty acids and thioalcohols (Merck; organisms expert).${r(1)} Eccrine sweat is nearly pure water but softens keratin that bacteria then break down (Merck).${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Topical antibiotics", "Useful", "Resistance concern", "Short courses only (Merck: sparse data)"],
["Surgery/devices", "Definitive", "Variable results", "Specialist, last resort (Merck)"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Site (armpit/feet/groin/whole body), onset, sweating, diet, drugs, others noticing the smell (Merck; expert).</li>
<li>Look for hyperhidrosis, intertrigo, erythrasma, pitted soles, hidradenitis ${LB.exp()}.</li>
<li>No detectable odour but strong conviction → olfactory reference disorder ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Pitted keratolysis", "Crater-like pits on soles, sweaty feet " + LB.exp()],
["Erythrasma / intertrigo", "Brown or red patches in folds " + LB.exp()],
["Trimethylaminuria", "Fishy odour, worse after eggs/fish " + LB.exp()],
["Hidradenitis suppurativa", "Painful nodules, sinuses"],
["Olfactory reference disorder", "No odour detectable " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `<p>Diagnosis is clinical (Merck).${r(1)} Wood's lamp for erythrasma; urine trimethylamine if fishy odour; glucose, renal and liver tests if systemic illness ${LB.exp()}.</p>` },

{ id: "staging", title: "Body odour plan tool", html: `
<p>Tick the site and features: the tool suggests the likely type and a stepwise plan (Merck; foot steps expert).</p>
<div class="calc" data-calc="odourplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Daily wash with antiseptic soap for a few days (e.g. chlorhexidine) (Merck).</li>
<li>Topical ${dr("erythromycin")} or clindamycin cream short course (Merck).</li>
<li>Shave or trim armpit hair (Merck).</li>
<li>Change sweaty clothes promptly; cotton/breathable fabrics (Merck; fabrics expert).</li>
<li>Antiperspirant (aluminium chloride) at night on dry skin to reduce sweat; deodorant to mask (Merck; aluminium chloride expert).</li>
<li>Feet: dry between toes, alternate shoes, absorbent socks, antiperspirant to soles ${LB.exp()}.</li>
<li>Refractory: botulinum toxin, devices or surgery — variable results (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Chlorhexidine/antiseptic wash", "Reduce bacteria", "Merck"],
[dr("erythromycin"), "Topical, short course", "Merck"],
["Clindamycin topical", "Alternative", "Merck"],
["Aluminium chloride 20%", "Antiperspirant", "Irritation " + LB.exp()],
["Botulinum toxin", "Severe hyperhidrosis-related", "Merck"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "Puberty onset; teasing, self-esteem " + LB.exp()],
["Obesity, diabetes", "Skin folds, intertrigo " + LB.exp()],
["People with limited water", "Antiseptic wipes " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Teen bullied for armpit odour", "Practical plan, privacy, check wellbeing"],
["Smelly feet with pitted soles in boots", "Pitted keratolysis — topical antibiotic, drying"],
["Patient sure they smell, no odour found", "Olfactory reference disorder — mental health assessment"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Issue", "Note"], [
["Social isolation, distress", LB.exp()],
["Contact dermatitis from products", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review in 4–6 weeks; consider hyperhidrosis treatment or dermatology referral if persistent ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Body odour", [F.d("Odour detectable?"), F.a, F.b([["Yes", F.e("Hygiene, antiseptic, antiperspirant ± topical antibiotic")], ["No", F.e("Consider olfactory reference disorder")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Deodorant alone for heavy sweating", "Does not reduce sweat", "Antiperspirant (Merck)"],
["Missing pitted keratolysis", "Untreated infection", "Look at soles"],
["Dismissing distress", "Isolation", "Take seriously"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why does apocrine sweat smell?", "Bacterial breakdown into volatile acids (Merck).")}
${qa("Intern/MO", "Deodorant vs antiperspirant?", "Deodorant masks odour; antiperspirant reduces sweat (Merck).")}
${qa("Specialist", "Gene linked to axillary osmidrosis?", "ABCC11 (wet earwax type) (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Bromhidrosis (Jun 2026). <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/sweating-disorders/bromhidrosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck bromhidrosis", "<span class='pass'>Read directly</span>", "Mechanism, treatment"],
["Foot and metabolic causes", "<span class='warn'>Expert</span>", "—"],
["Calculator", "<span class='pass'>Tested</span>", "odourplan"]], "qc")}` }
]
});
