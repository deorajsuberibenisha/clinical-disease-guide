/* Menkes disease (ATP7A copper transport disorders) — NEW (batch N-393, 22 Dec 2026). Related: inborn-errors-metabolism, hair-loss, floppy-infant, infspasm-child, epilepsy-child, developmental-regression, wilson-haemochromatosis, marfan-ehlers-danlos, lysosomal-storage-disorders, microcephaly-macrocephaly. Sources (search summaries): GeneReviews ATP7A-related copper transport disorders (NBK1413; PubMed 20301586 — genetics, low copper/caeruloplasmin, onset 6–12 weeks, hair, survival < 3 years, copper histidinate by 28 days); Kaler et al. NIH phase I/II trial (NCT00001262; outcomes by timing and genotype); NHS England evidence review 2105 (small studies); PMC4253077, PMC6080355 (gene therapy preclinical). Neonatal clues, hair microscopy, skeletal/vascular findings, catecholamine test, OHS features recalled, marked. Calculator: menkcalc. */
registerPage({
id: "menkes-disease",
title: "Menkes disease (ATP7A copper transport disorders)",
subtitle: "GeneReviews NBK1413, NIH trial, NHS England evidence review (via search summary): X-linked recessive disorder of ATP7A; classic Menkes, occipital horn syndrome (OHS) and ATP7A-related distal motor neuropathy share the gene; males with classic Menkes or OHS have low serum copper and low caeruloplasmin (normal in distal neuropathy); suspect in boys with hypotonia, failure to thrive and seizures at 6–12 weeks; kinky hair is a hallmark; untreated life expectancy usually under 3 years; subcutaneous copper histidinate started by 28 days (corrected age) improves survival and development; response better with residual ATP7A function; gene therapy preclinical; evidence base small (5–35 children per study). Recalled: may have preterm birth, hypothermia, hypoglycaemia, prolonged jaundice in newborn; sparse, steely, hypopigmented, twisted hair (pili torti on microscopy); pudgy cheeks, sagging skin; seizures (infantile spasms), developmental regression; bladder diverticula, skeletal changes (wormian bones, metaphyseal spurs — may be mistaken for non-accidental injury), subdural haematomas, tortuous intracranial arteries on MRA; neonatal diagnosis — plasma catecholamine ratios (DOPA:DHPG), copper and caeruloplasmin low but normally low in first weeks; ATP7A testing; OHS — milder, occipital exostoses, lax skin and joints, bladder diverticula, chronic diarrhoea; carrier mothers can show pili torti; genetic counselling, prenatal diagnosis.",
age: "Infant boys (onset 6–12 weeks); OHS presents later in childhood", specs: ["paeds","neo","neuro"],
keywords: ["menkes disease","kinky hair disease","steely hair syndrome","pili torti seizures","copper deficiency infant","atp7a","occipital horn syndrome","copper histidinate","low caeruloplasmin baby"],
related: ["inborn-errors-metabolism","hair-loss","floppy-infant","infspasm-child","epilepsy-child","developmental-regression","wilson-haemochromatosis","marfan-ehlers-danlos","lysosomal-storage-disorders","microcephaly-macrocephaly"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby boy who is floppy, feeds poorly, starts having seizures at 2–3 months and has sparse, wiry, colourless, kinky hair may have Menkes disease — an X-linked failure of copper transport; check serum copper and caeruloplasmin (both low, though normally low in the first weeks), look at a hair under the microscope (twisted shafts), confirm with ATP7A testing, and refer immediately, because copper histidinate injections started within the first month can improve survival; skeletal changes and subdural bleeds can mimic abuse.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Infant boys.</p></div>
<div><h4>Hair</h4><p>Kinky, steely.</p></div>
<div><h4>Onset</h4><p>6–12 weeks.</p></div>
<div><h4>Labs</h4><p>Low Cu, caeruloplasmin.</p></div>
<div><h4>Treat</h4><p>Copper by 28 days.</p></div>
<div><h4>Mimic</h4><p>Child abuse.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, an infant boy with seizures, hypotonia and abnormal hair should have serum copper and caeruloplasmin sent through JDWNRH and be referred to the paediatricians; genetic testing and copper histidinate need referral abroad through the government referral system; offer genetic counselling to the family ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 35,000–300,000 male births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>ATP7A moves copper across the gut and into the brain and copper-dependent enzymes; failure causes copper deficiency in tissues (despite trapping in gut cells), reducing activity of enzymes such as lysyl oxidase (connective tissue, arteries), dopamine β-hydroxylase (catecholamines), cytochrome c oxidase and tyrosinase (pigment).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Benefit of copper histidinate depends on early start and residual ATP7A function; evidence comes from small studies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Newborn: preterm birth, low temperature, low glucose, prolonged jaundice, cephalhaematoma (subtle).</li><li>6–12 weeks: hypotonia, poor feeding, failure to thrive, seizures, developmental regression.</li><li>Hair: short, sparse, hypopigmented, steely, twisted (pili torti); pudgy cheeks, sagging skin.</li><li>Bladder diverticula, umbilical/inguinal hernias, subdural haematomas, bone changes (wormian bones, metaphyseal spurs).</li><li>Occipital horn syndrome: older child, lax skin and joints, occipital bony horns, bladder diverticula, chronic diarrhoea.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Non-accidental injury", "Subdurals and metaphyseal changes without hair/copper abnormality"],["Other causes of infantile spasms", "Normal hair and copper"],["Biotinidase deficiency", "Rash, alopecia, low biotinidase"],["Nutritional copper deficiency", "Malnutrition, parenteral nutrition; responds to oral copper"],["Trichothiodystrophy", "Brittle hair, photosensitivity"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum copper and caeruloplasmin (low; interpret with age norms in first weeks).</li><li>Plasma catecholamine ratios (DOPA:DHPG raised) — useful in newborns.</li><li>Hair microscopy: pili torti.</li><li>ATP7A gene testing; carrier testing of mother.</li><li>MRI/MRA (tortuous vessels, subdurals, white matter changes), skeletal survey, bladder ultrasound.</li></ul>
` },

{ id: "staging", title: "Menkes tool", html: `
<p>Enter age and findings: the tool flags Menkes features and urgency.</p>
<div class="calc" data-calc="menkcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Urgent referral to a metabolic/genetics centre.${r(1,2)}</li><li>Subcutaneous copper histidinate, ideally started by 28 days of (corrected) age — specialist supply.</li><li>Supportive: antiseizure medicines, nutrition (gastrostomy), physiotherapy, management of bladder diverticula and hernias.</li><li>Palliative care planning when diagnosed late.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Oral copper is not absorbed (gut transport defect) — injections are needed; monitor copper levels and kidney function on treatment.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborn brothers of affected boys or sons of carrier mothers: test at birth to allow early treatment.</li><li>Carrier females: usually healthy, may have patchy pili torti.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Infant with subdurals and metaphyseal spurs", "Check hair and copper before concluding abuse; safeguarding still required"],["Diagnosis at 6 months", "Treatment less effective; supportive and palliative care"],["Family with affected son planning pregnancy", "Genetic counselling, prenatal diagnosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Refractory epilepsy, developmental disability, aspiration pneumonia, subdural bleeding, bladder rupture or infection, early death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Specialist monitoring of copper levels, development, seizures, bladder and vessels.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant boy: seizures, hypotonia, odd hair", [F.s("Copper, caeruloplasmin, hair microscopy"), F.a, F.d("Low copper + pili torti?"), F.b([["Yes", F.e("ATP7A test, urgent copper histidinate referral")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not looking at the hair", "Missed diagnosis", "Examine hair in floppy, fitting boys"],["Oral copper supplements", "Not absorbed", "Subcutaneous copper histidinate"],["Assuming abuse without considering Menkes", "Wrong conclusions", "Copper studies in unexplained subdurals"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "X-linked recessive (ATP7A).")}
${qa("Intern/MO", "Key blood tests?", "Low serum copper and caeruloplasmin.")}
${qa("Specialist", "When should copper histidinate start?", "By 28 days of corrected age.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. ATP7A-related copper transport disorders (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1413/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">NHS England. Subcutaneous copper histidinate injections — evidence review (via search summary). <a href="https://www.england.nhs.uk/wp-content/uploads/2023/11/2105-subcutaneous-copper-histidinate-injections-evidence-review.pdf" target="_blank" rel="noopener">NHS England</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, labs, onset, early treatment", "<span class='warn'>Search summary</span>", "GeneReviews/NHS"],["Newborn clues, imaging, OHS", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "menkcalc"]], "qc")}
` }
]
});
