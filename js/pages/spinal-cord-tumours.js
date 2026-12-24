/* Spinal cord tumours (spinal tumours). NEW disease (batch N-96, 9 Dec 2026). Related: cord-compression-adult, lbp-adult, syringomyelia-chiari,
   brain-tumour-adult, neurocutaneous-syndromes, bone-tumours.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: dexamethasone listed.
   Merck Manual Professional, Spinal Cord Tumors (read directly 9 Dec 2026: intramedullary (within cord) or extramedullary; intramedullary
   commonest gliomas — ependymomas and low-grade astrocytomas; expand the cord, may cause syrinx; intradural extramedullary mostly benign —
   meningiomas, schwannomas, neurofibromas, myxopapillary ependymomas (cauda equina); extradural mostly metastatic from lung, breast,
   prostate, kidney, thyroid; also sarcoma, myeloma, lymphoma, primary bone tumours (osteoid osteoma/osteoblastoma in children; chordoma,
   chondrosarcoma, Ewing, osteosarcoma); 3 pain syndromes — biologic (night/early morning, eases with activity; earliest), mechanical
   (fracture, worse with movement), radicular; deficits — spastic weakness, incontinence, sensory level; compression may worsen rapidly to
   paraplegia and loss of bowel/bladder control; root compression — pain, paraesthesia, sensory loss, weakness, wasting; suspect with
   progressive, unexplained or nocturnal back or radicular pain, segmental or unexplained deficits, back pain with cancer history; MRI,
   sometimes biopsy; segmental deficits or suspected compression need emergency diagnosis and treatment; glucocorticoids (eg dexamethasone
   IV then oral) immediately for deficits; compressing tumours are emergencies — deficits may quickly become irreversible; excision,
   radiotherapy or both; conventional radiation or stereotactic radiosurgery).
   NICE NG234, Spinal metastases and metastatic spinal cord compression (2023; read directly: red-flag pain — thoracic/progressive/night
   pain disturbing sleep, pain on straining, localised tenderness; cord compression symptoms — bladder/bowel dysfunction, gait disturbance,
   limb weakness, numbness/paraesthesia/sensory loss, radicular pain; with cancer and cord signs — contact MSCC coordinator immediately,
   oncological emergency; MRI whole spine as soon as possible and within 24 h; pain only — MRI within 1 week, advice within 24 h; position
   flat/partial elevation to minimise weight bearing; dexamethasone 16 mg oral (or parenteral equivalent) asap, then 16 mg daily awaiting
   surgery/radiotherapy, then reduce gradually and stop). */
registerPage({
id: "spinal-cord-tumours",
title: "Spinal Cord Tumours",
subtitle: "Growths in or around the spinal cord — some start there (often slow and benign), but most tumours pressing from outside the coverings are cancer spread from elsewhere. The first warning is usually back pain that wakes you at night. Weakness, numbness or loss of bladder control means the cord is being squeezed: that is an emergency, because lost function may not come back.",
age: "Any age; metastases mostly adults", specs: ["nsurg", "neuro", "onc", "medicine"],
keywords: ["spinal cord tumour", "spinal tumor", "intramedullary tumour", "ependymoma spine", "spinal meningioma", "schwannoma spine", "spinal metastases", "night back pain", "cord compression cancer", "MSCC"],
related: ["cord-compression-adult","lbp-adult","syringomyelia-chiari","brain-tumour-adult","neurocutaneous-syndromes","bone-tumours"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Progressive or night-time back pain, radicular pain, or back pain in someone with cancer = think spinal tumour; weakness, sensory level or bladder/bowel loss = cord compression, an emergency (Merck; NICE NG234).${r(1)}${r(2)} Give ${dr("dexamethasone")} at once, get an MRI of the whole spine within 24 hours, and involve surgery/oncology. Definitive care is excision, radiotherapy or both.</p>
<div class="glance">
<div><h4>Early sign</h4><p>Night back pain.</p></div>
<div><h4>Emergency</h4><p>Weakness, bladder loss.</p></div>
<div><h4>Commonest</h4><p>Extradural metastases.</p></div>
<div><h4>Test</h4><p>MRI whole spine.</p></div>
<div><h4>First drug</h4><p>Dexamethasone.</p></div>
<div><h4>Treat</h4><p>Surgery, radiotherapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section; dexamethasone is on the NEML 2025. Starting dexamethasone and referring early matter most, because deficits may quickly become irreversible (Merck). Never send a patient with new leg weakness home with 'back pain' advice.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Site", "Usual tumours (Merck)"], [
["Intramedullary (inside the cord)", "Ependymoma, low-grade astrocytoma; may cause a syrinx"],
["Intradural extramedullary", "Meningioma, schwannoma, neurofibroma, myxopapillary ependymoma (cauda equina) — mostly benign"],
["Extradural", "Mostly metastases (lung, breast, prostate, kidney, thyroid); myeloma, lymphoma, sarcoma, primary bone tumours"],
["Children (bone)", "Osteoid osteoma, osteoblastoma (benign); Ewing sarcoma, osteosarcoma"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Spinal tumour", [F.s("Tumour grows in or around cord"), F.a, F.e("Biologic (night) pain"), F.a, F.b([["Root", F.e("Radicular pain, numbness, wasting")], ["Cord", F.e("Spastic weakness, sensory level, sphincter loss")]]), F.a, F.e("Untreated: paraplegia (Merck)")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>NICE NG234 gives a dexamethasone dose (16 mg) for metastatic compression; Merck names dexamethasone without a dose. NICE pathways are for people with known or suspected cancer; Merck covers all spinal tumours.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail", "Source"], [
["Biologic pain", "Night or early morning, eases with activity; earliest symptom", "Merck"],
["Mechanical pain", "From fracture; worse with movement", "Merck"],
["Radicular pain", "Along a nerve root", "Merck; NICE"],
["Cord compression", "Limb weakness, gait change, sensory level, bladder/bowel dysfunction", "Merck; NICE"],
["Red-flag pain (NICE)", "Thoracic, progressive, night pain disturbing sleep, pain on straining, local tenderness", "NICE NG234"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Mechanical back pain", "No red flags — see lbp-adult"],
["Other causes of cord compression", "MRI — see cord-compression-adult"],
["Syringomyelia", "See syringomyelia-chiari"],
["Disc prolapse", "MRI"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["MRI whole spine", "Diagnosis, level of compression — within 24 h if neurological signs (Merck; NICE)"],
["MRI within 1 week", "Cancer history with pain only (NICE NG234)"],
["Biopsy", "Sometimes, to confirm type (Merck)"],
["Search for primary cancer", "If extradural mass and no known cancer"]])}
` },

{ id: "staging", title: "Spinal tumour helper", html: `
<p>Tick findings; the tool gives urgency, steroid and MRI timing (Merck; NICE NG234).</p>
<div class="calc" data-calc="spinetumour"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Neurological deficit</b>: ${dr("dexamethasone")} immediately (Merck); NICE: 16 mg oral (or parenteral equivalent) as soon as possible, then 16 mg daily until surgery or radiotherapy, then reduce gradually to stop.${r(2)}</li>
<li>Treat compressing tumours as emergencies — deficits may become irreversible (Merck).${r(1)}</li>
<li>Lie flat (or partly raised) if instability is suspected until spinal stability is assessed (NICE).</li>
<li>Definitive: excision, radiotherapy (conventional or stereotactic) or both (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Source"], [
[dr("dexamethasone"), "16 mg orally or parenteral equivalent asap, then 16 mg daily; taper after definitive treatment", "NICE NG234 (dose 1 source); Merck (drug)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Known cancer", "Back pain = spinal metastasis until shown otherwise (Merck; NICE)"],
["Children", "Benign bone tumours more common (Merck)"],
["Neurofibromatosis", "Multiple tumours — see neurocutaneous-syndromes"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman with breast cancer, thoracic pain at night, legs weak since yesterday", "Dexamethasone now; MRI within 24 h; oncology"],
["Man, 60, back pain 2 months, waking him, no known cancer", "MRI; look for primary"],
["Young adult, slowly progressive leg stiffness and sensory level", "MRI — intramedullary tumour or extramedullary meningioma"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Paraplegia, loss of bladder/bowel control", "Merck"],
["Pathological fracture, mechanical pain", "Merck"],
["Syrinx", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Follow-up imaging and neurological review per surgical and oncology team; after definitive treatment taper dexamethasone to stop (NICE).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Intramedullary ependymomas on MRI", src: "images/spinal-ependymoma-mri.jpg", mod: "Sagittal MRI, cervical and upper thoracic spine", ctx: "Neurofibromatosis type 2", loc: "Cervical spinal cord", find: "Cervical cord with intramedullary lesions in a patient with multiple ependymomas (uploader's description)", interp: "Intramedullary tumours expand the cord — the commonest are ependymomas (Merck)", by: "RadsWiki (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:NF2_multiple_intramedullary_ependymomas_002.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Back pain with red flags", [F.d("Weakness, sensory level or sphincter loss?"), F.a, F.b([["Yes", F.e("Dexamethasone; MRI ≤ 24 h; surgery/oncology")], ["No", F.s("MRI (≤ 1 week if cancer)")]]), F.a, F.ok("Excision / radiotherapy as indicated")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for paraplegia", "Deficit may be permanent", "Act on early signs (Merck)"],
["Imaging only the painful level", "Other levels missed", "Whole spine MRI (NICE)"],
["Ignoring night pain in cancer patients", "Missed metastasis", "Red flags (NICE)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest intramedullary tumour?", "Ependymoma (with low-grade astrocytoma) (Merck).")}
${qa("Intern/MO", "First drug for cord compression?", "Dexamethasone, immediately (Merck; NICE).")}
${qa("Specialist", "MRI timing with neurological signs?", "Whole spine, within 24 hours (NICE NG234).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Spinal Cord Tumors. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/intracranial-and-spinal-tumors/spinal-cord-tumors" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE. Spinal metastases and metastatic spinal cord compression (NG234), 2023. <a href="https://www.nice.org.uk/guidance/ng234" target="_blank" rel="noopener">nice.org.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; dexamethasone on NEML"],
["Merck + NICE NG234", "<span class='pass'>Read directly</span>", ""],
["Dexamethasone 16 mg", "<span class='unv'>1 source</span>", "NICE (metastatic)"],
["Calculator", "<span class='pass'>Tested</span>", "spinetumour"]], "qc")}` }
]
});
