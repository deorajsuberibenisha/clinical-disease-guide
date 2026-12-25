/* Non-tubal ectopic pregnancy (caesarean scar, interstitial, cervical, ovarian, abdominal) — NEW (batch N-303, 22 Dec 2026). Related: ectopic-preg, pregnancy-unknown-location, placenta-accreta-spectrum, previous-caesarean-vbac, caesarean-section, miscarriage-preg, pph-preg, infertility-adult, major-haemorrhage, antenatal-care. Sources (search summaries): SMFM Consult Series #63 Cesarean scar ectopic pregnancy (2022, reaffirmed 2024; PubMed 35850938 — replaces #49 (2020); expectant management not recommended 1B; operative resection or aspiration; avoid sharp curettage; intragestational methotrexate; continuation → deliver 34+0–35+6); Jauniaux expert review on surgical evacuation; case reports on combined suction + local/IM methotrexate. Interstitial, cervical, ovarian, abdominal, heterotopic management and incidence recalled (RCOG Green-top 21, ESHRE terminology), marked. Calculator: ntepcalc. */
registerPage({
id: "non-tubal-ectopic-pregnancy",
title: "Non-tubal ectopic pregnancy (caesarean scar, interstitial, cervical, ovarian, abdominal)",
subtitle: "About 5–10% of ectopic pregnancies implant outside the fallopian tube (recalled), with higher haemorrhage risk and delayed diagnosis. Caesarean scar ectopic pregnancy (rising with caesarean rates; via search summary, SMFM Consult #63, 2022): Sac in the anterior lower segment at the scar, with an empty uterine cavity and cervix and a thin myometrium; Expectant management is NOT recommended (GRADE 1B); Options: operative resection (transvaginal or laparoscopic), ultrasound-guided uterine aspiration, or intragestational methotrexate. Systemic methotrexate alone is not advised. Avoid sharp curettage alone; If a woman chooses to continue the pregnancy, there is a high risk of placenta accreta spectrum; deliver by caesarean at 34+0 to 35+6 weeks; Other sites (recalled): Interstitial (cornual): eccentric sac with a thin myometrial mantle under 5 mm and the \"interstitial line\" sign. Late rupture causes massive bleeding. Treat with methotrexate if stable and suitable, or laparoscopic cornuostomy or wedge resection; Cervical: barrel-shaped cervix, closed internal os, sac below it. Methotrexate (systemic or local) with or without uterine artery embolisation; hysterectomy risk; Ovarian: usually diagnosed at surgery; ovarian-preserving resection; Abdominal: very rare; laparotomy; leave the placenta in situ if attached to vital structures; Heterotopic: intrauterine plus ectopic, especially after IVF; Locate the pregnancy with transvaginal ultrasound in every woman with prior caesarean and a positive test (early scan, recalled).",
age: "Women of reproductive age", specs: ["obg"],
keywords: ["caesarean scar ectopic pregnancy","interstitial cornual pregnancy","cervical ectopic pregnancy","ovarian ectopic","abdominal pregnancy","heterotopic pregnancy IVF","SMFM consult 63","intragestational methotrexate","ultrasound-guided aspiration scar pregnancy","placenta accreta risk scar pregnancy","interstitial line sign myometrial mantle","uterine artery embolisation cervical pregnancy"],
related: ["ectopic-preg","pregnancy-unknown-location","placenta-accreta-spectrum","previous-caesarean-vbac","caesarean-section","miscarriage-preg","pph-preg","infertility-adult","major-haemorrhage","antenatal-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A pregnancy implanted in a caesarean scar, the interstitial tube, cervix, ovary or abdomen is high risk for catastrophic bleeding — scan early anyone with previous caesarean, never manage scar pregnancy expectantly (resect, aspirate or inject methotrexate into the sac), treat interstitial and cervical pregnancies with methotrexate or surgery in experienced hands, and have blood and interventional radiology available.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Scar</h4><p>No expectant care.</p></div>
<div><h4>Interstitial</h4><p>Late rupture.</p></div>
<div><h4>Cervical</h4><p>Bleeding.</p></div>
<div><h4>Heterotopic</h4><p>IVF.</p></div>
<div><h4>MTX</h4><p>Local/intrasac.</p></div>
<div><h4>Plan</h4><p>Blood, IR ready.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, rising caesarean rates make scar pregnancy more likely — early transvaginal scan for women with prior caesarean is recommended; treatment should be at JDWNRH or a regional referral hospital with blood bank and surgical backup ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but dangerous ectopic sites ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Implantation in scar niche, interstitial tube, cervix or peritoneum with poor containment.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best primary treatment for scar pregnancy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often asymptomatic; bleeding; pain; shock with rupture.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Miscarriage in progress (sac sliding), low intrauterine pregnancy, tubal ectopic, molar pregnancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TVUS with Doppler, β-hCG, Hb, group and save/crossmatch, MRI if unclear.</li></ul>
` },

{ id: "staging", title: "Non-tubal ectopic tool", html: `
<p>Tick findings: the tool suggests site and management.</p>
<div class="calc" data-calc="ntepcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Site-specific surgery/methotrexate.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methotrexate")} (systemic/local); ${dr("tranexamic_acid")}; anti-D for RhD-negative women: none up to 11+6 weeks; from 12+0 weeks at least 250 IU with medical or surgical treatment (NICE, June 2026, covers up to 12+6 weeks).${r(4)}</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>IVF pregnancies: heterotopic risk.</li><li>Desire for fertility: conservative options.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sac in scar, live embryo, 7 weeks", "Resection/aspiration; counsel against continuation"],["Interstitial with haemoperitoneum", "Emergency laparoscopy/laparotomy"],["Cervical pregnancy bleeding", "Tamponade, UAE, MTX; hysterectomy if needed"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Massive haemorrhage, hysterectomy, accreta, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial hCG to negative; counsel future pregnancies (early scan).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Positive test, prior caesarean", [F.s("Early TVUS"), F.a, F.d("Sac at scar/eccentric/cervix?"), F.b([["Yes", F.e("Non-tubal ectopic — specialist plan")], ["No", F.e("Routine care / tubal ectopic pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["D&C alone for scar pregnancy", "Haemorrhage", "Aspiration/resection plan"],["Assuming intrauterine pregnancy", "Missed scar pregnancy", "Check sac location"],["Systemic MTX only", "Failure", "Intrasac/surgery"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Riskiest site for late rupture?", "Interstitial.")}
${qa("Intern/MO", "Expectant management of scar pregnancy?", "Not recommended.")}
${qa("Specialist", "Delivery timing if continued?", "34+0 to 35+6 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SMFM Consult Series #63: Cesarean scar ectopic pregnancy (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35850938/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Jauniaux E. CSP surgical evacuation review (via search summary). <a href="https://discovery.ucl.ac.uk/10176876/2/Jauniaux_Expert%20review%20CSP_Surgical%20evacuation.pdf" target="_blank" rel="noopener">UCL</a></li>
<li id="ref-3">RCOG Green-top 21 Ectopic pregnancy (recalled). <a href="https://www.rcog.org.uk/" target="_blank" rel="noopener">RCOG</a></li>
<li id="ref-4">NICE NG126. Anti-D immunoglobulin prophylaxis (updated June 2026). <a href="https://www.nice.org.uk/guidance/ng126/chapter/Anti-D-immunoglobulin-prophylaxis" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Scar pregnancy", "<span class='warn'>Search summary</span>", "SMFM"],["Other sites, incidence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ntepcalc"]], "qc")}
` }
]
});
