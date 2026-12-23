/* Herbal and traditional medicines: safety and interactions — NEW (batch N-227, 22 Dec 2026). Related: dili-adult, aconite-poisoning, mercury-poisoning, drug-interactions, medication-safety, polypharmacy-deprescribing, ckd-adult, cushing-syndrome, lead-poisoning, prescribing-pregnancy. Sources (search summaries): WHO Key technical issues of herbal medicines with reference to interaction with other medicines (2021; 9789240019140; cites WHO Traditional Medicine Strategy 2014–2023; T&amp;CM recognised in 170 Member States; risk factors product quality, patient susceptibility, practitioner competence); NCCIH herb–drug interactions digests (St John's wort high risk — CYP450 and P-gp inducer; documented interactions with ciclosporin, indinavir, oral contraceptives, warfarin, digoxin, benzodiazepines; ginkgo + warfarin bleeding; cranberry/ginseng mixed; evidence limited); Izzo &amp; Ernst 2001/2003 reviews (PubMed 14640772; serious interactions mainly St John's wort with ciclosporin, anticoagulants, digoxin, antidepressants, protease inhibitors). Aristolochic acid, hepatotoxins, heavy metals, Sowa Rigpa integration, approach recalled, marked. Calculator: herbcalc. */
registerPage({
id: "herbal-traditional-medicine",
title: "Herbal and traditional medicines: safety and interactions",
subtitle: "Traditional and complementary medicine (T&CM) is used widely and is recognised by health authorities in 170 WHO Member States. The WHO Traditional Medicine Strategy 2014–2023 promotes safe, evidence-based integration. In Bhutan, Sowa Rigpa (traditional medicine) is formally integrated in the public health system, with menjongs in hospitals. Ask every patient about herbal, traditional and supplement use, in a non-judgemental way. Risks: Herb–drug interactions. St John's wort is a potent CYP3A4 and P-gp inducer that reduces levels of ciclosporin, tacrolimus, warfarin, oral contraceptives, digoxin, antiretrovirals and benzodiazepines, and can cause serotonin syndrome with SSRIs. Ginkgo, garlic, ginger and dong quai increase bleeding with anticoagulants. Liquorice causes hypokalaemia and hypertension; Intrinsic toxicity: aconite (arrhythmias), aristolochic acid (nephropathy, urothelial cancer), pyrrolizidine alkaloids (veno-occlusive disease), kava and green tea extract (hepatotoxicity), ephedra; Contamination or adulteration: heavy metals (mercury, lead, arsenic in some traditional preparations), undeclared steroids or NSAIDs or sildenafil, microbial contamination; Delay of effective treatment (cancer, TB, diabetes); Particular risk in pregnancy, children, liver or kidney disease, and in those on narrow-therapeutic-index drugs; Evidence for most interactions is limited, so focus on high-risk combinations. Approach: Record the products (names, ingredients, source); Check interactions; Stop herbs 2 weeks before surgery (bleeding) and in pregnancy unless known to be safe; Consider herbal causes in unexplained liver injury, renal failure, arrhythmia, Cushingoid features, heavy-metal toxicity or hypokalaemia; Report adverse effects to pharmacovigilance; Collaborate respectfully with traditional practitioners;",
age: "All ages", specs: ["medicine","ph"],
keywords: ["herbal medicine","traditional medicine","Sowa Rigpa","herb-drug interactions","St John's wort interactions","complementary medicine","aristolochic acid","herbal hepatotoxicity","heavy metals traditional medicine","aconite","WHO traditional medicine strategy","supplements safety"],
related: ["dili-adult","aconite-poisoning","mercury-poisoning","drug-interactions","medication-safety","polypharmacy-deprescribing","ckd-adult","cushing-syndrome","lead-poisoning","prescribing-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Always ask about herbal and traditional medicines; the riskiest interactions involve St John's wort and narrow-therapeutic-index drugs (warfarin, ciclosporin, digoxin, contraceptives, antiretrovirals); suspect herbs in unexplained liver, kidney, cardiac or metal toxicity (WHO 2021).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Every patient.</p></div>
<div><h4>SJW</h4><p>Enzyme inducer.</p></div>
<div><h4>Bleeding</h4><p>Ginkgo, garlic.</p></div>
<div><h4>Toxins</h4><p>Aconite, aristolochia.</p></div>
<div><h4>Metals</h4><p>Mercury, lead.</p></div>
<div><h4>Report</h4><p>Pharmacovigilance.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Sowa Rigpa is integrated into Bhutan's health system — coordinate with drungtshos and menpas, ask about traditional pills (some contain processed mercury or aconite), and refer patients on warfarin, transplant drugs or ART for interaction review ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>T&amp;CM use is common and often undisclosed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Enzyme induction/inhibition, additive pharmacodynamics, intrinsic toxins.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Strength of interaction evidence.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Toxicity: liver injury, renal failure, arrhythmia, bleeding, therapeutic failure.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Drug-induced injury, viral hepatitis, primary disease progression.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LFT, renal function, K⁺, INR, drug levels.</li><li>Heavy metal levels; product analysis.</li></ul>
` },

{ id: "staging", title: "Herb-drug tool", html: `
<p>Tick herbs and medicines: the tool flags interactions.</p>
<div class="calc" data-calc="herbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Take a full product history.${r(1)}</li><li>Stop culprit, manage toxicity.</li><li>Report and educate.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Interaction-sensitive: ${dr("warfarin")}; ${dr("carbamazepine")}; ${dr("metformin")}; transplant drugs and ART (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid unproven herbs.</li><li>Perioperative: stop 2 weeks before.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Unstable INR, new herbal tonic", "Identify product, stop, recheck INR"],["Acute hepatitis, herbal slimming tea", "DILI work-up, stop"],["Arrhythmia after traditional pill", "Consider aconite — ECG, monitor"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Liver failure, nephropathy, cancer, therapeutic failure, bleeding.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Medication reviews include herbs.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Patient using herbs", [F.s("Record products"), F.a, F.d("High-risk drug or organ disease?"), F.b([["Yes", F.e("Check interactions, advise/stop")], ["No", F.e("Document, safety advice")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking", "Missed cause", "Routine question"],["Dismissive attitude", "Non-disclosure", "Respectful"],["Assuming natural = safe", "Toxicity", "Educate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "St John's wort mechanism?", "CYP3A4/P-gp induction.")}
${qa("Intern/MO", "Herb causing nephropathy and urothelial cancer?", "Aristolochia.")}
${qa("Specialist", "Herbs to stop before surgery?", "Ginkgo, garlic, ginseng etc. — 2 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Key technical issues of herbal medicines and interactions (2021) (via search summary). <a href="https://www.who.int/publications/i/item/9789240019140" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">NCCIH. Herb–drug interactions (via search summary). <a href="https://www.nccih.nih.gov/health/providers/digest/herb-drug-interactions-science" target="_blank" rel="noopener">NCCIH</a></li>
<li id="ref-3">Izzo AA, Ernst E. Interactions between herbal and prescription medicines (PubMed 14640772) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/14640772/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SJW, ginkgo, WHO strategy, 170 states", "<span class='warn'>Search summary</span>", "WHO/NCCIH"],["Intrinsic toxins, metals, Sowa Rigpa, approach", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "herbcalc"]], "qc")}
` }
]
});
