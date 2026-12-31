/* Klippel–Feil syndrome — NEW (batch N-418, 22 Dec 2026). Related: sprengel-deformity, scoliosis, neckpain-adult, cervical-spondylotic-myelopathy, syringomyelia-chiari, hearing-loss, chd-child, difficult-airway, congenital-kidney-anomalies, plagiocephaly-torticollis. Sources (search summaries): Klippel–Feil syndrome: pathogenesis, diagnosis and management (PubMed 34288888); Review of the literature (PubMed 31577545 — triad < 50%, associations, instability); StatPearls NBK493157; PubMed 35171878; MedlinePlus Genetics; Cleveland Clinic (contact sports above C3); OrthoBullets (C2 threshold); JBJS abstract (upper cervical instability); MedLink; PMC3638777. Incidence, genes, classification, hearing/renal/cardiac/Chiari associations, mirror movements, adult degeneration, imaging, anaesthesia, surgery recalled, marked. Calculator: kfscalc. */
registerPage({
id: "klippel-feil-syndrome",
title: "Klippel–Feil syndrome",
subtitle: "Reviews (via search summary): congenital fusion of two or more cervical vertebrae; classic triad (short neck, low posterior hairline, limited neck movement) in < 50%; associated Sprengel deformity, congenital scoliosis, cervical abnormalities, visceral (cardiovascular, renal) and audiovisual impairment; complications — spinal stenosis, neurological deficits, deformity, instability; sports guidance depends on level and number of fused vertebrae — sources differ (avoid contact sports if fusion above C3 vs C2 threshold; upper cervical instability/craniocervical anomalies → avoid contact sports — cord injury after minor trauma); MDT decision with imaging and flexion–extension films. Recalled: ~1 in 40,000; GDF6, GDF3, MEOX1 genes; Samartzis types (single level, multiple non-contiguous, multiple contiguous); hearing loss (~30%, conductive/sensorineural), renal agenesis/anomalies (~25–35%), congenital heart defects (VSD), Chiari malformation, syringomyelia, cleft palate, synkinesia (mirror movements); presentation — often incidental, neck pain, radiculopathy, myelopathy in adults due to adjacent-segment degeneration; X-ray (lateral, flexion–extension), CT, MRI (cord, Chiari); renal ultrasound, echo, audiology; anaesthesia — difficult intubation (limited extension), fibreoptic; surgical fusion/decompression for instability or myelopathy; physiotherapy for neck pain.",
age: "Children and adults", specs: ["ortho","paeds","nsurg"],
keywords: ["klippel feil syndrome","cervical vertebral fusion","short neck low hairline","congenital cervical fusion","fused neck vertebrae","limited neck movement child","cervical synostosis","wildervanck"],
related: ["sprengel-deformity","scoliosis","neckpain-adult","cervical-spondylotic-myelopathy","syringomyelia-chiari","hearing-loss","chd-child","difficult-airway","congenital-kidney-anomalies","plagiocephaly-torticollis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child or adult with a short neck, low hairline and reduced neck movement — or an incidental fused cervical spine on X-ray — has Klippel–Feil syndrome; screen for associated problems (hearing loss, kidney anomalies, heart defects, scoliosis, Sprengel shoulder, Chiari), take flexion–extension X-rays/MRI for instability or cord compression, warn anaesthetists about difficult intubation, and advise against contact sports when there is upper-cervical fusion or instability.${r(1,2)}</p>
<div class="glance">
<div><h4>Spine</h4><p>Cervical fusion.</p></div>
<div><h4>Triad</h4><p>&lt; 50%.</p></div>
<div><h4>Screen</h4><p>Ears, kidneys, heart.</p></div>
<div><h4>Imaging</h4><p>Flex–ext, MRI.</p></div>
<div><h4>Sport</h4><p>Avoid contact (upper).</p></div>
<div><h4>Airway</h4><p>Difficult.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with fused neck vertebrae should have renal ultrasound, hearing test and echo arranged through JDWNRH; instability or myelopathy needs spinal surgery review (may require referral) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 40,000 births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failure of segmentation of cervical somites (weeks 3–8); fused segments transfer stress to adjacent mobile segments, leading to hypermobility, degeneration and stenosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Sports restriction thresholds (C2 vs C3) differ.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Short neck, low hairline, limited rotation/flexion.</li><li>Neck pain, radiculopathy, myelopathy (adults).</li><li>Torticollis, facial asymmetry, mirror movements.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Acquired fusion (JIA, surgery, infection)", "History, erosions"],["Congenital muscular torticollis", "SCM mass, normal vertebrae"],["Turner/Noonan syndrome", "Webbed neck, karyotype"],["Ankylosing spondylitis", "Adult, inflammatory back pain"],["Os odontoideum", "Odontoid abnormality only"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cervical X-ray including flexion–extension.</li><li>MRI (cord, Chiari, stenosis); CT for surgical planning.</li><li>Renal ultrasound, echo, audiology.</li></ul>
` },

{ id: "staging", title: "Klippel–Feil tool", html: `
<p>Enter number of fused levels and findings: the tool suggests evaluation and activity advice.</p>
<div class="calc" data-calc="kfscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Asymptomatic: observe; screen associations.${r(1,2)}</li><li>Neck pain: physiotherapy, analgesia.</li><li>Instability/myelopathy: decompression/fusion.</li><li>Activity advice: avoid contact sports with upper fusion/instability.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia (${dr("paracetamol")}, ${dr("ibuprofen")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Anaesthesia: awake fibreoptic intubation planning.</li><li>Pregnancy: plan anaesthesia early.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child wants to play rugby", "Flexion–extension films, MDT clearance"],["New arm weakness after fall", "Urgent MRI — cord injury"],["Emergency intubation", "Manual in-line stabilisation, video laryngoscope"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Myelopathy, cord injury after minor trauma, adjacent-segment degeneration, hearing loss, renal failure (if renal anomalies).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly in childhood; adults if symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cervical fusion on imaging", [F.s("Screen ears, kidneys, heart"), F.a, F.d("Instability or neuro signs?"), F.b([["Yes", F.e("MRI, spinal surgery")], ["No", F.e("Observe, activity advice")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not screening kidneys", "Missed renal agenesis", "Renal ultrasound"],["No airway warning", "Failed intubation", "Alert anaesthesia"],["Clearing contact sport without flex–ext", "Cord injury", "Dynamic imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Short neck, low hairline, limited neck movement.")}
${qa("Intern/MO", "Organ to screen?", "Kidneys (also hearing, heart).")}
${qa("Specialist", "Shoulder anomaly association?", "Sprengel deformity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Klippel–Feil syndrome: pathogenesis, diagnosis and management (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34288888/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">StatPearls. Klippel–Feil syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK493157/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad frequency, associations, sports guidance", "<span class='warn'>Search summary</span>", "Reviews"],["Genes, association rates, airway, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "kfscalc"]], "qc")}
` }
]
});
