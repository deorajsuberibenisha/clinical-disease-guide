/* Jaw tumours and cysts — radicular and dentigerous cysts, odontogenic keratocyst, odontoma, ameloblastoma, tori, osteomas, malignant
   jaw tumours (SCC invading bone, sarcoma, myeloma, metastases).
   NEW page (batch N-71, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Jaw Tumors (Schiff; Sept 2024): many benign and malignant types;
   swelling, pain, tenderness, unexplained tooth mobility; some found on routine radiographs; benign may be observed, most need resection
   ± reconstruction; swelling of face, palate or alveolar ridge; bone tenderness, severe pain; exostoses (torus palatinus/mandibularis)
   benign — concern only if interfering with dental care or submandibular gland; midline palate smooth mucosa; commonest malignant jaw
   tumour is SCC invading via sockets; osteosarcoma, giant cell tumour, Ewing, myeloma, metastases — treat as other bone sites; odontoma
   commonest odontogenic tumour, young people, mandible; absent molar suggests composite odontoma; excised; ameloblastoma commonest
   epithelial odontogenic tumour, posterior mandible, slowly invasive, rarely metastatic, multilocular "soap-bubble" radiolucency, wide
   excision and reconstruction.
   Merck — Oral Growths (Hennessy; Mar 2026, updated Oct 2026): jaw cysts painful or swelling, often with impacted wisdom tooth, may
   destroy large parts of mandible, some recur; osteomas — multiple → Gardner syndrome; odontomas block eruption, removed.
   Merck — Oral Squamous Cell Carcinoma (Sept 2024): gingival SCC invades the mandible; T4a if through cortical bone (superficial
   socket erosion not enough).
   da Silva LP et al. (Med Oral Patol Oral Cir Bucal 2018; CC BY, PMC5822539): 2114 paediatric oral biopsies (0–19 y) — odontogenic cysts
   13.9%, non-odontogenic 0.8%; radicular cyst 46.8%, dentigerous 30%, odontogenic keratocyst 7.1% of odontogenic cysts; dentigerous most
   common at 0–9 y; mandible commonest site; mean age 14; radicular cysts reflect caries and poor oral health; dentigerous cysts with
   impacted third molars and upper canines; keratocyst more aggressive, recurs, early diagnosis.
   Escobar E et al. (Med Oral Patol Oral Cir Bucal 2023; CC BY, PMC10635623): 544 odontogenic tumours in 35,530 biopsies (1.5%), 2022
   WHO classification — odontoma 44.3%, ameloblastoma 20.0%, cemento-ossifying fibroma 13.1%; 98.9% benign, malignant 1.1%; keratocyst
   reclassified as a cyst (2017/2022 WHO); frequencies differ in Africa and Asia.
   Bhutan STG 2024: no jaw tumour section (17.1 toothache — refer; 17.8 oral cancer — refer). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "jaw-tumours-cysts",
title: "Jaw Tumours and Cysts",
subtitle: "Most jaw swellings and radiolucencies are cysts from dead teeth or around unerupted teeth, or benign odontogenic tumours — but a loose tooth with no gum disease, numbness, rapid growth or a non-healing socket can be cancer, myeloma or metastasis",
age: "Children and adults", specs: ["dental", "onc", "surg"],
keywords: ["jaw tumour", "jaw cyst", "odontogenic cyst", "radicular cyst", "periapical cyst", "dentigerous cyst", "follicular cyst", "odontogenic keratocyst", "keratocyst", "ameloblastoma", "soap bubble radiolucency", "odontoma", "cemento-ossifying fibroma", "jaw swelling", "mandible swelling", "jaw radiolucency", "osteosarcoma jaw", "myeloma jaw", "gnathic", "Gorlin syndrome", "Gardner syndrome"],
related: ["oral-growths", "oral-cancer", "pulpitis-periapical", "dental-caries", "tooth-development-anomalies", "osteonecrosis", "tmj-joint-disorders", "systemic-disease-mouth"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Commonest</h4><p>Cysts: radicular (dead tooth), dentigerous (around unerupted tooth), keratocyst. Tumours: odontoma, ameloblastoma ${r(3)} ${r(4)}.</p></div>
<div><h4>Presents</h4><p>Painless swelling, chance X-ray finding, missing tooth, or pain, tenderness, loose teeth ${r(1)} ${r(2)}.</p></div>
<div><h4>Red flags</h4><p>Unexplained tooth mobility, numb lip/chin, rapid growth, ulcer, non-healing socket → biopsy ${r(1)} ${LB.exp("NUMB CHIN")}.</p></div>
<div><h4>Treat</h4><p>Remove the cause (root canal/extraction); enucleate cysts; excise odontoma; wide excision for ameloblastoma ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section; refer jaw swellings to the dental department or oral-maxillofacial surgeon at the national referral hospital, where panoramic radiographs and biopsy are available ${LB.loc()}. Untreated caries is common, so radicular cysts are likely the most frequent jaw cyst — the Brazilian paediatric series links them to poor oral health ${r(3)} ${P("dental-caries", "Caries")}. In doma users, gingival cancer invading bone is the main malignant cause ${r(1)} ${P("oral-cancer", "Oral cancer")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Lesion", "Typical features", "Treatment"], [
["Radicular (periapical) cyst", "At apex of a non-vital, carious tooth", "Root canal or extraction + enucleation " + r(3) + " " + LB.exp("RADICULAR CYST TREATMENT")],
["Dentigerous cyst", "Around crown of unerupted tooth (third molars, upper canines); 0–9 y commonest paediatric cyst", "Enucleation with tooth or marsupialisation " + r(3) + " " + r(2)],
["Odontogenic keratocyst", "Aggressive, recurs; posterior mandible", "Early surgery, follow-up " + r(3) + " " + LB.exp("KERATOCYST GORLIN")],
["Odontoma", "Commonest odontogenic tumour (44%); young; absent molar", "Excision " + r(1) + " " + r(4)],
["Ameloblastoma", "20% of odontogenic tumours; posterior mandible; soap-bubble radiolucency", "Wide excision + reconstruction " + r(1) + " " + r(4)],
["Cemento-ossifying fibroma", "13% of odontogenic tumours", "Excision " + r(4) + " " + LB.exp("COF TREATMENT")],
["Torus / exostosis", "Midline palate or inner mandible; smooth mucosa", "Leave " + r(1)],
["Osteomas", "Multiple → Gardner syndrome", "Colonoscopy screening " + r(2)],
["Malignant", "SCC via sockets; osteosarcoma, Ewing, giant cell tumour, myeloma, metastases", "As for each tumour " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Odontogenic cysts arise from epithelial remnants of tooth formation: inflammation from a dead pulp stimulates rests at the apex (radicular cyst); fluid collects between the crown and follicle of an unerupted tooth (dentigerous cyst). Odontogenic tumours arise from tooth-forming tissues — odontomas are hamartomas of enamel and dentine; ameloblastoma is a slowly invasive epithelial tumour. Malignant tumours most often reach the jaw from gingival carcinoma through tooth sockets ${r(1)} ${r(3)} ${r(4)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Keratocyst: cyst or tumour", "Classed as tumour in 2005 WHO; returned to cysts in 2017/2022 " + r(4)],
["Benign tumours", "Some can be observed; most resected " + r(1)],
["Regional frequency", "Odontoma first in the Americas; ameloblastoma relatively more common in Africa and Asia " + r(4)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Painless expansion of jaw, palate or alveolar ridge; facial asymmetry ${r(1)}.</li>
<li>Incidental radiolucency on dental X-ray ${r(1)}.</li>
<li>Missing or delayed tooth (dentigerous cyst, odontoma) ${r(1)} ${r(3)} ${P("tooth-development-anomalies", "Tooth development")}.</li>
<li>Pain, tenderness when infected; bone tenderness and severe pain with malignancy ${r(1)}.</li>
<li>Unexplained tooth mobility ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Swelling with pus, fever, dead tooth", "Dental abscess " + P("pulpitis-periapical", "Periapical infection")],
["Exposed bone after extraction on antiresorptive", "Osteonecrosis " + P("osteonecrosis", "Osteonecrosis")],
["Bony hard midline palate", "Torus " + P("oral-growths", "Oral growths")],
["Gum ulcer with bone loss", "SCC " + P("oral-cancer", "Oral cancer")],
["Multiple punched-out lesions, back pain, anaemia", "Myeloma " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Panoramic radiograph; CT/cone-beam CT for extent ${r(1)} ${LB.exp("CBCT JAW")}.</li>
<li>Pulp vitality testing of adjacent teeth (radicular cyst) ${LB.exp("VITALITY TEST")}.</li>
<li>Biopsy (incisional or excisional) for diagnosis — most need histology ${r(1)} ${r(4)}.</li>
<li>Multiple osteomas: colonoscopy for polyposis ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Jaw swelling triage", html: `<div class="calc" data-calc="jawlesion"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Radicular cyst:</b> treat the dead tooth; remove the cyst ${r(3)} ${LB.exp("RADICULAR CYST TREATMENT")}.</li>
<li><b>Dentigerous cyst:</b> removal, often with the tooth; decompression in children to save the tooth ${LB.exp("MARSUPIALISATION CHILD")}.</li>
<li><b>Keratocyst:</b> early surgery; long follow-up for recurrence ${r(3)}.</li>
<li><b>Odontoma:</b> excision, particularly if diagnosis uncertain ${r(1)}.</li>
<li><b>Ameloblastoma:</b> wide excision and reconstruction ${r(1)}.</li>
<li><b>Tori:</b> remove only if they obstruct dentures or function ${r(1)}.</li>
<li><b>Malignant:</b> oncology; same as bone tumours elsewhere; extract teeth near a carcinoma only as part of definitive treatment ${r(1)} ${P("systemic-disease-mouth", "Dental care")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("amoxicillin"), "Infected cyst (STG dental dose 250–500 mg 8-hourly × 5 days) " + LB.exp("INFECTED CYST ANTIBIOTIC")],
[dr("ibuprofen") + ", " + dr("paracetamol"), "Pain"]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> dentigerous cysts at 0–9 y; radicular cysts reflect caries; odontomas blocking eruption ${r(3)} ${r(1)}.</li>
<li><b>Young adults:</b> odontoma; ameloblastoma ${r(1)} ${r(4)}.</li>
<li><b>Older adults:</b> metastases, myeloma, SCC ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Painless lower jaw swelling, soap-bubble X-ray, 30-year-old", "Ameloblastoma — biopsy, wide excision " + r(1)],
["8-year-old with unerupted canine and cyst around its crown", "Dentigerous cyst — dental surgeon " + r(3)],
["Loose teeth, numb chin, weight loss", "Malignancy/metastasis — urgent imaging and biopsy " + r(1)],
["Swelling over a carious dead molar", "Abscess or radicular cyst — treat tooth, X-ray " + r(3)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Cysts may destroy large areas of mandible; pathological fracture ${r(2)} ${LB.exp("PATHOLOGICAL FRACTURE")}.</li>
<li>Keratocysts and ameloblastomas recur if incompletely removed ${r(3)} ${r(1)}.</li>
<li>Malignant odontogenic tumours rare (1.1%) ${r(4)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Radiographic follow-up after removal of keratocyst or ameloblastoma ${r(3)} ${LB.exp("FOLLOW-UP INTERVAL")}.</li>
<li>Routine dental radiographs detect early lesions ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Jaw swelling or radiolucency", [F.s("History, dental exam, panoramic X-ray"), F.a, F.d("Red flags (mobility, numbness, rapid growth, ulcer)?"), F.a, F.b([["Yes", F.s("Urgent CT + biopsy")], ["No", F.s("Relate to tooth: dead tooth / unerupted tooth")]]), F.a, F.d("Cyst pattern?"), F.a, F.b([["Yes", F.s("Treat tooth; enucleate; histology")], ["No", F.s("Biopsy — odontogenic tumour?")]]), F.a, F.e("Follow-up for recurrence")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Extracting a loose tooth without imaging", "Missed tumour", "X-ray first " + r(1)],
["Discarding removed cyst tissue", "Keratocyst/ameloblastoma missed", "Always send for histology " + r(3)],
["Removing tori routinely", "Needless surgery", "Only if needed " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest odontogenic cyst in children?", "Radicular cyst overall; dentigerous cyst at 0–9 years.")}
${qa("Intern/MO", "Commonest odontogenic tumour?", "Odontoma.")}
${qa("Registrar", "Radiograph of ameloblastoma?", "Multilocular soap-bubble radiolucency, posterior mandible.")}
${qa("Specialist", "Commonest malignant tumour of the jaws?", "Squamous cell carcinoma invading through tooth sockets.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Jaw Tumors. Schiff BA. Sept 2024. <a href="https://www.merckmanuals.com/professional/oncology/tumors-of-the-head-and-neck/jaw-tumors" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Oral Growths. Hennessy BJ. Mar 2026 (updated Oct 2026). <a href="https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/oral-growths" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">da Silva LP, Gonzaga AKG, Severo MLB, et al. Epidemiologic study of odontogenic and non-odontogenic cysts in children and adolescents of a Brazilian population. Med Oral Patol Oral Cir Bucal. 2018. CC BY. <a href="https://europepmc.org/article/PMC/PMC5822539" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-4">Escobar E, Gómez-Valenzuela F, Peñafiel C, Ortega-Pinto A. Odontogenic tumours in a Chilean population: a retrospective study of 544 cases based on 2022 WHO classification. Med Oral Patol Oral Cir Bucal. 2023. CC BY. <a href="https://europepmc.org/article/PMC/PMC10635623" target="_blank" rel="noopener">europepmc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck jaw tumours, oral growths", "<span class='pass'>Read</span>", "2024, 2026"],
["Two open-access case series", "<span class='pass'>Read</span>", "Frequencies"],
["Cyst treatment details, imaging, follow-up", "<span class='warn'>Open</span>", "Marked — no open guideline read"]
])}` }
]
});
})();
