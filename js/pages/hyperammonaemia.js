/* Hyperammonaemia (raised ammonia) in adults — NEW (batch N-168, 22 Dec 2026). Related: cirrhosis-adult, acute-liver-failure-adult, inborn-errors-metabolism, antiseizure-drug-toxicity, delirium-adult, coma-adult, ugib-adult, nutrition-adult, uti-adult. Sources (search summaries): Practical Neurology 2021 (Vivekananda et al., pn.bmj.com 21:36): ammonia not in standard adult encephalopathy panel outside hepatology; non-hepatic causes — primary/secondary urea cycle disorders, urease-producing infection; haemodialysis/haemofiltration first-line for acute severe hyperammonaemia of any cause; sample without tourniquet. Drug-induced hyperammonaemia review (PubMed 37164630): no specific guidelines — follow UCD guidance; valproate inhibits CPS-I, worse with partial OTC deficiency. JCP review; case reports. OTC deficiency commonest adult UCD; lactulose, levocarnitine, scavengers; liver transplant definitive. Ice/30-min analysis, levels &gt; 200 µmol/L dialysis, protein restriction short-term, rifaximin for HE recalled, marked. Calculator: nh3check. */
registerPage({
id: "hyperammonaemia",
title: "Hyperammonaemia (raised ammonia) in adults",
subtitle: "A high ammonia level causes encephalopathy: confusion, vomiting, drowsiness, seizures and coma. Liver failure and cirrhosis are the usual causes, but valproate, urea cycle disorders (sometimes first presenting in adults), urease-producing urinary infection, GI bleeding and parenteral nutrition can all raise it. Take the sample correctly, look for the cause, and treat urgently. Dialyse severe cases.",
age: "Adults (children: see inborn errors of metabolism)", specs: ["medicine","gi","neuro"],
keywords: ["hyperammonaemia","hyperammonemia","high ammonia","ammonia level","valproate hyperammonaemia","urea cycle disorder adult","OTC deficiency","non-hepatic hyperammonaemia","hepatic encephalopathy ammonia"],
related: ["cirrhosis-adult","acute-liver-failure-adult","inborn-errors-metabolism","antiseizure-drug-toxicity","delirium-adult","coma-adult","ugib-adult","nutrition-adult","uti-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Check ammonia in unexplained encephalopathy, not just in liver disease;${r(1)} valproate and urea cycle disorders are key non-hepatic causes;${r(1,2)} haemodialysis for acute severe hyperammonaemia.${r(1)}</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Confusion, vomiting.</p></div>
<div><h4>Commonest</h4><p>Liver disease.</p></div>
<div><h4>Drug</h4><p>Valproate.</p></div>
<div><h4>Sample</h4><p>No tourniquet, on ice.</p></div>
<div><h4>Treat</h4><p>Treat the cause. Lactulose only in cirrhosis.</p></div>
<div><h4>Severe</h4><p>Dialysis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ammonia testing is limited to JDWNRH; the sample must reach the lab on ice within 30 minutes ${LB.loc()}. Lactulose is listed down to district hospitals; rifaximin is not on NEML 2025 ${r(6)}. In a patient on valproate with unexplained drowsiness, stop valproate and seek advice even without a level ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Adult-onset urea cycle disorders can present after protein load, surgery, steroids, chemotherapy or postpartum ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Ammonia from gut bacteria and protein breakdown is normally cleared by the liver urea cycle; failure (liver disease, enzyme defect, drug inhibition, portosystemic shunt) causes accumulation and astrocyte swelling (cerebral oedema).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ammonia thresholds for dialysis vary; correlation of level with grade of hepatic encephalopathy is poor.${r(1)}</p>
` },

{ id: "presentation", title: "Causes", html: `
<ul><li>Hepatic: cirrhosis, acute liver failure, portosystemic shunts (TIPS).</li><li>Drugs: valproate, carbamazepine, topiramate, 5-FU, asparaginase, glycine irrigation.</li><li>Metabolic: urea cycle disorders, organic acidaemias, fatty acid oxidation defects.</li><li>Other: urease-producing UTI with retention (Proteus), GI bleed, high-protein TPN, multiple myeloma, post-bariatric surgery, starvation.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other encephalopathies: hypoglycaemia, sepsis, Wernicke, drugs, uraemia, hyponatraemia, non-convulsive status.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Free-flowing venous/arterial sample, no tourniquet, on ice, analysed within 30 min ${LB.exp()}.${r(1)}</li><li>Liver tests, INR, glucose, gas (respiratory alkalosis), valproate level, urine culture, plasma amino acids and urine orotic acid if UCD suspected; EEG if needed.</li></ul>
` },

{ id: "staging", title: "Ammonia assessment tool", html: `
<p>Enter ammonia and context: the tool suggests cause and action.</p>
<div class="calc" data-calc="nh3check"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat precipitant: stop valproate/offending drug; treat infection, GI bleed, constipation; correct electrolytes.</li><li><b>Cirrhosis:</b> lactulose to 2–3 soft stools a day; rifaximin if it comes back.</li><li><b>Acute liver failure:</b> no lactulose. It has not been shown to help and can swell the bowel.${r(5)} See <a href="#/d/acute-liver-failure-adult">acute liver failure</a>.</li><li><b>Urea cycle disorder:</b> lactulose is not the treatment.${r(4)} Use the steps below.</li><li>Suspected UCD: stop protein 24–48 h, give IV dextrose (stop catabolism), levocarnitine for valproate toxicity, scavengers per metabolic team.${r(2)}</li><li>Severe (coma, very high levels, rising): haemodialysis/haemofiltration.${r(1)}</li><li>Airway protection, ICP precautions in acute liver failure.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Cirrhosis only: ${dr("lactulose")}; ${dr("rifaximin")}. Urea cycle disorder: ${dr("dextrose")}; levocarnitine and sodium benzoate (plain text, specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Postpartum women with confusion and vomiting: consider OTC deficiency.</li><li>Patients with catheters and retention: urease-producing UTI.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Epileptic on valproate, drowsy, normal LFTs, NH₃ 150", "Stop valproate, levocarnitine, alternative AED"],["Post-op confusion after high-protein feeding, normal liver", "UCD screen, stop protein, dextrose"],["Cirrhosis, confusion, constipation", "Hepatic encephalopathy — lactulose, find precipitant"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cerebral oedema, seizures, death; permanent neurological injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Metabolic clinic for confirmed UCD (diet, emergency letter); avoid valproate in UCD.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Encephalopathy + high ammonia", [F.s("Liver disease? Drugs? Infection? Protein load?"), F.a, F.d("Coma or level very high/rising?"), F.b([["Yes", F.e("ICU, haemodialysis, treat cause")], ["No", F.e("Stop the drug, treat the trigger. Cirrhosis: lactulose. Acute liver failure: no lactulose. No liver disease: UCD screen")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking ammonia without liver disease", "Missed UCD/valproate toxicity", "Test in unexplained encephalopathy"],["Tourniquet/slow transport", "False high", "Proper sampling"],["Prolonged protein restriction", "Catabolism raises ammonia", "Short-term only, give calories"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main organ clearing ammonia?", "Liver (urea cycle).")}
${qa("Intern/MO", "Antiepileptic causing hyperammonaemia?", "Valproate.")}
${qa("Specialist", "Commonest adult urea cycle disorder?", "Ornithine transcarbamylase (OTC) deficiency.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Vivekananda U, et al. Hyperammonaemic encephalopathy in adults. Pract Neurol 2021 (via search summary). <a href="https://pn.bmj.com/content/21/1/36.full.pdf" target="_blank" rel="noopener">Pract Neurol</a></li>
<li id="ref-2">Drug-induced hyperammonaemia (PubMed 37164630) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37164630/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Non-hepatic hyperammonaemia review (PMC8169478) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8169478" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Savy N, Brossier D, Brunel-Guitton C, et al. Acute pediatric hyperammonemia: current diagnosis and management strategies. <i>Hepat Med</i> 2018;10:105–115. <a href="https://doi.org/10.2147/HMER.S140711" target="_blank" rel="noopener">doi:10.2147/HMER.S140711</a></li>
<li id="ref-5">Pan JJ, Fontana RJ. CAQ Corner: Acute liver failure management and liver transplantation. <i>Liver Transpl</i> 2022;28(10):1664–1673. <a href="https://doi.org/10.1002/lt.26503" target="_blank" rel="noopener">doi:10.1002/lt.26503</a></li>
<li id="ref-6">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, dialysis first-line, sampling, valproate", "<span class='warn'>Search summary</span>", "Pract Neurol/PubMed"],["Thresholds, lactulose/rifaximin detail", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "nh3check"]], "qc")}
` }
]
});
