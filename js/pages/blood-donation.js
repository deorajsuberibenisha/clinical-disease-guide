/* Blood donation and donor selection — NEW (batch N-224, 22 Dec 2026). Related: transfusion-adult, major-haemorrhage, anaemia-adult, hiv-adult, hepatitis-adult, hepatitis-b-pregnancy, syncope-adult, malaria-adult, iron-studies-interpretation, occupational-blood-exposure. Sources (search summaries): WHO Blood donor selection: guidelines on assessing donor suitability for blood donation (2012; NCBI Bookshelf NBK138219, NBK138218; PubMed 23700651; Notify library PDF); WHO World Blood Donor Day Who can give blood pages (2019 and current); CDC stacks 13727: aged 18–65 (regular donors over 65 at physician discretion in some countries); weigh at least 50 kg (45 kg for 350 mL in some countries); Hb not less than 12.0 g/dL females and 13.0 g/dL males commonly used; low body weight and blood volume predict vasovagal reactions; criteria vary by country; guideline sections include deferral, weight, iron status. VNRD, intervals, deferral details, TTI testing, iron depletion recalled, marked. Calculator: donorcalc. */
registerPage({
id: "blood-donation",
title: "Blood donation and donor selection",
subtitle: "A safe blood supply depends on regular voluntary non-remunerated blood donors (VNRD), who have the lowest prevalence of transfusion-transmissible infections (TTIs). WHO aims for 100% VNRD; family replacement and paid donation are less safe. Donor selection (WHO 2012 guidelines; criteria vary by country): Age 18–65 (16–17 with consent in some countries; regular donors over 65 at the physician's discretion); Weight ≥ 50 kg (≥ 45 kg for 350 mL collections in some countries); Haemoglobin ≥ 12.0 g/dL in women and ≥ 13.0 g/dL in men (commonly used thresholds); Normal pulse and BP, and in good health; Intervals: whole blood at least 8–12 weeks apart (commonly 12 weeks for men, 16 for women); platelets or plasma by apheresis more often; Deferrals: Temporary: recent illness or fever; antibiotics; pregnancy (until 6–12 months after); recent tattoo or piercing (4–12 months); recent surgery or transfusion (12 months); malaria travel or infection; vaccines (live); dental work; new sexual partner per risk assessment; Permanent: HIV, HBV or HCV infection, injecting drug use, transactional sex, certain cancers, serious heart disease, CJD risk; Testing every unit: HIV, HBV (HBsAg), HCV, syphilis, plus malaria where endemic, along with ABO/Rh and antibody screen. Donor care: confidential pre-donation interview, post-donation refreshments, and advice to avoid strenuous activity. Vasovagal reactions are the commonest adverse event (young, first-time, low-weight donors); Haematoma; Iron depletion in frequent donors, especially young women: consider ferritin testing or iron supplements; Rare citrate reactions in apheresis; Notify donors of positive results with counselling and referral.",
age: "Adults (donors)", specs: ["ph","medicine"],
keywords: ["blood donation","blood donor selection","voluntary non-remunerated donation","donor deferral","haemoglobin donor","transfusion-transmissible infections","vasovagal reaction donor","blood bank","donor interval","World Blood Donor Day","apheresis","iron deficiency donors"],
related: ["transfusion-adult","major-haemorrhage","anaemia-adult","hiv-adult","hepatitis-adult","hepatitis-b-pregnancy","syncope-adult","malaria-adult","iron-studies-interpretation","occupational-blood-exposure"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Voluntary donors aged 18–65, ≥ 50 kg (45 kg in some systems), Hb ≥ 12.0 (women) / 13.0 (men) g/dL; test every unit for HIV, HBV, HCV and syphilis; vasovagal reactions are commonest.${r(1,2)}</p>
<div class="glance">
<div><h4>Age</h4><p>18–65.</p></div>
<div><h4>Weight</h4><p>≥ 50 kg.</p></div>
<div><h4>Hb</h4><p>12 F / 13 M.</p></div>
<div><h4>Interval</h4><p>12–16 weeks.</p></div>
<div><h4>Test</h4><p>HIV, HBV, HCV, syphilis.</p></div>
<div><h4>Reaction</h4><p>Vasovagal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's blood services rely on voluntary donation drives (schools, monasteries, armed forces) coordinated by the National Blood Bank at JDWNRH; follow national donor selection criteria and encourage regular repeat donors ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Safe blood starts with safe donors ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Donation removes ~450 mL blood and ~200–250 mg iron.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Weight, Hb and interval thresholds by country.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable — donor assessment.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Hb (pre-donation), BP, pulse.</li><li>TTI screening, grouping.</li></ul>
` },

{ id: "staging", title: "Donor tool", html: `
<p>Enter donor details: the tool checks eligibility.</p>
<div class="calc" data-calc="donorcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Screening interview, eligibility.${r(1)}</li><li>Donation and aftercare.</li><li>Result notification.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Iron supplements for frequent donors with low ferritin (per national policy).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young women: iron depletion.</li><li>First-time donors: vasovagal risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Donor faints", "Lie flat, legs up, fluids"],["Reactive HIV screen", "Confidential notification, confirm, refer"],["Family pressure for replacement donor", "Promote voluntary donation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Vasovagal syncope, haematoma, nerve injury, iron deficiency.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat donation after interval.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Prospective donor", [F.s("Questionnaire, Hb, vitals"), F.a, F.d("Eligible?"), F.b([["Yes", F.e("Donate, aftercare")], ["No", F.e("Defer, explain, advise")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Paid donors", "Higher TTI", "VNRD"],["Skipping Hb check", "Donor anaemia", "Check"],["Breach of confidentiality", "Loss of trust", "Private interview"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Safest donor type?", "Voluntary non-remunerated.")}
${qa("Intern/MO", "Mandatory TTI tests?", "HIV, HBV, HCV, syphilis.")}
${qa("Specialist", "Commonest donor adverse event?", "Vasovagal reaction.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Blood donor selection guidelines (2012) (via search summary). <a href="https://www.who.int/publications/i/item/9789241548519" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO. Who can give blood (via search summary). <a href="https://www.who.int/campaigns/world-blood-donor-day/who-can-give-blood" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Age, weight, Hb, vasovagal predictors", "<span class='warn'>Search summary</span>", "WHO"],["Intervals, deferrals, TTI tests, iron", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "donorcalc"]], "qc")}
` }
]
});
