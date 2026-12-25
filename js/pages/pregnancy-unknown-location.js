/* Pregnancy of unknown location (PUL) and serial hCG — NEW (batch N-245, 22 Dec 2026). Related: ectopic-preg, miscarriage-preg, gestational-trophoblastic, hyperemesis-preg, abdominal-pain-pregnancy, amenorrhoea-approach, contraception-adult, anaemia-preg, shock-adult, major-haemorrhage. Sources (search summaries): NICE NG126 Ectopic pregnancy and miscarriage: diagnosis and initial management: two serum hCG measurements as near as possible to 48 h apart (no earlier); increase &gt; 63% — likely developing intrauterine pregnancy; change between 50% decline and 63% rise — clinical review in early pregnancy assessment service within 24 h; place more importance on clinical symptoms than hCG; NHS GG&amp;C hCG tracking guideline: discriminatory level 1500 IU/L agreed locally; Human Reproduction 2016: NICE cut-offs classify more PULs as high risk; multicentre study: cut-offs not safe alone to exclude viability. Outcome proportions, methotrexate/surgical criteria, anti-D, decline &gt; 50% management recalled from NG126, marked. Calculator: pulcalc. */
registerPage({
id: "pregnancy-unknown-location",
title: "Pregnancy of unknown location (PUL) and serial hCG",
subtitle: "Pregnancy of unknown location (PUL) means a positive pregnancy test with no intrauterine or extrauterine pregnancy seen on transvaginal ultrasound. Outcomes: early viable intrauterine pregnancy, failing pregnancy (miscarriage), or ectopic pregnancy (around 7–20%), rarely persistent PUL. Immediate safety: if there is pain, bleeding, shoulder-tip pain, syncope or haemodynamic instability, consider a ruptured ectopic: resuscitate and arrange urgent gynaecology or theatre whatever the hCG level. Stable woman (NICE NG126): take two serum hCG levels as near as possible to 48 hours apart (no earlier). Rise over 63%: likely developing intrauterine pregnancy. Repeat TVUS in 7–14 days, or sooner when hCG is 1500 IU/L or more. Consider ectopic if symptoms appear; heterotopic is rare; Fall over 50%: likely failing pregnancy. Urine pregnancy test after 2 weeks; seek review if positive; Between a 50% fall and a 63% rise (suboptimal): clinical review in the early pregnancy unit within 24 hours. Ectopic risk is higher; Place more importance on clinical symptoms than on hCG results. Thresholds cannot safely exclude viability alone. Many units use a discriminatory zone of about 1500 IU/L, above which an intrauterine sac would usually be seen on TVUS. Also: progesterone (some protocols), Rh status (RhD-negative women, NICE June 2026: no anti-D up to 11+6 weeks; from 12+0 to 12+6 weeks at least 250 IU with medical or surgical treatment of ectopic pregnancy or miscarriage), safety-netting and written advice. Ectopic management by criteria: Expectant: hCG under 1000–1500 and falling, no pain; Methotrexate: hCG under 1500 (NICE first-line; up to 5000 considered), no significant pain, unruptured mass under 35 mm, no heartbeat, able to attend follow-up; Surgery (salpingectomy or salpingotomy): pain, hCG 5000 or more, mass 35 mm or more, fetal heartbeat, or rupture;",
age: "Women of reproductive age", specs: ["obg","emerg"],
keywords: ["pregnancy of unknown location","PUL","serial hCG 48 hours","hCG rise 63 percent","hCG fall 50 percent","NICE NG126","discriminatory zone 1500","ectopic pregnancy risk","methotrexate ectopic criteria","early pregnancy assessment unit","transvaginal ultrasound early pregnancy","anti-D early pregnancy"],
related: ["ectopic-preg","miscarriage-preg","gestational-trophoblastic","hyperemesis-preg","abdominal-pain-pregnancy","amenorrhoea-approach","contraception-adult","anaemia-preg","shock-adult","major-haemorrhage"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Unstable or severe pain = ruptured ectopic until proven otherwise, regardless of hCG; stable PUL → two hCGs 48 h apart: rise &gt; 63% (likely intrauterine — rescan), fall &gt; 50% (likely failing — urine test in 2 weeks), in between → early pregnancy unit within 24 h; symptoms matter more than numbers.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Unstable</h4><p>Theatre.</p></div>
<div><h4>48 h</h4><p>Repeat hCG.</p></div>
<div><h4>&gt; 63% rise</h4><p>Likely IUP.</p></div>
<div><h4>&gt; 50% fall</h4><p>Failing.</p></div>
<div><h4>In between</h4><p>Review ≤ 24 h.</p></div>
<div><h4>≥ 1500</h4><p>Sac expected.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Serum quantitative hCG and transvaginal ultrasound are available at JDWNRH and regional referral hospitals — at district level, refer women with positive tests, pain and no confirmed intrauterine pregnancy; methotrexate for ectopic is given in referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A safety-critical classification, not a diagnosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>hCG roughly doubles every 48 h in early viable pregnancy; abnormal trends suggest failure or ectopic.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Discriminatory zone value (1500 vs 3500).${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bleeding, pain, shoulder-tip pain, dizziness.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Early IUP, miscarriage, ectopic, molar pregnancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TVUS, serial hCG, FBC, group and save.</li><li>Progesterone in some protocols.</li></ul>
` },

{ id: "staging", title: "hCG tool", html: `
<p>Enter hCG values: the tool calculates the 48 h change and category.</p>
<div class="calc" data-calc="pulcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>NICE NG126 pathway.${r(1)}</li><li>Safety-net.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("anti_d")} (RhD-negative, none up to 11+6 weeks)${r(4)}; methotrexate (ectopic, specialist); ${dr("misoprostol")} (miscarriage management).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>IVF: heterotopic risk.</li><li>Previous ectopic or tubal surgery: high risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["hCG 1200 → 1500 (25% rise), mild pain", "EPU review within 24 h"],["hCG 2000, empty uterus, adnexal mass 25 mm", "Ectopic — methotrexate vs surgery"],["Collapse, positive test", "Ruptured ectopic — resuscitate, theatre"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rupture, haemorrhage, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Until outcome defined; urine test after failing PUL.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Positive test, no pregnancy on TVUS", [F.s("Stable?"), F.a, F.d("hCG change at 48 h?"), F.b([["> 63% rise", F.e("Rescan 7–14 days")], ["Other", F.e("Fall > 50%: urine test 2 wk; in between: EPU 24 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reassured by low hCG", "Ruptured ectopic", "Clinical first"],["Repeat hCG at 24 h", "Misleading", "48 h"],["No safety-net", "Delayed return", "Written advice"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "PUL definition?", "Positive test, no pregnancy seen on TVUS.")}
${qa("Intern/MO", "Reassuring hCG rise?", "&gt; 63% in 48 h.")}
${qa("Specialist", "Methotrexate hCG threshold (NICE)?", "&lt; 1500 IU/L first-line.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG126. Diagnosis of viable IUP and tubal ectopic (via search summary). <a href="https://www.nice.org.uk/guidance/NG126/chapter/diagnosis-of-viable-intrauterine-pregnancy-and-of-tubal-ectopic-pregnancy" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NHS GG&amp;C. hCG tracking for PUL (via search summary). <a href="https://rightdecisions.scot.nhs.uk/media/ypbnbqqt/hcg-tracking-for-pregnancy-of-unknown-location-pul.pdf" target="_blank" rel="noopener">NHS</a></li>
<li id="ref-3">Human Reproduction 2016. Comparison of PUL protocols (via search summary). <a href="https://academic.oup.com/humrep/article/31/10/2203/2389085" target="_blank" rel="noopener">OUP</a></li>
<li id="ref-4">NICE NG126. Anti-D immunoglobulin prophylaxis (updated June 2026). <a href="https://www.nice.org.uk/guidance/ng126/chapter/Anti-D-immunoglobulin-prophylaxis" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["48 h hCG thresholds, review timing, 1500 local DZ", "<span class='warn'>Search summary</span>", "NICE/NHS"],["Ectopic treatment criteria", "<span class='warn'>Recalled</span>", "Marked"],["Anti-D", "<span class='pass'>Read</span>", "NICE NG126, June 2026"],["Calculator", "<span class='pass'>Tested</span>", "pulcalc"]], "qc")}
` }
]
});
