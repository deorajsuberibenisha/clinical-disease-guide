/* Cancer survivorship care in primary care — NEW (batch N-117, 15 Dec 2026).
   Related: breast-cancer-adult, leukaemia-lymphoma, cancer-warning-adult, palliative-care, post-gastrectomy, cardiomyopathy-adult, depression-adult.
   Sources (search summaries — full guideline texts not fetched): ASCO 2014 survivorship practice guide based on IOM 2005 'From cancer patient to
   cancer survivor: lost in transition' (prevention and detection of new/recurrent cancer, surveillance, late effects, health promotion,
   coordination between oncology and primary care; shared care); ACS/ASCO breast cancer survivorship guideline 2016 (recurrence surveillance,
   second primary screening, physical and psychosocial late effects, health promotion, care coordination, survivorship care plan); review
   (≥ 50% of survivors have late effects; depression, pain, fatigue commonest; primary care physicians often unsure). Marked: specific late-effect
   screening (cardiac, thyroid, bone, tamoxifen), Bhutan context (expert/local). No image used. */
registerPage({
id: "cancer-survivorship",
title: "Life after cancer treatment (survivorship care)",
subtitle: "More people in Bhutan now finish treatment for breast, cervical, stomach and blood cancers and come home to district care. They need checks for recurrence, help with long-term effects of chemotherapy and radiotherapy, other cancer screening, and support for fatigue, pain, mood and fear of recurrence.",
age: "Adults after cancer treatment", specs: ["onc", "medicine"],
keywords: ["cancer survivorship", "cancer survivor", "late effects of chemotherapy", "after cancer treatment", "survivorship care plan", "fear of recurrence", "anthracycline cardiotoxicity", "follow-up after cancer", "childhood cancer survivor"],
related: ["breast-cancer-adult", "leukaemia-lymphoma", "cancer-warning-adult", "palliative-care", "post-gastrectomy", "cardiomyopathy-adult", "depression-adult"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Survivorship care has 4 parts: <b>surveillance for recurrence and new cancers, managing late effects, health promotion, and coordination</b> between oncology and primary care (ASCO/IOM).${r(1)} At least half of survivors have late effects; depression, pain and fatigue are the commonest (review).${r(2)}</p>
<div class="glance">
<div><h4>Recurrence</h4><p>Ask, examine.</p></div>
<div><h4>Late effects</h4><p>Heart, bone.</p></div>
<div><h4>Mood</h4><p>Screen.</p></div>
<div><h4>Fatigue</h4><p>Common.</p></div>
<div><h4>Lifestyle</h4><p>Weight, no tobacco.</p></div>
<div><h4>Plan</h4><p>From oncology.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Cancer treatment is centred at JDWNRH, with some patients referred to India; follow-up increasingly happens at district hospitals ${LB.loc()}. Ask for the treatment summary (drugs, radiotherapy sites, doses) and keep it in the file ${LB.loc()}. Traditional medicine use is common — discuss openly ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Components (ASCO/IOM)", html: `
${tbl(["Component", "Content"], [
["Surveillance", "Recurrence, second cancers"],
["Late effects", "Physical and psychosocial"],
["Health promotion", "Activity, diet, tobacco, alcohol"],
["Coordination", "Shared care, care plan"]])}
` },

{ id: "patho", title: "Why late effects occur", html: `<p>Chemotherapy and radiotherapy injure heart, nerves, gonads, thyroid, bone and cause second cancers ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Routine tumour markers/scans", "Intensive", "Symptom-led", "Follow oncology plan " + LB.exp()]])}
` },

{ id: "presentation", title: "Common problems", html: `
<ul>
<li>Fatigue, pain, neuropathy, lymphoedema, sexual problems, infertility, cognitive 'chemo brain' ${LB.exp()}.</li>
<li>Depression, anxiety, fear of recurrence (review).</li>
<li>Financial and work difficulties ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "Red flags", html: `${tbl(["Symptom", "Think"], [
["New lump, bone pain, weight loss", "Recurrence"],
["Breathlessness, oedema", "Cardiotoxicity"],
["Back pain + weakness", "Cord compression (see oncology-emergencies)"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [
["Per oncology plan", "Recurrence"],
["Echo", "Anthracycline/trastuzumab, symptoms " + LB.exp()],
["TSH", "Neck radiotherapy " + LB.exp()],
["Lipids, glucose, BP", "All"]])}` },

{ id: "staging", title: "Survivorship plan tool", html: `
<p>Choose the cancer and tick treatments: the tool builds a follow-up checklist (ASCO; ACS/ASCO; expert marked).</p>
<div class="calc" data-calc="survivplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Exercise for fatigue; treat pain; ${dr("gabapentin")} or ${dr("amitriptyline")} for neuropathy ${LB.exp()}.</li>
<li>Depression: ${dr("fluoxetine")} (not with tamoxifen — CYP2D6) ${LB.exp()}.</li>
<li>Bone: ${dr("calcium_vitd")} on aromatase inhibitors ${LB.exp()}.</li>
<li>Vaccinations, cancer screening ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use"], [
[dr("gabapentin"), "Neuropathy"],
[dr("fluoxetine"), "Depression (avoid with tamoxifen)"],
[dr("calcium_vitd"), "Bone"]])}
<p>${LB.exp()}</p>
` },

{ id: "populations", title: "Special groups", html: `${tbl(["Group", "Point"], [
["Childhood cancer survivors", "Lifelong risk-based care (search summary)"],
["Young women", "Fertility, early menopause " + LB.exp()]])}` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Breast survivor, breathless 5 years after doxorubicin", "Echo"],
["Lymphoma survivor, fatigue, TSH high", "Thyroxine"],
["Constant fear of recurrence", "Counselling"]])}
` },

{ id: "complications", title: "Late effects", html: `${tbl(["Organ", "Example"], [
["Heart", "Cardiomyopathy"],["Thyroid", "Hypothyroidism"],["Bone", "Osteoporosis"],["Second cancer", "After radiotherapy"]])}<p>${LB.exp()}</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Yearly review in primary care plus oncology schedule ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Survivor visit", [F.s("Treatment summary"), F.a, F.e("Recurrence check + late effects + mood"), F.a, F.e("Health promotion; screening")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No treatment summary", "Missed late effects", "Ask for it"],
["Ignoring mood", "Depression", "Screen"],
["Forgetting other cancer screening", "Missed cancers", "Continue"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Four parts of survivorship care?", "Surveillance, late effects, health promotion, coordination (ASCO/IOM).")}
${qa("Intern/MO", "Commonest problems?", "Depression, pain, fatigue (review).")}
${qa("Specialist", "Why avoid fluoxetine with tamoxifen?", "CYP2D6 inhibition reduces activation (expert).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">American Society of Clinical Oncology. Providing high quality survivorship care in practice (2014); IOM 2005 (via search summaries).</li>
<li id="ref-2">Runowicz CD et al. ACS/ASCO Breast cancer survivorship care guideline. J Clin Oncol 2016 (PubMed 26641959) and review (PMC4465253) via search summaries.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["ASCO, ACS/ASCO", "<span class='warn'>Search summaries</span>", "Framework"],
["Late-effect screening", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "survivplan"]], "qc")}` }
]
});
