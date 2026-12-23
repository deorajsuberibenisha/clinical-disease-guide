/* Raised GGT: interpretation — NEW (batch N-245, 22 Dec 2026). Related: abnormal-lfts, raised-alp-approach, alcohol-adult, masld-adult, dili-adult, cirrhosis-adult, hepatitis-adult, gilbert-syndrome, hf-adult, antiseizure-drug-toxicity. Sources: no search run for this topic this batch — content recalled from BSG 2018 guidelines on management of abnormal liver blood tests (Newsome et al., Gut 2018: liver aetiology screen, FIB-4, GGT with ALP), and standard biochemistry references (GGT induction, alcohol marker kinetics), marked. Calculator: ggtcalc. */
registerPage({
id: "raised-ggt-approach",
title: "Raised GGT: interpretation",
subtitle: "GGT (gamma-glutamyl transferase) is a sensitive but non-specific liver enzyme. Uses: Confirms that a raised ALP is hepatic: ALP and GGT both up means cholestatic or liver source; raised ALP with normal GGT suggests bone, pregnancy or adolescence; A marker of alcohol use and enzyme induction; Causes of an isolated raised GGT: Alcohol: commonest. Over 2–3 times ULN suggests heavy use; falls over 2–6 weeks of abstinence; MASLD (fatty liver, obesity, diabetes, metabolic syndrome); Enzyme-inducing drugs: phenytoin, carbamazepine, phenobarbital, rifampicin, some antiretrovirals, statins (mild); Cholestasis or biliary disease (early); Heart failure (congestion); Diabetes, hyperthyroidism, smoking, COPD; A raised GGT is also linked with cardiovascular and metabolic risk. Approach (BSG 2018 abnormal LFTs guideline): Alcohol history (AUDIT-C), drug review, BMI, glucose, HbA1c, lipids; Full liver screen if other LFTs are abnormal or GGT stays raised: viral hepatitis (HBsAg, anti-HCV), ferritin and transferrin saturation, autoantibodies and immunoglobulins, ultrasound; Assess fibrosis with FIB-4 (with ALT, AST, platelets, age) if fatty liver or alcohol, and refer if raised; Isolated mild GGT under 2–3 times ULN with a clear explanation (alcohol, drugs) and normal other LFTs: address the cause and repeat in 3–6 months; Do not over-investigate an isolated mild rise, but use it as an opportunity for alcohol brief intervention.",
age: "Adults", specs: ["gi","medicine"],
keywords: ["raised GGT","gamma GT interpretation","isolated raised GGT","GGT alcohol marker","GGT and ALP liver vs bone","enzyme inducing drugs GGT","MASLD GGT","liver screen BSG 2018","FIB-4 fibrosis","AUDIT-C","GGT falls with abstinence","abnormal LFTs"],
related: ["abnormal-lfts","raised-alp-approach","alcohol-adult","masld-adult","dili-adult","cirrhosis-adult","hepatitis-adult","gilbert-syndrome","hf-adult","antiseizure-drug-toxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">GGT is sensitive, not specific: raised with ALP = hepatic/cholestatic; isolated rise — alcohol, fatty liver, enzyme-inducing drugs, heart failure; take an alcohol history, review drugs, check metabolic risk; liver screen and FIB-4 if persistent or other LFTs abnormal.${r(1,2,3)}</p>
<div class="glance">
<div><h4>With ALP</h4><p>Liver source.</p></div>
<div><h4>Isolated</h4><p>Alcohol, MASLD.</p></div>
<div><h4>Drugs</h4><p>Inducers.</p></div>
<div><h4>Ask</h4><p>AUDIT-C.</p></div>
<div><h4>Persistent</h4><p>Liver screen.</p></div>
<div><h4>Fibrosis</h4><p>FIB-4.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Alcohol (ara, beer) use is a leading cause of liver disease in Bhutan — a raised GGT is an opportunity for brief intervention; GGT is available at regional laboratories ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A pointer, not a diagnosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Microsomal enzyme induction and biliary epithelial release.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether to test GGT routinely.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually none; features of alcohol use or metabolic syndrome.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Alcohol, MASLD, drugs, cholestasis, HF, thyroid.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LFT, glucose, lipids, AUDIT-C.</li><li>Liver screen, ultrasound, FIB-4.</li></ul>
` },

{ id: "staging", title: "GGT tool", html: `
<p>Enter values: the tool interprets the pattern.</p>
<div class="calc" data-calc="ggtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Address cause; repeat.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Review ${dr("phenytoin")}, ${dr("carbamazepine")}; ${dr("thiamine")} in alcohol use.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: GGT normal or low; ALP rises.</li><li>Epilepsy on inducers: expected rise.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["GGT 4× ULN, MCV 102", "Alcohol likely — brief intervention"],["GGT 2× ULN on carbamazepine", "Induction — no action"],["GGT + ALP up, itch", "Cholestasis — ultrasound, AMA"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed alcohol-related or fatty liver disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat in 3–6 months after cause addressed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised GGT", [F.s("ALP also raised?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Hepatic cholestasis work-up")], ["No", F.e("Alcohol, drugs, MASLD; repeat")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring alcohol history", "Missed ALD", "AUDIT-C"],["Full screen for induced GGT", "Waste", "Drug review"],["No fibrosis assessment", "Missed cirrhosis", "FIB-4"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "GGT confirms ALP source?", "Yes — hepatic if both raised.")}
${qa("Intern/MO", "Commonest isolated cause?", "Alcohol.")}
${qa("Specialist", "Fibrosis test?", "FIB-4.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Newsome PN, et al. BSG guidelines on abnormal liver blood tests (Gut 2018) (recalled, not searched). <a href="https://gut.bmj.com/content/67/1/6" target="_blank" rel="noopener">Gut</a></li>
<li id="ref-2">EASL 2021 non-invasive tests for liver disease (recalled). <a href="https://easl.eu/publication/easl-clinical-practice-guidelines-on-non-invasive-tests-for-evaluation-of-liver-disease-severity-and-prognosis-2021-update/" target="_blank" rel="noopener">EASL</a></li>
<li id="ref-3">WHO AUDIT (recalled). <a href="https://www.who.int/publications/i/item/WHO-MSD-MSB-01.6a" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, approach, FIB-4", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "ggtcalc"]], "qc")}
` }
]
});
