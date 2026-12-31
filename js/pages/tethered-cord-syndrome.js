/* Tethered cord syndrome — NEW (batch N-383, 22 Dec 2026). Related: neural-tube-defects, sacral-dimple, neurogenic-bladder, syringomyelia-chiari, scoliosis, clubfoot-child, back-pain-child, constipation-child, enuresis-child, lumbar-mri-interpretation. Sources (search summaries): Tethered cord syndrome reviews (PubMed 17409793 updated review; PubMed 32001403; PMC5644688, PMC10972940 — symptom groups, children's presentation, pain improvement 81%, early surgery, lipomyelomeningocele prophylaxis, adult controversy, delayed detethering); NINDS tethered spinal cord syndrome page. Causes, cutaneous markers, MRI criteria, infant ultrasound, clinical features, urodynamics, surgery and retethering recalled, marked. Calculator: tccalc. */
registerPage({
id: "tethered-cord-syndrome",
title: "Tethered cord syndrome",
subtitle: "Reviews (via search summary): symptom groups — neurological, urological, pain, orthopaedic; in children the commonest pre-surgery problems are muscle weakness and urinary dysfunction, then foot deformities and pain; pain responds best to surgery (81% improved in a 730-patient review); early operation in children is associated with better outcomes though evidence is limited; prophylactic surgery is recommended by some for asymptomatic young children with lipomyelomeningocele; adult presentation is uncommon and management (operative vs non-operative) debated; symptoms may worsen with activity, pregnancy or spinal ageing; detethering helps even in delayed presentation. Recalled: abnormal attachment stretches the conus — causes thick/fatty filum terminale, lipomyelomeningocele, after myelomeningocele repair, split cord, dermal sinus, scarring; cutaneous markers over lower back — tuft of hair, lipoma, haemangioma, dimple above natal cleft/deep or > 2.5 cm from anus, skin tag, aplasia; MRI — conus below L2 (normal L1–L2 by 3 months), thick filum > 2 mm; ultrasound in infants < 3–6 months; symptoms — back/leg pain, gait change, foot deformity (cavus), scoliosis, bladder (incontinence, UTIs), bowel problems; urodynamics; surgery — section of filum or untethering, risk of retethering;",
age: "Children (and adults)", specs: ["nsurg","paeds","neuro","uro"],
keywords: ["tethered cord","tethered spinal cord","low-lying conus","fatty filum terminale","lipomyelomeningocele","occult spinal dysraphism","sacral dimple MRI","detethering","neurogenic bladder child","spinal dysraphism skin markers"],
related: ["neural-tube-defects","sacral-dimple","neurogenic-bladder","syringomyelia-chiari","scoliosis","clubfoot-child","back-pain-child","constipation-child","enuresis-child","lumbar-mri-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">When the lower end of the spinal cord is abnormally fixed — by a thick fatty filum, a spinal lipoma or scarring after spina bifida repair — growth or bending stretches it, causing back and leg pain, weak legs or foot deformity, scoliosis, and bladder or bowel problems; look for skin clues over the lower back (hair tuft, fatty lump, high or deep dimple, birthmark), confirm with MRI (low-lying conus), check bladder function, and refer early for neurosurgical untethering, which helps pain most.${r(1,2)}</p>
<div class="glance">
<div><h4>Clues</h4><p>Back skin marks.</p></div>
<div><h4>Symptoms</h4><p>Legs, bladder, pain.</p></div>
<div><h4>Image</h4><p>MRI (US infants).</p></div>
<div><h4>Sign</h4><p>Conus below L2.</p></div>
<div><h4>Test</h4><p>Urodynamics.</p></div>
<div><h4>Treat</h4><p>Untethering.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, examine the lower back of every newborn and of children with new bladder problems, foot deformity or leg weakness; refer suspicious skin markers for spinal ultrasound or MRI and neurosurgical review at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest in children with spinal dysraphism; may first present in adults (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Traction on the conus reduces blood flow and oxidative metabolism, worsening with growth and flexion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Prophylactic surgery in asymptomatic patients; adult management.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Back/leg pain worse on bending; gait change, weakness, numbness.</li><li>Foot deformity (cavus, clubfoot), leg length or calf asymmetry, scoliosis.</li><li>Urinary incontinence, UTIs, constipation/soiling.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Mechanical back pain, spinal tumour, syringomyelia, cerebral palsy, peripheral neuropathy, functional voiding disorder.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI lumbosacral spine; spinal ultrasound in young infants.</li><li>Urodynamics, renal ultrasound.</li><li>Spine X-ray for scoliosis/bony defects.</li></ul>
` },

{ id: "staging", title: "Tethered cord tool", html: `
<p>Enter findings: the tool suggests imaging and referral.</p>
<div class="calc" data-calc="tccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Symptomatic: neurosurgical untethering (filum section or lipoma detethering).${r(1,2)}</li><li>Asymptomatic: observation or prophylactic surgery individually (lipomyelomeningocele).</li><li>Bladder management (CIC, anticholinergics), bowel programme.</li><li>Orthopaedic care for feet/scoliosis; watch for retethering.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Oxybutynin (antimuscarinic) for neurogenic detrusor overactivity; laxatives; prophylaxis for recurrent UTI if indicated.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>After myelomeningocele repair: all are radiologically tethered — treat if symptomatic change.</li><li>Pregnancy/adults: new symptoms possible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Newborn with lumbar hair tuft", "Spinal ultrasound/MRI"],["Child with new wetting and cavus foot", "MRI spine, urodynamics"],["Worsening scoliosis after MMC repair", "Look for retethering/syrinx"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent weakness, incontinence, renal damage, retethering, CSF leak.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurological, urological and orthopaedic review; growth spurts.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Back skin marker or bladder/leg symptoms", [F.s("Ultrasound/MRI"), F.a, F.d("Low conus/thick filum?"), F.b([["Yes", F.e("Neurosurgery, urodynamics")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring skin markers", "Delayed diagnosis", "Image"],["Treating wetting as behavioural only", "Bladder damage", "Neuro exam, urodynamics"],["Low dimple within natal cleft over-investigated", "Unneeded tests", "Simple low dimple — no imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Skin markers?", "Hair tuft, lipoma, high/deep dimple, haemangioma.")}
${qa("Intern/MO", "MRI sign?", "Conus below L2, thick filum.")}
${qa("Specialist", "Symptom that responds best to surgery?", "Pain.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tethered cord syndrome: updated review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/17409793/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">NINDS — Tethered spinal cord syndrome (via search summary). <a href="https://www.ninds.nih.gov/health-information/disorders/tethered-spinal-cord-syndrome" target="_blank" rel="noopener">NINDS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Symptoms, surgical outcomes, controversy", "<span class='warn'>Search summary</span>", "Reviews"],["Markers, MRI criteria, causes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tccalc"]], "qc")}
` }
]
});
