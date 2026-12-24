/* Imperforate hymen — NEW (batch N-149, 22 Dec 2026, session fac334e4). Sources (search summaries): Lardenoije, BMJ Case Rep (PMC3029536; occurs in 0.05% of women; primary amenorrhoea + cyclical pain); PMC9464463 (3.4 L haematocolpos; cruciate hymenotomy); PMC8680947 (rare in infancy; tense bluish bulging membrane pathognomonic; acute urinary retention); PMC6501474 (incidence 0.01–0.05%; X-shaped hymenotomy standard; late discovery → pain, infection, hydronephrosis, endometriosis, infertility; virginity-sparing technique); Clin Case Rep 2022 PMC9040558 (ultrasound/MRI for associated anomalies); Radiopaedia (not a Müllerian anomaly; simple incision or U-shaped excision); PMC3758851 (tenesmus; re-occlusion after hymenotomy). Bhutan STG: no section. Marked: newborn exam advice (expert). */
registerPage({
id: "imperforate-hymen",
title: "Imperforate Hymen and Haematocolpos",
subtitle: "A teenage girl with developed breasts, no periods and monthly lower abdominal pain may have menstrual blood trapped behind an imperforate hymen. A bluish bulging membrane at the introitus is diagnostic, and a simple hymenotomy cures it.",
age: "Newborn girls and adolescents", specs: ["obg","paeds","surg"],
keywords: ["imperforate hymen","haematocolpos","hematocolpos","haematometrocolpos","cryptomenorrhoea","primary amenorrhoea cyclical pain","bulging hymen","hymenotomy","urinary retention girl"],
related: ["puberty-disorders","adolescent-health","acute-abdomen-child","endometriosis-dysmenorrhoea","labial-adhesions"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Think of it in a girl with <b>primary amenorrhoea, cyclical lower abdominal pain and normal breast development</b>; a <b>tense bluish bulging membrane</b> at the introitus is pathognomonic.${r(1,2)} It affects about 0.01–0.05% of girls.${r(3)} Treatment is a cruciate or X-shaped hymenotomy under anaesthesia.${r(3)}</p>
<div class="glance">
<div><h4>Age</h4><p>2–4 years after breast budding.</p></div>
<div><h4>Pain</h4><p>Monthly, increasing.</p></div>
<div><h4>Sign</h4><p>Blue bulge at introitus.</p></div>
<div><h4>Urine</h4><p>May cause retention.</p></div>
<div><h4>Image</h4><p>Ultrasound: blood-filled vagina.</p></div>
<div><h4>Treat</h4><p>Hymenotomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Girls may hide symptoms out of embarrassment; examine the external genitalia (with consent and a chaperone) in any adolescent with amenorrhoea and pelvic pain ${LB.loc()}. Refer to gynaecology at a regional or national hospital; explain that a virginity-sparing technique is possible ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Presentations", html: `
${tbl(["Age", "Presentation"], [["Newborn/infant", "Bulging membrane from mucocolpos (rarely detected)"],["Adolescent", "Primary amenorrhoea, cyclical pain, pelvic mass, back pain, retention, constipation, tenesmus"]])}
<p>${r(2,4)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Failure of the urogenital sinus to canalise; menstrual blood fills the vagina (haematocolpos), then uterus (haematometra) and tubes; retrograde flow may cause endometriosis.${r(3)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Incision", "Cruciate/X-shaped vs U-shaped excision", "Either by a gynaecologist; preserve the hymenal ring where possible"],["Newborn screening", "Should be detected at birth (some authors)", "Look at the newborn examination " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Primary amenorrhoea with secondary sexual characteristics.${r(1)}</li><li>Cyclical lower abdominal/pelvic pain, worsening monthly; lower abdominal mass.</li><li>Urinary retention or frequency, constipation, tenesmus.${r(2,6)}</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["Transverse vaginal septum", "Hymen normal; obstruction higher up"],["Vaginal agenesis (MRKH)", "No bulge, absent uterus on scan"],["Ovarian cyst/tumour", "Ultrasound"],["Constitutional delay", "No breast development"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [["Inspection of vulva", "Bulging bluish membrane"],["Pelvic ultrasound", "Haematocolpos/haematometra; kidneys"],["MRI", "Complex or uncertain anatomy"],["Pregnancy test", "Primary amenorrhoea work-up"]])}
` },

{ id: "staging", title: "Amenorrhoea with pain tool", html: `
<p>Tick the features: the tool checks for an obstructed outflow and suggests next steps.</p>
<div class="calc" data-calc="hymencheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Analgesia; catheterise if in retention.</li><li>Refer to gynaecology for hymenotomy (cruciate/X-shaped incision, drainage of old blood) under anaesthesia.${r(3)}</li><li>Do not needle-aspirate the haematocolpos (infection risk) ${LB.exp()}.</li><li>Explain menstruation will follow normally; follow up for re-closure.${r(6)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("ibuprofen") + " / " + dr("paracetamol"), "Pain"],[dr("cefazolin"), "Surgical prophylaxis per local policy " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Newborn: a bulging membrane with mucocolpos can be opened electively ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["15-year-old, breasts developed, no periods, monthly pain, retention", "Catheter, examine vulva, ultrasound, gynaecology"],["Family worried about virginity", "Explain virginity-sparing hymenotomy"],["Symptoms return months after surgery", "Re-occlusion — review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Retention, hydronephrosis, infection (pyocolpos), endometriosis, infertility if late.${r(3)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after first periods; ultrasound if pain persists ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Amenorrhoea + cyclical pain", [F.s("Breasts developed?"), F.a, F.s("Examine vulva — blue bulge?"), F.a, F.e("Ultrasound → hymenotomy")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not examining the vulva", "Missed diagnosis", "Inspect with consent"],["Treating 'UTI' retention repeatedly", "Delay", "Think haematocolpos"],["Needle aspiration", "Infection", "Formal hymenotomy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Primary amenorrhoea, cyclical pain, bulging bluish hymen.")}
${qa("Intern/MO", "Imaging?", "Pelvic ultrasound.")}
${qa("Specialist", "Treatment?", "Cruciate/X-shaped hymenotomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lardenoije C et al. Imperforate hymen (PMC3029536) — summary.</li>
<li id="ref-2">Imperforate hymen in primary care (PMC8680947) — summary.</li>
<li id="ref-3">Imperforate hymen case and review (PMC6501474) — summary.</li>
<li id="ref-4">Massive haematocolpos (PMC9464463) — summary.</li>
<li id="ref-5">Clin Case Rep 2022 (PMC9040558); Radiopaedia — summaries.</li>
<li id="ref-6">Imperforate hymen with tenesmus (PMC3758851) — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Case reviews</span>", "Summaries"],["Bhutan STG", "<span class='warn'>No section</span>", "—"],["Prophylaxis, aspiration", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hymencheck"]], "qc")}
` }
]
});
