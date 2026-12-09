/* Adenomyosis. NEW disease (batch N-87, 9 Dec 2026). Related: endometriosis-dysmenorrhoea, fibroids-adult, aub-adult.
   Sources read: Bhutan STG 2024 (adenomyosis named only in a list of causes). NEML 2025: tranexamic acid 250 mg, mefenamic acid,
   norethisterone, levonorgestrel. Merck Manual Professional, Adenomyosis (Oct 2025: endometrial glands and stroma within the
   myometrium; heavy menstrual bleeding, dysmenorrhoea, anaemia; uterus diffusely enlarged, up to about 12-week size; transvaginal
   ultrasound or MRI; hysterectomy most effective; combined oral contraceptives usually unsuccessful; levonorgestrel IUD can help).
   NHS, Adenomyosis (reviewed Oct 2026: usually diagnosed over 35; heavy, painful periods, pelvic pain, bloating; ultrasound or MRI;
   treatment — NSAIDs, tranexamic acid, hormonal treatments (IUS, pill, progestogens, GnRH analogues), uterine artery embolisation,
   endometrial ablation for some; hysterectomy is the only cure). */
registerPage({
id: "adenomyosis",
title: "Adenomyosis",
subtitle: "The lining of the womb grows into the muscle wall of the womb, making it bulky and tender. Women — usually over 35 — have heavy, painful periods and sometimes constant pelvic pain and anaemia. Ultrasound or MRI shows it. Pain-killers, tranexamic acid and a hormone coil help many; removing the womb (hysterectomy) is the only cure.",
age: "Women, usually over 35", specs: ["obg"],
keywords: ["adenomyosis", "bulky uterus", "heavy painful periods", "menorrhagia dysmenorrhoea", "boggy uterus", "uterine adenomyosis", "levonorgestrel IUS adenomyosis", "hysterectomy adenomyosis"],
related: ["endometriosis-dysmenorrhoea", "fibroids-adult", "aub-adult", "anaemia-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Heavy, painful periods with a diffusely enlarged, tender uterus in a woman over 35 suggests adenomyosis; confirm with transvaginal ultrasound or MRI, treat bleeding and pain, and offer hysterectomy as the definitive cure when family is complete (Merck; NHS).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>What</h4><p>Endometrium inside the myometrium (Merck).</p></div>
<div><h4>Who</h4><p>Usually over 35 (NHS).</p></div>
<div><h4>Symptoms</h4><p>Heavy, painful periods; anaemia (Merck).</p></div>
<div><h4>Exam</h4><p>Uterus up to 12-week size (Merck).</p></div>
<div><h4>Scan</h4><p>TVUS or MRI (Merck).</p></div>
<div><h4>Cure</h4><p>Hysterectomy only (NHS).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG names adenomyosis among causes of heavy menstrual bleeding. NEML has tranexamic acid, mefenamic acid and norethisterone; the hormone coil (LNG-IUS) and MRI are at referral hospitals. Always check haemoglobin — chronic heavy bleeding causes iron deficiency anaemia.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Pathology", "Endometrial glands and stroma in myometrium (Merck)"],
["Age", "Usually over 35 (NHS)"],
["Uterus", "Diffusely enlarged, up to ~12-week size (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Adenomyosis", [F.s("Endometrium invades myometrium"), F.a, F.e("Bulky, tender uterus"), F.a, F.b([["Bleeding", F.e("Heavy periods, anaemia")], ["Pain", F.e("Dysmenorrhoea, pelvic pain")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "NHS", "This guide"], [
["Combined pill", "Usually unsuccessful", "A hormonal option", "Try LNG-IUS first"],
["Embolisation", "—", "An option", "Specialist"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Heavy menstrual bleeding", "Merck; NHS"],
["Dysmenorrhoea, pelvic pain", "Merck; NHS"],
["Bloating", "NHS"],
["Anaemia", "Merck"],
["Bulky uterus", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Fibroids", "Irregular, knobbly uterus; ultrasound"],
["Endometriosis", "Can coexist; pain outside periods"],
["Endometrial cancer", "Older, postmenopausal or intermenstrual bleeding — biopsy"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Haemoglobin, ferritin", "Anaemia"],
["Transvaginal ultrasound", "First-line (Merck)"],
["MRI", "If unclear (Merck; NHS)"],
["Endometrial sampling", "If cancer risk factors"]])}
` },

{ id: "staging", title: "Adenomyosis treatment helper", html: `
<p>Tick the features and goals; the tool lists suitable options (Merck; NHS).</p>
<div class="calc" data-calc="adenoplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Pain: NSAIDs such as mefenamic acid (NHS).${r(2)}</li>
<li>Bleeding: tranexamic acid (NHS); levonorgestrel IUS can help (Merck).</li>
<li>Other hormonal options: progestogens such as norethisterone, GnRH analogues (NHS). Combined pill often unsuccessful (Merck).</li>
<li>Uterine artery embolisation (NHS).</li>
<li><b>Hysterectomy</b> — most effective and the only cure (Merck; NHS).${r(1)}</li>
<li>Treat iron deficiency.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Mefenamic acid", "Pain (NSAID)", "NEML; dose per card"],
["Tranexamic acid", "Heavy bleeding (NHS)", "NEML"],
["Levonorgestrel IUS", "Bleeding, pain (Merck)", "Referral hospitals"],
["Norethisterone", "Progestogen (NHS)", "NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Wishing pregnancy", "Avoid hysterectomy; medical options"],
["Anaemic", "Iron; consider urgent control of bleeding"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["42-year-old, heavy painful periods, Hb 8, bulky uterus", "Iron, tranexamic acid, ultrasound, discuss LNG-IUS/hysterectomy"],
["30-year-old wanting children", "Medical treatment; specialist advice"],
["Bleeding between periods at 50", "Endometrial biopsy first"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Iron deficiency anaemia", "Merck"],
["Chronic pelvic pain, reduced quality of life", "NHS"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review symptom control and haemoglobin in 3 months; escalate if uncontrolled.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Adenomyosis on MRI", src: "images/adenomyosis-mri.jpg", mod: "Sagittal T2 MRI pelvis", ctx: "Adenomyosis", loc: "Posterior uterine wall (arrow)", find: "Grossly thickened posterior myometrium containing many small bright foci", interp: "Diffuse myometrial thickening with tiny cystic foci is typical of adenomyosis; MRI is used when ultrasound is unclear (Merck)", by: "Dr Varun Babu, Radiopaedia.org (rID 43504)", page: "https://commons.wikimedia.org/wiki/File:Adenomyosis_MRI.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Heavy painful periods, bulky uterus", [F.e("Hb, ultrasound"), F.a, F.e("NSAID + tranexamic acid ± LNG-IUS"), F.a, F.d("Controlled?"), F.a, F.b([["Yes", F.ok("Continue, review")], ["No, family complete", F.e("Hysterectomy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not checking haemoglobin", "Severe anaemia missed", "Always check"],
["Missing endometrial cancer", "Delayed diagnosis", "Biopsy if risk factors"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "Endometrial tissue within the myometrium (Merck).")}
${qa("Intern/MO", "Imaging?", "Transvaginal ultrasound or MRI (Merck).")}
${qa("Specialist", "Only cure?", "Hysterectomy (NHS).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Adenomyosis. Oct 2025. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/endometriosis/adenomyosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NHS. Adenomyosis. Reviewed Oct 2026. <a href="https://www.nhs.uk/conditions/adenomyosis/" target="_blank" rel="noopener">nhs.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read directly</span>", "Cause list; NEML drugs"],
["Merck, NHS", "<span class='pass'>Read directly</span>", "2025–26"],
["Drug doses", "<span class='unv'>Not read</span>", "See drug cards"],
["Calculator", "<span class='pass'>Tested</span>", "adenoplan"]], "qc")}` }
]
});
