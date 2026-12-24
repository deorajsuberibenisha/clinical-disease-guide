/* Ovarian (adnexal) torsion — NEW (batch N-288, 22 Dec 2026). Related: ovarian-adult, ectopic-preg, acute-abdomen-adult, appendicitis-adult, ovarian-hyperstimulation, abdominal-pain-pregnancy, pid-adult, acute-abdomen-child, chronic-pelvic-pain-female, tubo-ovarian-abscess. Sources (search summaries): ACOG Committee Opinion No. 783 Adnexal torsion in adolescents (2019; PubMed 31348225) — minimally invasive detorsion with adnexal preservation regardless of appearance; no clinical/imaging criteria confirm diagnosis; MSD Manual Adnexal torsion (Doppler flow does not exclude torsion; whirlpool sign); paediatric series (conservative management of black-bluish ovaries safe); BMJ Best Practice. Risk factors, cyst size threshold, pregnancy and follow-up recalled, marked. Calculator: torsioncalc. */
registerPage({
id: "ovarian-torsion",
title: "Ovarian (adnexal) torsion",
subtitle: "Twisting of the ovary, often with the fallopian tube, on its vascular pedicle. This causes venous then arterial occlusion, and can lead to necrosis and loss of the ovary. It is a gynaecological emergency. Who is affected: all ages, including children, adolescents and pregnant women (especially in the first trimester and after ovarian stimulation). Risk factors are an ovarian mass of 5 cm or more (dermoid, functional or haemorrhagic cyst), polycystic or stimulated ovaries (OHSS), pregnancy, and previous torsion. In children, normal ovaries can twist. Features: sudden severe unilateral lower abdominal or pelvic pain, often intermittent and colicky, with nausea and vomiting (in about 70%). There may be a tender adnexal mass; fever if necrotic. Presentation is often atypical, so keep a low threshold for suspicion. Investigations: pregnancy test (to exclude ectopic); FBC and CRP; pelvic ultrasound with Doppler (enlarged oedematous ovary with peripheral follicles, free fluid, the whirlpool sign of a twisted pedicle, absent flow). NORMAL Doppler flow does NOT exclude torsion. There are no clinical or imaging criteria that confirm the diagnosis before surgery (ACOG 783, via search summary). Management (ACOG Committee Opinion 783, adolescents, via search summary; adult practice similar): Urgent laparoscopy when suspected; do not delay for further imaging; Detorsion and preservation of the ovary regardless of its appearance, because black or blue ovaries usually recover. Oophorectomy only if unavoidable (e.g. postmenopausal women with a suspicious mass); Cystectomy for a benign cyst (or interval surgery); consider oophoropexy for recurrent torsion or an absent contralateral ovary; In pregnancy: laparoscopy is safe in all trimesters; Follow-up ultrasound to check ovarian recovery; Differentials: ectopic pregnancy, appendicitis, ruptured or haemorrhagic cyst, PID or tubo-ovarian abscess, renal colic.",
age: "All ages (peak reproductive; children)", specs: ["obg","surg","emerg","paeds"],
keywords: ["ovarian torsion","adnexal torsion","sudden pelvic pain vomiting","whirlpool sign ultrasound","Doppler flow does not exclude torsion","laparoscopic detorsion ovarian conservation","black ovary recovery","oophoropexy recurrent torsion","ovarian cyst dermoid torsion","torsion in pregnancy","paediatric ovarian torsion","ACOG committee opinion 783"],
related: ["ovarian-adult","ectopic-preg","acute-abdomen-adult","appendicitis-adult","ovarian-hyperstimulation","abdominal-pain-pregnancy","pid-adult","acute-abdomen-child","chronic-pelvic-pain-female","tubo-ovarian-abscess"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden unilateral pelvic pain with vomiting (especially with an ovarian cyst, pregnancy or ovarian stimulation) is torsion until proven otherwise — check a pregnancy test and ultrasound, but normal Doppler flow does not exclude it; take her for urgent laparoscopy, untwist and preserve the ovary even if it looks black, and remove it only if unavoidable.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Sudden + vomiting.</p></div>
<div><h4>Risk</h4><p>Cyst ≥ 5 cm.</p></div>
<div><h4>US</h4><p>Whirlpool sign.</p></div>
<div><h4>Doppler</h4><p>Can be normal.</p></div>
<div><h4>Treat</h4><p>Laparoscopy.</p></div>
<div><h4>Ovary</h4><p>Preserve.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, adolescent girls and pregnant women with acute pelvic pain at district hospitals should get a pregnancy test and ultrasound, with early referral to a hospital able to do laparoscopy or laparotomy (JDWNRH, regional referral hospitals) — do not wait for absent Doppler flow ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Time-critical, fertility-preserving surgery ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Venous congestion → oedema → arterial compromise → infarction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of oophoropexy; timing of cystectomy.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sudden pain, vomiting, adnexal tenderness/mass.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ectopic, appendicitis, cyst rupture, PID, renal colic.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>hCG, FBC, CRP, ultrasound with Doppler.</li></ul>
` },

{ id: "staging", title: "Torsion likelihood tool", html: `
<p>Tick features: the tool estimates suspicion and actions.</p>
<div class="calc" data-calc="torsioncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Urgent laparoscopy, detorsion, conservation.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("morphine")}; ${dr("paracetamol")}; antiemetic.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: laparoscopy safe.</li><li>Children: normal ovaries can twist.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal Doppler, high suspicion", "Laparoscopy anyway"],["Black ovary at surgery", "Detort and preserve"],["Postmenopausal with complex mass", "Oophorectomy reasonable"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Ovarian loss, infection, peritonitis, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ultrasound 6–12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute pelvic pain", [F.s("hCG, ultrasound"), F.a, F.d("Torsion suspected?"), F.b([["Yes", F.e("Urgent laparoscopy — detort, preserve")], ["No", F.e("Other diagnosis pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reassured by Doppler flow", "Ovary lost", "Clinical decision"],["Oophorectomy for dark ovary", "Unneeded loss", "Preserve"],["Missing torsion in children", "Delay", "Consider in all ages"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key risk factor?", "Ovarian cyst ≥ 5 cm.")}
${qa("Intern/MO", "Does Doppler flow exclude torsion?", "No.")}
${qa("Specialist", "Black ovary management?", "Detorsion and preservation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACOG Committee Opinion 783. Adnexal torsion in adolescents (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31348225/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">MSD Manual. Adnexal torsion (via search summary). <a href="https://www.msdmanuals.com/professional/gynecology-and-obstetrics/miscellaneous-gynecologic-disorders/adnexal-torsion" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">Ovarian torsion: management and prognosis, 45 cases (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/19735822/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, conservation", "<span class='warn'>Search summary</span>", "ACOG 783, MSD"],["Risk factors, follow-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "torsioncalc"]], "qc")}
` }
]
});
