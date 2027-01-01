/* Epidemic dropsy (argemone oil poisoning) — batch N-463, 1 Jan 2027.
   Read in full this session: Cureus 2023 Assam series (PMC10172017). Abstracts read: Sharma 1999 Postgrad Med J; Sharma 2002 Trop Doct
   (Delhi 1998 pathophysiology); Singh 2000 JAPI (212 patients); Aggarwal 2001 J Trop Pediatr (106 children and adults); Singh 1999
   J Trop Pediatr (Nepal); Gomber 1994 Indian Pediatr; Jha 1999 (Nepal field investigation); Azazh 2013 and Alebachew 2013 (Ethiopia
   outbreak); Khilnani 2003 (lung function); Malik 2004 and Singh 2006 (eye); Das & Khanna 1997 Crit Rev Toxicol; Babu 2007 Antioxid
   Redox Signal; Kumar 1992 BES (antioxidant trial); Sood 1985 (skin absorption); Prakash 1999 (acute kidney injury); Dhayal 2013
   (sesame oil); Kar 2001 (histology); Tomar 2015 (2013 cases). Bhutan STG 2024 and NEML 2025 searched: no entry for epidemic dropsy. */
registerPage({
id: "epidemic-dropsy",
title: "Epidemic dropsy (argemone oil poisoning)",
subtitle: "Families with swollen legs after cooking with adulterated mustard oil: stop the oil, watch the heart and eyes",
age: "Adults and children over about 3 years", specs: ["medicine", "ph", "emerg", "eye"],
keywords: ["epidemic dropsy", "dropsy", "argemone", "Argemone mexicana", "prickly poppy", "satyanashi", "shialkanta", "sanguinarine", "dehydrosanguinarine", "mustard oil adulteration", "adulterated cooking oil", "bilateral leg swelling", "pitting oedema", "food adulteration", "glaucoma", "erythema", "outbreak"],
related: ["oedema-adult","acute-heart-failure","thiamine-adult","glaucoma","outbreak-notifiable","food-poisoning-approach","aki-adult"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Jan 2027",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Epidemic dropsy is poisoning by <b>argemone oil</b>, pressed from the seeds of the prickly poppy <i>Argemone mexicana</i> and mixed — accidentally or dishonestly — into mustard or other edible oil. Its alkaloids open up capillaries everywhere, so protein-rich plasma leaks into the tissues. The result is a family, a lane or a tea estate in which several people develop <b>swollen legs</b> at the same time. The treatment is to <b>stop the oil</b>; the deaths are from heart failure; the lasting damage is to the eyes.</p>
<div class="glance">
<div><h4>The clue</h4><p><b>More than one person in a household</b> with bilateral pitting leg oedema and no kidney or liver disease — and everyone eats from the same oil tin. Most patients are afebrile, but fever was recorded in every one of the 17 Nepali patients, so fever does not exclude it.${r(1)}${r(4)}</p></div>
<div><h4>Toxin</h4><p>Sanguinarine and dehydrosanguinarine.${r(1)}</p></div>
<div><h4>Spared</h4><p>Breastfed infants and toddlers under about 3 years, and family members who rarely eat at home.${r(5)}${r(9)}</p></div>
<div><h4>Commonest signs</h4><p>Pitting oedema (100%), skin erythema, tenderness and pigmentation, diarrhoea and vomiting, persistent tachycardia.${r(2)}${r(4)}${r(3)}</p></div>
<div><h4>What kills</h4><p>Congestive cardiac failure. All six deaths in the Delhi series and three of four in Assam were from intractable heart failure.${r(2)}${r(3)}</p></div>
<div><h4>The eyes</h4><p>Glaucoma in about 9% over three months; retinal haemorrhages; visual field loss even with normal pressure.${r(2)}${r(11)}${r(12)}</p></div>
<div><h4>Oedema</h4><p><b>Responds poorly to diuretics</b> and settles over about six weeks once the oil is stopped.${r(3)}</p></div>
<div><h4>Public health</h4><p>Take oil samples, trace the source, and warn the neighbourhood. In Addis Ababa new cases fell to zero within six weeks of closing the oil mill.${r(5)}</p></div>
</div>
${box("red", "Do these five things on the day you suspect it", `<ol><li><b>Stop the oil</b> — every tin in the house, not just the patient's.${r(1)}</li>
<li>Look at the whole family and the neighbours. Ask who else has swollen legs.${r(5)}</li>
<li>Examine for heart failure: jugular venous pressure, lung bases, liver, orthopnoea. This is what kills.${r(2)}${r(3)}</li>
<li><b>Examine the eyes</b>: visual acuity, pressure if you can measure it, and the fundus.${r(11)}${r(12)}</li>
<li>Take a sealed sample of the oil and inform the public health authority so the source can be traced ${LB.loc()}.</li></ol>`)}
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 and the NEML 2025 have <b>no entry for epidemic dropsy</b>: the words argemone, dropsy and mustard-oil adulteration do not appear in either document (both searched in full for this page).${r(18)} There is no published Bhutanese outbreak that this page could find. That does not make the diagnosis irrelevant: mustard oil is widely used in the region, much edible oil is imported, <i>Argemone mexicana</i> grows as a weed across the Indian plains, and outbreaks have occurred in neighbouring India, Nepal and as far away as Ethiopia and Mauritius.${r(1)}${r(9)}${r(5)} Local practice may differ ${LB.loc()}.</p>
<p>Everything needed to treat it is on the NEML: ${dr("furosemide")}, ${dr("spironolactone")}, oxygen, ${dr("vitamin_a")} and vitamin C, ${dr("timolol")} and ${dr("acetazolamide")} for raised eye pressure.${r(19)}</p>${LB.bt()}`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<h3>The plant and the oil</h3>
<p><i>Argemone mexicana</i> — prickly or Mexican poppy, called satyanashi in Hindi and shialkanta in Bengali — is a spiny weed with a yellow flower that grows in and beside mustard fields. Its black seeds look very like mustard seeds. When they are harvested with the mustard crop, or added deliberately to stretch the oil, the pressed oil carries the benzophenanthridine alkaloids <b>sanguinarine</b> and <b>dehydrosanguinarine</b>.${r(1)}${r(13)}</p>
<h3>Where and when</h3>
${tbl(["Outbreak", "Size", "Points worth remembering"], [
["<b>Delhi, 1998</b>", "Over 3,000 hospital admissions and more than 60 deaths", "The largest recorded outbreak; the source of most of the clinical literature" + r(3)],
["Delhi hospital series, 1998", "212 adults", "Pedal oedema 100%, erythema 75%, tenderness 63%, diarrhoea 51%, hepatomegaly 34%, cardiac failure 14%, glaucoma 9% at three months, six deaths" + r(2)],
["Eastern Nepal, 1996", "26 people in 5 families", "Perianal itching in every case and severe carditis in 35%; no deaths" + r(9)],
["Addis Ababa, Ethiopia, 2008", "182 patients, 12 deaths", "A city outbreak traced to one oil firm; cases stopped within 6 weeks of closing it; children aged 3 and under were spared" + r(5)],
["Ethiopia, hospital series", "164 patients from 26 households", "70% aged 16–40; women affected more than threefold; every patient had bilateral pitting leg oedema; the five hospital deaths were from ARDS" + r(4)],
["Assam, India, 2020", "38 patients from two tea estates", "Sanguinarine confirmed in household oil; 11% died, three of the four deaths from congestive cardiac failure" + r(3)],
["Rajasthan, 2013", "One family", "The adulterated oil was <b>sesame</b>, not mustard: do not exclude the diagnosis because the family does not use mustard oil" + r(16)],
["Western Uttar Pradesh, 2013", "Three families", "Still happening, despite the ban on selling loose unbottled mustard oil in India" + r(17)]])}
<p>Indian outbreaks cluster in <b>August to October</b>, after the mustard harvest.${r(3)} India's official food-analysis manual carries a standard laboratory test for argemone oil in edible oil, and the shift over recent decades has been from large epidemics towards small family clusters.${r(20)}${r(3)}</p>
<h3>Who is affected</h3>
<ul><li>All ages except <b>breastfed infants and toddlers under about 3 years</b>, who do not eat food cooked in the oil.${r(5)}${r(8)}</li>
<li>Family members who rarely eat at home are spared — a useful diagnostic observation.${r(5)}</li>
<li>Sex distribution follows who eats the food, not biology: some series are equal, the Ethiopian outbreak affected women threefold more, and a tertiary-hospital series in Assam was 95% male because only the sickest were referred.${r(5)}${r(3)}${r(17)}</li>
<li><b>It can be absorbed through the skin.</b> Four people developed dropsy after body massage with contaminated mustard oil.${r(15)}</li></ul>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
${F.chart("From the oil tin to swollen legs", [
F.s("Argemone oil in the cooking oil: sanguinarine and dehydrosanguinarine"), F.a,
F.b([["Vessels", F.s("Widespread capillary dilatation, proliferation and increased permeability")], ["Cells", F.s("Reactive oxygen species, lipid peroxidation, oxidised plasma proteins and lipids, antioxidant defences consumed")]]), F.a,
F.s("Protein-rich plasma leaks into the interstitium of skin, gut, lungs, liver and kidney"), F.a,
F.b([["Oedema", F.s("Bilateral pitting oedema, erythema, tenderness, ascites, effusions")], ["Relative hypovolaemia", F.s("Salt and water retention, renal hypoperfusion, azotaemia, sometimes acute tubular necrosis")], ["Lungs", F.s("Interstitial fluid: breathlessness, restrictive defect with reduced gas transfer, non-cardiogenic oedema")]]), F.a,
F.d("Right-sided heart failure with a well-preserved left ventricle"), F.a,
F.b([["Oil stopped", F.ok("Oedema and skin changes settle over about 6 weeks; carditis improves in 2–3 weeks")], ["Oil continued", F.e("Progressive congestive cardiac failure — the usual cause of death")]])])}
<p>Twenty patients studied intensively during the 1998 Delhi epidemic had sanguinarine in their oil, urine and serum on thin-layer chromatography, right-sided heart failure with normal left ventricular function, reduced glomerular filtration with bland urine, mild to moderate azotaemia, moderate hypoxia with respiratory alkalosis and a restrictive ventilatory defect, and skin biopsies showing dilated and proliferated dermal capillaries <b>without significant inflammation</b>.${r(6)} A separate histological study found hyaline material deposited in dermal vessel walls.${r(14)}</p>
<p>Lung function testing in 13 patients from that epidemic showed a restrictive defect with reduced carbon monoxide transfer and <b>normal echocardiograms</b> — the breathlessness is largely non-cardiogenic pulmonary oedema, not left heart failure.${r(10)}</p>
<p>Biochemically, patients have raised total protein and globulin with a fallen albumin/globulin ratio, raised cholesterol and triglycerides with a halved HDL, oxidised plasma proteins and lipids, and reduced superoxide dismutase, catalase, glutathione and alpha-tocopherol.${r(7)} Sanguinarine interferes with pyruvate oxidation, inhibits sodium–potassium ATPase, and binds DNA; argemone oil is genotoxic in animals and has been linked epidemiologically to gall bladder cancer.${r(13)}${r(20)}</p>
<h3>Course</h3>
${tbl(["Stage", "Typical timing", "Features"], [
["Prodrome", "Days to a week before the swelling", "Vomiting, nausea, diarrhoea, abdominal pain — present in about 82% of Nepali cases before the oedema" + r(9)],
["Oedema and skin phase", "Weeks 1–3", "Bilateral pitting oedema of the legs (sometimes arms), erythema with blanching and tenderness, violaceous pigmentation, perianal itching"],
["Cardiorespiratory phase", "Weeks 1–4", "Persistent tachycardia, breathlessness, orthopnoea, raised jugular venous pressure, right-sided failure; deaths happen here"],
["Eye phase", "Late, weeks to months", "Raised intraocular pressure, open-angle glaucoma, retinal haemorrhages and venous dilatation, visual field loss"],
["Recovery", "6–8 weeks after stopping the oil", "Oedema and carditis settle; some keep skin telangiectasia or field defects" + r(9) + r(8)]])}
` },

{ id: "conflicts", title: "Where sources disagree", html: `
${tbl(["Question", "One view", "Another view", "This guide"], [
["<b>Do diuretics help the oedema?</b>", "Widely given, and the Delhi series reports patients responding to 'bed rest, diuretics and antioxidants'" + r(2), "The Assam authors and earlier work found the oedema <b>poorly responsive to diuretics</b> and resolving spontaneously in about six weeks once the oil stopped" + r(3), "Use diuretics for congestive cardiac failure, not for the leg swelling itself. Do not escalate the dose because the legs stay swollen"],
["<b>Antioxidants</b>", "A small open study of 24 patients given riboflavin and tocopherol reported improvement in limb pain (75%), oedema (83%) and erythema (67%)" + r(8) + "; reviews recommend them" + r(13) + r(20), "No controlled trial; the biochemical rationale is strong but the clinical evidence is weak", "Reasonable, cheap and harmless: vitamin C, vitamin E where available, and a protein-rich diet. Do not present them as a cure " + LB.exp()],
["<b>Steroids</b>", "Listed among measures said to have 'some beneficial effect' in an older review" + r(13), "No trial; the skin biopsy shows capillary change <b>without inflammation</b>" + r(6), "Not recommended routinely " + LB.exp()],
["<b>Is the breathlessness cardiac?</b>", "Right-sided congestive failure is well documented" + r(6), "Lung function and echocardiography point to non-cardiogenic interstitial oedema in many patients" + r(10), "Both happen, often together. Examine and echo rather than assuming"],
["<b>Glaucoma: transient or lasting?</b>", "Raised pressure was transient — 10.86% at the start, 0.43% needing drugs at 12 weeks, none after 20 weeks" + r(11), "Visual field defects occurred in 68% of eyes with raised pressure <b>and 90% of eyes with normal pressure</b>, independent of pressure" + r(12), "Treat raised pressure, but do not assume a normal pressure means normal vision. Refer for fields and fundus"]])}
${box("blue", "Naming", `<p>'Dropsy' is an old word for oedema and is still used in some places for any swelling. <b>Epidemic dropsy means this specific poisoning</b>, not heart failure or nephrotic syndrome. For the general approach to swollen legs see <a href="#/d/oedema-adult">oedema in adults</a>.</p>`)}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<h3>The history that makes the diagnosis</h3>
<ul><li>"Who else at home has swollen legs?" Clusters in a household, a lane, a tea estate or a workplace canteen.${r(5)}${r(3)}</li>
<li>"Where does your cooking oil come from?" Loose oil from a local mill or an unlabelled tin; everyone affected bought from the same source.${r(5)}</li>
<li>"Did the stomach trouble come first?" Vomiting and diarrhoea usually precede the swelling by about a week.${r(9)}</li>
<li>"Who does not eat at home?" Those people are usually well.${r(5)}</li>
<li>Also ask about oil used for <b>massage</b>.${r(15)}</li></ul>
<h3>Examination findings, with how often they occur</h3>
${tbl(["Feature", "Delhi, 212 adults" + r(2), "Assam, 38 patients" + r(3), "Nepal, 17 patients" + r(9), "Note"], [
["<b>Bilateral pitting leg oedema</b>", "100%", "100%", "100%", "The one constant finding. Upper limbs in 37% in Assam"],
["Skin erythema", "75%", "58%", "82%", "Blanches on pressure"],
["Limb tenderness", "63%", "55%", "88%", "Often the main complaint"],
["Pigmentation / skin darkening", "—", "42%", "100% ('darkening')", "Violaceous, on the legs"],
["Perianal itching", "—", "50%", "100%", "Not reported in older Indian series; ask about it" + r(9)],
["Diarrhoea, vomiting, abdominal pain", "51% (diarrhoea)", "55%", "82% (before oedema)", "Often comes first"],
["Hepatomegaly", "34%", "29%", "41%", "Congestive"],
["Ascites", "—", "32%", "12%", "—"],
["<b>Persistent tachycardia</b>", "—", "53%", "—", "100% in two other series, and 82% of 164 Ethiopian patients: a striking sign" + r(8) + r(17) + r(4)],
["Raised jugular venous pressure", "—", "21%", "—", "Marker of cardiac involvement"],
["Congestive cardiac failure", "14%", "21%", "29%", "<b>The cause of almost every death</b>"],
["Pleural effusion", "—", "5%", "present", "—"],
["Eye involvement", "9% glaucoma at 3 months", "16% (raised pressure 11%, Roth's spots 5%, retinal venous congestion 5%)", "6% raised pressure", "Usually late"],
["Anaemia", "present", "—", "88%", "Mild to moderate" + r(1)],
["Acute kidney injury", "3 patients", "—", "—", "Newly described in 1998–2000" + r(2) + r(21)]])}
${box("red", "Danger signs", `<ul><li>Orthopnoea, raised jugular venous pressure, gallop rhythm, basal crackles — congestive cardiac failure</li><li>Resting tachycardia that does not settle</li><li>Falling urine output or rising creatinine</li><li>Breathlessness with a clear chest X-ray and a normal echocardiogram — non-cardiogenic pulmonary oedema, which still killed five patients in Ethiopia through ARDS${r(4)}${r(10)}</li><li>Any visual symptom</li></ul>`)}
<h3>The typical patient</h3>
<p>A 34-year-old man from a tea estate comes with three weeks of swollen, tender, reddened legs. Before that he had loose stools and vomiting for a week. He is not febrile. Pulse 108 and regular, blood pressure 114/72, jugular venous pressure slightly raised, tender hepatomegaly, pitting oedema to the thighs, some dark patches on the shins, and he mentions an itchy bottom. His wife and two of his neighbours have swollen legs too; the youngest child, still breastfed, is well. Urine shows no protein, creatinine is mildly raised, albumin is low, the chest X-ray shows congestion and the echocardiogram shows a good left ventricle. <b>The family all cook with oil bought loose from the same shop.</b></p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
<p>The whole art is separating one patient with bilateral oedema from a cluster. Work through <a href="#/d/oedema-adult">oedema in adults</a>, but these are the conditions mistaken for dropsy and the other way round.</p>
${tbl(["Diagnosis", "Points towards it", "Points away from dropsy", "Test"], [
["<b>Wet beriberi (thiamine deficiency)</b>", "Also causes bilateral oedema, tachycardia and high-output heart failure; also clusters where a community eats the same diet; alcohol, polished rice, pregnancy, dialysis", "Dropsy has prominent erythema, limb tenderness, pigmentation, preceding diarrhoea and perianal itching; beriberi has peripheral neuropathy, wide pulse pressure and warm extremities, and <b>responds within hours to thiamine</b>", "A therapeutic trial of " + dr("thiamine") + " — see <a href=\"#/d/thiamine-adult\">thiamine deficiency</a>. The two can coexist in a poor household " + LB.exp()],
["Congestive cardiac failure from any cause", "Older, known heart disease, raised JVP, poor left ventricle", "Dropsy spares the left ventricle early and affects several household members at once", "Echocardiogram; see <a href=\"#/d/acute-heart-failure\">acute heart failure</a>"],
["<b>Nephrotic syndrome</b>", "Frothy urine, periorbital swelling on waking, heavy proteinuria", "Dropsy has bland urine and no heavy proteinuria" + r(6), "Urine dipstick and protein–creatinine ratio; see <a href=\"#/d/proteinuria-approach\">proteinuria</a>"],
["Acute glomerulonephritis", "Haematuria, hypertension, recent sore throat or skin infection", "—", "Urine microscopy"],
["Chronic liver disease", "Ascites, jaundice, spider naevi, alcohol", "Dropsy causes tender hepatomegaly without stigmata of chronic disease", "See <a href=\"#/d/cirrhosis-adult\">cirrhosis</a>"],
["Severe anaemia", "Pallor, flow murmur, high output failure", "Dropsy itself causes mild to moderate anaemia, so both may be present", "Haemoglobin; see <a href=\"#/d/anaemia-adult\">anaemia</a>"],
["Protein–energy malnutrition, protein-losing enteropathy", "Wasting, diarrhoea, low albumin, poor household food", "Cluster with erythema and tenderness favours dropsy", "Albumin, stool alpha-1 antitrypsin; see <a href=\"#/d/protein-losing-enteropathy\">protein-losing enteropathy</a>"],
["Filarial lymphoedema", "Non-pitting, one or both legs, thickened skin, endemic area", "Dropsy pits and is acute", "See <a href=\"#/d/filariasis-lymphoedema\">filarial lymphoedema</a>"],
["Cellulitis", "Unilateral, hot, fever, raised inflammatory markers", "Dropsy is bilateral, and usually afebrile — though fever was present in all 17 Nepali patients " + r(9), "Clinical"],
["Drug-induced oedema (calcium channel blockers, non-steroidals, steroids, pioglitazone)", "Drug history", "A cluster in one household is not a drug effect unless all are on the same drug", "Medication review"],
["<b>Other food poisoning or an outbreak</b>", "Same meal, same water, fever, infective features", "Dropsy usually has no fever (though the Nepali series reported it in every patient) and the exposure is weeks of cooking oil, not one meal " + r(9), "See <a href=\"#/d/food-poisoning-approach\">food poisoning</a> and <a href=\"#/d/outbreak-notifiable\">outbreaks</a>"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why", "Expected", "Priority"], [
["<b>Sample of the cooking oil, sealed and labelled</b>", "This is the diagnostic test", "Sanguinarine detected. Field and laboratory methods named in outbreak reports are the <b>nitric acid test</b> and the ferric chloride test as screens; the official Indian method manual for oils and fats gives a <b>thin-layer chromatography</b> method on a hydrochloric acid extract, read under ultraviolet light, which detects argemone oil down to about <b>50 ppm</b>" + r(8) + r(19) + r(6) + r(3), "Essential — and take it before the family throws the tin away"],
["Full blood count", "Anaemia is common", "Mild to moderate anaemia; no leucocytosis" + r(1) + r(9), "Essential"],
["Albumin and total protein", "Explains part of the oedema", "Low albumin, raised globulin, reduced albumin/globulin ratio" + r(7), "Essential"],
["Urea, creatinine, urine dipstick and microscopy", "Kidney involvement; excludes nephrotic syndrome and nephritis", "Mild to moderate azotaemia with <b>bland urine</b>; occasionally acute tubular necrosis" + r(6) + r(21), "Essential"],
["Liver enzymes", "Congestive hepatomegaly", "Mild derangement", "Essential"],
["<b>ECG</b>", "Arrhythmia and repolarisation change", "Persistent sinus tachycardia; non-specific ST and T changes; <b>prolonged QT in 22.6% of children</b>, unrelated to calcium" + r(8), "Essential"],
["<b>Echocardiogram</b>", "Separates dropsy carditis from other heart disease", "Right-sided failure with preserved left ventricular function; biventricular dilatation in those with frank failure" + r(6) + r(8), "Where available"],
["Chest X-ray", "Congestion, effusion", "Pulmonary congestion, pleural effusion" + r(8), "Essential"],
["<b>Eye examination: acuity, intraocular pressure, fundus</b>", "Glaucoma and retinal change are the lasting harm", "Pressure above 22 mmHg in about 11%; retinal haemorrhages, venous dilatation, Roth's spots" + r(2) + r(3) + r(11), "Essential, and repeat"],
["Visual fields", "Defects occur even with normal pressure", "Field defects in 68% of eyes with raised pressure and 90% with normal pressure in one study" + r(12), "Refer where available"],
["Spirometry and gas transfer", "Explains breathlessness", "Restrictive defect with reduced carbon monoxide transfer and a normal echocardiogram" + r(10), "Research or specialist"],
["Serum and urine for sanguinarine", "Confirms exposure in the patient", "Positive on thin-layer chromatography during an outbreak" + r(6), "Reference laboratory only"]])}
<p><b>There is no routine blood test that confirms epidemic dropsy.</b> The diagnosis rests on three things together: the epidemiological pattern (a cluster sharing one oil source, with toddlers and those who eat out spared), the clinical picture, and sanguinarine in the oil.${r(3)}${r(5)}</p>
` },

{ id: "staging", title: "Case and outbreak assessment tool", html: `
<p>This tool scores how well a patient fits epidemic dropsy, grades severity by the features that predicted death in the published series, and prints the public health steps that must not be forgotten.${r(2)}${r(3)}${r(5)}</p>
<div class="calc" data-calc="dropsycheck"></div>
${box("amber", "A tool cannot confirm the diagnosis", `<p>Only the oil can. A high score means: take the oil, examine the family, look at the heart and the eyes, and notify. A low score means look again at <a href="#/d/oedema-adult">the other causes of oedema</a> — above all <a href="#/d/thiamine-adult">wet beriberi</a>, which is treatable in hours.</p>`)}
` },

{ id: "manage", title: "Management", html: `
<h3>A. The treatment is stopping the oil</h3>
<ul><li>Remove and seal <b>every suspect tin in the house</b>; tell the family not to use it for cooking, lamps or massage.${r(1)}${r(15)}</li>
<li>Give the family a safe oil to replace it. People will keep using an expensive tin unless you replace it ${LB.exp()}.</li>
<li>Once exposure stops, the oedema and skin changes settle over about <b>six weeks</b> and carditis improves over <b>two to three weeks</b>, in most cases without anything else.${r(3)}${r(9)}</li></ul>
<h3>B. Supportive treatment</h3>
${tbl(["Problem", "What to do", "Notes"], [
["<b>Congestive cardiac failure</b>", "Oxygen, sitting up, salt restriction, " + dr("furosemide") + " intravenously for pulmonary oedema and orally thereafter, " + dr("spironolactone") + " if needed; monitor potassium and kidney function", "This is what kills. Manage as in <a href=\"#/d/acute-heart-failure\">acute heart failure</a>, while remembering the left ventricle is often normal " + r(2) + r(3)],
["Leg oedema without heart failure", "Bed rest with the legs elevated; <b>do not escalate diuretics</b>", "Poorly responsive to diuretics and self-limiting" + r(3)],
["Low albumin, poor intake", "Protein-rich diet; treat anaemia; multivitamins", "Older reviews recommend a calcium- and protein-rich diet" + r(13)],
["Oxidative stress", "Vitamin C (NEML, 250 mg tablets) and vitamin E where available", "One small open study of riboflavin and tocopherol reported symptomatic benefit; no controlled trial " + r(8) + r(13)],
["<b>Raised intraocular pressure</b>", dr("timolol") + " eye drops and/or " + dr("acetazolamide") + " under ophthalmology advice, reviewed weekly", "The rise is usually transient: 11% at presentation, 0.4% needing drugs at 12 weeks, none after 20 weeks — so titrate down rather than continuing indefinitely " + r(11)],
["Visual symptoms or field loss", "Refer to an ophthalmologist", "Field defects occur independently of pressure" + r(12)],
["Acute kidney injury", "Careful fluid balance; dialysis for the few who need it; two of three reported patients recovered over 4–6 weeks", "See <a href=\"#/d/aki-adult\">acute kidney injury</a>" + r(21)],
["Breathlessness with a normal heart", "Oxygen, sit up, treat as non-cardiogenic oedema; ventilate if it progresses", "Five Ethiopian deaths were from ARDS" + r(4) + r(10)],
["Diarrhoea and vomiting", "Oral rehydration, " + dr("ondansetron") + " if needed", "Usually the first phase" + r(9)]])}
<h3>C. There is no antidote and no specific drug</h3>
<p>Every source that has looked says the same: management is symptomatic, and removal of the adulterated oil plus treatment of cardiac and respiratory complications, with antioxidants and multivitamins, is the mainstay.${r(1)}${r(16)}${r(13)}</p>
<h3>D. Public health — the part that stops the next twenty cases</h3>
<ol><li><b>Notify</b> the district health officer and the food safety authority the same day ${LB.loc()}. See <a href="#/d/outbreak-notifiable">notifiable conditions and outbreaks</a>.</li>
<li><b>Collect oil samples</b> from the patients' homes <i>and</i> from the shop or mill that supplied them, sealed and labelled, for laboratory testing.${r(3)}${r(5)}</li>
<li><b>Search actively</b>: visit the affected houses and the neighbouring ones; ask about leg swelling rather than waiting for people to come. In Addis Ababa, 83 of 106 household members of affected homes were affected, many undetected.${r(5)}</li>
<li><b>Close the source.</b> That single act ended the Ethiopian outbreak within six weeks.${r(5)}</li>
<li><b>Tell people what to buy</b>: sealed, labelled, branded oil; never loose oil from an open tin.${r(17)}</li>
<li>Longer term: selective cultivation of mustard free of argemone weed, seed cleaning, enforcement of food adulteration law, and prosecution of adulterators.${r(1)}</li></ol>
<h3>E. Working in Bhutan</h3>
${tbl(["Where you are", "What to do"], [
["BHU or PHC", "Recognise the cluster; stop the oil; look for heart failure; refer anyone breathless, with a raised JVP, reduced urine output or a visual complaint; report upward the same day"],
["District hospital", "Bloods, ECG, chest X-ray, echocardiography if available; treat heart failure; arrange eye examination; keep the oil sample"],
["Referral hospital", "Echocardiography, ophthalmology, dialysis if needed; coordinate with public health on tracing the oil " + LB.loc()]])}
` },

{ id: "drugs", title: "Medicines and doses", html: `
<p>No medicine treats the poisoning. These are for the complications, and all are on the Bhutan NEML.${r(19)}</p>
${tbl(["Drug", "Adult dose", "Child dose", "Notes"], [
[dr("furosemide"), "20–40 mg IV for pulmonary oedema, repeated as needed; 20–40 mg orally once or twice daily thereafter", "0.5–1 mg/kg per dose IV or orally", "For congestive failure only. A 12 kg child: 6–12 mg a dose. Watch potassium, creatinine and postural blood pressure " + LB.exp()],
[dr("spironolactone"), "25 mg once daily", "1 mg/kg/day", "Added for persistent congestion; check potassium"],
["Vitamin C", "250–500 mg daily", "250 mg daily", "Antioxidant; NEML 250 mg tablet. Rationale from biochemical studies, no controlled trial, and no dose specific to this poisoning " + LB.exp() + " " + r(7) + r(13)],
["Vitamin E (alpha-tocopherol) and riboflavin", "Doses not stated in the one small study that reported benefit", "Not stated", "Honest position: <b>no reliable dose figure found</b> " + r(8)],
[dr("timolol", "Timolol 0.5% eye drops"), "One drop twice daily to the affected eye", "Use with caution; specialist advice", "For raised intraocular pressure, under ophthalmology advice; avoid in asthma and heart block"],
[dr("acetazolamide"), "250 mg two to four times daily, short term", "Specialist advice", "Watch for acidosis and hypokalaemia; review weekly and stop as the pressure settles " + r(11)],
[dr("ondansetron"), "4–8 mg IV or orally 8-hourly as needed", "0.1 mg/kg (maximum 4 mg)", "Vomiting phase"],
[dr("ors", "Oral rehydration salts"), "As needed", "As per diarrhoea guidance", "Diarrhoea phase"],
[dr("thiamine"), "100 mg IV daily for 3 days, then orally", "25–50 mg daily", "<b>Not a treatment for dropsy</b> — give it when wet beriberi cannot be excluded, because the response is diagnostic. See <a href=\"#/d/thiamine-adult\">thiamine deficiency</a> " + LB.exp()]])}
${box("amber", "Avoid", `<ul><li>Escalating diuretics for leg oedema that is not cardiac: it causes hypovolaemia and acute kidney injury in a patient whose plasma volume is already low.${r(6)}${r(3)}</li><li>Routine steroids.${r(6)}</li><li>Telling the family the swelling will go in a few days — it takes about six weeks.${r(3)}</li></ul>`)}
` },

{ id: "populations", title: "Children, pregnancy and other groups", html: `
<h3>Children</h3>
<ul><li><b>Breastfed infants and children under about 3 years are spared</b>, because they do not eat food cooked in the oil. Their health in an affected house is a clue, not a coincidence.${r(5)}${r(8)}</li>
<li>In 106 Delhi cases including children: pedal oedema and reddish hyperpigmentation in 100%, persistent tachycardia in <b>98.4%</b>, frank cardiac failure in 22.6%, prolonged QT on the ECG in 22.6% (unrelated to serum calcium), biventricular dilatation in all those with failure, and mortality 1.89%; eye involvement was a late finding and two survivors were left with sarcoid-like skin telangiectasia.${r(8)}</li>
<li>Brachial neuritis and palatal palsy have been reported in a child, so unusual neurological findings do not exclude the diagnosis.${r(22)}</li>
<li>The Nepali series included a 3-year-old; nobody younger was affected.${r(9)}</li></ul>
<h3>Pregnancy and breastfeeding</h3>
<p>No specific data were found. Stop the oil, treat heart failure by usual obstetric principles, and remember that a breastfeeding mother's baby is protected only as long as it is not eating family food ${LB.exp()}.</p>
<h3>Older adults and people with heart disease</h3>
<p>They have least reserve for a leaky circulation and a tachycardia that will not settle; admit them earlier ${LB.exp()}.</p>
<h3>People exposed through the skin</h3>
<p>Massage with contaminated oil produced classic dropsy in four people.${r(15)} Ask about oil used on the skin or scalp, including for babies, and stop it.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do", "Why"], [
["One patient with swollen legs, nobody else affected", "Work through the ordinary causes first, but still ask about the oil and keep dropsy in mind", "Clusters are typical but family size and eating habits vary; sesame oil and single families are reported" + r(16)],
["Family uses branded bottled oil", "Ask about loose oil bought earlier, oil given by relatives, oil used for massage, and food eaten outside", "Transcutaneous and mixed exposures are described" + r(15)],
["The oil tin has been thrown away", "Take a sample from the shop or mill that supplied it, and from neighbours who bought the same batch", "The source matters more than this one tin" + r(5)],
["Patient is breathless but the echocardiogram is normal", "Treat as non-cardiogenic pulmonary oedema: oxygen, sit up, escalate support if it worsens; do not load with diuretics", "Restrictive defect with reduced gas transfer and normal echocardiogram; Ethiopian deaths were from ARDS" + r(10) + r(4)],
["Eye pressure is normal but the patient cannot see well", "Refer anyway for fields and fundus", "Field defects occur independently of pressure, and more often early" + r(12)],
["Diuretics are not shifting the oedema after a week", "Stop escalating. Recheck that the oil has actually stopped, reassess the heart, check albumin and kidney function", "The oedema is capillary leak, not salt overload" + r(3)],
["Cannot tell dropsy from wet beriberi", "Give thiamine and watch. A dramatic improvement in hours is beriberi; dropsy does not behave that way", "Thiamine is safe and the diagnosis is otherwise slow " + LB.exp()],
["Laboratory cannot test the oil", "Send it through the public health or food safety route and treat on the epidemiological and clinical pattern", "Outbreaks in Nepal and India were first recognised clinically, with laboratory confirmation following" + r(9) + r(19)]])}
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Complication", "Frequency", "Note"], [
["<b>Congestive cardiac failure</b>", "14% of Delhi adults, 21% in Assam, 29% in Nepal, 22.6% of Delhi children", "The cause of nearly every death" + r(2) + r(3) + r(9) + r(8)],
["Non-cardiogenic pulmonary oedema and ARDS", "All five hospital deaths in one Ethiopian series", "Restrictive defect with reduced gas transfer" + r(4) + r(10)],
["<b>Open-angle glaucoma</b>", "9% of Delhi patients over three months; raised pressure in 10.9% at presentation", "Usually transient, but needs measuring and following" + r(2) + r(11)],
["Visual field defects", "68% of eyes with raised pressure; 90% of eyes with normal pressure in one study", "Occur early and independently of pressure" + r(12)],
["Retinal haemorrhages, venous dilatation, Roth's spots", "Reported in several series", "Fundus examination for everyone" + r(2) + r(3)],
["Acute kidney injury", "3 of 212 in Delhi; individual case reports", "Recovery over 4–6 weeks with supportive and dialytic care" + r(2) + r(21)],
["Persistent skin telangiectasia ('sarcoid-like' change)", "2 of 106 children; 18% in Nepal", "Cosmetic, long lasting" + r(8) + r(9)],
["Anaemia, hypoalbuminaemia", "Common", "Contribute to the oedema" + r(1)],
["Cancer risk after long exposure", "Epidemiological association with gall bladder cancer; genotoxicity in animals", "A reason to act on adulteration, not something to test for in an acute case" + r(20) + r(13)]])}
<h3>Prognosis</h3>
<ul><li>Hospital mortality has ranged from <b>1.9%</b> in a mainly paediatric Delhi series to <b>7–11%</b> in tertiary series that received the sickest patients, with over 60 deaths in the 1998 Delhi epidemic.${r(8)}${r(4)}${r(3)}</li>
<li>Death is almost always from intractable cardiac failure; in the Ethiopian hospital series it was from ARDS.${r(2)}${r(3)}${r(4)}</li>
<li><b>Severity and outcome track the delay before diagnosis</b> — that is, how long the family went on cooking with the oil.${r(3)}</li>
<li>Most patients recover completely in 6–8 weeks after the oil is stopped.${r(9)}</li></ul>
` },

{ id: "followup", title: "Follow-up and counselling", html: `
<ul><li><b>Review at 2, 6 and 12 weeks</b>: oedema, exercise tolerance, heart failure signs, haemoglobin, kidney function.</li>
<li><b>Eye check at presentation and again at 4, 12 and 20 weeks</b> until the pressure has settled; refer anyone with a visual symptom or a field defect.${r(11)}${r(12)}</li>
<li>Check that the oil really has been replaced, and ask the same about relatives' houses.</li>
<li>Tell the family the swelling takes about six weeks to go and that it is not kidney disease, so that nobody is tempted to buy more diuretics.${r(3)}</li></ul>
${box("green", "What to tell the family", `<ul><li>"The cooking oil was mixed with oil from a weed. The poison makes the small blood vessels leak, which is why the legs swell and the skin is red and tender."</li><li>"The treatment is to stop using that oil completely — for cooking and for massage."</li><li>"The swelling will take about six weeks to settle. Water tablets do not speed that up."</li><li>"We must check the heart, and the eyes more than once, because the eye pressure can rise later."</li><li>"Everyone in the house should be checked, even if they feel well. Buy sealed, labelled oil."</li></ul>`)}
` },

{ id: "images", title: "Images and what they show", html: `
<div class="pair">
${fig({ title: "Argemone mexicana — the prickly poppy", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Argemone_mexicana_At_Village_Bharaj_district_Sangrur.jpg/960px-Argemone_mexicana_At_Village_Bharaj_district_Sangrur.jpg", mod: "Field photograph", ctx: "Growing as a weed in a village in Sangrur district, Punjab, India", loc: "Field margin", find: "A spiny, grey-green plant with deeply lobed prickly leaves and a yellow poppy flower. Its seed capsules hold small black seeds very similar in size and colour to mustard seed", interp: "This is the source of the poison. Seeds harvested with the mustard crop, or added deliberately to stretch oil, carry sanguinarine and dehydrosanguinarine into the cooking oil", by: "Manjit Singh", page: "https://commons.wikimedia.org/wiki/File:Argemone_mexicana_At_Village_Bharaj_district_Sangrur.jpg", lic: "CC BY-SA 4.0" })}
</div>
<p>No freely licensed clinical photograph of dropsy oedema, the skin erythema or the fundus changes was found with a licence that could be checked.</p>
` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("1 · Bilateral pitting oedema in an afebrile or mildly febrile patient", [
F.s("History, examination, urine dipstick, albumin, creatinine, haemoglobin"), F.a,
F.d("Heavy proteinuria, or chronic liver or heart disease?"), F.a,
F.b([["Yes", F.s("Follow those paths — see oedema in adults")], ["No", F.d("Is anyone else in the household affected?")]]), F.a,
F.b([["Yes", F.e("Suspect epidemic dropsy: take an oil sample, examine the family")], ["No", F.s("Ask about the cooking oil anyway, and about alcohol and diet (wet beriberi)")]]), F.a,
F.s("Look for erythema, limb tenderness, pigmentation, perianal itching, preceding diarrhoea"), F.a,
F.s("ECG, chest X-ray, echocardiogram if available, eye examination with pressure and fundus"), F.a,
F.ok("Stop all suspect oil. Treat heart failure. Notify public health. Review the eyes")])}
${F.chart("2 · Which dropsy patient must be admitted", [
F.d("Any of: orthopnoea, raised JVP, crackles, oxygen saturation below 92%, reduced urine output, rising creatinine, visual loss, inability to cope at home"), F.a,
F.b([["Yes", F.e("Admit: oxygen, furosemide for congestion, monitor, echocardiogram, ophthalmology")], ["No", F.ok("Treat at home: stop the oil, rest with legs up, protein-rich food, vitamin C, review in one week")]])])}
${F.chart("3 · Public health response", [
F.s("Case recognised"), F.a,
F.s("Same day: notify the district health officer and food safety authority"), F.a,
F.s("Collect sealed oil samples from homes and from the shop or mill"), F.a,
F.s("House-to-house search in the lane, village or estate; examine everyone, not only those who complain"), F.a,
F.d("Common source identified?"), F.a,
F.b([["Yes", F.ok("Close it and recall the batch: cases stop within about 6 weeks")], ["No", F.s("Widen the search to other suppliers and to massage oil")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul><li><b>Two people in one house with swollen legs is epidemic dropsy until proved otherwise.</b></li>
<li><b>The well breastfed baby in the affected house supports the diagnosis.</b>${r(5)}${r(8)}</li>
<li>Persistent tachycardia is one of the most consistent signs, in some series present in every patient.${r(8)}${r(17)}</li>
<li>Ask about <b>perianal itching</b>: half to all patients in the Nepali and Assamese series had it, and it points away from the other causes of oedema.${r(9)}${r(3)}</li>
<li>The oedema does not respond to diuretics and does not need to.${r(3)}</li>
<li>Check the eyes more than once: pressure can rise after the legs have improved.${r(11)}</li>
<li>Mustard is usual, but <b>sesame oil and massage oil</b> have both caused it.${r(16)}${r(15)}</li></ul>
${tbl(["Mistake", "Why it harms", "Instead"], [
["Treating one patient and sending them home", "The rest of the household keeps eating the poison", "Examine the family; stop and replace the oil" + r(5)],
["Escalating diuretics for stubborn leg oedema", "Hypovolaemia and acute kidney injury in a patient whose plasma volume is already low", "Diuretics for cardiac congestion only" + r(6) + r(3)],
["Calling it nephrotic syndrome", "Wrong treatment, missed outbreak", "Urine dipstick: dropsy has bland urine" + r(6)],
["Missing wet beriberi", "A treatable cause of the same picture", "Give thiamine when in doubt " + LB.exp()],
["Not looking at the eyes", "Glaucoma and field loss are the lasting harm", "Acuity, pressure, fundus — and repeat" + r(11) + r(12)],
["Not notifying", "The mill keeps selling; neighbours keep cooking", "Notify the same day, take samples" + r(5)],
["Not taking the oil sample before the family discards it", "The diagnosis can no longer be confirmed", "Seal and label a sample at first contact" + r(3)]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What causes epidemic dropsy?", "Eating food cooked in edible oil adulterated with argemone oil from Argemone mexicana seeds. The alkaloids sanguinarine and dehydrosanguinarine cause widespread capillary dilatation and leak." + r(1))}
${qa("Student", "Which clinical sign is present in essentially every case?", "Bilateral pitting oedema of the legs — 100% in the Delhi, Assam, Nepali and Ethiopian series." + r(2) + r(3) + r(9) + r(4))}
${qa("Student", "Why are breastfed babies in an affected household well?", "They do not eat food cooked in the contaminated oil. In the Addis Ababa outbreak children of 3 years and under were spared." + r(5))}
${qa("Intern/MO", "A family of four has swollen legs and red, tender shins. What do you do first?", "Stop and seal all their cooking oil and replace it, examine every household member, look for heart failure, examine the eyes, take a sealed oil sample, and notify public health the same day." + r(1) + r(5))}
${qa("Intern/MO", "Why should diuretics not be pushed for the leg oedema?", "The oedema is capillary leak with relative hypovolaemia, not salt and water overload. It responds poorly to diuretics and settles in about six weeks once the oil is stopped; pushing diuretics risks acute kidney injury. Use them for congestive cardiac failure." + r(3) + r(6))}
${qa("Intern/MO", "A dropsy patient is breathless but the echocardiogram is normal. Explain.", "Non-cardiogenic interstitial pulmonary oedema from capillary leak: lung function shows a restrictive defect with reduced carbon monoxide transfer despite a normal echocardiogram. It can progress to ARDS." + r(10) + r(4))}
${qa("Specialist", "How is the diagnosis confirmed?", "By detecting sanguinarine in the cooking oil — screening tests such as the nitric acid and ferric chloride tests during outbreaks, with laboratory confirmation by thin-layer chromatography or equivalent; sanguinarine has also been demonstrated in patients' urine and serum." + r(8) + r(19) + r(6))}
${qa("Specialist", "What is the natural history of the eye disease?", "Intraocular pressure rose above 22 mmHg in about 11% of patients, fell with time (0.43% needed medication at 12 weeks, none after 20 weeks), while visual field defects occurred early and in most eyes regardless of pressure. About 9% of the Delhi cohort developed open-angle glaucoma over three months." + r(11) + r(12) + r(2))}
${qa("Specialist", "How do you separate epidemic dropsy from wet beriberi at the bedside?", "Dropsy: a cluster sharing one oil, preceding diarrhoea, erythema, limb tenderness, pigmentation, perianal itching, right-sided failure with a preserved left ventricle, slow recovery over weeks. Beriberi: dietary or alcohol history, neuropathy, wide pulse pressure, warm high-output failure, and a rapid response to thiamine. Give thiamine when unsure." + r(9) + r(6) + LB.exp())}
${qa("Viva", "Why does stopping the oil end an outbreak so quickly?", "The toxin is not stored or regenerated: once exposure stops, capillary permeability recovers. After the implicated oil firm in Addis Ababa was closed, new cases fell to zero within six weeks." + r(5))}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sharma BD, Malhotra S, Bhatia V, Rathee M. Epidemic dropsy in India. <i>Postgrad Med J</i> 1999;75:657–661. <a href="https://doi.org/10.1136/pgmj.75.889.657" target="_blank" rel="noopener">doi:10.1136/pgmj.75.889.657</a> (abstract)</li>
<li id="ref-2">Singh NP, Anuradha S, Dhanwal DK et al. Epidemic dropsy — a clinical study of the Delhi outbreak. <i>J Assoc Physicians India</i> 2000;48:877–880 (abstract)</li>
<li id="ref-3">Sharma T, Brahma B, Laskar AAM, Paul J. Clinical profile and outcomes of epidemic dropsy patients attending a tertiary care centre in Assam, India. <i>Cureus</i> 2023;15:e37408. <a href="https://europepmc.org/article/PMC/PMC10172017" target="_blank" rel="noopener">PMC10172017</a> (read in full)</li>
<li id="ref-4">Azazh A, Seboxa T, Bane A et al. Outbreak of epidemic dropsy in Ethiopia: the clinical and therapeutic observation. <i>Ethiop Med J</i> 2013;51(Suppl 2):1–7 (abstract)</li>
<li id="ref-5">Alebachew A, Aseffa A, TekleMariam S et al. Outbreak investigation of epidemic dropsy in Addis Ababa, Ethiopia. <i>Ethiop Med J</i> 2013;51(Suppl 2):9–20 (abstract)</li>
<li id="ref-6">Sharma BD, Bhatia V, Rahtee M, Kumar R, Mukharjee A. Epidemic dropsy: observations on pathophysiology and clinical features during the Delhi epidemic of 1998. <i>Trop Doct</i> 2002;32:70–75. <a href="https://doi.org/10.1177/004947550203200204" target="_blank" rel="noopener">doi:10.1177/004947550203200204</a> (abstract)</li>
<li id="ref-7">Das M, Babu K, Reddy NP, Srivastava LM. Oxidative damage of plasma proteins and lipids in epidemic dropsy patients: alterations in antioxidant status. <i>Biochim Biophys Acta</i> 2005;1722:209–217 (abstract)</li>
<li id="ref-8">Aggarwal KC, Prasad MS, Salhan RN et al. A two-centre collaborative study on clinico-epidemiological profile of a recent outbreak of epidemic dropsy in New Delhi (India) with special emphasis on its cardiac manifestations in pediatric patients. <i>J Trop Pediatr</i> 2001;47:291–294 (abstract); Kumar A, Husain F, Das M, Khanna SK. An outbreak of epidemic dropsy in the Barabanki district of Uttar Pradesh, India: a limited trial for the scope of antioxidants in the management of symptoms. <i>Biomed Environ Sci</i> 1992;5:251–256 (abstract)</li>
<li id="ref-9">Singh R, Faridi MM, Singh K et al. Epidemic dropsy in the eastern region of Nepal. <i>J Trop Pediatr</i> 1999;45:8–13 (abstract)</li>
<li id="ref-10">Khilnani GC, Trikha I, Malhotra OP, Prabhakaran D, Pande JN. Pulmonary functions in patients with epidemic dropsy. <i>Indian J Chest Dis Allied Sci</i> 2003;45:25–29 (abstract)</li>
<li id="ref-11">Malik KP, Dadeya S, Gupta VS et al. Pattern of intraocular pressure in epidemic dropsy in India. <i>Trop Doct</i> 2004;34:161–162 (abstract)</li>
<li id="ref-12">Singh K, Singh MJ, Das JC. Visual field defects in epidemic dropsy. <i>Clin Toxicol (Phila)</i> 2006;44:159–163 (abstract)</li>
<li id="ref-13">Das M, Khanna SK. Clinicoepidemiological, toxicological and safety evaluation studies on argemone oil. <i>Crit Rev Toxicol</i> 1997;27:273–297 (abstract)</li>
<li id="ref-14">Kar HK, Jain RK, Sharma PK et al. Epidemic dropsy: a study of cutaneous manifestations with histopathological correlation. <i>Indian J Dermatol Venereol Leprol</i> 2001;67:178–179 (abstract)</li>
<li id="ref-15">Sood NN, Sachdev MS, Mohan M, Gupta SK, Sachdev HP. Epidemic dropsy following transcutaneous absorption of Argemone mexicana oil. <i>Trans R Soc Trop Med Hyg</i> 1985;79:510–512 (abstract)</li>
<li id="ref-16">Dhayal GL, Agarwal H, Mathur A et al. Case report of a small outbreak of epidemic dropsy. <i>J Indian Med Assoc</i> 2013;111:200–201 (abstract)</li>
<li id="ref-17">Tomar LR, Raizada A, Yadav A, Agarwal S. Epidemic dropsy 2013: case series. <i>Trop Doct</i> 2015;45:137–139 (abstract); Gomber S, Daral TS, Sharma PP, Faridi MM. Epidemic dropsy in Trans Yamuna areas of Delhi and UP. <i>Indian Pediatr</i> 1994;31:671–674 (abstract)</li>
<li id="ref-18">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 and National Essential Medicines List 2025 — searched in full for argemone, dropsy and mustard oil adulteration; no entry found.</li>
<li id="ref-19">Jha N, Chaturvedi S, Yadav BK, Karki DB, Rai BK. Field investigation of an outbreak of epidemic dropsy in eastern Nepal. <i>Indian J Public Health</i> 1999;43:87–88 (abstract: mustard oil samples positive on the nitric acid test); Food Safety and Standards Authority of India, <i>Manual of methods of analysis of foods: oils and fats</i> (2015), section 30, test for the presence of argemone oil — thin-layer chromatography of a hydrochloric acid extract viewed under ultraviolet light, sensitive to about 50 ppm (read in full). <a href="https://www.fssai.gov.in/upload/uploadfiles/files/OILS_AND_FAT.pdf" target="_blank" rel="noopener">fssai.gov.in</a>. Bhutan NEML 2025 for the medicines listed on this page.</li>
<li id="ref-20">Babu CK, Khanna SK, Das M. Adulteration of mustard cooking oil with argemone oil: do Indian food regulatory policies and antioxidant therapy both need revisitation? <i>Antioxid Redox Signal</i> 2007;9:515–525 (abstract); Dwivedi S et al. Edible oil adulterants, argemone oil and butter yellow, as aetiological factors for gall bladder cancer. <i>Eur J Cancer</i> 2012 (abstract)</li>
<li id="ref-21">Prakash J. Acute renal failure in epidemic dropsy. <i>Ren Fail</i> 1999;21:707–711 (abstract)</li>
<li id="ref-22">Unusual association of epidemic dropsy with brachial neuritis and palatal palsy. <i>Indian J Pediatr</i> 2013 (abstract)</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["Bhutan STG 2024 and NEML 2025", "<span class='pass'>Searched in full</span>", "No entry for epidemic dropsy; said plainly on the page rather than implied"],
["Clinical frequencies", "<span class='pass'>Primary series</span>", "Delhi 212 adults, Delhi 106 mainly paediatric, Assam 38, Nepal 17, Ethiopia 164 and 182 — each cited beside its figure"],
["Assam series", "<span class='pass'>Read in full</span>", "Cureus 2023, open access"],
["Most other clinical papers", "<span class='warn'>Abstract only</span>", "Older Indian, Nepali and Ethiopian journals are not open access; marked here honestly"],
["Oil testing methods", "<span class='pass'>Confirmed</span>", "The nitric acid and ferric chloride screens are named in the outbreak reports read; the FSSAI oils and fats manual was read directly for this review — its argemone method is thin-layer chromatography of a hydrochloric acid extract under ultraviolet light, detecting about 50 ppm. The manual is a methods manual, not the standards themselves, so the page no longer says what the standard requires"],
["Doses", "<span class='pass'>Standard supportive drugs</span>", "Furosemide, spironolactone, timolol, acetazolamide, ondansetron, thiamine — doses are for the complication, not the poison; vitamin E and riboflavin doses not found and said so"],
["Image licence", "<span class='pass'>Checked</span>", "CC BY-SA 4.0, author and file page verified through the Commons API"],
["Calculator", "<span class='pass'>Tested</span>", "dropsycheck: ranges checked; impossible numbers show 'Check values.'"]], "qc")}
` }
]
});
