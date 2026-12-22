/* Preconception care (planning a healthy pregnancy) — NEW (batch N-167, 22 Dec 2026). Related: antenatal-care, neural-tube-defects, dm-pregnancy, epilepsy-pregnancy, thyroid-pregnancy, heart-disease-pregnancy, prescribing-pregnancy, rubella, anaemia-preg, obesity-pregnancy, contraception-adult, recurrent-miscarriage, infertility-adult, phenylketonuria. Sources (search summaries): WHO eLENA periconceptional folic acid: 400 µg daily from trying to conceive to 12 weeks; 5 mg for higher-risk women. AAFP 2013 preconception counselling: prior NTD-affected pregnancy 4–5 mg daily from 3 months before; HbA1c as close to normal as possible; review teratogens, fewest drugs at lowest doses; hepatitis B vaccination for high-risk women. AAFP 2023 preconception counselling; CDC 2006 recommendations (AAFP summary); PHAC Canada optimizing preconception health. HbA1c &lt; 6.5% (48 mmol/mol) target, valproate switch, rubella MMR with 1-month wait, interpregnancy interval recalled, marked. Calculator: preconcheck. */
registerPage({
id: "preconception-care",
title: "Preconception care (planning a healthy pregnancy)",
subtitle: "Care before pregnancy improves outcomes for mother and baby. Start folic acid (400 micrograms daily; 5 mg if at high risk), update immunisations (rubella, hepatitis B, varicella), optimise chronic diseases such as diabetes, epilepsy, hypertension and thyroid disease, and switch teratogenic medicines. Address smoking, alcohol, weight, anaemia and genetic risks. Every contact with a woman of reproductive age is an opportunity.",
age: "Women and couples planning pregnancy", specs: ["obg","ph","medicine"],
keywords: ["preconception care","pre-pregnancy counselling","planning pregnancy","folic acid before pregnancy","preconception counselling","teratogenic drugs pregnancy planning","rubella immunity before pregnancy","pregnancy planning diabetes"],
related: ["antenatal-care","neural-tube-defects","dm-pregnancy","epilepsy-pregnancy","thyroid-pregnancy","heart-disease-pregnancy","prescribing-pregnancy","rubella","anaemia-preg","obesity-pregnancy","contraception-adult","recurrent-miscarriage","infertility-adult","phenylketonuria"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Folic acid 400 µg daily from trying to conceive to 12 weeks, 5 mg if high risk;${r(1)} HbA1c as near normal as possible; review teratogens;${r(2)} immunise.${r(2)}</p>
<div class="glance">
<div><h4>Folate</h4><p>400 µg / 5 mg.</p></div>
<div><h4>Vaccines</h4><p>Rubella, HepB.</p></div>
<div><h4>Diseases</h4><p>Optimise first.</p></div>
<div><h4>Drugs</h4><p>Switch teratogens.</p></div>
<div><h4>Lifestyle</h4><p>No smoking/alcohol.</p></div>
<div><h4>Spacing</h4><p>≥ 18–24 months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Folic acid and iron are free in government facilities; MMR is part of the national schedule — check rubella vaccination history ${LB.loc()}. Many pregnancies are unplanned, so offer folic acid to all women who could become pregnant, especially those with epilepsy or diabetes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Major organogenesis happens before most women know they are pregnant ${LB.exp()}.</p>
` },

{ id: "patho", title: "Who needs 5 mg folic acid", html: `
<p>Previous NTD-affected pregnancy, either partner with NTD or family history, diabetes, antiepileptic drugs, obesity (BMI ≥ 30), sickle cell/thalassaemia, malabsorption ${LB.exp()}.${r(1,2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Criteria for high-dose folic acid and HbA1c targets vary between guidelines.${r(1,2)}</p>
` },

{ id: "presentation", title: "Checklist", html: `
<ul><li>History: chronic disease, medicines, previous pregnancy outcomes, family/genetic history, mental health, violence.</li><li>Examination: BP, weight/BMI.</li><li>Tests: Hb, blood group, rubella/HBsAg/HIV/syphilis status, HbA1c if risk, TSH if thyroid disease.</li></ul>
` },

{ id: "ddx", title: "Teratogens to review", html: `
${tbl(["Drug", "Action before conception"], [["Valproate", "Switch (specialist) — high malformation and neurodevelopmental risk"],["ACE inhibitors/ARBs", "Switch to labetalol/nifedipine/methyldopa"],["Warfarin", "Plan switch to LMWH"],["Statins", "Stop"],["Isotretinoin, methotrexate", "Stop with washout period"],["Carbimazole", "Consider propylthiouracil in first trimester"]])}
` },

{ id: "invest", title: "Differential (risk groups)", html: `
<p>Diabetes, epilepsy, heart disease, hypertension, thyroid disease, HIV, hepatitis B, thalassaemia/sickle cell carriers, PKU, previous preterm birth or pre-eclampsia.</p>
` },

{ id: "staging", title: "Preconception checklist tool", html: `
<p>Tick conditions: the tool lists actions before conception.</p>
<div class="calc" data-calc="preconcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Folic acid daily for at least 1–3 months before conception to 12 weeks.${r(1)}</li><li>Immunise rubella (MMR) if non-immune — avoid pregnancy for 1 month; hepatitis B if at risk; influenza/COVID per schedule ${LB.exp()}.${r(2)}</li><li>Diabetes: HbA1c &lt; 6.5% (48 mmol/mol) if safe; stop most non-insulin agents except metformin ${LB.exp()}.</li><li>Epilepsy: specialist review; avoid valproate; folic acid 5 mg.</li><li>Lifestyle: stop smoking, no alcohol, weight optimisation, exercise.</li><li>Interpregnancy interval ≥ 18–24 months ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("folic_acid")}; ${dr("ferrous")} for anaemia; ${dr("metformin")}; ${dr("insulin_nph")} where needed; ${dr("thyroxine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: contraception and nutrition counselling.</li><li>Women with previous pre-eclampsia: aspirin from 12 weeks next pregnancy.</li><li>Carrier couples (thalassaemia): genetic counselling.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman on valproate planning pregnancy", "Neurology review to switch; 5 mg folic acid; continue contraception until changed"],["Diabetes HbA1c 10%", "Defer conception, intensify control"],["Rubella non-immune", "MMR, avoid pregnancy 1 month"]])}
` },

{ id: "complications", title: "Complications prevented", html: `
<p>Neural tube defects, congenital anomalies, miscarriage, stillbirth, congenital rubella, preterm birth.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 3 months before planned conception; early antenatal booking once pregnant.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Planning pregnancy", [F.s("History, medicines, vaccines, tests"), F.a, F.d("Chronic disease or teratogen?"), F.b([["Yes", F.e("Optimise/switch first; 5 mg folate if indicated")], ["No", F.e("Folate 400 µg, lifestyle, immunise")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Starting folate after positive test", "NTD risk window passed", "Start before conception"],["Stopping antiepileptics abruptly", "Seizures, SUDEP", "Specialist switch"],["Missing rubella status", "Congenital rubella", "Check and immunise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Standard folic acid dose before pregnancy?", "400 micrograms daily.")}
${qa("Intern/MO", "Who needs 5 mg folic acid?", "Previous NTD, diabetes, antiepileptics, obesity, haemoglobinopathy.")}
${qa("Specialist", "Antiepileptic to avoid?", "Valproate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO eLENA. Periconceptional folic acid supplementation (via search summary). <a href="https://www.who.int/tools/elena/interventions/folate-periconceptional" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">Farahi N, Zolotor A. Recommendations for preconception counseling and care. Am Fam Physician 2013 (via search summary). <a href="https://www.aafp.org/afp/2013/1015/p499" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">Preconception counseling and care. Am Fam Physician 2023 (via search summary). <a href="https://www.aafp.org/afp/2023/1200/preconception-counseling-care" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-4">Public Health Agency of Canada. Optimizing preconception health (via search summary). <a href="https://www.canada.ca/content/dam/phac-aspc/documents/services/publications/healthy-living/maternity-newborn-care/optimizing-preconception-health-fact-sheet-eng.pdf" target="_blank" rel="noopener">PHAC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Folate doses, diabetes, teratogens, vaccines", "<span class='warn'>Search summary</span>", "WHO/AAFP"],["HbA1c number, MMR interval, teratogen table", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "preconcheck"]], "qc")}
` }
]
});
