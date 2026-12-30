/* Cerebral palsy (children and young people). NEW disease (batch N-41, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Cerebral palsy (Victorio, Apr 2025: nonprogressive impairment of tone, movement
   and posture, manifests before age 2; prevalence 2/1000 live births, far higher in < 28 weeks (111.8/1000) and 1000–1499 g (59.18/1000);
   spastic > 80%, dyskinetic ~15%, ataxic rare, mixed common; about half have epilepsy; MRI preferred; diagnosis possible < 5 months
   corrected age with MRI + HINE + General Movements; exclude metabolic/progressive disorders; treatment PT/OT first line, braces,
   botulinum toxin for focal spasticity, oral baclofen/diazepam/tizanidine for generalised spasticity, intrathecal baclofen if
   refractory, orthopaedic surgery, selective dorsal rhizotomy; prognosis — most survive to adulthood, severe feeding problems shorten
   life; prevention — antenatal steroids and magnesium sulfate, caffeine, therapeutic hypothermia). NICE NG62 (Cerebral palsy in under
   25s, Recommendations read: risk factors 1.1.1, early motor features 1.3.3, delayed milestones 1.3.5, red flags 1.4.2, walking
   prognosis 1.7.1, eating/drinking 1.8, saliva control 1.11, bone health 1.12, pain 1.13). Novak et al. JAMA Pediatr 2017 (abstract:
   MRI 86–89%, GMA 98%, HINE 90% sensitivity before 5 months). Bhutan: STG 2024 no CP section; IMNCI 2024 says refer children with
   motor delay such as CP to relevant professionals. NEML 2025: baclofen 10 mg, diazepam 5 mg, trihexyphenidyl 2 mg, levetiracetam,
   sodium valproate, glycopyrrolate injection only; botulinum toxin not listed. Paediatric baclofen dose below 12 years: not read in two
   sources — specialist titration only. */
registerPage({
id: "cerebral-palsy",
title: "Cerebral Palsy",
subtitle: "A permanent, non-progressive disorder of movement, tone and posture from injury or malformation of the developing brain, showing before age 2. Spot it early in at-risk babies, rule out progressive disease, and give lifelong team care — therapy, spasticity treatment, feeding, drooling, seizures, hips, bones, pain, communication and family support",
age: "Infants to young adults (signs appear before 2 years)", specs: ["paeds", "neuro", "rehab"],
keywords: ["cerebral palsy", "CP", "spastic diplegia", "spastic hemiplegia", "spastic quadriplegia", "dyskinetic cerebral palsy", "athetoid", "ataxic cerebral palsy", "GMFCS", "spasticity child", "toe walking", "scissoring gait", "drooling child", "motor delay", "floppy baby", "baclofen child", "botulinum spasticity", "spastic child"],
related: ["devdelay-child","epilepsy-child","preterm-child","asphyxia-child","neojaundice-child","hip-child","scoliosis","ftt-child","palliative-child"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Cerebral palsy (CP) is a group of <b>non-progressive</b> conditions with abnormal muscle tone, movement and posture from damage to, or malformation of, the developing brain. It shows before age 2; similar problems starting later are not called CP (Merck).${r(1)}</p>
<div class="glance">
<div><h4>How common</h4><p>About 2 per 1000 live births; about 1 in 9 babies born before 28 weeks (Merck).</p></div>
<div><h4>Commonest type</h4><p><b>Spastic</b> (over 80%) — stiff, brisk reflexes, toe walking, scissoring.</p></div>
<div><h4>Early clues</h4><p>Not sitting by 8 months, not walking by 18 months, hand preference before 1 year (NICE).${r(2)}</p></div>
<div><h4>Key test</h4><p>Brain <b>MRI</b>; exclude progressive or metabolic disease if the story does not fit.</p></div>
<div><h4>Treatment</h4><p>Physiotherapy and occupational therapy first; braces, oral antispastic drugs, botulinum toxin, surgery.</p></div>
<div><h4>Look for</h4><p>Epilepsy (half), swallowing, drooling, hips, bones, pain, vision, hearing, speech.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no CP section; IMNCI 2024 asks staff to refer any child with motor delay (such as CP) to the relevant professionals or a paediatrician. Physiotherapy and occupational therapy are at national and regional referral hospitals; families in remote areas need a home programme they can do every day. NEML 2025 lists ${dr("baclofen")} 10 mg, ${dr("diazepam")} 5 mg, ${dr("trihexyphenidyl")} 2 mg and anti-seizure medicines; botulinum toxin and oral glycopyrronium are not listed. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Share", "Features", "Typical cause"], [
["Spastic diplegia", "Spastic > 80% overall", "Legs more than arms; toe walking, scissoring; often normal intelligence", "Preterm birth (periventricular leukomalacia)"],
["Spastic hemiplegia", "—", "One side; early hand preference; may have seizures", "Neonatal stroke in term babies"],
["Spastic quadriplegia", "—", "All four limbs; swallowing and speech problems; often severe learning disability and epilepsy", "Severe asphyxia, preterm or growth-restricted babies"],
["Dyskinetic (athetoid/dystonic)", "About 15%", "Slow writhing or jerky movements, worse with emotion, gone in sleep; severe dysarthria", "Asphyxia; bilirubin encephalopathy (kernicterus — deafness, upward gaze palsy)"],
["Ataxic", "Rare", "Wide-based unsteady gait, intention tremor", "Often unknown; genetic cerebellar disorders"],
["Mixed", "Common", "Usually spasticity + dystonia", "Varied"]])}
<p>The <b>Gross Motor Function Classification System</b> (GMFCS, levels I–V) describes current gross motor function and helps plan mobility aids (Merck).${r(1)} Level I walks without limits; level V is transported in a wheelchair and has limited head and trunk control.</p>
` },

{ id: "patho", title: "Causes and risk factors", html: `
${F.chart("Brain injury or malformation before age 2", [F.s("Antenatal: preterm birth, infection (chorioamnionitis), malformation, genetic"), F.a, F.s("Perinatal: asphyxia/neonatal encephalopathy, stroke, sepsis, severe jaundice"), F.a, F.s("Postnatal (< 2 years): meningitis, head injury, severe dehydration"), F.a, F.e("Fixed lesion → abnormal tone, movement and posture"), F.a, F.e("Secondary problems grow with the child: contractures, hip dislocation, scoliosis")])}
<p>NICE lists independent risk factors: preterm birth (risk rises as gestation falls), chorioamnionitis, maternal respiratory or genitourinary infection treated in hospital, low birth weight, neonatal encephalopathy, neonatal sepsis (especially < 1.5 kg) and meningitis.${r(2)} Abnormal exome or genome sequencing is found in more than 30% (Merck).${r(1)} The brain lesion does not progress, but the <b>musculoskeletal problems do</b> as the child grows.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2025", "NICE NG62", "This guide"], [
["Age at diagnosis", "Can be diagnosed < 5 months corrected age in high-risk infants", "Enhanced follow-up to 2 years; GMA at 0–3 months in at-risk babies", "Use MRI + standardised examination early where available; do not wait for a label to start therapy"],
["Oral antispastic drugs", "First-line for generalised spasticity (baclofen, diazepam, tizanidine)", "Covered by NICE CG145 (not read)", "Specialist starts and titrates; never stop baclofen suddenly"],
["Drooling", "Not detailed", "Glycopyrronium, hyoscine patch or trihexyphenidyl (dyskinetic) with specialist input; then botulinum toxin to salivary glands", "Positioning, reflux, teeth first; then anticholinergic"],
["MRI", "Preferred imaging, detects abnormality in most", "Offer if cause not known; repeat if course changes", "MRI where available; CT or cranial ultrasound if not"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h4>Early (infancy) — NICE${r(2)}</h4>
<ul><li>Unusual fidgety movements, asymmetry or few movements</li><li>Abnormal tone: floppy (hypotonia), stiff (spasticity) or fluctuating (dystonia)</li><li>Late head control, rolling and crawling; feeding difficulties</li><li>Delayed milestones: <b>not sitting by 8 months, not walking by 18 months</b> (corrected), <b>hand preference before 1 year</b>; persistent toe walking</li></ul>
<h4>Established</h4>
<ul><li>Spastic: increased tone that rises with speed of movement, brisk reflexes, upgoing plantars, persistent primitive reflexes, contractures, scissoring and toe walking (Merck).${r(1)}</li>
<li>Dyskinetic: involuntary writhing movements, worse with excitement, absent in sleep.</li>
<li>Associated problems: epilepsy (about half), learning disability (more in quadriplegia), speech and swallowing problems, drooling, squint and visual loss, deafness, behaviour problems, hip displacement, chronic pain, constipation (Merck; NICE).</li></ul>
` },

{ id: "ddx", title: "What else it could be", html: `
<p>NICE red flags for another neurological disorder — refer to paediatric neurology:${r(2)}</p>
<ul><li>No known risk factor</li><li>Family history of a progressive neurological disorder</li><li><b>Loss of skills</b> already gained (cognitive or motor)</li><li>New unexpected focal neurological signs</li><li>MRI suggests a progressive disorder or does not fit CP</li></ul>
${tbl(["Condition", "Clue"], [
["Inborn errors of metabolism, leukodystrophy, storage disorders", "Regression, organomegaly, coarse features; metabolic tests (Merck)"],
["Neuromuscular disease (spinal muscular atrophy, muscular dystrophy)", "Weakness with low or absent reflexes; raised CK"],
["Hereditary spastic paraplegia", "Slowly progressive leg spasticity, family history"],
["Spinal cord lesion or tethered cord", "Bladder/bowel problems, normal arms, back stigmata"],
["Hydrocephalus or brain tumour", "Growing head, vomiting, papilloedema"],
["Idiopathic toe walking", "Normal tone and reflexes; heels go down on request"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Brain MRI</b> — preferred; abnormal in most; CT if MRI unavailable; cranial ultrasound in neonates for bleeding and leukomalacia (Merck).${r(1)} Usually needs sedation or anaesthesia in young children (NICE).${r(2)}</li>
<li>Early prediction in at-risk infants (before 5 months corrected): term-age MRI 86–89%, Prechtl General Movements 98%, Hammersmith Infant Neurological Examination 90% sensitivity (Novak 2017).${r(3)}</li>
<li><b>EEG</b> if seizures (Merck).</li>
<li><b>Hearing and vision</b> screening for all (Merck).</li>
<li>Metabolic and genetic tests when history and MRI do not give a cause (Merck).</li>
<li>Growth, weight, nutrition; calcium, phosphate, ALP, vitamin D and urine calcium/creatinine if bone risk factors (NICE 1.12).</li>
<li>Hip X-ray if hip signs or a non-walking child — hip displacement is common.</li>
</ul>
` },

{ id: "staging", title: "Review plan tool", html: `
<p>Choose age and motor ability; tick current problems. The tool gives the NICE walking prognosis at 2 years and the problem-by-problem plan.</p>
<div class="calc" data-calc="cpalsycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Principles</h4>
<ul><li>Refer every child with suspected CP to a <b>multidisciplinary child development team</b> (NICE).${r(2)} Start therapy as soon as CP is suspected.</li>
<li>Goal: maximal independence; with good care many children with diplegia or hemiplegia lead near-typical lives (Merck).${r(1)}</li></ul>
<h4>Movement and spasticity (Merck)</h4>
<ol>
<li><b>Physiotherapy and occupational therapy</b> — stretching, strengthening, functional practice; home programme taught to parents.</li>
<li>Orthoses (ankle–foot orthoses), constraint therapy for hemiplegia, standing and seating support.</li>
<li><b>Oral antispastic drugs</b> for generalised spasticity: baclofen, diazepam, tizanidine (rarely dantrolene).</li>
<li><b>Botulinum toxin</b> injections for focal spasticity to prevent fixed contractures.</li>
<li>Intrathecal baclofen pump for severe spasticity not helped by oral drugs; selective dorsal rhizotomy in selected children.</li>
<li>Orthopaedic surgery (tendon lengthening or transfer) for contractures and joint misalignment.</li>
</ol>
<h4>Other needs (NICE)${r(2)}</h4>
<ul>
<li><b>Eating, drinking, swallowing:</b> mealtime assessment by speech and language therapist; specialist dysphagia team if coughing, choking, recurrent chest infection or long stressful meals; gastrostomy when oral feeding is unsafe or inadequate.</li>
<li><b>Drooling:</b> positioning, reflux, dental care; anticholinergic (glycopyrronium, hyoscine patch, or trihexyphenidyl in dyskinetic CP) with specialist input; botulinum toxin to salivary glands if needed.</li>
<li><b>Communication:</b> speech therapy, signs, picture boards, devices; about 1 in 2 have some communication difficulty.</li>
<li><b>Bone health:</b> calcium and vitamin D, active weight bearing, safe handling; bisphosphonate referral after a low-impact fracture.</li>
<li><b>Pain and sleep:</b> look for hips, spasticity, dystonia, constipation, reflux, teeth.</li>
<li><b>Epilepsy:</b> standard anti-seizure treatment (Epilepsy in children page).</li>
<li><b>Family:</b> information, respite, disability benefits and school inclusion; transition to adult services.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use and dose", "Notes"], [
[dr("baclofen"), "Generalised spasticity (Merck). Label dosing from 12 years: 5 mg three times daily, increase every 3 days to usual 40–80 mg/day, maximum 80 mg/day (FDA via drug card)", "Under 12 years: specialist titration only (dose not read in two sources). Drowsiness, weakness; <b>never stop suddenly</b> — withdrawal seizures and hallucinations. NEML 2025"],
[dr("diazepam"), "Spasticity, especially short-term or at night (Merck)", "Sedation, dependence; NEML 2025"],
["Tizanidine, dantrolene", "Alternatives for spasticity (Merck)", "Specialist; liver tests; not in NEML"],
["Botulinum toxin A", "Focal spasticity; salivary glands for drooling (Merck; NICE)", "Specialist injection; not in NEML"],
["Glycopyrronium (oral)", "Drooling (NICE)", "Dry mouth, constipation, urinary retention; NEML has injection only"],
[dr("trihexyphenidyl"), "Drooling and dystonia in dyskinetic CP (NICE)", "Specialist; NEML 2025 2 mg tablet"],
[dr("levetiracetam") + ", " + dr("valproate"), "Epilepsy", "See Epilepsy in children"],
[dr("calcium_vitd"), "Low intake or low bone density risk (NICE)", "Check levels first if possible"],
[dr("paracetamol") + ", " + dr("ibuprofen"), "Pain, post-surgery", "Weight-based"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Preterm infants (< 32 weeks)", "Enhanced developmental follow-up to 2 years corrected (NICE); antenatal magnesium sulfate and steroids, caffeine reduce risk (Merck)"],
["Babies after neonatal encephalopathy", "Therapeutic hypothermia reduces CP; close follow-up (Merck)"],
["Non-walking children (GMFCS IV–V)", "Highest risk of hip dislocation, scoliosis, low bone density, aspiration and pain"],
["Adolescents and young adults", "Plan transition to adult services; sexual health, employment, mental health (NICE)"],
["Children with severe feeding problems", "Aspiration pneumonia is the main cause of early death (Merck) — consider gastrostomy and advance care planning"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["9-month-old ex-preterm baby not sitting, legs stiff", "Refer to child development team now; start physiotherapy; MRI when feasible"],
["4-year-old with 'CP' who has started losing words and walking worse", "Not CP until proven otherwise — red flag; neurology and metabolic work-up"],
["Child with quadriplegia coughs at every meal and has had three pneumonias", "Speech therapy assessment, thickened feeds, consider gastrostomy; discuss goals with family"],
["Parents ask whether their child will walk", "Use NICE prognosis at 2 years: sits → likely by 6; rolls only → possible; neither → unlikely"],
["Teenager on baclofen ran out of tablets", "Restart promptly; abrupt stop can cause seizures — arrange supply"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Contractures and joint deformity; hip subluxation/dislocation; scoliosis</li><li>Aspiration pneumonia, malnutrition, gastro-oesophageal reflux, constipation</li><li>Low bone density and fractures with minor trauma (NICE)</li><li>Epilepsy, chronic pain, sleep problems</li><li>Drooling with skin breakdown and social difficulty</li><li>Pressure sores, dental disease</li><li>Depression, anxiety, caregiver strain</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Regular team review (every 3–6 months in early childhood): growth and nutrition, swallowing, tone and contractures, hips, spine, seizures, pain, sleep, communication, vision, hearing, school and family needs. Review medicines for side effects. From early adolescence, plan transfer to adult services (NICE).${r(2)}</p>` },

{ id: "images", title: "Images", html: `
<p>No licensed image available yet; describe findings from the sections above.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant or child with motor delay or abnormal tone", [F.d("Loss of skills, no risk factor, family history or focal signs?"), F.a, F.b([["Yes", F.e("Red flag: neurology, MRI, metabolic/genetic tests")], ["No", F.s("Suspected CP: refer to child development team")]]), F.a, F.s("Start PT/OT; MRI; hearing, vision; EEG if seizures"), F.a, F.d("Swallowing, drooling, hips, bones, pain problems?"), F.a, F.ok("Problem-specific plan; regular team review; family support")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting until 2 years to act", "Lost window for neuroplasticity", "Refer when CP is suspected; start therapy"],
["Calling regression 'CP'", "Missed treatable or genetic disease", "Use NICE red flags"],
["Ignoring hips in non-walkers", "Painful dislocation", "Examine hips; X-ray"],
["Stopping baclofen abruptly", "Withdrawal seizures, hallucinations", "Taper; secure supply"],
["Missing aspiration", "Pneumonia, death", "Ask about coughing with feeds; speech therapy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common type of CP and its typical cause in preterm babies?", "Spastic; spastic diplegia from periventricular leukomalacia.")}
${qa("Student", "Name three delayed milestones that suggest CP (NICE).", "Not sitting by 8 months, not walking by 18 months, hand preference before 1 year (corrected age).")}
${qa("Intern/MO", "A 2-year-old with CP sits but does not walk. Prognosis?", "Likely but not certain to walk unaided by age 6 (NICE).")}
${qa("Intern/MO", "First-line management of drooling?", "Address posture, reflux and teeth; then an anticholinergic such as glycopyrronium with specialist input.")}
${qa("Specialist", "Which three tools best predict CP before 5 months corrected age?", "Term-age MRI, Prechtl General Movements Assessment, Hammersmith Infant Neurological Examination.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Victorio MC. Cerebral palsy (CP). Merck Manual Professional Version. 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/neurologic-disorders-in-children/cerebral-palsy-cp" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">National Institute for Health and Care Excellence. Cerebral palsy in under 25s: assessment and management (NG62). 2017. <a href="https://www.nice.org.uk/guidance/ng62/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Novak I, Morgan C, Adde L, et al. Early, accurate diagnosis and early intervention in cerebral palsy: advances in diagnosis and treatment. JAMA Pediatr 2017;171(9):897-907. <a href="https://doi.org/10.1001/jamapediatrics.2017.1689" target="_blank" rel="noopener">doi:10.1001/jamapediatrics.2017.1689</a></li>
<li id="ref-4">Ministry of Health, Bhutan. IMNCI chart booklet 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2025", "<span class='pass'>Read directly</span>", "Full chapter"],
["NICE NG62", "<span class='pass'>Read directly</span>", "Recommendations 1.1–1.15"],
["Novak 2017", "<span class='pass'>Abstract read</span>", "Europe PMC"],
["Walking prognosis", "<span class='pass'>1 guideline</span>", "NICE 1.7.1 (only source)"],
["Baclofen dose ≥ 12 years", "<span class='pass'>Drug card</span>", "FDA label via drug database"],
["Baclofen dose < 12 years", "<span class='unv'>Not read</span>", "Specialist titration; not given"],
["Bhutan STG / IMNCI / NEML", "<span class='pass'>Checked</span>", "No STG section; IMNCI referral advice; NEML 2025 checked"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "cpplan"]], "qc")}` }
]
});
