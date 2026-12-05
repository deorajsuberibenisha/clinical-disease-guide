/* Syringomyelia, syringobulbia and Chiari malformation — children and adults.
   NEW page (batch N-46, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026:
   (1) Merck Manual Professional — Syrinx of the Spinal Cord or Brain Stem (Rubin; Mar 2025): fluid-filled cavity in cord
   (syringomyelia) or brain stem (syringobulbia); usually from lesions partly obstructing CSF flow; at least half with congenital
   craniocervical junction anomalies (Chiari malformation — cerebellar tissue herniating into the spinal canal), encephalocele or
   myelomeningocele, which often expand in teen/young adult years; also spinal cord tumour (about a third of cord tumours eventually develop
   a syrinx), post-traumatic scarring, or idiopathic; syringomyelia paramedian irregular longitudinal cavity, usually begins cervical, may
   extend the whole cord; syringobulbia rare, slit-like in lower brain stem → lower cranial nerve nuclei, sensory/motor tracts; onset
   insidious between adolescence and 45; central cord syndrome; early pain and temperature loss, may go unrecognised for years; first sign
   may be a painless burn or cut; weakness, atrophy, fasciculations, hyporeflexia of hands/arms; cape-like loss of pain and temperature
   over shoulders, arms and back; light touch, position and vibration preserved; later spastic leg weakness; may be asymmetric;
   syringobulbia — vertigo, nystagmus, facial sensory loss, tongue atrophy/weakness, dysarthria, dysphagia, hoarseness, peripheral deficits;
   MRI of entire spinal cord and brain with gadolinium (detect tumour); sagittal MRI example — syrinx from C2-3 with Chiari I in a child;
   correct the cause (craniocervical anomaly, scarring, tumour); surgical decompression of foramen magnum and upper cervical cord is the only
   useful treatment; usually cannot reverse severe deficits; syrinx may recur.
   (2) NINDS — Chiari Malformation (health information page): cerebellum pushed down into the spinal canal → headache, balance problems;
   may block CSF; some never have symptoms; headache worse with coughing, sneezing, straining; neck pain; hearing/balance trouble;
   weakness or numbness; dizziness; trouble swallowing, breathing, speaking; drooling, gagging, vomiting; tinnitus; scoliosis; sleep
   trouble; depression; poor fine hand movement; feeding difficulty/poor weight gain; associated hydrocephalus, spina bifida, syringomyelia,
   tethered cord; types — I commonest (cerebellar descent of at least one-fifth of an inch; often symptomless until teens/adults), II
   (cerebellum + brain stem; with myelomeningocele; breathing, gag, eye movement problems; Arnold-Chiari; seen before birth), III (rare,
   brain tissue through skull defect, life-threatening), IV (cerebellar hypoplasia), 0 and 1.5 still being defined; primary (congenital)
   much commoner than acquired (excess CSF drainage after injury/disease/infection); no genetic or blood test; exam + imaging; mild
   asymptomatic — regular check-ups and imaging; medicines for mild headache/pain; surgery (posterior fossa decompression — remove bone at
   back of skull ± top of spine; sometimes cerebellar tonsil shrinkage) prevents worsening in most, some need more than one operation;
   shunt for hydrocephalus; newborn myelomeningocele closure in first days; NIH-funded study — children with Chiari I + syrinx who had a
   duraplasty patch had fewer symptoms and fewer reoperations.
   Bhutan STG 2024: no syringomyelia/Chiari section (grep 6 Dec 2026). NEML 2025: paracetamol, ibuprofen, gabapentin, amitriptyline listed. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "syringomyelia-chiari",
title: "Syringomyelia and Chiari Malformation",
subtitle: "A painless burn on the hand, wasting of the small hand muscles and a cape of lost pain-and-temperature feeling with touch spared — or a cough headache at the back of the head — MRI the whole brain and spine",
age: "Child + adult", specs: ["neuro", "nsurg", "paeds", "medicine"],
keywords: ["syringomyelia", "syrinx", "syringobulbia", "syringohydromyelia", "Chiari malformation", "Chiari I", "Arnold-Chiari", "Chiari II", "tonsillar herniation", "tonsillar ectopia", "cough headache", "occipital headache straining", "cape-like sensory loss", "dissociated sensory loss", "central cord syndrome", "painless burns hands", "hand wasting young adult", "posterior fossa decompression", "foramen magnum decompression", "duraplasty", "tethered cord"],
related: ["neural-tube-defects", "hydrocephalus-child", "scoliosis", "spinal-injury-adult", "cord-compression-adult", "headache-adult", "headache-child", "ms-adult", "neuropathy-adult", "carpal-tunnel-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Syrinx</h4><p>Teen to 45 years: painless burns or cuts, weak wasted hands with low reflexes, cape-like loss of pain and temperature over shoulders/arms/back, touch/vibration/position spared; later stiff weak legs ${r(1)}.</p></div>
<div><h4>Chiari</h4><p>Occipital headache worse with cough, sneeze or strain; neck pain, dizziness, imbalance, swallowing/breathing trouble, scoliosis — or no symptoms at all ${r(2)}.</p></div>
<div><h4>Test</h4><p>MRI of the whole spinal cord <b>and</b> brain with gadolinium (looks for Chiari, tumour, scarring) ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Correct the cause; surgical decompression of the foramen magnum/upper cervical cord for progressive disease — it halts more than it reverses ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on syringomyelia or Chiari malformation ${r(3)}. MRI and neurosurgery are at the national referral hospital ${LB.exp("MRI AND NEUROSURGERY ACCESS BHUTAN")}. Babies born with myelomeningocele have Chiari II — follow them for hydrocephalus and brain-stem signs ${r(2)} ${P("neural-tube-defects", "Neural tube defects")} ${P("hydrocephalus-child", "Hydrocephalus")}. Painless hand burns in a young adult: test pain/temperature sensation and consider syrinx as well as leprosy and neuropathy ${r(1)} ${LB.loc()} ${P("leprosy", "Leprosy")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Item", "Detail"], [
["Syringomyelia", "Fluid-filled paramedian cavity in the cord, usually starting cervical; may extend the whole cord " + r(1)],
["Syringobulbia", "Rare slit-like cavity in the lower brain stem " + r(1)],
["Causes of syrinx", "≥ half with craniocervical junction anomalies (Chiari), encephalocele or myelomeningocele; also cord tumour (~1/3 develop a syrinx), post-traumatic scarring, idiopathic " + r(1)],
["Chiari malformation", "Cerebellum (± brain stem) pushes down into the spinal canal; congenital much commoner than acquired " + r(2)]
])}
<h4>Chiari types</h4>
${tbl(["Type", "Features"], [
["I", "Commonest; cerebellar tonsils ≥ about 5 mm (one-fifth of an inch) below the foramen magnum; often silent until teens/adults " + r(2)],
["II (Arnold-Chiari)", "Cerebellum + brain stem; always with myelomeningocele; breathing, gag and eye-movement problems; seen before birth " + r(2)],
["III", "Rare; brain tissue herniates through a skull defect into a sac; often life-threatening " + r(2)],
["IV", "Very rare; cerebellum underdeveloped or missing " + r(2)],
["0 and 1.5", "Still being defined (0: symptoms without descent; 1.5: brain stem also low, no myelomeningocele) " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>A lesion that partly blocks CSF flow (crowded foramen magnum in Chiari, arachnoid scarring after trauma, tumour) drives fluid into the cord, forming a cavity. Because it starts centrally, it first cuts the crossing spinothalamic fibres (pain and temperature) at the affected levels while dorsal columns (touch, vibration, position) are spared — the "dissociated" cape-like loss. Expansion into the anterior horns causes lower motor neurone weakness and wasting in the arms; pressure on lateral corticospinal tracts later causes spastic legs ${r(1)}. Congenital craniocervical anomalies often enlarge in the teenage and young adult years ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["When to operate on Chiari I", "Mild symptomless Chiari may need only check-ups and imaging; surgery for symptoms/progression " + r(2)],
["Duraplasty", "In children with Chiari I + syrinx a dural patch gave fewer symptoms and reoperations in one NIH-funded study " + r(2)],
["Expected benefit", "Surgery usually stops worsening but rarely reverses severe deficits; syrinx may recur " + r(1) + " " + r(2)],
["Chiari 0 and 1.5", "Definitions not settled " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h4>Syringomyelia (central cord syndrome)</h4>
<ul>
<li>Insidious onset, adolescence to 45 years; may be asymmetric ${r(1)}.</li>
<li>Pain and temperature loss early — first noticed as a <b>painless burn or cut</b> ${r(1)}.</li>
<li><b>Cape-like</b> loss of pain/temperature over shoulders, arms and back; light touch, position and vibration preserved ${r(1)}.</li>
<li>Weakness, wasting, fasciculations and reduced reflexes in the hands and arms ${r(1)}.</li>
<li>Later: spastic leg weakness ${r(1)}.</li>
</ul>
<h4>Syringobulbia</h4>
<ul><li>Vertigo, nystagmus, one- or two-sided facial numbness, wasted weak tongue, dysarthria, dysphagia, hoarseness ± limb deficits ${r(1)}.</li></ul>
<h4>Chiari malformation</h4>
<ul>
<li>Headache worse with coughing, sneezing or straining; neck pain ${r(2)} ${P("headache-adult", "Headache")}.</li>
<li>Dizziness, imbalance, hearing problems, tinnitus ${r(2)}.</li>
<li>Weakness, numbness, poor fine hand movements ${r(2)}.</li>
<li>Difficulty swallowing, breathing or speaking; drooling, gagging, vomiting; poor feeding and weight gain in infants ${r(2)}.</li>
<li>Scoliosis, sleep problems, depression ${r(2)} ${P("scoliosis", "Scoliosis")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Leprosy neuropathy", "Thickened nerves, skin patches; patchy rather than cape distribution " + LB.exp("LEPROSY VS SYRINX") + " " + P("leprosy", "Leprosy")],
["Cervical cord compression / spondylotic myelopathy", "Older; neck pain; MRI shows compression " + LB.exp("CERVICAL MYELOPATHY VS SYRINX") + " " + P("cord-compression-adult", "Cord compression")],
["Motor neurone disease", "Wasting and fasciculation without sensory loss " + LB.exp("MND VS SYRINX")],
["Intramedullary cord tumour", "Gadolinium enhancement; may itself cause a syrinx " + r(1)],
["Multiple sclerosis", "Relapsing course; brain lesions " + LB.exp("MS VS SYRINX") + " " + P("ms-adult", "MS")],
["Carpal tunnel / ulnar neuropathy", "Sensory loss in a nerve territory, not a cape " + LB.exp("ENTRAPMENT VS SYRINX") + " " + P("carpal-tunnel-adult", "Carpal tunnel")],
["Post-traumatic syrinx", "Previous cord injury; new ascending deficit " + r(1) + " " + P("spinal-injury-adult", "Spinal injury")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>MRI of the entire spinal cord and brain with gadolinium</b> — shows the cavity, Chiari descent, hydrocephalus and any tumour ${r(1)}.</li>
<li>Syringomyelia (eccentric cavity) and hydromyelia (central canal dilatation) cannot be separated on imaging — "syringohydromyelia" ${r(1)}.</li>
<li>Full neurological examination: pain/temperature (pin, cold object) vs touch/vibration, reflexes, wasting, cranial nerves, gait ${r(1)} ${r(2)}.</li>
<li>Chiari II: antenatal ultrasound can show it; no blood or genetic test exists ${r(2)}.</li>
<li>Spine X-ray for scoliosis if present ${LB.exp("SCOLIOSIS IMAGING SYRINX")}.</li>
</ul>
` },

{ id: "staging", title: "Syrinx / Chiari pattern checker", html: `<div class="calc" data-calc="syrinxchk"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Correct the cause</b> when possible: craniocervical junction anomaly, post-operative/post-traumatic scarring, spinal tumour ${r(1)}.</li>
<li><b>Surgical decompression</b> of the foramen magnum and upper cervical cord (posterior fossa decompression: remove bone at the back of the skull ± top of the spine; sometimes tonsil shrinkage; duraplasty) — the only useful treatment for symptomatic syrinx/Chiari; stops progression in most but rarely reverses severe deficits; some need repeat surgery ${r(1)} ${r(2)}.</li>
<li><b>Mild, symptomless Chiari:</b> regular check-ups and repeat imaging ${r(2)}.</li>
<li><b>Headache and pain:</b> simple analgesics (${dr("paracetamol")}, ${dr("ibuprofen")}) for mild symptoms ${r(2)}; neuropathic pain may need ${dr("gabapentin")} or ${dr("amitriptyline")} ${LB.exp("NEUROPATHIC PAIN DRUGS SYRINX")}.</li>
<li><b>Hydrocephalus:</b> shunt ${r(2)} ${P("hydrocephalus-child", "Hydrocephalus")}.</li>
<li><b>Myelomeningocele (Chiari II):</b> closure within the first days of life ${r(2)} ${P("neural-tube-defects", "Neural tube defects")}.</li>
<li><b>Protect numb skin:</b> teach checking hands for burns and cuts, care with hot water and stoves ${r(1)} ${LB.exp("SKIN PROTECTION ADVICE SYRINX")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("paracetamol"), "Headache, neck pain " + r(2)],
[dr("ibuprofen"), "Headache, musculoskeletal pain " + r(2)],
[dr("gabapentin"), "Neuropathic pain " + LB.exp("NEUROPATHIC PAIN DRUGS SYRINX")],
[dr("amitriptyline"), "Neuropathic pain " + LB.exp("NEUROPATHIC PAIN DRUGS SYRINX")]
])}<p>No medicine shrinks a syrinx; surgery is the definitive treatment ${r(1)}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Newborns with myelomeningocele:</b> Chiari II — watch breathing, gag, eye movements, head growth ${r(2)}.</li>
<li><b>Infants with Chiari:</b> feeding problems, poor weight gain, drooling, vomiting ${r(2)}.</li>
<li><b>Children with scoliosis:</b> a syrinx/Chiari may be the cause ${r(2)} ${LB.exp("ATYPICAL SCOLIOSIS MRI")}.</li>
<li><b>After spinal cord injury:</b> new pain or rising sensory level → post-traumatic syrinx ${r(1)} ${P("spinal-injury-adult", "Spinal injury")}.</li>
<li><b>Teenagers and young adults:</b> congenital anomalies often enlarge at this age ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["25-year-old cook with painless burns on both hands and wasted small hand muscles", "Test pain/temperature vs touch; MRI brain + whole spine with gadolinium " + r(1)],
["Teenager with occipital headache on coughing and a 7 mm tonsillar descent on MRI", "Chiari I; look for syrinx on spine MRI; neurosurgical opinion " + r(2)],
["Incidental Chiari I on MRI, no symptoms", "Explain; check-ups and repeat imaging; no surgery " + r(2)],
["Paraplegic patient 5 years after injury with new arm numbness", "Post-traumatic syrinx — MRI " + r(1)],
["Post-decompression, symptoms return", "Recurrence possible; repeat MRI; some need more surgery " + r(1) + " " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Progressive arm weakness and wasting, spastic paraparesis, painless burns and injuries, scoliosis, bulbar failure (syringobulbia) ${r(1)} ${r(2)}.</li>
<li>Chiari II/III: hydrocephalus, breathing problems, seizures, developmental delay ${r(2)}.</li>
<li>Surgery stops progression in most but severe deficits rarely recover; recurrence possible ${r(1)} ${r(2)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Neurological examination and repeat MRI — both for watchful waiting and after surgery ${r(2)} ${LB.exp("SYRINX MRI INTERVAL")}.</li>
<li>Scoliosis checks in children ${r(2)}.</li>
<li>Skin checks of numb areas ${LB.exp("SKIN PROTECTION ADVICE SYRINX")}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Painless hand burns, hand wasting, cape sensory loss, or cough headache", [F.s("Examine: pain/temperature vs touch/vibration, reflexes, wasting, cranial nerves"), F.a, F.s("MRI whole cord + brain with gadolinium"), F.a, F.d("What is found?"), F.a, F.b([["Chiari ± syrinx", F.s("Neurosurgery: decompression if symptomatic/progressive; observe if incidental")], ["Syrinx with tumour/scar", F.s("Treat tumour or scarring; drain/decompress")]]), F.a, F.e("Protect numb skin; follow-up MRI; watch for recurrence")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Testing only light touch", "Dissociated loss missed", "Test pin and temperature " + r(1)],
["MRI of the neck only", "Chiari, tumour or lower syrinx missed", "Whole cord + brain with contrast " + r(1)],
["Operating on every incidental Chiari", "Unneeded surgery", "Operate for symptoms/progression " + r(2)],
["Promising recovery after surgery", "Severe deficits rarely reverse", "Set expectations " + r(1)],
["Calling hand wasting 'carpal tunnel'", "Syrinx progresses", "Look for cape sensory loss " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Which sensations are lost and which spared in syringomyelia?", "Pain and temperature lost (cape-like); light touch, vibration and position spared.")}
${qa("Intern/MO", "Typical Chiari headache trigger?", "Coughing, sneezing or straining.")}
${qa("Registrar", "Best investigation?", "MRI of the whole spinal cord and brain with gadolinium.")}
${qa("Registrar", "Which Chiari type always accompanies myelomeningocele?", "Type II (Arnold-Chiari).")}
${qa("Specialist", "What proportion of spinal cord tumours eventually develop a syrinx?", "About one-third.")}
${qa("Specialist", "Effect of decompression surgery?", "Usually halts progression; seldom reverses severe deficits; syrinx may recur.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Syrinx of the Spinal Cord or Brain Stem. Rubin M. Mar 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/syrinx-of-the-spinal-cord-or-brain-stem" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">National Institute of Neurological Disorders and Stroke (NINDS). Chiari Malformation. <a href="https://www.ninds.nih.gov/health-information/disorders/chiari-malformation" target="_blank" rel="noopener">ninds.nih.gov</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no syringomyelia/Chiari section.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck syrinx", "<span class='pass'>Read</span>", "Mar 2025"],
["NINDS Chiari malformation", "<span class='pass'>Read</span>", "Types, symptoms, surgery"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section"],
["Neuropathic drugs, differential clues, MRI intervals", "<span class='warn'>Open</span>", "Not in sources; marked for review"]
])}` }
]
});
})();
