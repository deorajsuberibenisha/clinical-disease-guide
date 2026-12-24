/* Hormonal contraception problems (missed pills, bleeding, drug interactions) — NEW (batch N-361, 22 Dec 2026). Related: contraception-adult, emergency-contraception, intrauterine-contraception, postpartum-contraception, epilepsy-pregnancy, tb-adult, postcoital-bleeding-approach, aub-adult, sti-adult, hiv-adult. Sources (search summaries): GPnotebook Missed pill — combined pill (FSRH-based: > 24 h late = missed; 1 missed no extra precautions; ≥ 2 missed → 7 days precautions); UKHSA/MHRA COC missed pill advice (take last missed pill, two in one day); Pulse oral contraception reference chart 2019 (≥ 2 missed in week 1 + UPSI in previous 7 days → consider EC); Patient.info Missed contraceptive pills; NHS Dumfries and Galloway CHC drug interactions (FSRH CEU 2022 — short-term enzyme inducer: extended/tricycle regimen, 4-day interval; long-term rifampicin/rifabutin: alternative method; short-term rifampicin: condoms + 28 days after). POP rules, bleeding work-up, vomiting, ulipristal recalled, marked. Calculator: pillcalc. */
registerPage({
id: "hormonal-contraception-problems",
title: "Hormonal contraception problems (missed pills, bleeding, drug interactions)",
subtitle: "Missed combined pill (FSRH summaries, via search summary): A pill is missed if more than 24 hours late; One missed: take it; no extra precautions; Two or more missed (48 hours or more): take the last missed pill now, use condoms for 7 days, and consider emergency contraception if pills were missed in week 1 and there was sex in the previous 7 days; Enzyme inducers: Short-term (under 2 months): extended or tricycled regimen with a 4-day break; Rifampicin or rifabutin long-term: change method (IUD, DMPA); Short-term rifampicin: add condoms during the course and for 28 days after; Recalled: Progestogen-only pill late more than 3 h (traditional POP) or more than 12 h (desogestrel): take it and use condoms for 2 days; Problematic bleeding: exclude STI, pregnancy and cervical pathology, then adjust the method; Vomiting within 2–3 h counts as a missed pill; Ulipristal reduces pill efficacy: restart after 5 days;",
age: "Women using hormonal contraception", specs: ["obg","ph"],
keywords: ["missed pill","combined pill missed","progestogen only pill late","emergency contraception after missed pills","breakthrough bleeding pill","enzyme inducer contraception","rifampicin pill interaction","antiepileptic contraception","vomiting pill","implant bleeding","DMPA late injection","FSRH"],
related: ["contraception-adult","emergency-contraception","intrauterine-contraception","postpartum-contraception","epilepsy-pregnancy","tb-adult","postcoital-bleeding-approach","aub-adult","sti-adult","hiv-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">If one combined pill is missed (more than 24 hours late), take it as soon as remembered and carry on; if two or more are missed, take the most recent missed pill, use condoms for 7 days, and consider emergency contraception if the pills were missed in the first week after the break and there was sex in the previous week — progestogen-only pills have tighter windows (3 hours, or 12 hours for desogestrel), enzyme-inducing drugs such as rifampicin or carbamazepine make pills, patches and implants unreliable, and troublesome bleeding needs a check for infection, pregnancy and the cervix before changing the method.${r(1,2,3)}</p>
<div class="glance">
<div><h4>1 missed</h4><p>Take it.</p></div>
<div><h4>2+ missed</h4><p>Condoms 7 days.</p></div>
<div><h4>Week 1 + sex</h4><p>Consider EC.</p></div>
<div><h4>POP</h4><p>3 h / 12 h.</p></div>
<div><h4>Rifampicin</h4><p>Change method.</p></div>
<div><h4>Bleeding</h4><p>STI, pregnancy, cervix.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, women on TB treatment with rifampicin or on carbamazepine should be offered a copper IUD or DMPA injection rather than pills or implants ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Typical-use pill failure ~7–9%/year (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Missed pills around the hormone-free interval allow follicular development.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exact missed-pill thresholds across products.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Spotting, breakthrough bleeding, amenorrhoea, side effects.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pregnancy, chlamydia, cervical lesion, interaction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pregnancy test, STI NAAT, cervical screening if due.</li></ul>
` },

{ id: "staging", title: "Missed pill tool", html: `
<p>Enter details: the tool gives advice.</p>
<div class="calc" data-calc="pillcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rules-based advice; switch methods where needed.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("levonorgestrel_ec")} or ulipristal for emergency contraception; ${dr("rifampicin")} interaction.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Epilepsy on enzyme inducers: IUD or DMPA preferred.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3 pills missed in week 1, sex 2 days ago", "EC + 7 days condoms"],["Started rifampicin for TB", "Switch to IUD/DMPA"],["Bleeding on implant", "Exclude STI/pregnancy; adjust"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Unintended pregnancy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pregnancy test 3 weeks after EC.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Missed combined pill", [F.s("How many, which week, sex?"), F.a, F.d("2 or more missed?"), F.b([["Yes", F.e("Take last; 7 days condoms; EC if week 1 + sex")], ["No", F.e("Take now; continue")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring enzyme inducers", "Pregnancy", "Check drug list"],["Not asking week of pack", "Missed EC need", "Ask"],["Treating bleeding without exam", "Missed pathology", "STI test, speculum"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Missed pill definition (COC)?", "> 24 h late.")}
${qa("Intern/MO", "2 missed?", "7 days condoms.")}
${qa("Specialist", "Long-term rifampicin?", "Change method.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GPnotebook missed combined pill (via search summary). <a href="https://gpnotebook.com/en-GB/pages/gynaecology/missed-pill-combined-pill" target="_blank" rel="noopener">GPnotebook</a></li>
<li id="ref-2">Patient.info missed pills (via search summary). <a href="https://patient.info/doctor/missed-contraceptive-pills" target="_blank" rel="noopener">Patient.info</a></li>
<li id="ref-3">NHS D&amp;G CHC drug interactions (via search summary). <a href="https://rightdecisions.scot.nhs.uk/nhs-dumfries-galloway-refhelp/sexual-health/contraception/combined-hormonal-contraception/possible-drug-interactions/" target="_blank" rel="noopener">NHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Missed COC, inducers", "<span class='warn'>Search summary</span>", "FSRH summaries"],["POP, bleeding", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pillcalc"]], "qc")}
` }
]
});
