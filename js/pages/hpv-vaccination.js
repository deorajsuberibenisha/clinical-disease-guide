/* HPV vaccination — NEW (batch N-223, 22 Dec 2026). Related: cervical-cancer-adult, anogenital-warts, oropharyngeal-cancer, cancer-screening-adult, immunisation-schedule, adolescent-health, hiv-adult, vaccine-hesitancy, penile-cancer, anal-cancer. Sources (search summaries): WHO Human papillomavirus vaccines: WHO position paper December 2022 (WER 97(50):645–672); WHO news 20 Dec 2022 updates HPV schedule; WHO/SAGE April 2022 one-dose evidence; UN News Dec 2022; CIDRAP WHO supports 1-dose; Fogarty Global Health Matters: replaced 2017 paper, off-label recommendations; 1- or 2-dose schedule for girls 9–14; single dose comparable to 2 doses; boys and older females secondary targets where feasible; first-dose coverage fell from 25% to 15% 2019–2021; part of cervical cancer elimination strategy; later SAGE extension to women ≤ 25–30 and boys/males (date to verify). Vaccine types, 90-70-90, Bhutan programme 2010, immunocompromised doses, safety recalled, marked. Calculator: hpvcalc. */
registerPage({
id: "hpv-vaccination",
title: "HPV vaccination",
subtitle: "Human papillomavirus causes almost all cervical cancer, and many anal, oropharyngeal, penile, vulval and vaginal cancers, as well as genital warts (types 6 and 11). HPV 16 and 18 cause about 70% of cervical cancer. Vaccines: bivalent (16/18), quadrivalent (6/11/16/18), nonavalent (adds 31/33/45/52/58). WHO position paper (December 2022): Primary target: girls aged 9–14, before sexual debut; A 1-dose or 2-dose schedule, based on SAGE 2022 evidence that a single dose gives protection comparable to 2 doses. 1 or 2 doses for girls and women aged 15–20; 2 doses 6 months apart for women over 21; Immunocompromised people, including those with HIV, should receive at least 2 and ideally 3 doses; Secondary targets where feasible: boys, and older females; It is part of the WHO cervical cancer elimination strategy (90–70–90 by 2030: 90% of girls fully vaccinated by age 15; 70% of women screened with a high-performance test at 35 and 45; 90% of those with disease treated). Bhutan was the first LMIC to introduce national HPV vaccination (2010, girls), achieved high coverage, and later added boys. Safety: very safe. Syncope after injection (observe 15 minutes seated); local reactions. Extensive data show no link with autoimmune disease or infertility. Not recommended in pregnancy (defer, though inadvertent vaccination is not harmful). Vaccination does not replace cervical screening. Counselling: address misinformation, present it as routine cancer prevention, and use school-based delivery.",
age: "Children 9–14 (catch-up to adults)", specs: ["ph","obg","paeds"],
keywords: ["HPV vaccine","HPV vaccination","human papillomavirus vaccine","single-dose HPV","cervical cancer prevention","Gardasil","Cervarix","WHO HPV position paper 2022","90-70-90","HPV boys","Bhutan HPV programme","cervical cancer elimination"],
related: ["cervical-cancer-adult","anogenital-warts","oropharyngeal-cancer","immunisation-schedule","adolescent-health","hiv-adult","vaccine-hesitancy","penile-cancer","anal-cancer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">WHO 2022: girls 9–14 are the primary target with a 1- or 2-dose schedule (single dose gives comparable protection); boys and older females where feasible; part of the 90–70–90 elimination strategy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Girls 9–14.</p></div>
<div><h4>Doses</h4><p>1 or 2.</p></div>
<div><h4>HIV</h4><p>≥ 2 (ideally 3).</p></div>
<div><h4>Also</h4><p>Boys if feasible.</p></div>
<div><h4>Safety</h4><p>Observe 15 min.</p></div>
<div><h4>Still</h4><p>Screen later.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan introduced HPV vaccination for girls in 2010 as one of the first LMICs, delivered through schools with high coverage, and later extended it to boys — check national schedule for current dose number ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>HPV vaccination prevents cancer ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Virus-like particle L1 vaccines induce neutralising antibodies preventing infection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Single vs two doses; age extensions.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable — prevention.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>None required before vaccination.</li><li>Pregnancy test not needed (ask).</li></ul>
` },

{ id: "staging", title: "HPV tool", html: `
<p>Enter age and status: the tool suggests a schedule.</p>
<div class="calc" data-calc="hpvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Schedule per age/immune status.${r(1)}</li><li>School programmes, catch-up.</li><li>Link with screening.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>HPV vaccines (bivalent, quadrivalent, nonavalent) — plain text.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: 3 doses.</li><li>Pregnancy: defer.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Parent fears infertility", "Reassure — no evidence; cancer prevention"],["Girl faints after vaccine", "Lie flat; observe 15 min"],["15-year-old HIV-positive", "3 doses"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Syncope, local pain; anaphylaxis very rare.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cervical screening from recommended age.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Eligible adolescent", [F.s("Check age, immune status"), F.a, F.d("Immunocompromised?"), F.b([["Yes", F.e("2–3 doses")], ["No", F.e("1 or 2 doses per national policy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Thinking vaccinated women need no screening", "Missed cancers", "Screen"],["Delaying until older", "Lower benefit", "9–14"],["Vaccinating standing", "Syncope injury", "Seated"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Types causing 70% cervical cancer?", "16 and 18.")}
${qa("Intern/MO", "WHO 2022 schedule girls 9–14?", "1 or 2 doses.")}
${qa("Specialist", "90-70-90 first target?", "90% of girls fully vaccinated by 15.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. HPV vaccines position paper (December 2022) (via search summary). <a href="https://www.who.int/publications-detail-redirect/who-wer9750-645-672" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO. Updated recommendations on HPV vaccination schedule (via search summary). <a href="https://www.who.int/news/item/20-12-2022-WHO-updates-recommendations-on-hpv-vaccination-schedule" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">CIDRAP. WHO supports 1-dose HPV vaccine strategy (via search summary). <a href="https://www.cidrap.umn.edu/human-papillomavirus-hpv/who-supports-1-dose-hpv-vaccine-strategy" target="_blank" rel="noopener">CIDRAP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Schedule, targets, single-dose evidence", "<span class='warn'>Search summary</span>", "WHO 2022"],["90-70-90, Bhutan programme, HIV doses, safety", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hpvcalc"]], "qc")}
` }
]
});
