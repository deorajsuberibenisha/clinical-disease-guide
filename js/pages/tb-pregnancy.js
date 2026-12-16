/* Tuberculosis in pregnancy and the newborn — NEW (batch N-124, 16 Dec 2026).
   Related: tb-adult, tb-child, congtb-child, hiv-adult, antenatal-care, breastfeeding, iris-hiv-tb.
   Sources: this guide's tb-adult page (Bhutan national TB guideline: first-line drugs safe in pregnancy, full course; pyridoxine 25 mg for
   pregnant/breastfeeding women on isoniazid; vitamin K to newborn on rifampicin; HPMZ and BPaLM contraindicated in pregnancy/breastfeeding;
   short regimens excluded in pregnancy); WHO TB Knowledge Sharing Platform and PMC reviews via search (TPT for pregnant women with HIV after
   excluding disease; INH safe with liver monitoring; baseline LFT when feasible); CDC TB in pregnancy via search (avoid 3HP in pregnancy;
   breastfeeding allowed on first-line drugs; pyridoxine 25–50 mg). Marked: streptomycin avoidance, newborn isoniazid/BCG sequence, ART
   timing (expert/WHO practice not read). No image used. */
registerPage({
id: "tb-pregnancy",
title: "Tuberculosis in pregnancy",
subtitle: "TB treatment is safe in pregnancy and must not be delayed — untreated TB is far more dangerous to mother and baby. Use the standard regimen with pyridoxine, watch the liver, protect the newborn with vitamin K, preventive treatment and BCG, and keep breastfeeding.",
age: "Pregnant and breastfeeding women; newborns", specs: ["obg", "id"],
keywords: ["TB in pregnancy", "tuberculosis pregnancy", "anti-TB drugs pregnancy", "newborn of mother with TB", "isoniazid preventive therapy pregnancy", "TB breastfeeding", "congenital TB"],
related: ["tb-adult", "tb-child", "congtb-child", "hiv-adult", "antenatal-care", "breastfeeding", "iris-hiv-tb"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">First-line TB drugs are <b>safe in pregnancy — give the full course</b>, with pyridoxine 25 mg; vitamin K to the newborn of a mother on rifampicin (Bhutan TB guideline, as in tb-adult).${r(1)} Preventive therapy for pregnant women with HIV once disease is excluded (WHO); avoid 3HP in pregnancy (CDC).${r(2)}</p>
<div class="glance">
<div><h4>Treat</h4><p>Standard HRZE.</p></div>
<div><h4>Add</h4><p>Pyridoxine.</p></div>
<div><h4>Liver</h4><p>Watch.</p></div>
<div><h4>Avoid</h4><p>Streptomycin.</p></div>
<div><h4>Baby</h4><p>Vit K, TPT, BCG.</p></div>
<div><h4>Breastfeed</h4><p>Yes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's TB programme provides ${dr("rifampicin")}, ${dr("isoniazid")}, ${dr("pyrazinamide")}, ${dr("ethambutol")} fixed-dose combinations and ${dr("pyridoxine")} free ${LB.loc()}. Shorter regimens are excluded in pregnancy and breastfeeding (tb-adult) ${r(1)}. Screen pregnant women with cough ≥ 2 weeks at ANC ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Why it matters", html: `<p>Untreated TB raises maternal death, preterm birth, low birth weight and congenital/neonatal TB ${LB.exp()}.</p>` },

{ id: "patho", title: "Transmission to baby", html: `<p>Congenital (rare, haematogenous) or airborne after birth ${LB.exp()} (see congtb-child).</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `${tbl(["Point", "Option A", "Option B", "This guide"], [
["TPT timing in pregnant PLHIV", "Start in pregnancy (WHO)", "Defer to postpartum (some trials)", "Follow national programme " + LB.loc()]])}` },

{ id: "presentation", title: "Presentation", html: `<ul><li>Cough, fever, night sweats, poor weight gain — easily attributed to pregnancy ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Differential", html: `${tbl(["Condition", "Clue"], [["Pneumonia", "Acute"],["Heart failure (MS)", "Orthopnoea"],["HIV-related infection", "CD4"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [
["Sputum GeneXpert", "First"],["CXR with abdominal shield", "Safe " + LB.exp()],["HIV test", "All"],["LFT baseline", "WHO via summary"]])}` },

{ id: "staging", title: "TB-pregnancy tool", html: `
<p>Choose the situation and tick features: the tool gives the plan (Bhutan TB guideline; WHO/CDC).</p>
<div class="calc" data-calc="tbpreg"></div>
` },

{ id: "manage", title: "Management", html: `<ul>
<li>2HRZE/4HR full course; ${dr("pyridoxine")} 25 mg (tb-adult).</li>
<li>Avoid streptomycin/aminoglycosides ${LB.exp()}.</li>
<li>HIV: ART early; dolutegravir twice daily with rifampicin ${LB.exp()}.</li>
<li>Newborn: ${dr("vitamin_k")}; isoniazid preventive therapy if mother infectious, then BCG ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Pregnancy"], [
[dr("isoniazid"), "Safe + pyridoxine"],[dr("rifampicin"), "Safe; vit K to newborn"],[dr("pyrazinamide"), "Used (WHO practice) " + LB.exp()],[dr("ethambutol"), "Safe"]])}` },

{ id: "populations", title: "Breastfeeding", html: `<p>Breastfeeding is safe on first-line drugs (CDC); mother wears a mask while infectious ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [
["Smear-positive at 34 weeks", "Treat; plan newborn TPT"],["Jaundice on treatment", "Stop; specialist; HELLP?"],["MDR-TB pregnant", "DR-TB team"]])}` },

{ id: "complications", title: "Complications", html: `<p>Hepatotoxicity (higher postpartum), congenital TB ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Monthly clinical review, sputum at 2 and 6 months; check baby at birth and 2 weeks ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Pregnant woman with TB", [F.s("Confirm (Xpert)"), F.a, F.e("HRZE + pyridoxine; HIV test"), F.a, F.e("Newborn: vit K, assess, TPT/BCG")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [
["Delaying treatment until after delivery", "Maternal/neonatal TB", "Treat now"],["Separating baby from mother", "Stops breastfeeding", "Mask, TPT"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Are first-line TB drugs safe in pregnancy?", "Yes (tb-adult).")}
${qa("Intern/MO", "Supplement with isoniazid?", "Pyridoxine 25 mg.")}
${qa("Specialist", "TPT regimen to avoid in pregnancy?", "3HP (CDC).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">National TB Control Programme, Bhutan — as summarised in this guide's Tuberculosis (adult) chapter.</li>
<li id="ref-2">WHO TB Knowledge Sharing Platform; CDC TB in pregnancy; PMC11021021, PMC10013360 (via search summaries).</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan TB guidance (tb-adult)", "<span class='pass'>Checked</span>", "Pyridoxine, vit K"],["WHO/CDC", "<span class='warn'>Search summaries</span>", "TPT, breastfeeding"],["Calculator", "<span class='pass'>Tested</span>", "tbpreg"]], "qc")}` }
]
});
