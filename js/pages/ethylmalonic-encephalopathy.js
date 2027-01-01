/* Ethylmalonic encephalopathy — NEW (batch N-442, 22 Dec 2026). Related: mitochondrial-disease, organic-acidaemias, inborn-errors-metabolism, devdelay-child, epilepsy-child, cerebral-palsy, liver-transplant-recipient, floppy-infant, intellectual-disability-adult, genetic-counselling. Sources (search summaries): Viscomi C et al., Nature Medicine (10.1038/nm.2188 — metronidazole or N-acetylcysteine prolonging lifespan in Ethe1-deficient mice with additive effect, marked clinical improvement in five children with hardly any adverse effects); PMC7476058, PMC9873405, PMC6336558, PMC12596944 (ETHE1 as a homodimeric iron-containing mitochondrial sulfur dioxygenase oxidising hydrogen sulfide to sulfate, accumulation in vascular endothelium and colonic mucosa, tolerability concerns including abdominal pain, liver transplantation and sulfur-restricted diet, 20–38% reduction in plasma C4 after transplantation with combination therapy); PubMed 20657580; 10.1007/8904_2018_136. The clinical triad of relapsing petechiae, orthostatic acrocyanosis and chronic diarrhoea with progressive encephalopathy, the biochemical and MRI findings, the populations affected and prognosis, and the rationale for each component of treatment recalled, marked. Calculator: eecalc. */
registerPage({
id: "ethylmalonic-encephalopathy",
title: "Ethylmalonic encephalopathy",
subtitle: "Reviews and trials (via search summary): ETHE1 is a mitochondrial sulfur dioxygenase, described as a homodimeric iron-containing enzyme involved in the catabolic oxidation of hydrogen sulfide to sulfate, and its loss leads to hydrogen sulfide accumulation, with toxicity tied to hydrogen sulfide metabolites accumulating in vascular endothelium and mucosal cells of the large intestine, which may explain the vascular and gut involvement; original mouse work found that metronidazole or N-acetylcysteine substantially prolonged the lifespan of Ethe1-deficient mice with an additive effect when combined, and the dual regimen caused marked clinical improvement in five affected children with hardly any adverse or side effects, although later reports describe more tolerability concerns, with one patient developing abdominal pain and discomfort; liver transplantation and dietary sulfur restriction have been added, with one case series noting that existing therapies including metronidazole, N-acetylcysteine and orthotopic liver transplantation have been pursued to reduce hydrogen sulfide, a separate report describing a 20–38% reduction in plasma C4 levels in three patients after transplantation and combination medical therapy, and another reporting further biochemical and clinical improvement on a sulfur-restricted diet. Recalled: the clinical triad that should prompt the diagnosis is striking and visible — relapsing petechiae that appear spontaneously on the trunk and limbs without thrombocytopenia, orthostatic acrocyanosis of the hands and feet, and chronic watery diarrhoea, in an infant with progressive encephalopathy, hypotonia then spasticity, developmental regression and pyramidal and extrapyramidal signs; these vascular and mucosal features are the consequence of hydrogen sulfide damage to endothelium and colonic mucosa, which is why the combination is unique among the mitochondrial encephalopathies; the biochemistry is an elevated C4 butyrylcarnitine on acylcarnitine profile, raised urinary ethylmalonic acid and methylsuccinic acid, and a raised lactate, with MRI showing symmetrical basal ganglia necrosis and patchy white matter change; the condition is commonest in Mediterranean and Arab populations, and most children die in the first decade; the practical contribution of metronidazole is that it reduces hydrogen sulfide produced by colonic anaerobes, so it is combined with N-acetylcysteine, which supplies cysteine for detoxification, and this combination plus a sulfur-restricted diet is the current standard with liver transplantation offered in selected children; the key clinical act is to think of it in any infant with unexplained petechiae and diarrhoea alongside neurological regression, because the acylcarnitine and organic acid tests are simple and the treatment, while not curative, clearly helps.",
age: "Newborns, infants and children", specs: ["neuro","paeds","gi"],
keywords: ["ethylmalonic encephalopathy","ethe1","hydrogen sulfide","relapsing petechiae with normal platelets","orthostatic acrocyanosis","chronic diarrhoea with encephalopathy","raised c4 butyrylcarnitine","metronidazole n-acetylcysteine"],
related: ["mitochondrial-disease","organic-acidaemias","inborn-errors-metabolism","devdelay-child","epilepsy-child","cerebral-palsy","liver-transplant-recipient","floppy-infant","intellectual-disability-adult","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with progressive encephalopathy who also has petechiae appearing spontaneously with a normal platelet count, bluish hands and feet on standing, and chronic watery diarrhoea has ethylmalonic encephalopathy — a combination unique among the mitochondrial diseases, explained by hydrogen sulfide damage to endothelium and colonic mucosa; C4 butyrylcarnitine and urinary ethylmalonic acid are the tests, and metronidazole with N-acetylcysteine and a sulfur-restricted diet clearly helps.${r(1,2)}</p>
<div class="glance">
<div><h4>Skin</h4><p>Petechiae, normal platelets.</p></div>
<div><h4>Hands</h4><p>Blue on standing.</p></div>
<div><h4>Gut</h4><p>Watery diarrhoea.</p></div>
<div><h4>Brain</h4><p>Regression.</p></div>
<div><h4>Test</h4><p>C4 carnitine.</p></div>
<div><h4>Treat</h4><p>Metronidazole, NAC.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, an infant with unexplained petechiae and a normal platelet count, blue extremities and chronic diarrhoea alongside neurological regression should have acylcarnitines and urine organic acids sent. ${dr("metronidazole")} and ${dr("acetylcysteine")} are both available and affordable here, and the combination improves these children even though it does not cure them ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare; commonest in Mediterranean and Arab populations; most die in the first decade (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>ETHE1 normally oxidises hydrogen sulfide to sulfate; its loss lets sulfide poison cytochrome c oxidase and damage vascular endothelium and colonic mucosa.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Place and timing of liver transplantation.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Progressive encephalopathy with hypotonia then spasticity and regression.</li><li>Relapsing petechiae without thrombocytopenia; orthostatic acrocyanosis.</li><li>Chronic watery diarrhoea; lactic acidosis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Leigh syndrome", "No petechiae or acrocyanosis"],["Multiple acyl-CoA dehydrogenase deficiency", "Different acylcarnitine profile; riboflavin responsive"],["Meningococcal sepsis", "Acute, unwell, positive cultures"],["Vasculitis", "Inflammatory markers, different course"],["Short-chain acyl-CoA dehydrogenase deficiency", "Raised C4 without the systemic triad"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plasma acylcarnitines (raised C4); urine organic acids (ethylmalonic and methylsuccinic acid).</li><li>Lactate; ETHE1 sequencing.</li><li>MRI showing symmetrical basal ganglia necrosis; platelet count to confirm normality.</li></ul>
` },

{ id: "staging", title: "Ethylmalonic encephalopathy tool", html: `
<p>Enter age and C4 level, and note features: the tool guides testing and treatment.</p>
<div class="calc" data-calc="eecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>${dr("metronidazole")} to reduce colonic hydrogen sulfide production.${r(1,2)}</li><li>${dr("acetylcysteine")} to supply cysteine for detoxification; the combination is additive.</li><li>Sulfur-restricted diet under dietetic supervision.</li><li>Consider liver transplantation in selected children; supportive neurological and nutritional care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Tolerability concerns include abdominal pain; treatment improves but does not cure the disease.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: the usual age of presentation and of highest mortality.</li><li>Consanguineous families: counsel and offer testing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Petechiae investigated as a bleeding disorder", "Platelets are normal — send metabolic tests"],["Abdominal pain on treatment", "Reported; adjust dose and review with the metabolic team"],["Progressive decline on medical therapy", "Discuss liver transplantation in a specialist centre"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe disability, seizures, failure to thrive, early death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-monthly with neurological, nutritional and biochemical review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with encephalopathy, petechiae and diarrhoea", [F.s("Platelet count; acylcarnitines; urine organic acids"), F.a, F.d("Raised C4 with ethylmalonic aciduria and normal platelets?"), F.b([["Yes", F.e("Ethylmalonic encephalopathy: ETHE1 testing, metronidazole and N-acetylcysteine, sulfur restriction")], ["No", F.e("Other mitochondrial and haematological causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Investigating petechiae only haematologically", "Diagnosis missed", "Normal platelets should redirect to metabolic tests"],["Treating diarrhoea as infective", "Chronic cause overlooked", "Link it to the neurological picture"],["Withholding treatment as non-curative", "Real benefit lost", "The combination clearly helps"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "ETHE1.")}
${qa("Intern/MO", "Which acylcarnitine is raised?", "C4 butyrylcarnitine.")}
${qa("Specialist", "Why does metronidazole help?", "It reduces hydrogen sulfide produced by colonic anaerobes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Combined treatment with metronidazole and N-acetylcysteine in ethylmalonic encephalopathy (via search summary). <a href="https://www.nature.com/articles/nm.2188" target="_blank" rel="noopener">Nature Medicine</a></li>
<li id="ref-2">Ethylmalonic encephalopathy review and case series (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9873405" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ETHE1 enzymology and sulfide toxicity, treatment evidence, transplantation and diet", "<span class='warn'>Search summary</span>", "Nature Medicine/reviews"],["Clinical triad, biochemical and MRI findings, populations and prognosis", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "eecalc"]], "qc")}
` }
]
});
