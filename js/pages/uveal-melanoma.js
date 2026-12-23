/* Uveal melanoma — NEW (batch N-192, 22 Dec 2026). Related: skin-cancer, uveitis, hcc-adult, eye-pain-approach, redeye-adult, retinal-detachment, cancer-survivorship, palliative-care. Sources (search summaries): Cleveland Clinic summary of 2026 NCCN uveal melanoma guidance: plaque brachytherapy for 5–19 mm diameter &lt; 2.5 mm thick and up to 19 mm, 2.5–10 mm thick; particle beam and enucleation also options; larger tumours radiation or enucleation; individualised, observation/trial for selected; metastatic risk stratification for surveillance. Cancer Care Alberta guideline updated (Curr Oncol 2024;31:2; AHS CU015): liver imaging 6-monthly alternating US/MRI for 10 years; transition to GP at 5–10 years. Reviews (Nat Rev Clin Oncol s41571-022-00714-1; PMC4754070; BJS 2025; Curr Oncol Rep 2025; Barcelona): COMS no survival benefit enucleation vs brachytherapy; brachytherapy 5-year local recurrence ~10%; liver in ~90% of metastatic; tebentafusp approved for HLA-A*02:01 metastatic/unresectable — first OS benefit; liver-only disease locoregional therapies benefit. ESMO–EURACAN guideline (date not confirmed). Incidence ~5 per million, choroidal naevus risk factors (TFSOM-DIM), GEP class 1/2, monosomy 3, BAP1 tumour predisposition, LFT plus imaging recalled, marked. Calculator: uvmcheck. */
registerPage({
id: "uveal-melanoma",
title: "Uveal melanoma",
subtitle: "Uveal melanoma is the commonest primary intraocular cancer in adults (choroid about 90%, ciliary body, iris). It is commoner in fair-skinned people and rare in Asians. It is often found on routine fundoscopy, or presents with blurred vision, flashes, field loss or secondary retinal detachment. Diagnosis is clinical with ophthalmoscopy, ultrasound (A/B scan), OCT and angiography; biopsy is for prognostication (GEP, chromosome 3). Treat small to medium tumours with plaque brachytherapy (COMS: no survival difference versus enucleation) or proton beam, and large tumours with enucleation. About 50% metastasise, mainly to the liver (~90%), so lifelong risk-based liver imaging is needed (e.g. 6-monthly MRI/ultrasound). Tebentafusp is the first therapy to improve survival in HLA-A*02:01-positive metastatic disease.",
age: "Adults 50–70", specs: ["eye","onc"],
keywords: ["uveal melanoma","choroidal melanoma","ocular melanoma","intraocular tumour","plaque brachytherapy","enucleation","COMS","proton beam eye","liver metastases melanoma","tebentafusp","HLA-A*02:01","choroidal naevus"],
related: ["skin-cancer","uveitis","hcc-adult","eye-pain-approach","redeye-adult","retinal-detachment","cancer-survivorship","palliative-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Plaque brachytherapy for small–medium tumours; enucleation/radiation for larger;${r(1)} COMS: no survival difference enucleation vs brachytherapy;${r(2)} liver imaging 6-monthly; tebentafusp for HLA-A*02:01 metastatic disease.${r(2,3)}</p>
<div class="glance">
<div><h4>Site</h4><p>Choroid 90%.</p></div>
<div><h4>Detect</h4><p>Fundoscopy, US.</p></div>
<div><h4>Small/medium</h4><p>Plaque.</p></div>
<div><h4>Large</h4><p>Enucleation.</p></div>
<div><h4>Liver</h4><p>6-monthly imaging.</p></div>
<div><h4>Metastatic</h4><p>Tebentafusp.</p></div>
</div>
${box("bt", "Bhutan note", `<p>A pigmented choroidal lesion with thickness &gt; 2 mm, orange pigment, fluid or symptoms should be referred to the ophthalmology service at JDWNRH for ultrasound and onward ocular oncology referral ${LB.loc()}. Uveal melanoma is rare in Bhutanese patients; benign naevi are much commoner ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence ~5 per million in white populations, much lower in Asia; metastasis in ~50% despite good local control ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>GNAQ/GNA11 mutations; monosomy 3 and BAP1 loss predict metastasis; haematogenous spread to liver.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance intensity by risk; adjuvant therapy (none proven).${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often asymptomatic; blurred vision, floaters, photopsia, field defect, iris colour change, raised IOP; dome or mushroom-shaped pigmented mass.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Choroidal naevus, metastasis, haemangioma, CHRPE, disciform scar/haemorrhage, posterior scleritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dilated fundoscopy, photography, B-scan ultrasound (low internal reflectivity), OCT, angiography.</li><li>Biopsy for prognosis (GEP, chromosome 3) where available.</li><li>Staging liver MRI/US and LFTs; HLA typing if metastatic.${r(2,3)}</li></ul>
` },

{ id: "staging", title: "Uveal melanoma tool", html: `
<p>Enter size and tick features: the tool flags suspicion and suggests options.</p>
<div class="calc" data-calc="uvmcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Small–medium: plaque brachytherapy or proton beam.${r(1,2)}</li><li>Large or blind painful eye: enucleation.${r(1)}</li><li>Small indeterminate lesions: observation with photo/US.</li><li>Lifelong liver surveillance by risk.${r(3)}</li><li>Metastatic: tebentafusp (HLA-A*02:01+), liver-directed therapy, immunotherapy, trials.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Tebentafusp, immune checkpoint inhibitors (plain text); ${dr("prednisolone")} for radiation inflammation per specialist.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>BAP1 tumour predisposition: family screening (mesothelioma, RCC, cutaneous melanoma).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3 mm thick pigmented lesion with orange pigment", "Ocular oncology referral"],["Liver lesions 3 years after plaque", "Biopsy, HLA typing, MDT"],["Large tumour, no vision", "Enucleation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Radiation retinopathy, cataract, glaucoma, vision loss; liver metastasis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ocular review and liver imaging 6-monthly, risk-adjusted, for ≥ 10 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pigmented choroidal lesion", [F.s("Photo, US, OCT; risk features"), F.a, F.d("Melanoma?"), F.b([["Small–medium", F.e("Plaque/proton")], ["Large", F.e("Enucleation")]]), F.e("Liver surveillance; tebentafusp if metastatic HLA-A*02:01")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling every pigmented lesion naevus", "Missed melanoma", "Risk features"],["No liver surveillance", "Late metastasis", "Schedule"],["Ignoring HLA typing", "Missed tebentafusp", "Test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest site?", "Choroid.")}
${qa("Intern/MO", "Main metastatic site?", "Liver.")}
${qa("Specialist", "Survival-improving drug in HLA-A*02:01?", "Tebentafusp.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cleveland Clinic. New uveal melanoma guidelines (NCCN 2026 summary) (via search summary). <a href="https://consultqd.clevelandclinic.org/new-uveal-melanoma-guidelines" target="_blank" rel="noopener">Cleveland Clinic</a></li>
<li id="ref-2">Uveal melanoma review (Nat Rev Clin Oncol) (via search summary). <a href="https://www.nature.com/articles/s41571-022-00714-1" target="_blank" rel="noopener">Nature</a></li>
<li id="ref-3">Management of uveal melanoma: Cancer Care Alberta guideline (Curr Oncol 2024) (via search summary). <a href="https://www.mdpi.com/1718-7729/31/1/2" target="_blank" rel="noopener">Curr Oncol</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Plaque sizes, COMS, liver surveillance, tebentafusp", "<span class='warn'>Search summary</span>", "NCCN summary/Alberta/reviews"],["Naevus risk factors, GEP, BAP1", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "uvmcheck"]], "qc")}
` }
]
});
